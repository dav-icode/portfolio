import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

interface ProjectProps {
  projects: Array<{
    id: string;
    nome: string;
    descricao: string | null;
    imagem: string | null;
  }>;
}

const Project = ({ projects }: ProjectProps) => {
  return (
    <section className="w-full py-16 px-8 ">
      {/* Header da seção */}
      <div className="max-w-7xl mx-auto mb-12">
        <h2 className="text-4xl font-bold text-white mb-3 bg-gradient-to-r from-white to-gray-400 bg-clip-text">
          Featured Projects
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
      </div>

      {/* Grid de projetos */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="group relative overflow-hidden border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20"
          >
            <CardContent className="p-0">
              {/* Imagem do projeto */}
              <div className="relative w-full h-48 bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                {project.imagem ? (
                  <h1>imagem</h1>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg
                      className="w-16 h-16 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                )}

                {/* Overlay com gradiente */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Conteúdo do card */}
              <div className="p-6">
                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                    {project.nome}
                  </CardTitle>
                  <CardDescription className="text-gray-400 text-sm mt-2 line-clamp-2">
                    {project.descricao || "Projeto incrível em desenvolvimento"}
                  </CardDescription>
                </CardHeader>

                <CardFooter className="p-0 flex gap-3">
                  <Button className="flex-1 bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all duration-300 group/btn">
                    <span className="flex items-center gap-2">
                      View Project
                      <svg
                        className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </span>
                  </Button>

                  <Button
                    variant="ghost"
                    className="aspect-square p-0 w-10 h-10 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    title="Ver detalhes"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </Button>
                </CardFooter>
              </div>
            </CardContent>

            {/* Borda animada no hover */}
            <div className="absolute inset-0 rounded-lg border-2 border-blue-500/0 group-hover:border-blue-500/30 transition-all duration-500 pointer-events-none" />
          </Card>
        ))}
      </div>

      {/* Mensagem se não houver projetos */}
      {projects.length === 0 && (
        <div className="max-w-7xl mx-auto text-center py-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">
            Nenhum projeto ainda
          </h3>
          <p className="text-gray-400">Projetos incríveis estão a caminho!</p>
        </div>
      )}
    </section>
  );
};

export default Project;
