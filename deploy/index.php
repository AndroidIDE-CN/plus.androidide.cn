<?php
// 只用于 aide.eu.org：旧站的链接形如 index.php?page=docs&id=terminal，跳到新地址；其他请求返回首页。
// 服务器默认先找 index.php 时，首页也由这里输出。
$page = isset($_GET['page']) && is_string($_GET['page']) ? $_GET['page'] : '';
$id = isset($_GET['id']) && is_string($_GET['id']) ? $_GET['id'] : '';
if (in_array($page, ['feature', 'docs', 'download', 'about', 'plugins'], true)) {
    $path = "/$page/";
    if ($page === 'docs' && preg_match('/^[a-z-]+$/', $id) && is_dir(__DIR__ . "/docs/$id")) $path .= "$id/";
    header("Location: $path", true, 301);
    exit;
}
if ($page !== '') {
    header('Location: /', true, 301);
    exit;
}
header('Content-Type: text/html; charset=utf-8');
readfile(__DIR__ . '/index.html');
