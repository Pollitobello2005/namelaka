"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

const products: Product[] = [
    // Fresas con Crema
    {
        id: "fresas-chicas",
        name: "Fresas con Crema Chicas",
        description: "Copa pequeña de fresas frescas con crema",
        price: 85,
        image: "/fresas_con_crema_sizes_mix_1770154006752.png",
        category: "fresas",
    },
    {
        id: "fresas-medianas",
        name: "Fresas con Crema Medianas",
        description: "Copa mediana de fresas frescas con crema",
        price: 95,
        image: "/fresas_con_crema_sizes_mix_1770154006752.png",
        category: "fresas",
    },
    {
        id: "fresas-grandes",
        name: "Fresas con Crema Grandes",
        description: "Copa grande de fresas frescas con crema",
        price: 110,
        image: "/fresas_con_crema_sizes_mix_1770154006752.png",
        category: "fresas",
    },
    {
        id: "fresas-jumbo",
        name: "Fresas Jumbo para Compartir",
        description: "Porción jumbo de fresas con crema para compartir",
        price: 150,
        image: "/fresas_con_crema_sizes_mix_1770154006752.png",
        category: "fresas",
    },
    // Biónicos
    {
        id: "bionico-clasico",
        name: "Biónico",
        description: "Mezcla de frutas de temporada con crema y granola",
        price: 70,
        image: "/bionico_frutos_rojos_mix_1770154025337.png",
        category: "bionico",
    },
    {
        id: "bionico-frutos-rojos",
        name: "Biónico de Frutos Rojos",
        description: "Solo berries (fresa, zarzamora, frambuesa) con crema",
        price: 90,
        image: "/bionico_frutos_rojos_mix_1770154025337.png",
        category: "bionico",
    },
];

const categories = [
    { id: "all", name: "Todos" },
    { id: "bionico", name: "Biónicos" },
    { id: "fresas", name: "Fresas" },
];

export default function AntojitosPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const filteredProducts =
        activeCategory === "all"
            ? products
            : products.filter((product) => product.category === activeCategory);

    return (
        <main className="min-h-screen bg-[#fafaf9]">
            {/* Back Button */}
            <Link
                href="/"
                className="fixed top-6 left-6 z-50 h-12 w-12 rounded-full glass flex items-center justify-center text-[#8A6C5F] shadow-xl hover:scale-110 active:scale-95 transition-all"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
            </Link>

            {/* Hero Section */}
            <section className="relative h-[35vh] sm:h-[40vh] md:h-[50vh] overflow-hidden">
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(135deg, #6B5B50 0%, #8A7A6F 50%, #A99A8F 100%)',
                    }}
                >
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center px-4">
                            <p className="text-sm sm:text-base md:text-lg text-white/80 mb-2">Biónicos • Fresas</p>
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-wider mb-3 sm:mb-4 drop-shadow-lg">
                                Antojitos
                            </h1>
                            <p className="text-base sm:text-lg md:text-xl text-white/90 font-light italic">
                                Frescura en cada bocado
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Menu Section */}
            <section className="max-w-6xl mx-auto px-4 py-8 sm:py-12 md:py-16">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 sm:mb-8">
                    <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#5A4A3F]">Antojitos</h2>
                        <p className="text-sm sm:text-base md:text-lg text-[#6B5B50] italic font-light">dulces tentaciones</p>
                    </div>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-12">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={`
                px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300
                ${activeCategory === category.id
                                    ? "bg-[#6B5B50] text-white shadow-lg"
                                    : "bg-[#F5E9D3] text-[#5A4A3F] hover:bg-[#E8DCC6]"
                                }
              `}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
                    {filteredProducts.map((product, index) => (
                        <div
                            key={product.id}
                            className="group bg-white rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-6 transition-all duration-500 hover:shadow-2xl hover:shadow-[#8A6C5F]/10 hover:-translate-y-2 border border-[#E0D9CF]/30 flex flex-col items-center text-center"
                        >
                            <div className="relative aspect-square w-full mb-4 sm:mb-6 flex items-center justify-center bg-[#fafaf9] rounded-[1.5rem] group-hover:bg-white transition-colors duration-500">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    width={130}
                                    height={130}
                                    className="object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <h3 className="font-serif text-base sm:text-lg font-bold text-[#3d3029] mb-1 line-clamp-2">{product.name}</h3>
                            <p className="font-sans text-[11px] sm:text-xs text-[#8A6C5F] tracking-wide uppercase font-light line-clamp-2 mb-2">{product.description}</p>
                            <p className="font-serif text-base sm:text-lg font-bold text-[#CFA38A]">${product.price}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Call to action */}
            <section className="py-12 sm:py-16 md:py-20 text-center bg-[#fafaf9]">
                <div className="max-w-2xl mx-auto px-4">
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#5A4A3F] mb-4">
                        ¿Quieres algo personalizado?
                    </h3>
                    <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                        <Link
                            href="/desayunos"
                            className="bg-[#6B5B50] text-white px-6 sm:px-8 py-3 rounded-full font-medium hover:bg-[#5A4A3F] transition-colors text-sm sm:text-base"
                        >
                            Ver Desayunos
                        </Link>
                        <Link
                            href="/extras"
                            className="border-2 border-[#6B5B50] text-[#6B5B50] px-6 sm:px-8 py-3 rounded-full font-medium hover:bg-[#6B5B50] hover:text-white transition-colors text-sm sm:text-base"
                        >
                            Ver Complementos
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
