import { HouseIcon, DogIcon, CatIcon, BirdIcon, SettingsIcon } from 'lucide-react';

import styles from './styles.module.css'

export function Navbar() {
    return(
        <nav className={styles.navbar}>
            <a className={styles.menuLink} href="#"><HouseIcon /></a>
            <a className={styles.menuLink} href="#"><DogIcon /></a>
            <a className={styles.menuLink} href="#"><CatIcon /></a>
            <a className={styles.menuLink} href="#"><BirdIcon /></a>
            <a className={styles.menuLink} href="#"><SettingsIcon /></a>
        </nav>
    )
}