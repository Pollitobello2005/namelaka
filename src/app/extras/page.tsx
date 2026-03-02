"use client";

import Image from "next/image";
import Link from "next/link";

// Frutas disponibles
const frutas = [
    "Fresa", "Zarzamora", "Frambuesa", "Papaya", "Melón", "Plátano", "Kiwi", "Mango", "Uva", "Manzana", "Frutos rojos"
];

// Tipos de Leche
const leches = [
    "Entera", "Deslactosada", "Almendra", "Avena", "Coco"
];

// Sabores para crepas
const saboresCrepa = [
    "Turín", "Fresa", "Plátano", "Kiwi", "Uva", "Zarzamora", "Nutella", "Dulce de leche", "Lechera", "Philadelphia"
];

// Toppings normales
const toppingsNormales = [
    "Granola", "Panditas", "Galleta", "Coco rayado", "Coco tostado", "Granillo",
    "Granillo de Turín", "Nuez", "Cereal Carlos V", "Cereal Choco Krispis",
    "Arroz inflado", "Arroz estrella", "Amaranto con miel", "Chispas de chocolate", "Pasitas", "Bombones"
];

// Extras especiales
const extrasEspeciales = [
    { name: "Brownies", price: 30 },
    { name: "Flan Napolitano", price: 55 },
    { name: "Palitos de Nutella", price: 15 },
    { name: "KitKat", price: 20 },
    { name: "Ferrero", price: 25 },
    { name: "Hershey", price: 15 },
];

export default function ExtrasPage() {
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
                        background: 'linear-gradient(135deg, #CFA38A 0%, #E8C4B0 50%, #F5DDD0 100%)',
                    }}
                >
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center px-4">
                            <p className="text-sm sm:text-base md:text-lg text-white/80 mb-2">Personaliza tu pedido</p>
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-wider mb-3 sm:mb-4 drop-shadow-lg">
                                Complementos
                            </h1>
                            <p className="text-base sm:text-lg md:text-xl text-white/90 font-light italic">
                                Extras e Ingredientes
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Extras e Ingredientes Board */}
            <section className="max-w-6xl mx-auto px-4 py-8 sm:py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
                    {/* Frutas column */}
                    <div>
                        <h3 className="text-lg sm:text-xl font-bold text-[#8A6C5F] mb-4 sm:mb-6 flex items-center gap-2">
                            🍓 Frutas Frescas
                        </h3>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {frutas.map((fruta) => (
                                <span key={fruta} className="bg-white border border-[#E0D9CF] px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-xs sm:text-sm text-[#5A4A3F]">
                                    {fruta}
                                </span>
                            ))}
                        </div>
                        <p className="text-[9px] sm:text-[10px] text-[#8A6C5F] mt-2 sm:mt-3 italic">* Frutas sujetas a temporada</p>
                    </div>

                    {/* Toppings column */}
                    <div>
                        <h3 className="text-lg sm:text-xl font-bold text-[#8A6C5F] mb-4 sm:mb-6 flex items-center gap-2">
                            ✨ Toppings
                        </h3>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {toppingsNormales.map((topping) => (
                                <span key={topping} className="bg-white border border-[#E0D9CF] px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-xs sm:text-sm text-[#5A4A3F]">
                                    {topping}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Leches y Crepas column */}
                    <div className="space-y-6 sm:space-y-8 md:col-span-2 lg:col-span-1">
                        <div>
                            <h3 className="text-lg sm:text-xl font-bold text-[#8A6C5F] mb-3 sm:mb-4 flex items-center gap-2">
                                🥛 Tipos de Leche
                            </h3>
                            <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                {leches.map((leche) => (
                                    <span key={leche} className="bg-[#8A6C5F] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm shadow-sm transition-transform hover:scale-105">
                                        {leche}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg sm:text-xl font-bold text-[#8A6C5F] mb-3 sm:mb-4 flex items-center gap-2">
                                🥞 Sabores de Crepas
                            </h3>
                            <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                {saboresCrepa.map((sabor) => (
                                    <span key={sabor} className="bg-[#6B5B50] text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-xs sm:text-sm">
                                        {sabor}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Extras Especiales bar */}
                <div className="mt-10 sm:mt-12 md:mt-16 bg-[#F5E9D3] rounded-2xl sm:rounded-[2rem] p-4 sm:p-6 md:p-8">
                    <h3 className="text-center text-lg sm:text-xl font-bold text-[#5A4A3F] mb-6 sm:mb-8">Complementos Especiales</h3>
                    <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                        {extrasEspeciales.map((extra) => (
                            <div key={extra.name} className="bg-white px-4 sm:px-6 py-4 sm:py-5 rounded-2xl sm:rounded-3xl shadow-sm border border-[#E0D9CF]/40 text-center min-w-[120px] sm:min-w-[140px] hover:shadow-md transition-shadow">
                                <p className="font-serif text-sm sm:text-base font-bold text-[#3d3029] mb-1">{extra.name}</p>
                                <p className="font-serif text-sm sm:text-base font-bold text-[#CFA38A]">${extra.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
