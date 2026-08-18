import Link from "next/link";
import { getPost } from "@/lib/service/postService";

export default async function Blog() {
    const return_posts = await getPost();

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-800">
            <section className="mx-auto max-w-5xl">

                {/* Cabeçalho */}
                <div className="mb-10">
                    <p className="mb-2 text-sm font-medium uppercase tracking-wider text-amber-600">
                        Publicações
                    </p>

                    <h1 className="text-4xl font-bold tracking-tight text-slate-900">
                        Blog
                    </h1>

                    <p className="mt-2 max-w-2xl text-slate-500">
                        Confira nossas últimas publicações e conteúdos.
                    </p>
                </div>

                {/* Posts */}
                <div className="grid gap-6 md:grid-cols-2">
                    {return_posts.map((post) => (
                        <article
                            key={post.id}
                            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex h-full flex-col">
                                <span className="mb-3 text-xs font-medium uppercase tracking-wide text-amber-600">
                                    Post #{post.id}
                                </span>

                                <h2 className="text-xl font-semibold leading-snug text-slate-900">
                                    {post.titulo}
                                </h2>

                                <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
                                    {post.resumo}
                                </p>

                                <Link
                                    href={`/blog/${post.slug}`}
                                    className="mt-6 inline-flex items-center text-sm font-semibold text-amber-700 transition-colors hover:text-amber-800"
                                >
                                    Ler publicação
                                    <span className="ml-1 transition-transform group-hover:translate-x-1">
                                        →
                                    </span>
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}