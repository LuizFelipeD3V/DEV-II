import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [pessoas, setPessoas] = useState([])
  const [pessoaSelecionada, setPessoaSelecionada] = useState(null)
  const [editando, setEditando] = useState(false)
  const [formulario, setFormulario] = useState({
    nome: '',
    cpf: '',
    data_nascimento: '',
    telefone: ''
  })

  useEffect(() => {
    fetch('/api/pessoas/')
      .then((response) => response.json())
      .then((data) => {
        setPessoas(data)
      })
      .catch((error) => {
        console.error('Erro ao buscar pessoas:', error)
      })
  }, [])

    {/*CREATE*/}
  const criarPessoa = (event) => {
    event.preventDefault()

    if (editando) {
      atualizarPessoa()
      return
    }
    fetch('/api/pessoas/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formulario),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erro ao criar pessoa')
        }

        return response.json()
      })
      .then((novaPessoa) => {
        setPessoas([...pessoas, novaPessoa])

        setFormulario({
          nome: '',
          cpf: '',
          data_nascimento: '',
          telefone: '',
        })
      })
      .catch((error) => {
        console.error('Erro ao criar pessoa:', error)
      })
  }

      {/*DELETE*/}
    const excluirPessoa = (id) => {
    fetch(`/api/pessoas/${id}/`, {
      method: 'DELETE',
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erro ao excluir pessoa')
        }

        setPessoas(pessoas.filter((pessoa) => pessoa.id !== id))
      })
      .catch((error) => {
        console.error('Erro ao excluir pessoa:', error)
      })
  }

      {/*UPDATE*/}
    const editarPessoa = (pessoa) => {
    setEditando(true)

    setPessoaSelecionada(pessoa)

    setFormulario({
      nome: pessoa.nome,
      cpf: pessoa.cpf,
      data_nascimento: pessoa.data_nascimento,
      telefone: pessoa.telefone,
    })
  }

  const atualizarPessoa = () => {
    fetch(`/api/pessoas/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formulario),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erro ao atualizar pessoa')
        }

        return response.json()
      })
      .then((pessoaAtualizada) => {
        setPessoas(
          pessoas.map((pessoa) =>
            pessoa.id === pessoaAtualizada.id
              ? pessoaAtualizada
              : pessoa
          )
        )

        setFormulario({
          nome: '',
          cpf: '',
          data_nascimento: '',
          telefone: '',
        })

        setPessoaSelecionada(null)
        setEditando(false)
      })
      .catch((error) => {
        console.error('Erro ao atualizar pessoa:', error)
      })
  }

  return (
    <div>
      <h1>Pessoas</h1>

        {/*DETAILS*/}
      {pessoaSelecionada !== null && (
        <div>
          <h2>Detalhes da Pessoa</h2>
          <p>ID: {pessoaSelecionada.id}</p>
          <p>Nome: {pessoaSelecionada.nome}</p>
          <p>CPF: {pessoaSelecionada.cpf}</p>
          <p>Data de Nascimento: {pessoaSelecionada.data_nascimento}</p>
          <p>Telefone: {pessoaSelecionada.telefone}</p>
          <button onClick={() => {
            setPessoaSelecionada(null)
            setEditando(false)
          }}>
            Fechar
          </button>
        </div>
    )}
      <form onSubmit={criarPessoa}>
        <h2>{editando ? 'Editar Pessoa' : 'Cadastrar Pessoa'}</h2>

        <input
          type="text"
          placeholder="Nome"
          value={formulario.nome}
          onChange={(e) =>
            setFormulario({ ...formulario, nome: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="CPF"
          value={formulario.cpf}
          onChange={(e) =>
            setFormulario({ ...formulario, cpf: e.target.value })
          }
        />

        <input
          type="date"
          value={formulario.data_nascimento}
          onChange={(e) =>
            setFormulario({ ...formulario, data_nascimento: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Telefone"
          value={formulario.telefone}
          onChange={(e) =>
            setFormulario({ ...formulario, telefone: e.target.value })
          }
        />

        <button type="submit">
          {editando ? 'Salvar alterações' : 'Cadastrar'}
        </button>
        {editando && (
        <button
          type="button"
          onClick={() => {
            setEditando(false)
            setPessoaSelecionada(null)
            setFormulario({
              nome: '',
              cpf: '',
              data_nascimento: '',
              telefone: '',
            })
          }}>
          Cancelar
        </button>
      )}
      </form>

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
                <button onClick={() => editarPessoa(pessoa)}>
                  Editar
                </button>
                <button onClick={() => excluirPessoa(pessoa.id)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App