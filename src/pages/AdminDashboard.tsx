import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { Navigate } from 'react-router';
import { Order } from '../types';
import { getAllOrders, updateOrderStatus } from '../lib/api/admin';
import { formatPrice } from '../lib/utils/tax';
import { Package, Truck, CheckCircle2, Clock, Loader2, DollarSign } from 'lucide-react';
import { useTranslation } from '../lib/useTranslation';

export default function AdminDashboard() {
  const { user, role, isLoading } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const { t } = useTranslation();
  const a = t.admin;

  useEffect(() => {
    if (user && role === 'ADMIN') {
      setIsFetching(true);
      getAllOrders()
        .then(setOrders)
        .catch(console.error)
        .finally(() => setIsFetching(false));
    }
  }, [user, role]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 dark:border-white"></div>
      </div>
    );
  }

  if (!user || role !== 'ADMIN') {
    return <Navigate to="/dashboard" replace />;
  }

  const handleStatusChange = async (orderId: string, newStatus: Order['status']) => {
    setUpdatingId(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    } catch (error) {
      console.error('Failed to update status', error);
      alert('Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'PENDING' || o.status === 'PAID').length;

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300';
      case 'PAID': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
      case 'SHIPPED': return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300';
      case 'DELIVERED': return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
      default: return 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-300';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{a.title}</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">{a.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex items-center gap-4">
          <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{a.totalRevenue}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{formatPrice(totalRevenue)}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex items-center gap-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{a.totalOrders}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{orders.length}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex items-center gap-4">
          <div className="p-3 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{a.actionRequired}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{pendingOrders} {a.orders}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{a.recentOrders}</h2>
        </div>

        {isFetching ? (
          <div className="p-12 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
          </div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center text-slate-500 dark:text-slate-400">
            {a.noOrders}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 font-medium border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="px-6 py-4">{a.orderId}</th>
                  <th className="px-6 py-4">{a.date}</th>
                  <th className="px-6 py-4">{a.customer}</th>
                  <th className="px-6 py-4">{a.total}</th>
                  <th className="px-6 py-4">{a.status}</th>
                  <th className="px-6 py-4 text-right">{a.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4 font-mono text-slate-500 dark:text-slate-400 text-xs">{order.id}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-slate-900 dark:text-white font-medium">
                      {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                      <span className="block text-xs text-slate-500 dark:text-slate-400 font-normal">
                        {order.shippingAddress.province}, {a.canada}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                      {formatPrice(order.total)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {updatingId === order.id ? (
                        <div className="flex justify-end pr-4">
                          <Loader2 className="h-5 w-5 animate-spin text-slate-400" />
                        </div>
                      ) : (
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                          className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white text-sm rounded-md focus:ring-slate-900 focus:border-slate-900 p-2 shadow-sm"
                        >
                          <option value="PENDING">{a.pending}</option>
                          <option value="PAID">{a.paid}</option>
                          <option value="SHIPPED">{a.shipped}</option>
                          <option value="DELIVERED">{a.delivered}</option>
                        </select>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
