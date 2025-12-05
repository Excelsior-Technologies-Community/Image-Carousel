import React, { useEffect, useState } from "react";

const Slider = () => {
    const slides = [
        "https://picsum.photos/id/1018/1000/400",
        "https://picsum.photos/id/1015/1000/400",
        "https://picsum.photos/id/1019/1000/400",
    ];

    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 3000);

        return () => clearInterval(interval);
    }, [current]);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index) => {
        setCurrent(index);
    };

    return (
        <div className="relative w-full max-w-2xl mx-auto overflow-hidden rounded-xl">

            <div
                className="flex transition-transform duration-700"
                style={{
                    transform: `translateX(-${current * 100}%)`,
                }}
            >
                {slides.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        className="w-full h-64 object-cover flex-shrink-0"
                        alt="slide"
                    />
                ))}
            </div>

            <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full"
            >
                ❮
            </button>

           
            <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full"
            >
                ❯
            </button>

            
            <div className="flex absolute bottom-3 w-full justify-center gap-2">
                {slides.map((_, index) => (
                    <div
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-3 h-3 rounded-full cursor-pointer ${
                            current === index ? "bg-white" : "bg-white/50"
                        }`}
                    ></div>
                ))}
            </div>
        </div>
    );
};

export default Slider;
