import { PawPrint } from 'lucide-react';
import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <PawPrint className="h-6 w-6 text-green-600" />
              <span className="font-bold text-xl tracking-tight text-slate-900">Pawsport</span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              A personalized shopping experience built around your pet's unique needs, allergies, and lifestyle in Canada.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Shop</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link to="/products" className="hover:text-green-600 transition-colors">Dog Food</Link></li>
              <li><Link to="/products" className="hover:text-green-600 transition-colors">Cat Food</Link></li>
              <li><Link to="/products" className="hover:text-green-600 transition-colors">Treats & Toys</Link></li>
              <li><Link to="/products" className="hover:text-green-600 transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Your Account</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link to="/dashboard" className="hover:text-green-600 transition-colors">Pet Profiles</Link></li>
              <li><Link to="/dashboard" className="hover:text-green-600 transition-colors">Order History</Link></li>
              <li><Link to="/cart" className="hover:text-green-600 transition-colors">Shopping Cart</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-green-600 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Pawsport Commerce. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span>Proudly serving Canadian pets</span>
            <span aria-hidden="true">🇨🇦</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
