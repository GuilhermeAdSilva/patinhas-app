import styles from './styles.module.css'

import { BoneIcon } from 'lucide-react';

export function Intro( {subtitulo, children} ) {
    return (
        <section className={styles.intro}>
            <h2 className={styles.subtitulo}>{subtitulo} <BoneIcon /></h2>
            <p className={styles.texto}>{children}</p>
        </section>
    )
}