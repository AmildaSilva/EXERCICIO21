import type { Livro } from "../tipos/Livro";
import styles from './listaLivros.module.css';


type Props = {
  livro: Livro
  aoExcluir: (id: string) => void
  aoAlterarStatus: (id: string, livroCompleto: Omit<Livro, '_id'>) => void
}


const ItemLivro = ({ livro, aoExcluir, aoAlterarStatus }: Props) => {
  return (
    <li className={styles.cardLivro}>
      <div className={styles.infoLivro}>
        <h3 className={styles.nomeLivro}>{livro.title}</h3>
        <p className={styles.autor}>por {livro.autor}</p>
      </div>
  
      <div className={styles.acoes}>
      <span className={`${styles.status} ${livro.status ? styles.statusLido : styles.statusNaoLido}`
      }>{livro.status ? 'Lido' : 'Não lido'}</span>

      <button
        className={styles.botaoAlterarStatus}
        onClick={() => aoAlterarStatus(livro._id!, { title: livro.title, autor: livro.autor, status: !livro.status })}
        title="Alterar status"
      >
        🔄
      </button>
      
      <button
        className={styles.botaoExcluir}
        onClick={() => aoExcluir(livro._id!)}
        title="Excluir livro"
      >
        🗑️
      </button>
     
    </div>
    </li>
  )
}

export default ItemLivro;