import styles from './styles.module.css'

export function Card( {imagem, textoAlt, nome, idade}) {
    return(
        <picture className={styles.card}>
            <img className={styles.imagem} src={imagem} alt={textoAlt} />
            <h3>{nome}</h3>
            <p>{idade} anos</p>
            <button className={styles.botao}>Adotar</button>
        </picture>
    )
}