"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ShoppingBag, Star, Truck, ShieldCheck, Check, Heart } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";

const dummyProduct = {
  id: "1",
  name: "Monarch Premium V2",
  price: 1299.00,
  rating: 4.9,
  reviews: 128,
  description: "Hand-crafted in Italy, the Monarch V2 merges traditional leatherwork with carbon-fiber architecture. Designed for urban elites who demand both ultimate luxury and hyper-durable street performance.",
  features: [
    "Hydrophobic Nano-coating",
    "Carbon-fiber arch support",
    "Memory foam kinetic sole",
    "Italian full-grain leather"
  ],
  colors: [
    { name: "Obsidian Black", hex: "#0a0a0a" },
    { name: "Arctic White", hex: "#f3f4f6" },
    { name: "Crimson Accent", hex: "#991b1b" }
  ],
  sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12", "US 13"],
  images: [
    "/images/shoe_luxury_1776078020581.png",
    "/images/shoe_streetwear_1776078329649.png",
    "/images/shoe_neon_1776077987533.png"
  ]
};

export default function ProductDetailPage() {
  const params = useParams();

  const [selectedColor, setSelectedColor] = useState(dummyProduct.colors[0]);
  const [selectedSize, setSelectedSize] = useState("US 10");
  const [activeImage, setActiveImage] = useState(dummyProduct.images[0]);

  // Zoom State
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  const handleAddToCart = () => {
    toast.success(`Added ${dummyProduct.name} to cart!`);
  };

  return (
    <div className="px-6 pt-10 pb-20 max-w-7xl mx-auto text-zinc-950">
      {/* Breadcrumb & Global Back */}
      <div className="mb-8 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-black transition-colors uppercase tracking-widest">
          <ArrowLeft size={16} /> Back to Catalog
        </Link>
        <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest hidden md:block">
          Home / Sneakers / Leather / <span className="text-black">{dummyProduct.name}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* Left Column: Interactive Image Gallery */}
        <div className="flex flex-col gap-6">

          {/* Main Interactive Zoom Box */}
          <div
            className="relative w-full aspect-square bg-zinc-100 rounded-[3rem] border border-zinc-200 overflow-hidden cursor-crosshair group"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
          >
            <Image
              src={activeImage}
              alt={dummyProduct.name}
              fill
              className={`transition-all duration-300 pointer-events-none mix-blend-darken ${isZoomed ? 'scale-[2] object-cover' : 'scale-100 object-cover'
                }`}
              style={{ transformOrigin: isZoomed ? zoomOrigin : 'center center' }}
              priority
            />
            {!isZoomed && (
              <div className="absolute top-6 left-6 inline-flex px-4 py-2 bg-white/80 backdrop-blur-md rounded-full text-xs font-black tracking-widest uppercase shadow-sm">
                Hover to Zoom
              </div>
            )}
          </div>

          {/* Thumbnail Strip */}
          <div className="grid grid-cols-3 gap-4">
            {dummyProduct.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`relative aspect-square rounded-[2rem] overflow-hidden bg-zinc-100 border-2 transition-all ${activeImage === img ? 'border-zinc-900 shadow-md ring-4 ring-zinc-100' : 'border-transparent hover:border-zinc-300'
                  }`}
              >
                <Image src={img} alt={`Thumbnail ${idx}`} fill className="object-cover mix-blend-darken" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Product Configurations */}
        <div className="flex flex-col pt-4 md:pt-10">
          {/* Title & Badge */}
          <div className="mb-6">
            <p className="text-xs font-black tracking-[0.2em] text-indigo-600 uppercase mb-3">Signature Edition</p>
            <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4 leading-none">
              {dummyProduct.name}
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold">${dummyProduct.price.toFixed(2)}</span>
              <div className="flex items-center gap-1 bg-zinc-100 px-3 py-1.5 rounded-full text-sm font-bold">
                <Star className="fill-yellow-400 text-yellow-400" size={16} />
                <span>{dummyProduct.rating}</span>
                <span className="text-zinc-500">({dummyProduct.reviews})</span>
              </div>
            </div>
          </div>

          <p className="text-zinc-600 font-medium leading-relaxed mb-10 text-lg">
            {dummyProduct.description}
          </p>

          {/* Color Selector */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold uppercase tracking-widest text-sm">Select Color</h3>
              <span className="text-sm font-semibold text-zinc-500">{selectedColor.name}</span>
            </div>
            <div className="flex gap-4">
              {dummyProduct.colors.map(color => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`relative h-14 w-14 rounded-full transition-all flex items-center justify-center ${selectedColor.name === color.name ? 'ring-2 ring-offset-4 ring-black scale-110' : 'hover:scale-105 ring-1 ring-zinc-200'
                    }`}
                  style={{ backgroundColor: color.hex }}
                >
                  {selectedColor.name === color.name && (
                    <Check className={color.hex === '#f3f4f6' ? 'text-black' : 'text-white'} size={20} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold uppercase tracking-widest text-sm">Select Size (US)</h3>
              <button className="text-sm font-bold text-zinc-400 hover:text-black underline underline-offset-4">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {dummyProduct.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`h-14 font-bold rounded-2xl border-2 transition-all flex items-center justify-center ${selectedSize === size
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-zinc-900 border-zinc-200 hover:border-black'
                    }`}
                >
                  {size.replace('US ', '')}
                </button>
              ))}
            </div>
          </div>

          {/* Sticky/Fixed Bottom Add to Cart CTA on Mobile, Inline on Desktop */}
          <div className="flex gap-4 mt-auto">
            <button
              onClick={handleAddToCart}
              className="flex-1 h-16 bg-black text-white rounded-full flex items-center justify-center gap-3 font-black uppercase tracking-widest hover:bg-zinc-800 transition-colors shadow-2xl hover:scale-[1.02] active:scale-95"
            >
              <ShoppingBag size={20} /> Add to Cart — ${dummyProduct.price.toFixed(2)}
            </button>
            <button className="h-16 w-16 bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 rounded-full flex items-center justify-center text-zinc-600 transition-colors shrink-0">
              <Heart size={24} />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-4 mt-12 pt-10 border-t border-zinc-200">
            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-full bg-zinc-100 flex items-center justify-center shrink-0">
                <Truck className="text-zinc-600" size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Free Express Delivery</h4>
                <p className="text-xs text-zinc-500 font-medium">Orders map over $200</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-full bg-zinc-100 flex items-center justify-center shrink-0">
                <ShieldCheck className="text-zinc-600" size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">2-Year Warranty</h4>
                <p className="text-xs text-zinc-500 font-medium">Full replacement guarantee</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
