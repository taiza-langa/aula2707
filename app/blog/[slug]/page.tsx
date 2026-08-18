import { getPostBySlug } from "@/lib/service/postService";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function ListaPost({ params }: PageProps) {
    const post = await getPostBySlug((await params).slug);

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-800">
            <article className="mx-auto max-w-3xl">
                
                {/* Cabeçalho */}
                <header className="mb-10 text-center">
                    <span className="inline-block text-sm font-medium uppercase tracking-wider text-amber-600">
                        Publicação
                    </span>

                    <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        {post?.titulo}
                    </h1>
                </header>

                {/* Conteúdo */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                    <p className="whitespace-pre-line text-base leading-8 text-slate-600">
                        {post?.conteudo}
                    </p>
                </div>
            </article>
        </main>
    );
}