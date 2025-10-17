"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiTypescript,
  SiNodedotjs,
  SiNestjs,
  SiPython,
  SiPostgresql,
  SiPrisma,
  SiGithub,
  SiLinkedin,
} from "react-icons/si";
import { FaCode } from "react-icons/fa";
import Link from "next/link";
import { ChevronLeftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BioPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Link href="/">
        <Button
          className="absolute top-4 left-4 z-50 p-3  // ← ADICIONE z-50 aqui
      bg-white/10 backdrop-blur-md
      border border-white/20
      hover:bg-white/20
      text-white
      rounded-full
      transition-all duration-300
      hover:scale-110"
        >
          <ChevronLeftIcon className="w-6 h-6" />
        </Button>
      </Link>

      {/* Hero com Foto */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Foto */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity" />

              {/* Foto */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-purple-500/50">
                <Image
                  src="/davi.png.jpg"
                  alt="Davi Franco"
                  fill
                  sizes="(max-width: 768px) 288px, 384px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* Texto Bio */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold">
              Sobre{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                Mim
              </span>
            </h1>

            <div className="space-y-4 text-gray-300 text-md leading-relaxed">
              <p>
                Olá! Sou <strong className="text-white">Davi Franco</strong>,
                desenvolvedor Full-Stack apaixonado por criar experiências
                digitais que fazem a diferença.
              </p>

              <p>
                Minha jornada na programação começou aos{" "}
                <strong className="text-purple-400">15 anos</strong>, quando
                descobri o poder de transformar linhas de código em soluções
                reais. Desde então, venho aprimorando minhas habilidades e
                explorando novas tecnologias.
              </p>

              <p>
                Hoje, aos <strong className="text-purple-400">18 anos</strong>,
                trabalho com tecnologias modernas como{" "}
                <strong className="text-blue-400">
                  React, Next.js, Node.js
                </strong>{" "}
                e muito mais. Meu foco está em construir aplicações{" "}
                <strong className="text-white">robustas, escaláveis</strong> e
                com uma experiência de usuário excepcional.
              </p>

              <p>
                Acredito que{" "}
                <strong className="text-purple-400">bom código</strong> é aquele
                que não só funciona, mas que também é{" "}
                <strong className="text-white">
                  limpo, manutenível e elegante
                </strong>
                .
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-5 items-center">
              <Link
                href="https://github.com/dav-icode"
                target="_blank"
                className="p-3 bg-gray-800 rounded-full hover:bg-purple-600 transition-colors"
              >
                <SiGithub className="w-6 h-6" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/davi-franco-cosinha-731496340/"
                target="_blank"
                className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors"
              >
                <SiLinkedin className="w-6 h-6" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Seção de Stack Estilo Código */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Card com código */}
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur-xl opacity-25 group-hover:opacity-40 transition-opacity" />

              {/* Card */}
              <div className="relative bg-gradient-to-br from-gray-900 to-black border border-purple-500/30 rounded-3xl p-8 md:p-12">
                {/* Header do "código" */}
                <div className="flex items-center gap-2 mb-8">
                  <FaCode className="text-purple-400 text-2xl" />
                  <span className="text-gray-400 font-mono text-sm">
                    developer.config.ts
                  </span>
                </div>

                {/* Código estilizado */}
                <div className="font-mono text-sm md:text-base space-y-4">
                  <div className="text-purple-400">
                    <span className="text-blue-400">const</span>
                    <span className="text-yellow-400"> daviFranco</span>
                    <span className="text-white"> = {"{"}</span>
                  </div>

                  <div className="pl-6 space-y-3">
                    <div>
                      <span className="text-emerald-400">role</span>
                      <span className="text-white">: </span>
                      <span className="text-orange-400">{`"Full-Stack Developer & UX Architect"`}</span>
                      <span className="text-white">,</span>
                    </div>

                    <div>
                      <span className="text-emerald-400">mission</span>
                      <span className="text-white">: </span>
                      <span className="text-orange-400">{`"Transformar ideias em realidade digital"`}</span>
                      <span className="text-white">,</span>
                    </div>

                    <div>
                      <span className="text-emerald-400">stack</span>
                      <span className="text-white">: [</span>
                      <div className="pl-6 py-2 space-y-1">
                        <div className="text-orange-400">{`"React", "Next.js", "Angular",`}</div>
                        <div className="text-orange-400">{`"TypeScript", "Node.js", "Nest.js",`}</div>
                        <div className="text-orange-400">{`"Python", "Prisma", "PostgreSQL"`}</div>
                      </div>
                      <span className="text-white">],</span>
                    </div>

                    <div>
                      <span className="text-emerald-400">quality</span>
                      <span className="text-white">: </span>
                      <span className="text-orange-400">{`"Excepcional"`}</span>
                      <span className="text-white">,</span>
                    </div>

                    <div>
                      <span className="text-emerald-400">delivery</span>
                      <span className="text-white">: </span>
                      <span className="text-orange-400">{`"No prazo, sempre"`}</span>
                      <span className="text-white">,</span>
                    </div>

                    <div>
                      <span className="text-emerald-400">learning</span>
                      <span className="text-white">: </span>
                      <span className="text-orange-400">{`"Constante"`}</span>
                    </div>
                  </div>

                  <div className="text-white">{"}"}</div>
                </div>

                {/* Ícones das tecnologias */}
                <div className="mt-12 pt-8 border-t border-gray-800">
                  <p className="text-gray-400 text-sm mb-6 text-center">
                    Tecnologias que domino:
                  </p>
                  <div className="grid grid-cols-5 md:grid-cols-9 gap-6 justify-items-center">
                    <SiReact
                      className="w-10 h-10 text-[#61DAFB] hover:scale-110 transition-transform"
                      title="React"
                    />
                    <SiNextdotjs
                      className="w-10 h-10 text-white hover:scale-110 transition-transform"
                      title="Next.js"
                    />
                    <SiAngular
                      className="w-10 h-10 text-[#DD0031] hover:scale-110 transition-transform"
                      title="Angular"
                    />
                    <SiTypescript
                      className="w-10 h-10 text-[#3178C6] hover:scale-110 transition-transform"
                      title="TypeScript"
                    />
                    <SiNodedotjs
                      className="w-10 h-10 text-[#339933] hover:scale-110 transition-transform"
                      title="Node.js"
                    />
                    <SiNestjs
                      className="w-10 h-10 text-[#E0234E] hover:scale-110 transition-transform"
                      title="Nest.js"
                    />
                    <SiPython
                      className="w-10 h-10 text-[#3776AB] hover:scale-110 transition-transform"
                      title="Python"
                    />
                    <SiPostgresql
                      className="w-10 h-10 text-[#4169E1] hover:scale-110 transition-transform"
                      title="PostgreSQL"
                    />
                    <SiPrisma
                      className="w-10 h-10 text-white hover:scale-110 transition-transform"
                      title="Prisma"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
