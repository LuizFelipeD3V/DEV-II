import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [pessoas, setPessoas] = useState([])
  const [pessoaSelecionada, setPessoaSelecionada] = useState(null)

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/pessoas/')
      .then((response) => response.json())
      .then((data) => {
        setPessoas(data)
      })
      .catch((error) => {
        console.error('Erro ao buscar pessoas:', error)
      })
  }, [])

  return (
    <div>
      <h1>Pessoas</h1>

      {pessoaSelecionada !== null && (
        <div>
          <h2>Detalhes da Pessoa</h2>
          <p>ID: {pessoaSelecionada.id}</p>
          <p>Nome: {pessoaSelecionada.nome}</p>
          <p>CPF: {pessoaSelecionada.cpf}</p>
          <p>Data de Nascimento: {pessoaSelecionada.data_nascimento}</p>
          <p>Telefone: {pessoaSelecionada.telefone}</p>
          <button onClick={() => setPessoaSelecionada(null)}>Fechar</button>
        </div>
    )}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>CPF</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {pessoas.map((pessoa) => (
            <tr key={pessoa.id}>
              <td>{pessoa.id}</td>
              <td>{pessoa.nome}</td>
              <td>{pessoa.cpf}</td>
              <td>
                <button onClick={() => {
                  setPessoaSelecionada(pessoa)
                }}>
                  Detalhar
                  </button>
                <button>Editar</button>
                <button>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App