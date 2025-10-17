import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

const Header = () => {
  return (
    <Card className="relative rounded-none w-full border-none bg-transparent shadow-none">
      {/* Borda inferior com gradiente */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <CardContent className="flex flex-row items-center justify-between px-8 py-4">
        {/* Logo/Brand Section */}
        <Button
          variant="ghost"
          className="group relative px-4 py-2 text-white hover:bg-white/5 transition-all duration-300 overflow-hidden rounded-lg"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />

          <h1 className="relative font-bold text-xl tracking-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-blue-100 group-hover:to-white transition-all duration-300">
            Davi Franco
          </h1>
        </Button>

        {/* Navigation Menu */}
        <nav className="flex items-center gap-1" aria-label="Main navigation">
          {["Bio", "Work", "Expertise"].map((item) => (
            <Link href={`/${item}`} key={item}>
              <Button
                key={item}
                variant="ghost"
                className="group relative px-6 py-2 text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 rounded-lg"
              >
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-blue-400 to-cyan-400 group-hover:w-3/4 transition-all duration-300 rounded-full" />
                <span className="relative font-medium text-sm tracking-wide">
                  {item}
                </span>
              </Button>
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <Button
          className="group relative px-5 py-2 rounded-lg font-medium text-sm
                     bg-white/5 backdrop-blur-sm
                     border border-white/10
                     text-white
                     hover:bg-white/10 hover:border-blue-400/30
                     transition-all duration-300
                     shadow-lg hover:shadow-blue-500/20
                     overflow-hidden"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />

          <span className="relative flex items-center gap-2">
            Get in Touch
            <svg
              className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300"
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
      </CardContent>
    </Card>
  );
};

export default Header;
