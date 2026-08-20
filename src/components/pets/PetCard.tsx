import { Pet } from '../../types';
import { deletePet } from '../../lib/api/pets';
import { useState } from 'react';
import { Trash2, Loader2, AlertTriangle, Activity, Scale } from 'lucide-react';

interface PetCardProps {
  pet: Pet;
  onDelete: (id: string) => void;
}

export default function PetCard({ pet, onDelete }: PetCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to remove ${pet.name} from your Pawsport?`)) {
      setIsDeleting(true);
      try {
        await deletePet(pet.id);
        onDelete(pet.id);
      } catch (error) {
        console.error('Failed to delete pet', error);
        setIsDeleting(false);
      }
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all hover:shadow-md">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{pet.name}</h3>
            <p className="text-sm text-slate-500 font-medium">
              {pet.breed ? `${pet.breed} • ` : ''}{pet.species}
            </p>
          </div>
          <button 
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2 text-slate-400 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors disabled:opacity-50"
            title="Remove Pet"
          >
            {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <Scale className="h-4 w-4 text-slate-400" />
            <span>{pet.weightInKg} kg</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <Activity className="h-4 w-4 text-slate-400" />
            <span>{pet.activityLevel} Activity</span>
          </div>
        </div>

        {pet.allergies && pet.allergies.length > 0 && (
          <div className="mt-6 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-1.5 mb-3">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Allergies & Sensitivities</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {pet.allergies.map(allergy => (
                <span key={allergy} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-red-50 text-red-700 border border-red-100">
                  {allergy}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
