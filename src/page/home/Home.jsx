import { useState } from 'react';

import Carta from "../home/componets/Carta";
export default function Home() {
    const [sobreAbierto, setSobreAbierto] = useState(false);
    const [cartaAbierta, setCartaAbierta] = useState(false);
    const [animacionActivada, setAnimacionActivada] = useState(false);

    const abrirSobre = () => {
        setAnimacionActivada(true);
        setSobreAbierto(true);

        // Esperar a que el sobre se abra antes de mostrar la carta
        setTimeout(() => {
            setCartaAbierta(true);
        }, 500);
    };

    const cerrarTodo = () => {
        setCartaAbierta(false);
        setTimeout(() => {
            setSobreAbierto(false);
            setAnimacionActivada(false);
        }, 300);
    };

    return (
        <div className="w-full h-screen flex justify-center items-center bg-gradient-to-br from-amber-50 via-orange-50 to-brown-100">
            {/* SOBRE CON ANIMACIÓN MEJORADA */}
            <div
                onClick={abrirSobre}
                className={`relative w-96 h-60 cursor-pointer bg-[#F1F4F9]  transition-all duration-700 ease-in-out ${animacionActivada
                    ? 'translate-y-[-100px] scale-110 z-40'
                    : 'translate-y-0 scale-100 z-20'
                    } ${sobreAbierto ? 'opacity-0' : 'opacity-100'}`}
            >
                {/* Tapa del sobre que se levanta */}
                <div
                    className={`absolute top-0 left-0 w-full h-full bg-[#F1F4F9] transition-all duration-700 ease-in-out ${sobreAbierto ? 'rotate-[-15deg] translate-y-[-30px] opacity-80' : ''
                        }`}
                    style={{ transformOrigin: 'top center' }}
                >
                    <div className="absolute top-0 left-0 w-0 h-0 
            border-l-[198px] border-l-transparent border-[#CBD5E1] 
            border-r-[198px] border-r-transparent 
            border-t-[120px] border-t-brown-600 
            rounded-t-md shadow-2xl"></div>
                </div>

                {/* Cuerpo del sobre */}
                <div className="absolute bottom-0 w-full h-28 rounded-b-md">
                    <div className="absolute bottom-0 left-0 w-0 h-0 
            border-l-[198px] border-l-transparent border-[#E1E8F0] 
            border-r-[198px] border-r-transparent 
            border-b-[120px] border-b-brown-500 
            rounded-b-md shadow-lg"></div>
                </div>

                {/* Texto del sobre */}
                {!sobreAbierto && (
                    <div className="absolute inset-0 flex justify-center items-center z-30">
                        <div className="relative group">
                            <div className="text-amber-800 font-bold text-lg bg-amber-100 px-8 py-4 rounded-lg shadow-lg border-2 border-amber-400 transform group-hover:scale-110 transition-all duration-300 cursor-pointer">
                                <span className="flex items-center gap-3">
                                    <span className="text-xl">🕯️</span>
                                    <span className="relative">
                                        Toca el sobre
                                        <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-amber-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                                    </span>
                                    <span className="text-xl">✉️</span>
                                </span>
                            </div>
                            {/* Efecto de papel arrugado */}
                            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%22100%22%20height%3D%22100%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M0%2C50%20Q20%2C30%2040%2C50%20T80%2C50%20T100%2C30%22%20stroke%3D%22%23d97706%22%20fill%3D%22none%22%20stroke-width%3D%220.5%22%20opacity%3D%220.3%22/%3E%3C/svg%3E')] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                    </div>
                )}

                {/* Efecto de sombra cuando se levanta */}
                <div className={`absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-64 h-4 
          bg-gray-400 blur-md opacity-20 rounded-full transition-all duration-700 ${sobreAbierto ? 'scale-150 opacity-10' : ''
                    }`}></div>
            </div>

            {/* COMPONENTE CARTA SEPARADO */}
            <Carta abierto={cartaAbierta} onCerrar={cerrarTodo} />

            {/* Efecto de partículas cuando se abre (opcional) */}
            {sobreAbierto && (
                <div className="fixed inset-0 pointer-events-none z-30">
                    {[...Array(10)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute text-2xl animate-bounce"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${i * 0.2}s`,
                                opacity: 0.7
                            }}
                        >
                            {['👍', '🥞', '🧋', '🍩'][i % 4]}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}