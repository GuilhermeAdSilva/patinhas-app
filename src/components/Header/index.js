import styles from './styles.module.css'

export function Header( {titulo} ) {
    return (
        <header>
            <h1 className={styles.titulo}>{ titulo }</h1>
        </header>
    )
}