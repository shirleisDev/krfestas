import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // 1. Estado para guardar as festas que vêm do PHP
  const [festas, setFestas] = useState([]);

  // 2. Função que busca os dados na sua API
  useEffect(() => {
    fetch('http://localhost/kr-api/buscar_festa.php')
      .then(response => response.json()) // Converte a resposta do PHP para JSON
      .then(dados => {
        setFestas(dados); // Guarda os dados no nosso "estado"
      })
      .catch(error => console.error("Erro ao buscar festas:", error));
  }, []); // O [] vazio diz: "faça isso apenas uma vez quando a página carregar"

  return (
    <div className="App">
      <h1>KR Festas - Painel de Controle</h1>
      
      <div className="lista-festas">
        {festas.length === 0 ? (
          <p>Nenhuma festa encontrada no banco de dados.</p>
        ) : (
          festas.map((festa) => (
            <div key={festa.id} className="festa-card">
              <h3>Cliente: {festa.nome_cliente}</h3>
              <p>Tipo: {festa.tipo_festa}</p>
              <p>Data: {festa.data_festa}</p>
              <p>Valor: R$ {festa.valor}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App
