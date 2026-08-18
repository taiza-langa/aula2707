import Link from "next/link";

const links = [
    { href: "/", label: "Início" },
    { href: "/sobre", label: "Sobre" },
    { href: "/contato", label: "Contato" },
    { href: "/blog", label: "Blog" },
];

export default function Nav() {
    return (
        <nav className="flex flex-wrap justify-center gap-5 text-sm font-medium text-slate-700">
            {links.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className="transition hover:text-amber-700"
                >
                    {link.label}
                </Link>
            ))}
        </nav>
    );
}