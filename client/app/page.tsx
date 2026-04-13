import {
  ArrowRight, ShoppingBag, Star, Zap, ShieldCheck,
  Truck, Clock, Play, Heart, Eye
} from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import HeroSlider from '@/components/home/HeroSlider';
import ProductCard from '@/components/ui/ProductCard';


export default function HomePage() {

  return (
    <main className="bg-background min-h-screen">

      {/* --- 1.  HERO CAROUSEL --- */}
      <HeroSlider />

      {/* --- 2. TRUST & STATS BAR --- */}
      <section className="bg-surface border-y border-border py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <Truck className="text-primary" size={28} />
            <div>
              <p className="font-bold text-sm">Free Express Shipping</p>
              <p className="text-xs text-text-muted">On all orders over $150</p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <ShieldCheck className="text-primary" size={28} />
            <div>
              <p className="font-bold text-sm">Secure Checkout</p>
              <p className="text-xs text-text-muted">PCI-DSS Certified</p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <Clock className="text-primary" size={28} />
            <div>
              <p className="font-bold text-sm">24/7 Support</p>
              <p className="text-xs text-text-muted">Global expert assistance</p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <Zap className="text-primary" size={28} />
            <div>
              <p className="font-bold text-sm">Instant Warranty</p>
              <p className="text-xs text-text-muted">2-Year protection plan</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. CATEGORY MASONRY GRID --- */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="h2 mb-4">Explore by Category</h2>
          <div className="w-20 h-1 bg-primary"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[800px] md:h-[600px]">
          <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-2xl">
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Fashion" />
            <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-8">
              <h3 className="text-white text-3xl font-bold">Apparel</h3>
              <button className="text-white flex items-center gap-2 mt-2 font-semibold">Shop Now <ArrowRight size={16} /></button>
            </div>
          </div>
          <div className="md:col-span-2 relative group overflow-hidden rounded-2xl">
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Tech" />
            <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-8">
              <h3 className="text-white text-2xl font-bold">Accessories</h3>
              <button className="text-white flex items-center gap-2 mt-2 font-semibold text-sm">Shop Now <ArrowRight size={16} /></button>
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-2xl">
            <img src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Shoes" />
            <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-4">
              <h3 className="text-white text-lg font-bold">Footwear</h3>
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-2xl">
            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Audio" />
            <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-4">
              <h3 className="text-white text-lg font-bold">Audio</h3>
            </div>
          </div>
        </div>
      </section>


      {/* --- 4. FLASH SALE SECTION --- */}
      <section className="bg-text-main py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Limited Time Offer</span>
            <h2 className="text-white text-4xl font-bold mb-6">Mid-Season Flash Sale</h2>
            <div className="flex gap-4 mb-8">
              <div className="bg-white/10 p-4 rounded-xl text-center w-20 border border-white/20">
                <p className="text-white text-2xl font-bold">08</p>
                <p className="text-white/60 text-xs uppercase">Hrs</p>
              </div>
              <div className="bg-white/10 p-4 rounded-xl text-center w-20 border border-white/20">
                <p className="text-white text-2xl font-bold">45</p>
                <p className="text-white/60 text-xs uppercase">Min</p>
              </div>
              <div className="bg-white/10 p-4 rounded-xl text-center w-20 border border-white/20">
                <p className="text-white text-2xl font-bold">22</p>
                <p className="text-white/60 text-xs uppercase">Sec</p>
              </div>
            </div>
            <button className="btn-primary !bg-white !text-text-main hover:!bg-primary hover:!text-white">Shop The Sale</button>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            {/* Product mini cards */}
            {[1, 2].map(i => (
              <div key={i} className="card !p-3 bg-white/5 border-white/10 group">
                <div className="h-40 bg-surface rounded-lg mb-3 overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400`} alt="Sale" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <h4 className="text-white font-semibold text-sm">Ultra Boost 2024</h4>
                <p className="text-primary font-bold">$129.00 <span className="text-white/40 line-through text-xs ml-2">$199.00</span></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. TRENDING PRODUCTS GRID --- */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="mb-12">
          <div>
            <h2 className="h2">Trending Now</h2>
            <p className="subheading">Our most wanted pieces this week.</p>
          </div>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <ProductCard item={item} />
          ))}
        </div>
      </section>

      {/* --- 6. INTERACTIVE VIDEO/LOOKBOOK BANNER --- */}
      <section className="relative h-[500px] flex items-center justify-center bg-text-main">
        <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="relative z-10 text-center px-4">
          <button className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white mb-8 mx-auto hover:scale-110 transition-transform">
            <Play fill="white" size={32} className="ml-2" />
          </button>
          <h2 className="text-white text-5xl font-bold mb-4">Summer Lookbook 2025</h2>
          <p className="text-white/80 max-w-lg mx-auto body-text mb-8 italic text-lg">"Fashion is the armor to survive the reality of everyday life."</p>
          <button className="btn-outline !text-white !border-white hover:!bg-white hover:!text-text-main">Explore Campaign</button>
        </div>
      </section>

      {/* --- 7. TESTIMONIALS SECTION --- */}
      <section className="bg-surface py-24">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <h2 className="h2 mb-4">What Our Customers Say</h2>
          <p className="subheading">Join 50,000+ happy shoppers worldwide.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="card hover:shadow-lg transition-shadow">
              <div className="flex gap-1 text-yellow-500 mb-6">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
              </div>
              <p className="body-text mb-8 italic leading-relaxed">
                "The quality of the material exceeded my expectations. Shipping was lightning fast and the packaging was completely sustainable."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-background border border-border overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">Sarah Jenkins</p>
                  <p className="text-xs text-text-muted">Verified Buyer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- 8. LATEST BLOG / EDITORIAL --- */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex justify-between items-center mb-12">
          <h2 className="h2">The Editorial</h2>
          <button className="btn-outline">Read All Posts</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Essential Wardrobe Basics for 2025", category: "Style Guide", img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=800" },
            { title: "How to Care for Your Premium Leather", category: "Tutorial", img: "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=800" },
            { title: "The Rise of Sustainable Minimalism", category: "Lifestyle", img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800" }
          ].map((blog, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="h-64 rounded-2xl overflow-hidden mb-6">
                <img src={blog.img} alt="blog" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <span className="text-primary font-bold text-xs uppercase mb-2 block">{blog.category}</span>
              <h3 className="h3 !text-xl group-hover:text-primary transition-colors">{blog.title}</h3>
              <p className="body-text text-sm mt-3 text-text-muted line-clamp-2">Learn more about the latest trends and techniques in the world of high-end fashion and accessories...</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- 9. INSTAGRAM GALLERY --- */}
      <section className="bg-surface py-16">
        <div className="text-center mb-10">
          <FaInstagram size={32} className="mx-auto text-primary mb-4" />
          <h2 className="h3">Shop the Look on Instagram</h2>
          <p className="subheading text-sm">Tag @NestOfficial to be featured.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-8 gap-1 px-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className="aspect-square relative group overflow-hidden">
              <img src={`https://images.unsplash.com/photo-1511556820780-d912e42b4980?q=80&w=400&sig=${i}`} className="w-full h-full object-cover group-hover:scale-125 transition-transform" />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <ShoppingBag size={20} className="text-white" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- 10. NEWSLETTER & FAQ --- */}
      <section className="max-w-7xl mx-auto px-4 py-24 border-t border-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="h2 mb-8 text-center lg:text-left">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                "How do I track my order?",
                "What is your return policy?",
                "Do you ship internationally?",
                "How do I use a discount code?"
              ].map((q, i) => (
                <details key={i} className="group border border-border rounded-lg px-6 py-4 bg-white cursor-pointer transition-all hover:border-primary">
                  <summary className="flex items-center justify-between font-bold body-text list-none">
                    {q}
                    <span className="transition-transform group-open:rotate-180"><ArrowRight size={16} className="rotate-90" /></span>
                  </summary>
                  <p className="mt-4 text-sm text-text-muted leading-relaxed">
                    We ensure all products are shipped within 24 hours of payment. You will receive a tracking link via email as soon as the courier picks up your package.
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="card !bg-primary flex flex-col items-center justify-center text-center p-12 h-full">
            <h2 className="text-white text-3xl font-bold mb-4">Get 20% Off Your First Order</h2>
            <p className="text-white/80 mb-8 max-w-sm">Join our membership and be the first to know about new drops and exclusive events.</p>
            <div className="w-full max-w-sm space-y-4">
              <input type="email" placeholder="Enter your email" className="input-field !border-none !ring-0 !text-text-main h-14" />
              <button className="btn-primary !bg-text-main hover:!bg-black w-full h-14">Subscribe to Nest</button>
            </div>
            <p className="text-white/40 text-[10px] mt-6 px-8 leading-tight">By subscribing, you agree to our Privacy Policy and Terms of Service.</p>
          </div>
        </div>
      </section>

    </main>
  );
}