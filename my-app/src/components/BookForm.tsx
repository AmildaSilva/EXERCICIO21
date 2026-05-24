import { useState } from "react";
import type { Livro } from "../tipos/Livro";
import styles from "./FormularioLivro.module.css";


type Props = {
  aoEnviar: (livro: Livro) => void;
  aoEditar?: (livro: Livro) => void;
}

const FormularioLivro = ({ aoEnviar }: Props) => {

  const [title, setTitle] = useState('');
  const [autor, setAutor] = useState('');
  const [status, setStatus] = useState(false);
 
  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !autor) {
      alert('Preencha todos os campos');
      return;
    }
    aoEnviar({ title, autor, status });
    setTitle('');
    setAutor('');
    setStatus(false);
  }

 

  return (
    <form onSubmit={enviar} className={styles.formContainer}>
      <h2 className={styles.formTitle}>Cadastrar Livro</h2>
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="title">
          Titulo do Livro
        </label>
        <input
          id="title"
          className={styles.input}
          type="text"
          placeholder="Título do Livro"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </div>
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="autor">
          Autor do Livro
        </label>
        <input
          id="autor"
          className={styles.input}
          type="text"
          placeholder="Autor do Livro"
          value={autor}
          onChange={e => setAutor(e.target.value)}
        />
      </div>
      <label className={styles.checkboxGroup}>
        <input
          type="checkbox"
          checked={status}
          onChange={e => setStatus(e.target.checked)}
        />
        Lido
      </label>
      <button type="submit" className={styles.button}>
        Enviar
      </button>
    </form>);
}

export default FormularioLivro;