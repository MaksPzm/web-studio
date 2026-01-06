"use client"
import Link from "next/link";
import styles from "@/components/navigation/navigation.module.css"
import clsx from "clsx";
import { usePathname } from "next/navigation";
interface NavigationComponentProps {
    className: string
}

export default function Navigation(props: NavigationComponentProps) {
    const { className } = props;
    const pathname = usePathname();
    return (
        <div className={`${className} ${styles.navigation}`}>
            <Link href="/" className={clsx(styles.navigation__link, { [styles.navigation__link_active]: pathname === "/" })}>Главная</Link>
            <Link href="/about" className={clsx(styles.navigation__link, { [styles.navigation__link_active]: pathname === "/about" })}>О компании</Link>
            <Link href="/contacts" className={clsx(styles.navigation__link, { [styles.navigation__link_active]: pathname === "/contacts" })}>Контакты</Link>
        </div>
    )
}