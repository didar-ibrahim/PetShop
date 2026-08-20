import { useParams, Link } from 'react-router';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';

export default function OrderSuccess() {
  const { orderId } = useParams();

  return (
    <div className="max-w-2xl mx-auto py-24 text-center px-4">
      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 mb-8">
        <CheckCircle className="h-12 w-12 text-green-600" />
      </div>
      
      <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
        Order Confirmed!
      </h1>
      
      <p className="text-lg text-slate-600 mb-8">
        Thank you for your purchase. We've received your order and are getting it ready for shipment.
      </p>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-10 max-w-md mx-auto">
        <div className="flex items-center justify-center gap-2 text-slate-500 mb-2">
          <Package className="h-5 w-5" />
          <span className="font-medium uppercase tracking-wider text-sm">Order Number</span>
        </div>
        <p className="text-xl font-mono font-bold text-slate-900">{orderId}</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link 
          to="/products"
          className="w-full sm:w-auto bg-green-600 text-white px-8 py-3 rounded-md font-medium hover:bg-green-700 transition-colors"
        >
          Continue Shopping
        </Link>
        <Link 
          to="/dashboard"
          className="w-full sm:w-auto bg-white text-slate-700 border border-slate-300 px-8 py-3 rounded-md font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
        >
          View Dashboard <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
