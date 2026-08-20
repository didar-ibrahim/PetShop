import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuthStore } from '../../store/useAuthStore';
import { addPet } from '../../lib/api/pets';
import { Pet } from '../../types';
import { Loader2, X } from 'lucide-react';

const COMMON_ALLERGIES = ['Chicken', 'Beef', 'Dairy', 'Grain', 'Soy', 'Eggs', 'Fish'];
const SPECIES_OPTIONS = ['Dog', 'Cat', 'Bird', 'Small Pet', 'Reptile', 'Other'] as const;
const ACTIVITY_OPTIONS = ['Low', 'Moderate', 'High'] as const;

const petSchema = z.object({
  name: z.string().min(1, 'Pet name is required'),
  species: z.enum(SPECIES_OPTIONS, { required_error: 'Please select a species' }),
  breed: z.string().optional(),
  weightInKg: z.number().min(0.1, 'Weight must be greater than 0'),
  birthDate: z.string().min(1, 'Birth date is required'),
  allergies: z.array(z.string()),
  activityLevel: z.enum(ACTIVITY_OPTIONS, { required_error: 'Please select an activity level' }),
});

type PetFormData = z.infer<typeof petSchema>;

interface PetFormProps {
  onSuccess: (pet: Pet) => void;
  onCancel: () => void;
}

export default function PetForm({ onSuccess, onCancel }: PetFormProps) {
  const { user } = useAuthStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PetFormData>({
    resolver: zodResolver(petSchema),
    defaultValues: {
      allergies: [],
    },
  });

  const selectedAllergies = watch('allergies');

  const toggleAllergy = (allergy: string) => {
    const current = selectedAllergies || [];
    if (current.includes(allergy)) {
      setValue('allergies', current.filter((a) => a !== allergy), { shouldValidate: true });
    } else {
      setValue('allergies', [...current, allergy], { shouldValidate: true });
    }
  };

  const onSubmit = async (data: PetFormData) => {
    if (!user) return;
    setIsSubmitting(true);
    setError(null);

    try {
      const newPet = await addPet({
        ...data,
        userId: user.uid,
      });
      onSuccess(newPet);
    } catch (err: any) {
      console.error('Error adding pet:', err);
      setError(err.message || 'Failed to add pet. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Add a Pet Profile</h2>
        <button onClick={onCancel} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
          <X className="h-5 w-5" />
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-md bg-red-50 text-red-700 text-sm font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Name */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Pet Name</label>
            <input
              {...register('name')}
              type="text"
              className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm sm:leading-6"
              placeholder="e.g. Bella"
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
          </div>

          {/* Species */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Species</label>
            <select
              {...register('species')}
              className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm sm:leading-6 bg-white"
            >
              <option value="">Select species</option>
              {SPECIES_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {errors.species && <p className="mt-1 text-sm text-red-600">{errors.species.message}</p>}
          </div>

          {/* Breed */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Breed (Optional)</label>
            <input
              {...register('breed')}
              type="text"
              className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm sm:leading-6"
              placeholder="e.g. Golden Retriever"
            />
          </div>

          {/* Weight */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Weight (kg)</label>
            <input
              {...register('weightInKg', { valueAsNumber: true })}
              type="number"
              step="0.1"
              className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm sm:leading-6"
              placeholder="0.0"
            />
            {errors.weightInKg && <p className="mt-1 text-sm text-red-600">{errors.weightInKg.message}</p>}
          </div>

          {/* Birth Date */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Birth Date (Approximate)</label>
            <input
              {...register('birthDate')}
              type="date"
              className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm sm:leading-6"
            />
            {errors.birthDate && <p className="mt-1 text-sm text-red-600">{errors.birthDate.message}</p>}
          </div>
          
          {/* Activity Level */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Activity Level</label>
            <div className="grid grid-cols-3 gap-3">
              {ACTIVITY_OPTIONS.map((level) => (
                <label key={level} className="relative flex cursor-pointer rounded-lg border bg-white p-4 shadow-sm focus:outline-none">
                  <input
                    type="radio"
                    {...register('activityLevel')}
                    value={level}
                    className="sr-only"
                  />
                  <span className="flex flex-1">
                    <span className="flex flex-col">
                      <span className={`block text-sm font-medium ${watch('activityLevel') === level ? 'text-green-900' : 'text-slate-900'}`}>
                        {level}
                      </span>
                    </span>
                  </span>
                  <span
                    className={`pointer-events-none absolute -inset-px rounded-lg border-2 ${
                      watch('activityLevel') === level ? 'border-green-600' : 'border-transparent'
                    }`}
                  />
                </label>
              ))}
            </div>
            {errors.activityLevel && <p className="mt-1 text-sm text-red-600">{errors.activityLevel.message}</p>}
          </div>

          {/* Allergies */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-2">Food Allergies & Sensitivities</label>
            <div className="flex flex-wrap gap-2">
              {COMMON_ALLERGIES.map((allergy) => {
                const isSelected = selectedAllergies?.includes(allergy);
                return (
                  <button
                    key={allergy}
                    type="button"
                    onClick={() => toggleAllergy(allergy)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                      isSelected 
                        ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100' 
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {allergy}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Saving...
              </>
            ) : (
              'Save Pet Profile'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
