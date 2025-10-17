import Link from "next/link";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

const Presentation = () => {
  return (
    <Card className="relative w-full rounded-none border-none bg-transparent h-[485px] overflow-hidden">
      {/* Linhas diagonais animadas de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[15%] w-[2px] h-96 bg-gradient-to-b from-transparent via-blue-500/40 to-transparent rotate-12 animate-[slideDown_6s_ease-in-out_infinite]" />
        <div className="absolute top-32 right-[20%] w-[2px] h-80 bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent -rotate-12 animate-[slideDown_7s_ease-in-out_infinite_1s]" />
        <div className="absolute bottom-20 left-[60%] w-[2px] h-72 bg-gradient-to-b from-transparent via-purple-500/25 to-transparent rotate-6 animate-[slideDown_8s_ease-in-out_infinite_2s]" />
      </div>

      <CardContent className="relative flex flex-col items-center justify-between h-full py-10 z-10">
        <header className="flex flex-col items-center gap-6 animate-[fadeInUp_0.8s_ease-out]">
          <div className="flex flex-col items-center gap-2">
            <h1 className="font-bold text-5xl md:text-6xl text-white tracking-tight leading-tight transition-all duration-300 hover:tracking-wide">
              Full-Stack Engineer &
            </h1>

            <h2
              className="font-bold text-5xl md:text-6xl bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent tracking-tight leading-tight transition-all duration-300 hover:tracking-wide"
              style={{
                filter:
                  "drop-shadow(0 0 20px rgba(59, 130, 246, 0.4)) drop-shadow(0 0 40px rgba(59, 130, 246, 0.2))",
              }}
            >
              UX Architect
            </h2>
          </div>

          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />

          <p className="max-w-2xl px-8 text-center text-gray-400 text-base leading-relaxed tracking-wide">
            I build robust and scalable web applications with a strong focus on
            user-centric design and performance.
          </p>
        </header>

        <nav
          className="flex items-center justify-center gap-4 animate-[fadeInUp_0.8s_ease-out_0.3s] opacity-0 [animation-fill-mode:forwards]"
          aria-label="Primary navigation"
        >
          <Link href={"/Work"}>
            <Button
              className="group relative px-8 py-6 rounded-xl font-medium text-base
                       bg-white/5 backdrop-blur-md
                       border border-white/10
                       text-white
                       hover:bg-white/10 hover:border-white/20
                       transition-all duration-500 ease-out
                       shadow-[0_8px_32px_rgba(0,0,0,0.3)]
                       hover:shadow-[0_8px_32px_rgba(59,130,246,0.2)]
                       hover:scale-105 hover:-translate-y-1
                       active:scale-100 active:translate-y-0
                       overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />

              <span className="relative flex items-center gap-2">
                Explore My Work
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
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
          </Link>
          <Link href={"/Contact"}>
            <Button
              className="group relative px-8 py-6 rounded-xl font-medium text-base
                       bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-blue-600/20 backdrop-blur-md
                       border border-blue-400/30
                       text-white
                       hover:from-blue-600/30 hover:via-purple-600/30 hover:to-blue-600/30
                       hover:border-blue-400/50
                       transition-all duration-500 ease-out
                       shadow-[0_8px_32px_rgba(0,0,0,0.3)]
                       hover:shadow-[0_8px_32px_rgba(59,130,246,0.3)]
                       hover:scale-105 hover:-translate-y-1
                       active:scale-100 active:translate-y-0
                       overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />

              <span className="relative flex items-center gap-2">
                Contact Me
                <svg
                  className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </span>
            </Button>
          </Link>
        </nav>
      </CardContent>
    </Card>
  );
};

export default Presentation;
