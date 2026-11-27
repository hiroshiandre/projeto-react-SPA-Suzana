import CartaoFilme from '../components/CartaoFilme';
import styles from './Filmes.module.css';
import GoodWillHunting from '../assets/GoodwillHunting.png';
import IsleOfDogs from '../assets/IsleOfDogs.png';
import ProjectHailMary from '../assets/ProjectHailMary.png';

function Filmes() {
  return (
    <main className={styles.filmes}>
      <h1>Filmes</h1>
      <div className={styles.lista}>
        <CartaoFilme
          imagem={GoodWillHunting}
          titulo="Good Will Hunting"
          categoria="Drama · 1997"
          descricao="Pra mim é sobre aprender que merece ser amado e enfrentar o medo. Sempre toca em mim essa obra."
          atores={['Robin Williams', 'Matt Damon']}
        />
        <CartaoFilme
          imagem={IsleOfDogs}
          titulo="Isle of Dogs"
          categoria="Animação · 2018"
          descricao="Filme bom, divertido e com uma história interessante."
          atores={['Bryan Cranston', 'Edward Norton']}
        />
        <CartaoFilme
          imagem={ProjectHailMary}
          titulo="Project Hail Mary"
          categoria="Ficção Científica · 2026"
          descricao="Cinematografia absurda, drama, comédia, Ryan Gosling e espaço no mesmo filme."
          atores={['Ryan Gosling', 'Sandra Hüller']}
        />
      </div>
    </main>
  );
}

export default Filmes;
