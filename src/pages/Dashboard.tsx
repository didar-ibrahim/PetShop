import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { Navigate, useNavigate } from 'react-router';
import { PlusCircle, ShieldAlert } from 'lucide-react';
import { Pet } from '../types';
import { getUserPets } from '../lib/api/pets';
import { grantAdminAccess } from '../lib/api/admin';
import PetForm from '../components/pets/PetForm';
import PetCard from '../components/pets/PetCard';

export default function Dashboard() {
  const { user, role, isLoading: isAuthLoading, setRole } = useAuthStore();
  const [pets, setPets] = useState<Pet[]>([]);
  const [isFetchingPets, setIsFetchingPets] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [isGrantingAdmin, setIsGrantingAdmin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setIsFetchingPets(true);
      getUserPets(user.uid)
        .then(setPets)
        .catch(console.error)
        .finally(() => setIsFetchingPets(false));
    }
  }, [user]);

  if (isAuthLoading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handlePetAdded = (newPet: Pet) => {
    setPets([newPet, ...pets]);
    setShowForm(false);
  };

  const handlePetDeleted = (deletedId: string) => {
    setPets(pets.filter(p => p.id !== deletedId));
  };

  const handleGrantAdmin = async () => {
    setIsGrantingAdmin(true);
    try {
      await grantAdminAccess(user.uid);
      setRole('ADMIN');
      // Adding a small delay for Firestore to sync
      setTimeout(() => {
        navigate('/admin');
      }, 500);
    } catch (err) {
      console.error(err);
      alert('Failed to grant admin access.');
      setIsGrantingAdmin(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {/* TEMPORARY DEV TOOL FOR PORTFOLIO DEMO */}
      {role !== 'ADMIN' && (
        <div className="bg-slate-900 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-white shadow-lg">
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-yellow-400" />
            <div>
              <p className="font-bold text-sm">Developer Portfolio Tool</p>
              <p className="text-xs text-slate-300">Grant this account Store Admin privileges to test Phase 6 (Admin Dashboard).</p>
            </div>
          </div>
          <button 
            onClick={handleGrantAdmin}
            disabled={isGrantingAdmin}
            className="bg-white text-slate-900 px-4 py-2 rounded-md text-sm font-bold hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            {isGrantingAdmin ? 'Granting...' : 'Make Me Admin'}
          </button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Your Pawsport</h1>
          <p className="text-slate-600 mt-2">Manage your pets' profiles, allergies, and specific needs.</p>
        </div>
        {!showForm && pets.length > 0 && (
          <button 
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2.5 rounded-md font-medium hover:bg-green-700 transition-colors"
          >
            <PlusCircle className="h-5 w-5" />
            Add Another Pet
          </button>
        )}
      </div>

      {showForm ? (
        <div className="max-w-3xl mx-auto">
          <PetForm 
            onSuccess={handlePetAdded} 
            onCancel={() => setShowForm(false)} 
          />
        </div>
      ) : isFetchingPets ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
        </div>
      ) : pets.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-12 text-center flex flex-col items-center">
          <div className="h-16 w-16 bg-green-50 rounded-full flex items-center justify-center mb-6">
            <PlusCircle className="h-8 w-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Add Your First Pet</h3>
          <p className="text-slate-500 max-w-sm mb-8">
            Create a profile to get personalized food recommendations and safe-cart warnings based on allergies.
          </p>
          <button 
            onClick={() => setShowForm(true)}
            className="bg-green-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-green-700 transition-colors"
          >
            Add Pet Profile
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.map((pet) => (
            <PetCard key={pet.id} pet={pet} onDelete={handlePetDeleted} />
          ))}
        </div>
      )}
    </div>
  );
}
