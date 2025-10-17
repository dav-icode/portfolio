import { db } from "@/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

export default async function ExpertisePage() {
  // Busca habilidades do banco agrupadas por categoria
  const habilidades = await db.habilidade.findMany({
    orderBy: [{ categoria: "asc" }, { ordem: "asc" }],
  });

  // Agrupa por categoria
  const categorias = habilidades.reduce((acc, hab) => {
    if (!acc[hab.categoria]) {
      acc[hab.categoria] = [];
    }
    acc[hab.categoria].push(hab);
    return acc;
  }, {} as Record<string, typeof habilidades>);

  // Calcula média de nível por categoria
  const getMediaCategoria = (skills: typeof habilidades) => {
    const soma = skills.reduce((acc, s) => acc + s.nivel, 0);
    return (soma / skills.length).toFixed(1);
  };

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
              Minhas{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                Habilidades
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Tecnologias que domino e uso para criar soluções incríveis
            </p>
          </div>

          {/* Code Philosophy */}
          <div className="mb-20 bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8 md:p-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              Filosofia de Código
            </h2>
            <div className="grid md:grid-cols-2 gap-4 text-gray-300">
              <div className="flex items-start gap-3">
                <span className="text-green-400 text-xl">✓</span>
                <span>
                  <strong className="text-white">Clean code</strong> é melhor
                  que <strong className="text-white">clever code</strong>
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400 text-xl">✓</span>
                <span>
                  <strong className="text-white">User experience</strong> em
                  primeiro lugar
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400 text-xl">✓</span>
                <span>
                  Código é{" "}
                  <strong className="text-white">lido mais vezes</strong> do que
                  escrito
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400 text-xl">✓</span>
                <span>
                  <strong className="text-white">Testar</strong> antes de
                  deployar
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400 text-xl">✓</span>
                <span>
                  <strong className="text-white">Feito</strong> é melhor que
                  perfeito
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400 text-xl">✓</span>
                <span>
                  Sempre <strong className="text-white">aprendendo</strong> algo
                  novo
                </span>
              </div>
            </div>
          </div>

          {/* Skills por Categoria */}
          <div className="space-y-12">
            {Object.entries(categorias).map(([categoria, skills]) => {
              const media = getMediaCategoria(skills);

              return (
                <div
                  key={categoria}
                  className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 md:p-12"
                >
                  {/* Header da Categoria */}
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                      <span className="text-4xl">
                        {categoria === "Frontend" && ""}
                        {categoria === "Backend" && ""}
                        {categoria === "Database" && ""}
                        {categoria === "DevOps" && ""}
                      </span>
                      {categoria}
                    </h2>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-purple-400">
                        {media}
                      </div>
                      <div className="text-sm text-gray-400">Nível Médio</div>
                    </div>
                  </div>

                  {/* Grid de Skills */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {skills.map((skill) => (
                      <div
                        key={skill.id}
                        className="group relative bg-black/30 border border-gray-800 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-xl font-semibold">
                            {skill.nome}
                          </h3>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <div
                                key={i}
                                className={`w-3 h-3 rounded-full ${
                                  i < skill.nivel
                                    ? "bg-purple-500"
                                    : "bg-gray-700"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Barra de Progresso */}
                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-full transition-all duration-1000 group-hover:w-full"
                            style={{ width: `${(skill.nivel / 5) * 100}%` }}
                          />
                        </div>

                        {/* Level Text */}
                        <div className="mt-3 text-sm text-gray-400">
                          {skill.nivel === 5 && " Expert - Domínio completo"}
                          {skill.nivel === 4 && " Avançado - Uso diariamente"}
                          {skill.nivel === 3 &&
                            " Intermediário - Confortável"}
                          {skill.nivel === 2 && " Básico - Ainda aprendendo"}
                          {skill.nivel === 1 &&
                            " Iniciante - Conhecimento inicial"}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Seção "Atualmente Estudando" */}
          <div className="mt-20 bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <span></span>
              Atualmente Estudando
            </h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">Docker & Kubernetes</span>
                  <span className="text-purple-400">85%</span>
                </div>
                <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-full"
                    style={{ width: "85%" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">AWS Solutions Architect</span>
                  <span className="text-purple-400">40%</span>
                </div>
                <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-full"
                    style={{ width: "40%" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">GraphQL + Apollo</span>
                  <span className="text-gray-400">Na fila </span>
                </div>
                <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gray-700 rounded-full"
                    style={{ width: "10%" }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* CTA Final */}
          <div className="mt-20 text-center">
            <p className="text-xl text-gray-400 mb-8">
              Quer saber mais sobre minhas habilidades?
            </p>
            <Link href="/Contact">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg rounded-full">
                Vamos Conversar 
                <ChevronRightIcon size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
