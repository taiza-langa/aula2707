import Link from "next/link";

export default function Blog() {
    return (
        <div className="min-h-screen bg-amber-100 text-slate-800 flex items-center justify-center px-4 py-10">
            <section className="text-center space-y-5">
                <h1 className="text-3xl font-semibold">Blog</h1>
                <div className="space-y-4 text-left">
                    <div className="rounded-2xl bg-white/90 p-4 border border-amber-200">
                        <h2 className="text-1xl font-semibold">Post 1 - Tudo sobre Node JS</h2>
                        <Link href={`/blog/${1}`} className="mt-2 inline-block text-amber-700 hover:underline">
                            Ler publicação 1
                        </Link>
                    </div>
                    <div className="rounded-2xl bg-white/90 p-4 border border-amber-200">
                        <h2 className="text-1xl font-semibold">Post 2 - Tudo sobre Next JS</h2>
                        <Link href={`/blog/${2}`} className="mt-2 inline-block text-amber-700 hover:underline">
                            Ler publicação 2
                        </Link>
                    </div>
                    <div className="rounded-2xl bg-white/90 p-4 border border-amber-200">
                        <h2 className="text-1xl font-semibold">Post 3 - Tudo sobre CSS</h2>
                        <Link href={`/blog/${3}`} className="mt-2 inline-block text-amber-700 hover:underline">
                            Ler publicação 3
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}