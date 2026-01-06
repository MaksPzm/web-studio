import Link from "next/link";

export default function Custom404() {
    return (
        <div>
            <h1>К сожалению, такой страницы не существует</h1>
            <div>
                "Вы можете перейти на "
                <Link href="/">главную страницу</Link>
            </div>
        </div>    
    )
}