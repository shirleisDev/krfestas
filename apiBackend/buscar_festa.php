<?php
// Inclui o arquivo de conexão que fizemos acima
include_once("conexao.php");

// HEADERS: Isso avisa o navegador que o conteúdo é JSON e permite o acesso do React (CORS)
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

// 1. O Comando SQL (A "pergunta" para o banco)
$sql = "SELECT * FROM festas"; 

// 2. Executa a pergunta
$resultado = $conn->query($sql);

// 3. Organiza os dados em um Array (uma lista)
$festas = [];

if ($resultado->num_rows > 0) {
    // Enquanto houver linhas no banco, ele adiciona na lista $festas
    while($linha = $resultado->fetch_assoc()) {
        $festas[] = $linha;
    }
}

// 4. Transforma a lista de festas em JSON e "cospe" na tela para o React ler
echo json_encode($festas);
?>
