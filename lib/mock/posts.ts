import { Post } from "@/types/post";

export const POST_MOCK: Post[] = [
    {
        id: 1,
        slug: "post1",
        titulo: "Por que usar Node.js no desenvolvimento Backend?",
        resumo:
            "Entenda como o Node.js permite executar JavaScript no servidor e por que ele se tornou uma das principais tecnologias para desenvolvimento de aplicações web.",
        conteudo: `O Node.js é um ambiente de execução JavaScript baseado no motor V8 do Google Chrome. Diferentemente do JavaScript tradicionalmente executado no navegador, o Node.js permite utilizar a linguagem no lado do servidor.

Uma das principais características do Node.js é seu modelo de execução assíncrono e orientado a eventos. Isso permite lidar com várias operações de entrada e saída de forma eficiente, sendo uma ótima opção para aplicações que precisam trabalhar com muitas requisições simultâneas.

Outro ponto importante é o NPM (Node Package Manager), que disponibiliza milhares de bibliotecas e ferramentas que podem ser utilizadas para acelerar o desenvolvimento.

Com Node.js, é possível criar APIs REST, sistemas em tempo real, aplicações web, microsserviços e diversos outros tipos de aplicações.

Por sua flexibilidade e pelo amplo ecossistema disponível, Node.js se tornou uma tecnologia bastante utilizada no desenvolvimento de aplicações modernas.` 
    },
    {
        id: 2,
        slug: "post2",
        titulo: "Introdução ao Next.js: criando aplicações modernas com React",
        resumo:
            "Descubra como o Next.js amplia o React com recursos como roteamento, renderização no servidor, geração de páginas estáticas e otimização de aplicações web.",
        conteudo: `O Next.js é um framework baseado em React desenvolvido pela Vercel para facilitar a criação de aplicações web modernas, performáticas e escaláveis.

Enquanto o React fornece principalmente recursos para construção de interfaces, o Next.js adiciona diversas funcionalidades importantes, como sistema de rotas, renderização no servidor, geração estática de páginas e otimização automática.

Uma das principais características das versões atuais do Next.js é o App Router, que utiliza a estrutura de diretórios para organizar as páginas e componentes da aplicação.

O framework também possui recursos como Server Components, layouts, carregamento de dados no servidor e otimização de imagens.

Essas funcionalidades tornam o Next.js uma alternativa muito interessante para projetos que precisam de uma estrutura mais completa sem abrir mão da flexibilidade do React.` 
    },
    {
        id: 3,
        slug: "post3",
        titulo: "Tailwind CSS: uma nova abordagem para estilizar interfaces",
        resumo:
            "Conheça o conceito utility-first do Tailwind CSS e entenda como suas classes utilitárias podem tornar o desenvolvimento de interfaces mais rápido e consistente.",
        conteudo: `O Tailwind CSS é um framework de estilização baseado no conceito utility-first. Em vez de criar classes CSS personalizadas para cada componente, o desenvolvedor utiliza pequenas classes utilitárias diretamente na estrutura da interface.

Classes como flex, grid, p-4, text-lg, rounded-xl e bg-slate-100 permitem construir interfaces completas sem precisar escrever grandes quantidades de CSS.

Uma das principais vantagens dessa abordagem é a velocidade de desenvolvimento. Como as classes já estão disponíveis, é possível criar e ajustar componentes rapidamente.

O Tailwind também facilita a criação de interfaces responsivas por meio de breakpoints como sm, md, lg e xl.

Quando utilizado com React ou Next.js, o Tailwind CSS permite criar componentes reutilizáveis, consistentes e responsivos de maneira bastante prática.

Por isso, ele se tornou uma opção popular para projetos modernos de desenvolvimento web.` 
    }
];