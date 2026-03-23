📑 README: Projeto KR Festas
Este projeto é um sistema de gestão de eventos desenvolvido com uma arquitetura moderna de desacoplamento, separando o Frontend (Interface) do Backend (Inteligência e Banco de Dados).
🚀 Filosofia de Desenvolvimento
"Se não existe, a gente cria."
O projeto foi estruturado para rodar fora do diretório padrão do servidor (htdocs), utilizando configurações personalizadas de servidor para garantir maior organização e flexibilidade no fluxo de trabalho.
🏗️ Arquitetura do Sistema
O projeto está dividido em duas grandes áreas:
Frontend (Pasta Root): Desenvolvido em React + Vite, focado em uma experiência de usuário (UX) rápida e reativa.
Backend (Pasta /apiBackend): Uma API desenvolvida em PHP puro, responsável por traduzir as necessidades do Frontend em comandos para o banco de dados MySQL.
🔧 Configuração do Ambiente (O "Pulo do Gato")
Para permitir que o projeto funcione fora da pasta C:/xampp/htdocs, foi configurado um Alias (Atalho de Servidor) no Apache.
Configuração do httpd.conf (XAMPP):
Ao final do arquivo de configuração do Apache, foi adicionado o seguinte mapeamento:
apache
# Configuração do Alias para acesso externo
Alias /kr-api "C:/krfestas/apiBackend"

    Require all granted
    
    # Header para permitir comunicação entre Portas (CORS)
    Header set Access-Control-Allow-Origin "*"

    Autor: shirlei 
