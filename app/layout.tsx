import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/componentes/footer";
import Header from "@/componentes/header";
import Nav from "@/componentes/nav";

export const metadata: Metadata = {
  title: "Exercício 04",
  description: "Testando o APP ROUTER",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html>
      <body className="min-h-full flex flex-col bg-amber-100">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
