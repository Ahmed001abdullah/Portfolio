<?php
$example = __DIR__ . '/config.example.php';
$local = __DIR__ . '/config.local.php';
return file_exists($local) ? require $local : require $example;
