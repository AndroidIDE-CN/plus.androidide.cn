<?php
// 只用于 aide.eu.org：解析蓝奏云公开文件夹。蓝奏云不允许网页跨域读取，只能由服务器代取。
//   lanzou.php             文件列表（JSON），格式与构建时生成的 lanzou.json 相同
//   lanzou.php?name=文件名  跳到该文件的下载地址；解析不了时跳到它的分享页，仍可手动下载
// 只访问下面这一个文件夹里的文件，结果缓存在系统临时目录，避免频繁请求蓝奏云。
const ORIGIN = 'https://greglee.lanzouu.com';
const FOLDER = '/b0dpj2ceb';
const LIST_TTL = 300;
// 下载地址约 30 分钟后失效
const LINK_TTL = 600;
// 警告只进日志：输出到页面会让后面的跳转头发不出去，点了就不下载
ini_set('display_errors', '0');
ini_set('log_errors', '1');

/** 请求一个地址；$post 不为空时用 POST。返回 [状态码, 内容, 跳转地址]，不自动跟随跳转。 */
function request(string $url, string $referer = '', array $post = []): array {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 8,
        CURLOPT_TIMEOUT => 12,
        CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_USERAGENT => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36',
        // 没有中文语言头时下载地址会先要求人工验证
        CURLOPT_HTTPHEADER => ['Accept-Language: zh-CN,zh;q=0.9'],
        CURLOPT_REFERER => $referer,
    ]);
    if ($post) curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($post));
    $body = curl_exec($ch);
    if ($body === false) throw new RuntimeException('request failed: ' . curl_error($ch));
    return [curl_getinfo($ch, CURLINFO_RESPONSE_CODE), $body, (string) curl_getinfo($ch, CURLINFO_REDIRECT_URL)];
}

/** 取正则的第一个分组，没有匹配说明页面改版了。 */
function pick(string $pattern, string $text): string {
    if (!preg_match($pattern, $text, $m)) throw new RuntimeException("page changed: $pattern");
    return $m[1];
}

/** 取请求参数：值可能直接写出，也可能是页面里的一个变量。 */
function param(string $name, string $page): string {
    $value = pick("/'$name'\\s*:\\s*([^,\\s]+)/", $page);
    if ($value[0] === "'" || is_numeric($value)) return trim($value, "'");
    return pick('/var ' . preg_quote($value, '/') . "\\s*=\\s*'([^']*)'/", $page);
}

/** 读取缓存，过期或没有时调用 $load；加载失败但有旧缓存且 $stale 为真时用旧的。 */
function cached(string $key, int $ttl, bool $stale, callable $load) {
    // 带上运行方式：在命令行里用 root 试跑过一次，留下的文件网站进程读不了也改不了
    $file = sys_get_temp_dir() . '/aide-lanzou-' . PHP_SAPI . '-' . md5($key) . '.json';
    $old = is_readable($file) ? json_decode((string) @file_get_contents($file), true) : null;
    if ($old !== null && time() - filemtime($file) < $ttl) return $old;
    try {
        $value = $load();
    } catch (RuntimeException $e) {
        if ($stale && $old !== null) return $old;
        throw $e;
    }
    @file_put_contents($file, json_encode($value), LOCK_EX);
    return $value;
}

/** 文件夹里的全部文件。 */
function listFiles(): array {
    $page = request(ORIGIN . FOLDER)[1];
    $url = ORIGIN . pick("/url\\s*:\\s*'(\\/filemoreajax\\.php[^']*)'/", $page);
    $form = ['lx' => 2, 'rep' => 0, 'up' => 1];
    foreach (['fid', 'uid', 'puid', 't', 'k'] as $name) $form[$name] = param($name, $page);
    $files = [];
    for ($pg = 1; $pg <= 5; $pg++) {
        $data = json_decode(request($url, ORIGIN . FOLDER, $form + ['pg' => $pg])[1], true);
        $state = (int) ($data['zt'] ?? 0);
        if ($state !== 1) {
            // 2 表示没有更多文件；第一页就出错才算失败
            if ($state === 2 || $files) break;
            throw new RuntimeException('list failed');
        }
        foreach ($data['text'] as $f) {
            // t 为 1 的是推广
            if ((int) $f['t'] === 1 || !preg_match('/^\w+$/', (string) $f['id'])) continue;
            $files[] = ['name' => html_entity_decode($f['name_all']), 'url' => ORIGIN . '/' . $f['id']];
        }
        if (count($data['text']) < 50) break;
    }
    return $files;
}

/** 由分享页得到文件的下载地址。 */
function resolveLink(string $share): string {
    $frame = ORIGIN . pick('/<iframe[^>]+src="(\/fn\?[^"]+)"/', request($share)[1]);
    $page = request($frame, $share)[1];
    $form = ['action' => 'downprocess', 'websign' => '', 'kd' => 1, 'ves' => 1];
    foreach (['websignkey', 'signs', 'sign'] as $name) $form[$name] = param($name, $page);
    $data = json_decode(request(ORIGIN . pick("/url\\s*:\\s*'(\\/ajax\\w*\\.php[^']*)'/", $page), $frame, $form)[1], true);
    if ((int) ($data['zt'] ?? 0) !== 1) throw new RuntimeException('resolve failed');
    [$status, , $location] = request($data['dom'] . '/file/' . $data['url']);
    if ($status < 300 || $status >= 400 || strpos($location, 'https://') !== 0) throw new RuntimeException('verification required');
    return $location;
}

header('X-Robots-Tag: noindex');
$name = isset($_GET['name']) && is_string($_GET['name']) ? $_GET['name'] : '';
try {
    $files = cached('list', LIST_TTL, true, 'listFiles');
} catch (RuntimeException $e) {
    error_log('lanzou: ' . $e->getMessage());
    $files = null;
}

if ($name === '') {
    header('Content-Type: application/json; charset=utf-8');
    if ($files === null) {
        http_response_code(502);
        exit('{}');
    }
    header('Cache-Control: public, max-age=60');
    exit(json_encode(['fetchedAt' => gmdate('Y-m-d\TH:i:s\Z'), 'files' => $files], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
}

$target = ORIGIN . FOLDER;
foreach ($files ?? [] as $file) {
    if ($file['name'] !== $name) continue;
    $target = $file['url'];
    try {
        $target = cached($target, LINK_TTL, false, function () use ($file) {
            return resolveLink($file['url']);
        });
    } catch (RuntimeException $e) {
        error_log('lanzou: ' . $e->getMessage());
    }
    break;
}
header('Cache-Control: no-store');
header('Referrer-Policy: no-referrer');
header("Location: $target", true, 302);
