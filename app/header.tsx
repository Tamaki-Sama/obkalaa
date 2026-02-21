import Link from "next/link"
export default function Header() {
    return (
    <header>
        <h1><Link href='/' className="hover:opacity-80 transition-opacity">obkalaa 3.5</Link></h1>
        <nav>
            <h3 className="flex gap-4 flex-wrap">
                <Link href='/search' className="hover:opacity-80 transition-opacity">search</Link>
                <span>|</span>
                <Link href='/user' className="hover:opacity-80 transition-opacity">user</Link>
            </h3>
        </nav>
    </header>
    )
}