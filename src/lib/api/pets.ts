import { collection, doc, setDoc, getDocs, query, where, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Pet } from '../../types';

export const addPet = async (petData: Omit<Pet, 'id' | 'createdAt'>): Promise<Pet> => {
  const petsRef = collection(db, 'pets');
  const newPetRef = doc(petsRef);
  const newPet: Pet = {
    ...petData,
    id: newPetRef.id,
    createdAt: Date.now(),
  };
  await setDoc(newPetRef, newPet);
  return newPet;
};

export const getUserPets = async (userId: string): Promise<Pet[]> => {
  const q = query(collection(db, 'pets'), where('userId', '==', userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data() as Pet).sort((a, b) => b.createdAt - a.createdAt);
};

export const deletePet = async (petId: string) => {
  await deleteDoc(doc(db, 'pets', petId));
};
