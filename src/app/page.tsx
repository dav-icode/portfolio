import Header from "@/components/Header";
import Presentation from "@/components/Presentation";
import Project from "@/components/Projects";
import { db } from "@/db";

export default async function Home() {
  const projetos = await db.projeto.findMany({
    select: {
      id: true,
      nome: true,
      descricao: true,
      imagem: true,
    },
  });

  console.log(projetos);

  return (
    <main className="w-full min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-900 overflow-y-auto">
      <Header />
      <Presentation />
      <Project projects={projetos} />
    </main>
  );
}
