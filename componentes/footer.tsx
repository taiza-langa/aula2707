import Link from "next/link"

export default function Footer() {
    return (
        <footer className="w-full bg-gradient-to-r from-amber-200 via-amber-100 to-white text-slate-900 border-t border-amber-300">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-8 text-center">
                <nav className="flex flex-wrap justify-center gap-5 text-sm font-medium text-slate-700">
                    <Link href="/" className="transition hover:text-amber-700">Início</Link>
                    <Link href="/sobre" className="transition hover:text-amber-700">Sobre</Link>
                    <Link href="/contato" className="transition hover:text-amber-700">Contato</Link>
                    <Link href="/blog" className="transition hover:text-amber-700">Blog</Link>
                </nav>
                <p className="text-xs text-slate-500">© 2026 Sua Marca. Todos os direitos reservados.</p>
            </div>
        </footer>
    )
}