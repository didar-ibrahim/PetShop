import { collection, doc, setDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import { Order } from '../../types';

export const createOrder = async (orderData: Omit<Order, 'id' | 'createdAt'>): Promise<Order> => {
  const ordersRef = collection(db, 'orders');
  const newOrderRef = doc(ordersRef);
  const newOrder: Order = {
    ...orderData,
    id: newOrderRef.id,
    createdAt: Date.now(),
  };
  await setDoc(newOrderRef, newOrder);
  return newOrder;
};

export const getUserOrders = async (userId: string): Promise<Order[]> => {
  const q = query(collection(db, 'orders'), where('userId', '==', userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => doc.data() as Order).sort((a, b) => b.createdAt - a.createdAt);
};
