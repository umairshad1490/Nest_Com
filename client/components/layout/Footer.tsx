import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
                <ShoppingBag size={14} className="text-white" />
              </div>
              <span className="h3 !mb-0">Nest.</span>
            </div>
            <p className="subheading text-sm mb-6">
              Your destination for high-quality minimalist essentials. Designed for performance and style.
            </p>
            <div className="flex gap-4">
              <FaInstagram size={20} className="text-text-muted hover:text-primary cursor-pointer" />
              <FaTwitter size={20} className="text-text-muted hover:text-primary cursor-pointer" />
              <FaFacebook size={20} className="text-text-muted hover:text-primary cursor-pointer" />
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="body-text font-bold mb-6">Shop</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="subheading text-sm hover:text-primary transition-colors">All Products</Link></li>
              <li><Link href="#" className="subheading text-sm hover:text-primary transition-colors">New Arrivals</Link></li>
              <li><Link href="#" className="subheading text-sm hover:text-primary transition-colors">Best Sellers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="body-text font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="subheading text-sm hover:text-primary transition-colors">Shipping Policy</Link></li>
              <li><Link href="#" className="subheading text-sm hover:text-primary transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="#" className="subheading text-sm hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Newsletter Column - Using your .input-field and .btn-primary */}
          <div>
            <h4 className="body-text font-bold mb-6">Stay Updated</h4>
            <p className="subheading text-sm mb-4">Subscribe to our newsletter for exclusive offers.</p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="input-field"
              />
              <button className="btn-primary w-full">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="subheading text-xs">
            © {new Date().getFullYear()} Nest Ecommerce. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="subheading text-xs hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="subheading text-xs hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}