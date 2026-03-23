<?php
// 1. Configurações de acesso
$host = "localhost";    // O servidor do banco (XAMPP roda no seu PC)
$user = "root";         // Usuário padrão do XAMPP
$pass = "";             // Senha padrão do XAMPP (vazia)
$dbname = "kr_festas";  // O NOME DO BANCO QUE VOCÊ CRIOU NO PHPMYADMIN

// 2. Criando a conexão usando a classe MySQLi
$conn = new mysqli($host, $user, $pass, $dbname);

// 3. Verificação de erro (O "E se der errado?")
if ($conn->connect_error) {
    // O die() para o código e mostra o erro
    die("Falha na conexão: " . $conn->connect_error);
}

// 4. Definir padrão de caracteres para aceitar acentos (ç, á, é)
$conn->set_charset("utf8");
?>
