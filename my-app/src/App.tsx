
import { useEffect, useState } from 'react';
import './App.css'
import FormularioLivro from './components/BookForm'
import type { Livro } from './tipos/Livro';
import axios from 'axios';
import ListaLivros from './components/BookList';

const API_URL = 'https://crudcrud.com/api/d9c6421172b344f5a24f7e8ce5de9405/livros';

function App() {

  const [livros, setLivros] = useState<Livro[]>([]);

  const adicionarLivro = (dados: Livro) => {

    axios
      .post<Livro>(API_URL, dados)
      .then(resposta => setLivros(prev => [...prev, resposta.data]))
  }

  useEffect(() => {
    axios.get<Livro[]>(API_URL)
      .then(response => setLivros(response.data))
  }, [])

  const alterarStatusLivro = async (id: string, livroCompleto: Omit<Livro, '_id'>) => {
    const livrosAnteriores = livros;
    setLivros(prev => prev.map(livro => livro._id === id ? { _id: id, ...livroCompleto } : livro));
    try {
      await axios.put(`${API_URL}/${id}`, livroCompleto);
    } catch (error) {
      setLivros(livrosAnteriores);
      console.error("Erro ao alterar status do livro:", error);
      alert("Não foi possível alterar o status do livro. Tente novamente.");
    }
  }

  const excluirLivro = async (id: string) => {
    if (!window.confirm("Deseja realmente excluir este livro?")) return;
    const livrosAnteriores = livros;
    setLivros(prev => prev.filter(livro => livro._id !== id));
    try {
      await axios.delete(`${API_URL}/${id}`);
    } catch (error) {
      setLivros(livrosAnteriores);
      console.error("Erro ao excluir livro:", error);
      alert("Não foi possível excluir o livro. Tente novamente.");
    }
  }




  return (
    <>
      <FormularioLivro aoEnviar={adicionarLivro} />
      <ListaLivros livros={livros} aoExcluir={excluirLivro} aoAlterarStatus={alterarStatusLivro} />


    </>
  )
}

export default App
