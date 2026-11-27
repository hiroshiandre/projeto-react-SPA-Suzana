import styles from './CartaoFilme.module.css';

function CartaoFilme({ imagem, titulo, categoria, descricao, atores }) {
  return (
    <div className={styles.card}>
      <img src={imagem} alt={titulo} className={styles.imagem} />
      <h3 className={styles.titulo}>{titulo}</h3>
      <p className={styles.categoria}>{categoria}</p>
      <p>{descricao}</p>
      <ul>
        {atores.map((ator, i) => (
          <li key={i}>{ator}</li>
        ))}
      </ul>
    </div>
  );
}

export default CartaoFilme;
