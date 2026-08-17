import Link from "next/link";

export default function Nav() {
    return (
        <nav className="flex flex-wrap justify-center gap-5 text-sm font-medium text-slate-700">
            <Link href="/" className="transition hover:text-amber-700">Início</Link>
            <Link href="/sobre" className="transition hover:text-amber-700">Sobre</Link>
            <Link href="/contato" className="transition hover:text-amber-700">Contato</Link>
            <Link href="/blog" className="transition hover:text-amber-700">Blog</Link>
        </nav>
    )
}