"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Drink {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

const drinks: Drink[] = [
    // Bebidas principales
    {
        id: "matcha",
        name: "Matcha",
        description: "té verde japonés cremoso",
        price: 65,
        image: "/matcha_drink_1769662602503.png",
        category: "matcha",
    },
    {
        id: "taro",
        name: "Taro",
        description: "leche con taro morado",
        price: 60,
        image: "/taro_drink_1769662618094.png",
        category: "specialty",
    },
    {
        id: "cafe",
        name: "Café",
        description: "café americano clásico",
        price: 35,
        image: "/cafe_drink_1769662634728.png",
        category: "cafe",
    },
    {
        id: "latte",
        name: "Latte",
        description: "espresso con leche cremosa",
        price: 50,
        image: "/latte_namelaka_1769662647663.png",
        category: "cafe",
    },
    {
        id: "cold-brew",
        name: "Cold Brew",
        description: "café frío infusionado 12 horas",
        price: 55,
        image: "/cold_brew_drink_1769662659817.png",
        category: "cafe",
    },
    {
        id: "afogato",
        name: "Afogato",
        description: "espresso sobre helado de vainilla",
        price: 70,
        image: "/afogato_drink_1769662686405.png",
        category: "specialty",
    },
    {
        id: "matcha-coco",
        name: "Matcha con Coco",
        description: "matcha con leche de coco",
        price: 70,
        image: "/matcha_drink_1769662602503.png",
        category: "matcha",
    },
    {
        id: "matcha-strawberry",
        name: "Matcha Strawberry",
        description: "matcha con fresa fresca",
        price: 75,
        image: "/matcha_drink_1769662602503.png",
        category: "matcha",
    },
    {
        id: "agua-fresca",
        name: "Agua Fresca",
        description: "agua fresca natural del día",
        price: 35,
        image: "/cafe_drink_1769662634728.png",
        category: "aguas",
    },
];

const categories = [
    { id: "all", name: "Todos" },
    { id: "cafe", name: "Café" },
    { id: "matcha", name: "Matcha" },
    { id: "specialty", name: "Especialidad" },
    { id: "aguas", name: "Aguas Frescas" },
];

export default function BebidasPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const filteredDrinks =
        activeCategory === "all"
            ? drinks
            : drinks.filter((drink) => drink.category === activeCategory);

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
                <div className="absolute inset-0 bg-gradient-to-b from-[#C9B8A8] to-[#A89080]">
                    <Image
                        src="/hero_coffee_1769659112374.png"
                        alt="Coffee Hero"
                        fill
                        className="object-cover object-center opacity-90"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
                </div>

                <div className="relative z-10 h-full flex items-center justify-center px-4">
                    <div className="text-center">
                        <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white tracking-wider flex flex-col sm:flex-row items-center gap-2 sm:gap-8">
                            <span className="opacity-90">ORDER</span>
                            <span className="hidden sm:inline w-32 md:w-64" /> {/* Space for image */}
                            <span className="opacity-90">COFFEE</span>
                        </h1>
                        <p className="text-lg sm:text-xl md:text-2xl text-white/80 font-light italic mt-3 sm:mt-4">
                            Welcome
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
                        <p className="text-sm sm:text-base md:text-lg text-[#8A6C5F] italic font-light">drinks</p>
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
                    {filteredDrinks.map((drink, index) => (
                        <div
                            key={drink.id}
                            className="group bg-white rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-6 transition-all duration-500 hover:shadow-2xl hover:shadow-[#8A6C5F]/10 hover:-translate-y-2 border border-[#E0D9CF]/30 flex flex-col items-center text-center"
                            style={{
                                animationDelay: `${index * 50}ms`,
                            }}
                        >
                            <div className="relative aspect-square w-full mb-4 sm:mb-6 flex items-center justify-center bg-[#fafaf9] rounded-[1.5rem] group-hover:bg-white transition-colors duration-500">
                                <Image
                                    src={drink.image}
                                    alt={drink.name}
                                    width={150}
                                    height={150}
                                    className="object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <h3 className="font-serif text-base sm:text-lg font-bold text-[#3d3029] mb-1 line-clamp-2">{drink.name}</h3>
                            <p className="font-sans text-[11px] sm:text-xs text-[#8A6C5F] tracking-wide uppercase font-light line-clamp-2 mb-2">{drink.description}</p>
                            <p className="font-serif text-base sm:text-lg font-bold text-[#CFA38A]">${drink.price}</p>
                        </div>
                    ))}
                </div>


            </section>

            {/* Promotional Section - New Edition */}
            <section className="bg-[#FAD4D4] py-8 sm:py-12 md:py-16">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
                        <div className="order-2 md:order-1">
                            <p className="text-xs sm:text-sm text-[#8A6C5F] italic mb-2">New edition</p>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#5A4A3F] mb-3 sm:mb-4">
                                drink
                            </h2>
                            <h3 className="text-2xl sm:text-3xl font-bold text-[#5A4A3F] italic mb-4 sm:mb-6">
                                Taro Latte
                            </h3>
                            <p className="text-sm sm:text-base text-[#6B5B50] mb-6 sm:mb-8 max-w-md">
                                Deliciosa bebida cremosa de taro morado, con su sabor dulce y suave.
                                Una experiencia única que combina tradición asiática con un toque moderno.
                                Perfecta para los amantes de sabores exóticos y reconfortantes.
                            </p>

                            {/* Stats */}
                            <div className="flex gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8">
                                <div className="text-center">
                                    <p className="text-2xl sm:text-3xl font-bold text-[#5A4A3F]">100%</p>
                                    <p className="text-xs sm:text-sm text-[#8A6C5F]">Natural</p>
                                    <p className="text-[10px] sm:text-xs text-[#8A6C5F]">sin conservadores</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-base sm:text-lg font-bold text-[#5A4A3F]">Con</p>
                                    <p className="text-xs sm:text-sm text-[#8A6C5F]">taro +</p>
                                    <p className="text-[10px] sm:text-xs text-[#8A6C5F]">leche + vainilla</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl sm:text-3xl font-bold text-[#5A4A3F]">🌱</p>
                                    <p className="text-xs sm:text-sm text-[#8A6C5F]">Vegano</p>
                                </div>
                            </div>
                        </div>

                        <div className="order-1 md:order-2 relative">
                            <div className="relative aspect-square max-w-[280px] sm:max-w-sm md:max-w-md mx-auto">
                                <Image
                                    src="/matcha_drink_1769662602503.png"
                                    alt="Taro Latte Promo"
                                    fill
                                    className="object-contain drop-shadow-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </main>
    );
}
