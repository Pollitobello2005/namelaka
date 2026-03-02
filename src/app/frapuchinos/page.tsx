"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Frappe {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

const frappes: Frappe[] = [
    {
        id: "frappe-moka",
        name: "Frapuchino Moka",
        description: "frappe clásico de café y chocolate",
        price: 70,
        image: "/frappe_moka_ping_ino_delice_1770153933798.png",
        category: "chocolate",
    },
    {
        id: "frappe-pinguino",
        name: "Frapuchino Pingüino",
        description: "deliciosa mezcla de chocolate y crema",
        price: 75,
        image: "/frappe_moka_ping_ino_delice_1770153933798.png",
        category: "chocolate",
    },
    {
        id: "frappe-kinder-delice",
        name: "Frapuchino Kinder Delice",
        description: "el sabor del pastelito en frappe",
        price: 80,
        image: "/frappe_moka_ping_ino_delice_1770153933798.png",
        category: "especial",
    },
    {
        id: "frappe-cafe",
        name: "Frapuchino Café",
        description: "frappe clásico de café selecto",
        price: 60,
        image: "/cafe_drink_1769662634728.png",
        category: "cafe",
    },
    {
        id: "frappe-matcha",
        name: "Frapuchino Matcha",
        description: "frappe de té verde matcha japonés",
        price: 70,
        image: "/matcha_drink_1769662602503.png",
        category: "especial",
    },
    {
        id: "frappe-taro",
        name: "Frapuchino Taro",
        description: "frappe cremoso de taro morado",
        price: 70,
        image: "/taro_drink_1769662618094.png",
        category: "especial",
    },
    {
        id: "frappe-mazapan",
        name: "Frapuchino Mazapán",
        description: "el favorito de cacahuate",
        price: 65,
        image: "/frappe_mazapan_caramelo_mango_1770153951646.png",
        category: "especial",
    },
    {
        id: "frappe-ferrero",
        name: "Frapuchino Ferrero",
        description: "lujo de chocolate y avellana",
        price: 85,
        image: "/latte_namelaka_1769662647663.png",
        category: "chocolate",
    },
    {
        id: "frappe-nutella",
        name: "Frapuchino Nutella",
        description: "cremosa nutella original",
        price: 75,
        image: "/latte_namelaka_1769662647663.png",
        category: "chocolate",
    },
    {
        id: "frappe-fresa-agua",
        name: "Frapuchino Fresa (Agua)",
        description: "fresa natural refrescante",
        price: 60,
        image: "/taro_drink_1769662618094.png",
        category: "frutas",
    },
    {
        id: "frappe-fresa-leche",
        name: "Frapuchino Fresa (Leche)",
        description: "cremoso de fresa natural",
        price: 65,
        image: "/taro_drink_1769662618094.png",
        category: "frutas",
    },
    {
        id: "frappe-frutos-rojos-agua",
        name: "Frapuchino Frutos Rojos (Agua)",
        description: "mezcla de berries con agua",
        price: 60,
        image: "/taro_drink_1769662618094.png",
        category: "frutas",
    },
    {
        id: "frappe-frutos-rojos-leche",
        name: "Frapuchino Frutos Rojos (Leche)",
        description: "mezcla de berries con leche",
        price: 65,
        image: "/taro_drink_1769662618094.png",
        category: "frutas",
    },
    {
        id: "frappe-turin",
        name: "Frapuchino Turín",
        description: "chocolate premium Turín",
        price: 75,
        image: "/latte_namelaka_1769662647663.png",
        category: "chocolate",
    },
    {
        id: "frappe-hershey",
        name: "Frapuchino Hershey",
        description: "clásico chocolate Hershey's",
        price: 70,
        image: "/latte_namelaka_1769662647663.png",
        category: "chocolate",
    },
    {
        id: "frappe-galleta",
        name: "Frapuchino Galleta",
        description: "cookies & cream irresistible",
        price: 70,
        image: "/latte_namelaka_1769662647663.png",
        category: "especial",
    },
    {
        id: "frappe-mango",
        name: "Frapuchino Mango",
        description: "mango natural (temporada)",
        price: 65,
        image: "/frappe_mazapan_caramelo_mango_1770153951646.png",
        category: "frutas",
    },
    {
        id: "frappe-caramelo",
        name: "Frapuchino Caramelo",
        description: "dulce caramelo dorado",
        price: 70,
        image: "/frappe_mazapan_caramelo_mango_1770153951646.png",
        category: "especial",
    },
];

const categories = [
    { id: "all", name: "Todos" },
    { id: "chocolate", name: "Chocolate" },
    { id: "frutas", name: "Frutas" },
    { id: "cafe", name: "Café" },
    { id: "especial", name: "Especiales" },
];

export default function FrapuchinosPage() {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredFrappes =
        activeCategory === "all"
            ? frappes
            : frappes.filter((frappe) => frappe.category === activeCategory);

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
            <section className="relative h-[40vh] sm:h-[50vh] md:h-[60vh] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#B8A89D] to-[#8A7A6F]">
                    <Image
                        src="/frappe_moka_ping_ino_delice_1770153933798.png"
                        alt="Frapuchinos Hero"
                        fill
                        className="object-cover object-center opacity-40"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
                </div>

                <div className="relative z-10 h-full flex items-center justify-center px-4">
                    <div className="text-center">
                        <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white tracking-wider mb-3 sm:mb-4 drop-shadow-lg">
                            FRAPUCHINOS
                        </h1>
                        <p className="text-lg sm:text-xl md:text-2xl text-white/80 font-light italic">
                            Cremosos & Refrescantes
                        </p>
                    </div>
                </div>
            </section>

            {/* Menu Section */}
            <section className="max-w-6xl mx-auto px-4 py-8 sm:py-12 md:py-16">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 sm:mb-8">
                    <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#5A4A3F]">Menu</h2>
                        <p className="text-sm sm:text-base md:text-lg text-[#8A6C5F] italic font-light">frapuchinos</p>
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
                                    ? "bg-[#8A6C5F] text-white shadow-lg"
                                    : "bg-[#F5E9D3] text-[#5A4A3F] hover:bg-[#E8DCC6]"
                                }
              `}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
                    {filteredFrappes.map((frappe, index) => (
                        <div
                            key={frappe.id}
                            className="group bg-white rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-6 transition-all duration-500 hover:shadow-2xl hover:shadow-[#8A6C5F]/10 hover:-translate-y-2 border border-[#E0D9CF]/30 flex flex-col items-center text-center"
                            style={{
                                animationDelay: `${index * 50}ms`,
                            }}
                        >
                            <div className="relative aspect-square w-full mb-4 sm:mb-6 flex items-center justify-center bg-[#fafaf9] rounded-[1.5rem] group-hover:bg-white transition-colors duration-500">
                                <Image
                                    src={frappe.image}
                                    alt={frappe.name}
                                    width={150}
                                    height={150}
                                    className="object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <h3 className="font-serif text-base sm:text-lg font-bold text-[#3d3029] mb-1 line-clamp-2">{frappe.name}</h3>
                            <p className="font-sans text-[11px] sm:text-xs text-[#8A6C5F] tracking-wide uppercase font-light line-clamp-2 mb-2">{frappe.description}</p>
                            <p className="font-serif text-base sm:text-lg font-bold text-[#CFA38A]">\${frappe.price}</p>
                        </div>
                    ))}
                </div>

            </section>

        </main>
    );
}
