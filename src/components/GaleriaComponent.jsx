import React, { useState } from "react";

export default function GaleriaComponent() {
  const [mostrarPreview, setMostrarPreview] = useState(false);
  const [imagenSeleccionada, setImagenSeleccionada] = useState({
    src: "",
    alt: "",
  });

  const images = [
    { src: "/IMGS/ami-1.webp", alt: "Amigurumi #1" },
    { src: "/IMGS/ami-2.webp", alt: "Amigurumi #2" },
    { src: "/IMGS/ami-3.webp", alt: "Amigurumi #3" },
    { src: "/IMGS/ami-4.webp", alt: "Amigurumi #4" },
    { src: "/IMGS/ami-5.webp", alt: "Amigurumi #5" },
    { src: "/IMGS/ami-6.webp", alt: "Amigurumi #6" },
    { src: "/IMGS/ami-7.webp", alt: "Amigurumi #7" },
    { src: "/IMGS/ami-8.webp", alt: "Amigurumi #8" },
    { src: "/IMGS/ami-9.webp", alt: "Amigurumi #9" },
    { src: "/IMGS/ami-10.webp", alt: "Amigurumi #10" },
    { src: "/IMGS/ami-11.webp", alt: "Amigurumi #11" },
  ];
  return (
    <div className="w-[85dvw] lg:w-[70dvw] m-auto overflow-hidden mt-24 lg:mt-0">
      <section
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 my-12"
        data-aos="fade-left"
      >
        {images.map((imagen, index) => (
          <img
            className="hover:cursor-pointer hover:scale-95 hover:duration-200 rounded-lg"
            key={index}
            src={imagen.src}
            alt={imagen.alt}
            onClick={() => {
              setImagenSeleccionada({ src: imagen.src, alt: imagen.alt });
              setMostrarPreview(!mostrarPreview);
            }}
          />
        ))}
      </section>

      {imagenSeleccionada && mostrarPreview && (
        <section className="fixed inset-0 z-50 bg-Black/70 min-w-dvw min-h-dvh flex justify-center items-center">
          <div
            className="relative bg-White p-6 rounded-lg"
            data-aos="fade-down"
          >
            <div
              className="bg-red-800 text-White p-2 rounded-full size-12 absolute top-4 right-4 justify-center items-center flex text-2xl hover:scale-90 hover:duration-200 hover:cursor-pointer"
              onClick={() => {
                setMostrarPreview(!mostrarPreview);
              }}
            >
              <i className="fa-solid fa-xmark"></i>
            </div>
            <img
              src={imagenSeleccionada.src}
              alt={imagenSeleccionada.alt}
              className="mt-12 size-96"
            />
          </div>
        </section>
      )}
    </div>
  );
}
