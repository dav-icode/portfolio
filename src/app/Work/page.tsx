import { db } from "@/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronLeftIcon } from "lucide-react";
import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default async function WorkPage() {
  // Busca projetos do banco ordenados por destaque
  const projetos = await db.projeto.findMany({
    orderBy: [{ destaque: "desc" }, { ordem: "asc" }],
    include: {
      habilidades: true,
    },
  });

  // Conta estatísticas
  const totalProjetos = projetos.length;
  const projetosCompletos = projetos.filter(
    (p) => p.status === "concluido"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-900 text-white">
      {/* Botão Voltar */}
      <Link href="/" className="fixed top-4 left-4 z-[9999]">
        <Button
          className="p-3 
          bg-purple-600/80 backdrop-blur-sm hover:bg-purple-700
          text-white rounded-full
          transition-all duration-300
          hover:scale-110
          shadow-lg shadow-purple-500/50
          border border-purple-500/50"
        >
          <ChevronLeftIcon className="w-6 h-6" />
        </Button>
      </Link>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Meus{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                Projetos
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Cada projeto é uma história de desafios superados e soluções
              criativas
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-purple-400">
                {totalProjetos}
              </div>
              <div className="text-gray-400 mt-2">Projetos</div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-green-400">
                {projetosCompletos}
              </div>
              <div className="text-gray-400 mt-2">Concluídos</div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-blue-400">100%</div>
              <div className="text-gray-400 mt-2">Dedicação</div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-yellow-400">⭐</div>
              <div className="text-gray-400 mt-2">Qualidade</div>
            </div>
          </div>

          {/* Grid de Projetos */}
          <div className="space-y-12">
            {projetos.map((projeto) => {
              // Parse das tecnologias (JSON string)
              const tecnologias = projeto.tecnologias
                ? JSON.parse(projeto.tecnologias)
                : [];

              return (
                <div
                  key={projeto.id}
                  className="group relative bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-purple-500/20 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all duration-300"
                >
                  {/* Badge de Destaque */}
                  {projeto.destaque && (
                    <div className="absolute top-6 right-6 z-10 bg-yellow-500 text-black px-4 py-2 rounded-full text-sm font-bold">
                      ⭐ Destaque
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-8 p-8">
                    {/* Imagem do Projeto */}
                    <div className="relative h-64 md:h-full min-h-[300px] rounded-2xl overflow-hidden bg-gray-800">
                      {projeto.imagem ? (
                        <Image
                          src={projeto.imagem}
                          alt={projeto.nome}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-gray-500">
                          Sem imagem
                        </div>
                      )}
                    </div>

                    {/* Conteúdo */}
                    <div className="flex flex-col justify-between">
                      <div>
                        {/* Nome e Categoria */}
                        <div className="flex items-center gap-3 mb-4">
                          <h2 className="text-3xl font-bold">{projeto.nome}</h2>
                          {projeto.categoria && (
                            <span className="px-3 py-1 bg-purple-600/30 border border-purple-500/50 rounded-full text-sm">
                              {projeto.categoria}
                            </span>
                          )}
                        </div>

                        {/* Descrição Breve */}
                        {projeto.descricaoBreve && (
                          <p className="text-purple-400 mb-4 text-lg">
                            {projeto.descricaoBreve}
                          </p>
                        )}

                        {/* Descrição Completa */}
                        <p className="text-gray-300 mb-6 leading-relaxed">
                          {projeto.descricao}
                        </p>

                        {/* Tech Stack */}
                        <div className="mb-6">
                          <h3 className="text-sm font-semibold text-gray-400 mb-3">
                            🛠️ Tecnologias Usadas:
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {tecnologias.map((tech: string, index: number) => (
                              <span
                                key={index}
                                className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-lg text-sm hover:border-purple-500 transition-colors"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Habilidades Relacionadas */}
                        {projeto.habilidades.length > 0 && (
                          <div className="mb-6">
                            <h3 className="text-sm font-semibold text-gray-400 mb-3">
                              💪 Skills Aplicadas:
                            </h3>
                            <div className="flex flex-wrap gap-2">
                              {projeto.habilidades.slice(0, 5).map((hab) => (
                                <span
                                  key={hab.id}
                                  className="px-3 py-1 rounded-lg text-sm"
                                  style={{
                                    backgroundColor: `${hab.cor}20`,
                                    borderColor: `${hab.cor}50`,
                                    borderWidth: "1px",
                                  }}
                                >
                                  {hab.nome}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Status */}
                        <div className="flex items-center gap-2 mb-6">
                          <span className="text-sm text-gray-400">Status:</span>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              projeto.status === "concluido"
                                ? "bg-green-500/20 text-green-400 border border-green-500/50"
                                : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/50"
                            }`}
                          >
                            {projeto.status === "concluido"
                              ? "✓ Concluído"
                              : "⏳ Em Desenvolvimento"}
                          </span>
                        </div>
                      </div>

                      {/* Links */}
                      <div className="flex gap-4">
                        {projeto.linkGithub && (
                          <Link
                            href={projeto.linkGithub}
                            target="_blank"
                            className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                          >
                            <FaGithub className="w-5 h-5" />
                            <span>Código</span>
                          </Link>
                        )}
                        {projeto.linkDemo && (
                          <Link
                            href={projeto.linkDemo}
                            target="_blank"
                            className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
                          >
                            <FaExternalLinkAlt className="w-4 h-4" />
                            <span>Ver Projeto</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Final */}
          <div className="mt-20 text-center">
            <div className="inline-block bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-12">
              <h2 className="text-3xl font-bold mb-4">Gostou do que viu?</h2>
              <p className="text-gray-400 mb-8 max-w-md">
                Vamos transformar sua ideia em realidade digital juntos!
              </p>
              <Link href="/Contact">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg rounded-full">
                  Entre em Contato →
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
