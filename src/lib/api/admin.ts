import { collection, doc, getDocs, updateDoc, query, orderBy, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Order } from '../../types';

export const getAllOrders = async (): Promise<Order[]> => {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => doc.data() as Order);
};

export const updateOrderStatus = async (orderId: string, status: Order['status']): Promise<void> => {
  const orderRef = doc(db, 'orders', orderId);
  await updateDoc(orderRef, { status });
};

export const grantAdminAccess = async (userId: string): Promise<void> => {
  const userRef = doc(db, 'users', userId);
  await setDoc(userRef, {
    uid: userId,
    role: 'ADMIN',
    createdAt: Date.now(),
  }, { merge: true });
};
