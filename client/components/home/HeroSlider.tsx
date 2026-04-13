"use client";
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, } from 'lucide-react';

const HERO_SLIDES = [
  {
    tag: "New Arrival 2025",
    title: "The Art of Minimalist Living.",
    description: "Discover a curated collection of premium essentials designed to simplify your daily routine.",
    image: "https://images.unsplash.com/photo-1723508767605-eea4fe848603?q=80&w=1171&auto=format&fit=crop",
    primaryBtn: "Shop Collection",
    secondaryBtn: "View Lookbook"
  },
  {
    tag: "Limited Edition",
    title: "Precision Tech Accessories.",
    description: "Engineering meets aesthetics. Upgrade your workspace with our latest titanium series.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000",
    primaryBtn: "Explore Tech",
    secondaryBtn: "Specs"
  },
  {
    tag: "Season Sale",
    title: "Sustainability in Every Stitch.",
    description: "Join the movement towards conscious fashion with 100% organic materials.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000",
    primaryBtn: "Grab the Sale",
    secondaryBtn: "Our Process"
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // 2. Slider Logic
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  // 3. Auto-play Logic
  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000); // Change slide every 5s
    return () => clearInterval(slideInterval);
  }, [currentSlide]);


  return (
    <section className="relative h-[85vh] w-full bg-surface overflow-hidden">
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
        >
          {/* Slide Text Content */}
          <div className="absolute inset-0 flex flex-col justify-center items-start px-8 md:px-24 z-20">
            <span className="text-primary font-bold tracking-[0.2em] mb-4 uppercase animate-fade-in">
              {slide.tag}
            </span>
            <h1 className="h1 text-5xl md:text-7xl mb-6 leading-tight max-w-2xl">
              {slide.title.split(' ').map((word, i) =>
                word === "Minimalist" || word === "Tech" || word === "Sustainability" ?
                  <span key={i} className="text-primary">{word} </span> : word + " "
              )}
            </h1>
            <p className="subheading mb-8 max-w-lg">
              {slide.description}
            </p>
            <div className="flex gap-4">
              <button className="btn-primary px-10 py-4 text-lg">{slide.primaryBtn}</button>
              <button className="btn-outline px-10 py-4 text-lg">{slide.secondaryBtn}</button>
            </div>
          </div>

          {/* Slide Image Content */}
          <div className="absolute right-0 top-0 w-full h-full md:w-1/2">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover transition-transform duration-[5000ms] scale-100 hover:scale-110"
            />
            {/* Gradient overlay to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/60 to-transparent"></div>
          </div>
        </div>
      ))}

      {/* --- Slider Controls --- */}
      <div className="absolute bottom-10 left-8 md:left-24 flex items-center gap-6 z-30">
        <div className="flex gap-2">
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full border border-border flex items-center justify-center bg-surface/50 hover:bg-primary hover:text-white transition-all active:scale-90"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full border border-border flex items-center justify-center bg-surface/50 hover:bg-primary hover:text-white transition-all active:scale-90"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 transition-all duration-300 rounded-full ${i === currentSlide ? "w-8 bg-primary" : "w-4 bg-border"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}