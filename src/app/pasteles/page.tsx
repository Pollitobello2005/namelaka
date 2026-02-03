"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Cake {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

const cakes: Cake[] = [
    {
        id: "tres-leches",
        name: "Tres Leches",
        description: "bizcocho empapado en tres leches tradicional",
        price: 55,
        image: "/tres_leches_cake_1770153744949.png",
        category: "clasico",
    },
    {
        id: "red-velvet",
        name: "Red Velvet",
        description: "terciopelo rojo con suave crema de queso",
        price: 65,
        image: "/red_velvet_cake_1769662968271.png",
        category: "clasico",
    },
    {
        id: "zanahoria",
        name: "Zanahoria",
        description: "pastel de zanahoria con nueces y frosting de queso",
        price: 60,
        image: "/carrot_cake_1770153761380.png",
        category: "clasico",
    },
    {
        id: "chocolate",
        name: "Chocolate",
        description: "pastel de chocolate amargo e intenso",
        price: 70,
        image: "/chocolate_cake_1770153776260.png",
        category: "chocolate",
    },
    {
        id: "cheesecake-zarzamora",
        name: "Cheesecake de Zarzamora",
        description: "cremoso cheesecake con mermelada de zarzamora",
        price: 65,
        image: "/cheesecake_zarzamora_1770153791946.png",
        category: "cheesecake",
    },
    {
        id: "cheesecake-frambuesa",
        name: "Cheesecake de Frambuesa",
        description: "cheesecake suave con reducción de frambuesa fresca",
        price: 70,
        image: "/cheesecake_frambuesa_1770153807007.png",
        category: "cheesecake",
    },
    {
        id: "cheesecake-nuez-chocolate",
        name: "Cheesecake de Nuez con Chocolate",
        description: "cheesecake con trozos de nuez y espiral de chocolate",
        price: 75,
        image: "/cheesecake_nuez_chocolate_1770153824273.png",
        category: "cheesecake",
    },
    {
        id: "crepas-turin",
        name: "Pastel de Crepas de Turín",
        description: "capas de crepas con delicioso chocolate Turín",
        price: 85,
        image: "/crepas_turin_cake_1770153842312.png",
        category: "chocolate",
    },
    {
        id: "brownies",
        name: "Brownies",
        description: "fudge de chocolate con trozos de nuez",
        price: 45,
        image: "/brownie_cake_1769662956336.png",
        category: "chocolate",
    },
    {
        id: "flan",
        name: "Flan",
        description: "flan napolitano tradicional horneado",
        price: 50,
        image: "/flan_napolitano_1770153859502.png",
        category: "clasico",
    },
    {
        id: "matilda",
        name: "Matilda",
        description: "chocolate intenso estilo película",
        price: 70,
        image: "/chocolate_cake_1770153776260.png",
        category: "chocolate",
    },
    {
        id: "tortuga",
        name: "Tortuga",
        description: "chocolate con nuez caramelizada",
        price: 75,
        image: "/chocolate_cake_1770153776260.png",
        category: "chocolate",
    },
];

const categories = [
    { id: "all", name: "Todos" },
    { id: "chocolate", name: "Chocolate" },
    { id: "clasico", name: "Clásicos" },
    { id: "cheesecake", name: "Cheesecakes" },
];

export default function PastelesPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const filteredCakes =
        activeCategory === "all"
            ? cakes
            : cakes.filter((cake) => cake.category === activeCategory);

    return (
        <main className="min-h-screen bg-[#fafaf9]">
            {/* Back Button */}
            <Link
                href="/"
                className="fixed top-6 left-6 z-50 h-10 w-10 md:h-12 md:w-12 rounded-full glass flex items-center justify-center text-[#8A6C5F] shadow-xl hover:scale-110 active:scale-95 transition-all"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
            </Link>

            {/* Hero Section */}
            <section className="relative h-[35vh] sm:h-[40vh] md:h-[45vh] lg:h-[50vh] overflow-hidden">
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(135deg, #CFA38A 0%, #E8C4B0 50%, #F5DDD0 100%)',
                    }}
                >
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center px-4">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-wider mb-3 sm:mb-4 drop-shadow-lg">
                                PASTELES
                            </h1>
                            <p className="text-base sm:text-lg md:text-xl text-white/90 font-light italic">
                                Artesanales & Deliciosos
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Menu Section */}
            <section className="max-w-6xl mx-auto px-4 py-8 sm:py-12 md:py-16">
                <div className="flex items-center justify-between mb-6 sm:mb-8">
                    <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#5A4A3F]">Menu</h2>
                        <p className="text-sm sm:text-base md:text-lg text-[#CFA38A] italic font-light">pasteles</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-12">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={`
                px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300
                ${activeCategory === category.id
                                    ? "bg-[#8A6C5F] text-white shadow-lg"
                                    : "bg-[#E0D9CF] text-[#5A4A3F] hover:bg-[#D4C4B5]"
                                }
              `}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
                    {filteredCakes.map((cake, index) => (
                        <div
                            key={cake.id}
                            className="group bg-white rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-6 transition-all duration-500 hover:shadow-2xl hover:shadow-[#8A6C5F]/10 hover:-translate-y-2 border border-[#E0D9CF]/30 flex flex-col items-center text-center"
                        >
                            <div className="relative aspect-square w-full mb-4 sm:mb-6 flex items-center justify-center bg-[#fafaf9] rounded-[1.5rem] group-hover:bg-white transition-colors duration-500">
                                <Image
                                    src={cake.image}
                                    alt={cake.name}
                                    width={140}
                                    height={140}
                                    className="object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#3d3029] mb-1 sm:mb-2 line-clamp-1">{cake.name}</h3>
                            <p className="font-sans text-[11px] sm:text-xs text-[#8A6C5F] tracking-wide uppercase font-light line-clamp-2">{cake.description}</p>
                        </div>
                    ))}
                </div>
            </section>


        </main>
    );
}
