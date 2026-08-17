interface PageProps {
    params : Promise<{ slug : string}>
}

export default async function ListaPost({params} : PageProps) {

    const { slug } = await params;

    return(
        <div className="mx-auto max-w-2xl px-4 py-10">
            <h1 className="text-3xl font-bold text-center"></h1>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
    )
}