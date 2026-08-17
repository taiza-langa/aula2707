import Nav from "./nav";

export default function Header() {
    return (
        <header className="w-full  bg-amber-200 text-slate-900 border-b-1 border-amber-300">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <div className="text-slate-800 text-lg font-semibold">Minha Marca</div>
                <Nav />
            </div>
        </header>
    )
}