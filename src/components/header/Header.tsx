"use client"
import styles from "./header.module.css";
import Navigation from "../navigation/Navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
export default function Header() {
    const router = usePathname();
    return (
        <header className={styles.header}>
            {/* \\ с помощью библиотеке clsx задаём условие для добавления класса
            \\ если мы на главной странице, тогда к классу logo добавляется класс disabled
            \\ и наш логотип становится не кликабелен */}
            <Link href="/" className={clsx(
                styles.logo,
                { [styles.disabled]: router === "/" }
            )}>WEBSTUDIO</Link>
            <Navigation className="navigation"/>
        </header>
    )
}