import React, { useState } from "react";

const slides = [
  { id: 1, content: "Slide 1 Content", bgColor: "bg-red-500" },
  { id: 2, content: "Slide 2 Content", bgColor: "bg-blue-500" },
  { id: 3, content: "Slide 3 Content", bgColor: "bg-green-500" },
  { id: 4, content: "Slide 4 Content", bgColor: "bg-yellow-500" },
  { id: 5, content: "Slide 5 Content", bgColor: "bg-purple-500" },
  { id: 6, content: "Slide 6 Content", bgColor: "bg-pink-500" },
];

const Slider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="relative w-full  mx-auto overflow-scroll">
      <div
        className={`transition-transform duration-500 ease-in-out flex`}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className={`flex-shrink-0 w-[600px] h-64 ${slide.bgColor} flex items-center justify-center text-white text-2xl`}
          >
            {slide.content}
          </div>
        ))}
      </div>
      <button
        onClick={prevSlide}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-4 py-2 rounded"
      >
        Prev
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-4 py-2 rounded"
      >
        Next
      </button>
    </div>
  );
};

export default Slider;
