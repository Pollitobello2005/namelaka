"use client";

import Link from "next/link";
import Image from "next/image";

interface MenuCategory {
  id: string;
  name: string;
  href: string;
  image: string;
  description: string;
  delay: number;
}

const menuCategories: MenuCategory[] = [
  {
    id: "bebidas",
    name: "Café & Bebidas",
    href: "/bebidas",
    image: "/cafe_drink_1769662634728.png",
    description: "Artesanal y refrescante",
    delay: 100,
  },
  {
    id: "pasteles",
    name: "Repostería",
    href: "/pasteles",
    image: "/brownie_cake_1769662956336.png",
    description: "Dulces momentos",
    delay: 200,
  },
  {
    id: "frapuchinos",
    name: "Frapuchinos",
    href: "/frapuchinos",
    image: "/afogato_drink_1769662686405.png",
    description: "Frío y cremoso",
    delay: 300,
  },
  {
    id: "fresas",
    name: "Antojitos",
    href: "/antojitos",
    image: "/red_velvet_cake_1769662968271.png",
    description: "Fresas y biónicos",
    delay: 400,
  },
  {
    id: "hotcakes",
    name: "Desayunos",
    href: "/desayunos",
    image: "/iced_latte_promo_1769659242042.png",
    description: "Hotcakes y crepas",
    delay: 500,
  },
  {
    id: "extras",
    name: "Complementos",
    href: "/extras",
    image: "/latte_namelaka_1769662647663.png",
    description: "Extras y personalizados",
    delay: 600,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafaf9] text-[#2d241f] selection:bg-[#CFA38A]/30">
      {/* Hero Section */}
      <section className="relative h-[30vh] sm:h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero_coffee_1769659112374.png"
            alt="Namelaka Coffee"
            fill
            className="object-cover scale-110 animate-float opacity-90"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#fafaf9]/20 to-[#fafaf9]" />
        </div>

        <div className="relative z-10 text-center px-4 animate-fade-in-up">
          <span className="inline-block px-2 sm:px-3 py-1 mb-3 sm:mb-4 text-[10px] sm:text-xs font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase bg-white/40 backdrop-blur-md rounded-full border border-white/50 text-[#8A6C5F]">
            Bienvenido a
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter mb-2 text-gradient">
            Namelaka
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-light text-[#6B5B50] tracking-wide">
            Experiencias dulces, momentos únicos
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative z-10 -mt-8 sm:-mt-12 px-4 sm:px-5 pb-12 sm:pb-20 max-w-2xl mx-auto">

        <div className="space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between mb-6 sm:mb-8 px-2 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">Nuestro Menú</h2>
            <div className="h-px flex-1 mx-3 sm:mx-4 bg-[#8A6C5F]/10" />
          </div>

          <div className="grid gap-3 sm:gap-4">
            {menuCategories.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className="group relative h-24 sm:h-32 md:h-40 overflow-hidden rounded-[1.5rem] sm:rounded-[2.5rem] glass transition-all duration-500 hover:shadow-2xl hover:shadow-[#8A6C5F]/10 active:scale-[0.98] animate-fade-in-up"
                style={{ animationDelay: `${category.delay + 300}ms` }}
              >
                <div className="absolute inset-0 z-0">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover opacity-30 grayscale-[20%] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#fafaf9] via-[#fafaf9]/90 to-transparent" />
                </div>

                <div className="relative z-10 flex h-full items-center justify-between p-4 sm:p-6 px-5 sm:px-8">
                  <div className="space-y-0.5 sm:space-y-1">
                    <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-[#3d3029]">
                      {category.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-light text-[#6B5B50] opacity-80">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 group-hover:translate-x-2 group-hover:bg-[#8A6C5F] group-hover:text-white group-hover:shadow-[#8A6C5F]/20">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 sm:mt-20 text-center animate-fade-in-up" style={{ animationDelay: "800ms" }}>
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#8A6C5F]/5 text-[#8A6C5F] text-xs sm:text-sm">
            <span className="w-2 h-2 rounded-full bg-[#8A6C5F] animate-pulse" />
            Abiertos hoy hasta las 10:00 PM
          </div>
          <p className="mt-6 sm:mt-8 text-[10px] sm:text-xs font-light text-[#6B5B50] uppercase tracking-widest opacity-60">
            &copy; {new Date().getFullYear()} Namelaka Café
          </p>
        </footer>
      </section>

      {/* Floating Action Button - Mobile Scroll up */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full glass shadow-2xl flex items-center justify-center text-[#8A6C5F] hover:scale-110 active:scale-90 transition-all duration-300 md:hidden"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
      </button>
    </main>
  );
}
