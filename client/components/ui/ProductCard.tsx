import { Eye, Heart, Star } from 'lucide-react'
import React from 'react'

export default function ProductCard({ item }: { item: any }) {
    return (
        <>
            <div key={item} className="group cursor-pointer">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-surface mb-4">
                    <img
                        src={`${item.image}`}
                        alt="Product"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">
                        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-primary hover:text-white transition-colors"><Heart size={18} /></button>
                        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-primary hover:text-white transition-colors"><Eye size={18} /></button>
                    </div>
                    <button className="btn-primary absolute bottom-4 left-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                        Add to Cart
                    </button>
                </div>
                <div className="flex items-center gap-1 mb-1 text-yellow-500">
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <span className="text-text-muted text-xs ml-1">(42)</span>
                </div>
                <h3 className="body-text font-bold mb-1">Canvas High-Top Sneaker</h3>
                <p className="text-text-muted text-sm mb-2">Footwear / Sport</p>
                <p className="font-bold text-lg">$85.00</p>
            </div>
        </>
    )
}
