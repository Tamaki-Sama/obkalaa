import Link from "next/link"
export default function Header() {
    return (
    <header>
        <h1><Link href='/'>obkalaa 1.0</Link></h1> <h3><Link href='/search'>search</Link> | <Link href='/user'>user</Link></h3>
    </header>
    )
}