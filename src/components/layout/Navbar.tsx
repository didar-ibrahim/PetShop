import { Link } from 'react-router';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';
import { auth } from '../../lib/firebase';
import { LogOut, User, PawPrint, ShoppingCart, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const { user, role } = useAuthStore();
  const cartItemsCount = useCartStore((state) => 
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center px-4">
        <Link to="/" className="flex items-center space-x-2">
          <PawPrint className="h-6 w-6 text-green-600" />
          <span className="font-bold text-xl tracking-tight text-slate-900">Pawsport</span>
        </Link>

        <div className="flex flex-1 items-center justify-end space-x-4 sm:space-x-6">
          <Link to="/products" className="text-sm font-medium text-slate-700 hover:text-green-600 transition-colors">
            Shop
          </Link>
          
          <Link to="/cart" className="relative text-slate-700 hover:text-green-600 transition-colors flex items-center">
            <ShoppingCart className="h-5 w-5" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                {cartItemsCount}
              </span>
            )}
          </Link>

          {user ? (
            <>
              {role === 'ADMIN' && (
                <Link to="/admin" className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-md">
                  <ShieldCheck className="h-4 w-4" /> Admin
                </Link>
              )}
              
              <Link to="/dashboard" className="text-sm font-medium text-slate-700 hover:text-green-600 transition-colors hidden sm:block">
                My Pets
              </Link>
              
              <div className="flex items-center gap-2 border-l pl-4 ml-4 border-slate-200">
                <Link to="/dashboard" className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 transition-colors">
                  <User className="h-4 w-4 text-slate-600" />
                </Link>
                <button onClick={handleLogout} className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors" title="Log out">
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="border-l pl-4 ml-4 border-slate-200">
              <Link to="/login" className="text-sm font-medium bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors">
                Sign In
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
