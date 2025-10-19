import { useState } from 'react';
import { useEffect } from 'react';
// Componente de la carta separado
export default function Carta({ abierto, onCerrar }) {

  const [posicionNo, setPosicionNo] = useState({ x: 0, y: 0 });
  const [velocidad, setVelocidad] = useState(1000);

  useEffect(() => {
    if (abierto) {
      const interval = setInterval(() => {
        setPosicionNo({
          x: Math.random() * 220 - 110,
          y: Math.random() * 140 - 70
        });
      }, velocidad);

      return () => clearInterval(interval);
    }
  }, [abierto, velocidad]);

  const hacerMasDificil = () => {
    setVelocidad(prev => Math.max(200, prev - 100)); // Se acelera cada vez
    setPosicionNo({
      x: Math.random() * 250 - 125,
      y: Math.random() * 160 - 80
    });
  };


  return (
    <div
      className={`fixed inset-0 flex items-center justify-center z-50 transition-all duration-1000 ease-in-out ${abierto ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
    >
      {/* Overlay de fondo */}
      <div
        className="absolute inset-0 bg-black/40 bg-opacity-30 backdrop-blur-sm"
        onClick={onCerrar}
      ></div>

      {/* Carta */}
      <div
        className={`relative w-11/12 max-w-sm md:max-w-md bg-amber-50 border-2 border-amber-200 rounded-xl shadow-2xl p-4 md:p-6 transition-all duration-700 ease-out transform ${abierto
          ? 'scale-100 translate-y-0 opacity-100'
          : 'scale-90 translate-y-10 opacity-0'
          }`}
      >
        <button
          onClick={onCerrar}
          className="absolute -top-3 -right-3 bg-brown-600 text-amber-50 w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:bg-brown-700 transition-all duration-300 hover:scale-110"
        >
          ×
        </button>

        <h2 className="text-xl md:text-2xl font-bold text-center text-brown-800 mb-4">hola!</h2>

        <div className="text-brown-700 leading-relaxed space-y-4 text-sm md:text-base">
          <p className="text-center text-lg font-semibold text-brown-900">
            la invito a un cafe
          </p>

          {/* <p className="text-center">
            Me encantaría compartir una tarde contigo, charlando y disfrutando un buen café ☕
          </p> */}

          <div className="bg-amber-100 p-4 rounded-lg border border-amber-200 shadow-sm">
            <p className="font-semibold text-brown-800 text-center mb-3">📍 Te sugiero estos lugares:</p>

            <div className="space-y-2">
              <a
                href="https://maps.app.goo.gl/nS6vtDxEMGELp23t5"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white p-3 rounded-lg border border-amber-300 hover:bg-amber-50 transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
              >
                <p className="font-semibold text-brown-700">☕ Cream and Love</p>
              </a>

              <a
                href="https://maps.app.goo.gl/AnRqHSwD8jBkNZps6"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white p-3 rounded-lg border border-amber-300 hover:bg-amber-50 transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
              >
                <p className="font-semibold text-brown-700">🌿 Fruto Bendito Café</p>
              </a>

              <a
                href="https://maps.app.goo.gl/b468mhAr8LGA19r68"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white p-3 rounded-lg border border-amber-300 hover:bg-amber-50 transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
              >
                <p className="font-semibold text-brown-700">🏔️ Montana Deli Café</p>
              </a>

              <a
                href="https://maps.app.goo.gl/zCFM3UtfBCgMK3PHA"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white p-3 rounded-lg border border-amber-300 hover:bg-amber-50 transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
              >
                <p className="font-semibold text-brown-700">🍝 Rotoli Colombia</p>
              </a>
            </div>

            <p className="text-xs text-brown-500 mt-3 text-center">
              (Toca cualquier lugar para verlo en Google Maps)
            </p>
          </div>

          <p className="text-center italic text-brown-600">
            {/* aca ira texto */}
          </p>

          <div className="text-center mt-6">
            <p className="text-brown-800 font-semibold">att</p>
            <p className="text-brown-600">developer</p>
          </div>

          <div className="flex flex-col gap-3 mt-6 relative min-h-[100px]">
            <button
              className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-all duration-300 shadow-lg font-semibold flex items-center justify-center gap-2"
              onClick={() => {
                alert('cuadremos el dia');
                onCerrar();
              }}
            >
              ta bien
            </button>

            <button
              className="bg-red-500 text-white px-6 py-3 rounded-xl hover:bg-red-600 transition-all duration-500 shadow-lg font-semibold absolute"
              style={{
                transform: `translate(${posicionNo.x}px, ${posicionNo.y}px)`
              }}
              onClick={(e) => {
                e.preventDefault();
                hacerMasDificil();
              }}
            >
              No, gracias 🏃‍♂️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

