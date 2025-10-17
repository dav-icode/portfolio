// prisma/seed.ts
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Como o banco já foi resetado, não precisa limpar
  // Mas se quiser executar o seed sozinho (npx prisma db seed),
  // precisamos limpar na ordem correta (filhos antes dos pais)

  console.log("🌱 Iniciando seed...");

  // Criar perfil pessoal
  const davi = await prisma.davi.create({
    data: {
      nome: "Davi",
      idade: 18,
      titulo: "Desenvolvedor Full Stack",
      bio: "Apaixonado por tecnologia e sempre em busca de novos desafios. Especializado em React, Next.js e Node.js.",
      imagem: "/davi.png.jpg",
      email: "seu-email@example.com",
      github: "https://github.com/dav-icode",
      linkedin: "https://www.linkedin.com/in/davi-franco-cosinha-731496340/",
      whatsapp: "(55)11997938739",
      localizacao: "São Paulo, Brasil",
      cv: "/cv/davi-cv.pdf",
    },
  });
  console.log("✓ Perfil criado");

  // Criar habilidades
  const habilidades = await Promise.all([
    prisma.habilidade.create({
      data: {
        nome: "React",
        categoria: "Frontend",
        nivel: 5,
        icone: "FaReact",
        cor: "#61DAFB",
        ordem: 1,
      },
    }),
    prisma.habilidade.create({
      data: {
        nome: "Next.js",
        categoria: "Frontend",
        nivel: 4,
        icone: "SiNextdotjs",
        cor: "#000000",
        ordem: 2,
      },
    }),
    prisma.habilidade.create({
      data: {
        nome: "Angular",
        categoria: "Frontend",
        nivel: 4,
        icone: "SiAngular",
        cor: "#DD0031",
        ordem: 3,
      },
    }),
    prisma.habilidade.create({
      data: {
        nome: "TypeScript",
        categoria: "Frontend",
        nivel: 4,
        icone: "SiTypescript",
        cor: "#3178C6",
        ordem: 4,
      },
    }),
    prisma.habilidade.create({
      data: {
        nome: "Node.js",
        categoria: "Backend",
        nivel: 4,
        icone: "FaNodeJs",
        cor: "#339933",
        ordem: 5,
      },
    }),
    prisma.habilidade.create({
      data: {
        nome: "Nest.js",
        categoria: "Backend",
        nivel: 4,
        icone: "SiNestjs",
        cor: "#E0234E",
        ordem: 6,
      },
    }),
    prisma.habilidade.create({
      data: {
        nome: "Python",
        categoria: "Backend",
        nivel: 4,
        icone: "SiPython",
        cor: "#3776AB",
        ordem: 7,
      },
    }),
    prisma.habilidade.create({
      data: {
        nome: "API REST",
        categoria: "Backend",
        nivel: 4,
        icone: "SiPostman",
        cor: "#FF6C37",
        ordem: 8,
      },
    }),
    prisma.habilidade.create({
      data: {
        nome: "Prisma",
        categoria: "Backend",
        nivel: 3,
        icone: "SiPrisma",
        cor: "#2D3748",
        ordem: 9,
      },
    }),
    prisma.habilidade.create({
      data: {
        nome: "PostgreSQL",
        categoria: "Database",
        nivel: 3,
        icone: "SiPostgresql",
        cor: "#4169E1",
        ordem: 10,
      },
    }),
    prisma.habilidade.create({
      data: {
        nome: "SQLite",
        categoria: "Database",
        nivel: 3,
        icone: "SiSqlite",
        cor: "#003B57",
        ordem: 11,
      },
    }),
  ]);
  console.log(`✓ ${habilidades.length} habilidades criadas`);

  // Criar projetos
  const projeto1 = await prisma.projeto.create({
    data: {
      nome: "Portfolio Pessoal",
      descricao:
        "Portfolio desenvolvido com Next.js 14, TypeScript, Prisma e SQLite. Design moderno e responsivo com Tailwind CSS.",
      descricaoBreve:
        "Meu portfolio pessoal desenvolvido com as tecnologias mais modernas",
      imagem: "/images/projects/portfolio.png",
      imagens: JSON.stringify([
        "/images/projects/portfolio-1.png",
        "/images/projects/portfolio-2.png",
      ]),
      linkDemo: "https://seu-portfolio.vercel.app",
      linkGithub: "https://github.com/seu-usuario/portfolio",
      tecnologias: JSON.stringify([
        "Next.js",
        "TypeScript",
        "Prisma",
        "SQLite",
        "Tailwind CSS",
      ]),
      destaque: true,
      categoria: "Web",
      status: "em_desenvolvimento",
      ordem: 1,
      habilidades: {
        connect: [
          { id: habilidades[0].id }, // React
          { id: habilidades[1].id }, // Next.js
          { id: habilidades[3].id }, // TypeScript
          { id: habilidades[8].id }, // Prisma
          { id: habilidades[10].id }, // SQLite
        ],
      },
    },
  });

  const projeto2 = await prisma.projeto.create({
    data: {
      nome: "E-commerce App",
      descricao:
        "Aplicação de e-commerce completa com carrinho de compras, pagamento integrado e painel administrativo.",
      descricaoBreve: "Loja virtual com sistema de pagamento integrado",
      imagem: "/images/projects/ecommerce.png",
      linkDemo: "https://ecommerce-demo.vercel.app",
      linkGithub: "https://github.com/seu-usuario/ecommerce",
      tecnologias: JSON.stringify([
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Stripe",
      ]),
      destaque: true,
      categoria: "Web",
      status: "concluido",
      ordem: 2,
      habilidades: {
        connect: [
          { id: habilidades[0].id }, // React
          { id: habilidades[4].id }, // Node.js
          { id: habilidades[3].id }, // TypeScript
        ],
      },
    },
  });

  const projeto3 = await prisma.projeto.create({
    data: {
      nome: "Task Manager API",
      descricao:
        "API RESTful para gerenciamento de tarefas com autenticação JWT e documentação Swagger.",
      descricaoBreve: "API para gerenciamento de tarefas",
      imagem: "/images/projects/api.png",
      linkGithub: "https://github.com/seu-usuario/task-api",
      tecnologias: JSON.stringify([
        "Node.js",
        "Express",
        "PostgreSQL",
        "JWT",
        "Swagger",
      ]),
      destaque: false,
      categoria: "Backend",
      status: "concluido",
      ordem: 3,
      habilidades: {
        connect: [
          { id: habilidades[4].id }, // Node.js
          { id: habilidades[9].id }, // PostgreSQL
          { id: habilidades[7].id }, // API REST
        ],
      },
    },
  });
  console.log("✓ 3 projetos criados");

  // Criar experiências
  const experiencia = await prisma.experiencia.create({
    data: {
      cargo: "Desenvolvedor Full Stack",
      empresa: "Empresa XYZ",
      descricao: "Desenvolvimento de aplicações web utilizando React e Node.js",
      dataInicio: new Date("2023-01-01"),
      atual: true,
      tecnologias: JSON.stringify(["React", "Node.js", "PostgreSQL"]),
      ordem: 1,
    },
  });
  console.log("✓ Experiência criada");

  // Criar formação
  const formacao = await prisma.formacao.create({
    data: {
      curso: "Análise e Desenvolvimento de Sistemas",
      instituicao: "Universidade ABC",
      descricao:
        "Graduação em tecnologia focada em desenvolvimento de software",
      dataInicio: new Date("2020-01-01"),
      dataFim: new Date("2023-12-01"),
      concluido: true,
      ordem: 1,
    },
  });
  console.log("✓ Formação criada");

  console.log("\n✅ Seed executado com sucesso!");
  console.log(`
📊 Resumo:
  - 1 perfil
  - ${habilidades.length} habilidades
  - 3 projetos
  - 1 experiência
  - 1 formação
  `);
}

main()
  .catch((e) => {
    console.error("❌ Erro ao executar seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
