import styles from './styles.module.css'

import { HeartIcon } from 'lucide-react';

export function Footer( ) {
    return (
        <footer className={styles.footer}>
            <p>Desenvolvido pelo namorado da Tainá <HeartIcon /></p>
        </footer>
    )
}