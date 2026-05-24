import type { Livro } from "../tipos/Livro";
import ItemLivro from "./BookItem";
import styles from './listaLivros.module.css';



type    Props = {
  livros: Livro[]
  aoExcluir: (id: string) => void
  aoAlterarStatus: (id: string, livroCompleto: Omit<Livro, '_id'>) => void
}

const ListaLivros = ({ livros, aoExcluir, aoAlterarStatus }: Props) => {
    if (livros.length === 0) {
        return <p className={styles.listaVazia}>Não há livros registrados  📚.</p>
    }

  return (
    
    <div className={styles.listaContainer}>
      <h2 className={styles.tituloLista}>Minha Estante</h2>
      {livros.map(item => (<ItemLivro key={item._id} livro={item} aoExcluir={aoExcluir} aoAlterarStatus={aoAlterarStatus} />))}
    </div>
    
  )
}

export default ListaLivros;