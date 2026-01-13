import type { UseFormRegister, FieldErrors } from 'react-hook-form';
import type { JobFormData } from '../../../../lib/schemas/jobSchema';

interface Props {
  register: UseFormRegister<JobFormData>;
  errors: FieldErrors<JobFormData>;
}

export const JobDetailsSection = ({ register, errors }: Props) => (
  <div className="space-y-8">
    <div>
      <label className="block text-base font-medium text-gray-700 mb-2">
        Job Description <span className="text-red-500">*</span>
      </label>
      <textarea
        rows={6}
        className="w-full px-4 py-3 border-2 border-gray-800 rounded-lg focus:border-red-800 focus:ring-4 focus:ring-red-800/20 outline-none transition-all"
        placeholder="Describe the role in detail..."
        {...register('description')}
      />
      {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
    </div>

    <div>
      <label className="block text-base font-medium text-gray-700 mb-2">Key Responsibilities</label>
      <textarea rows={4} className="w-full px-4 py-3 border-2 border-gray-800 rounded-lg focus:border-red-800 focus:ring-4 focus:ring-red-800/20 outline-none transition-all" placeholder="List main duties..." {...register('responsibilities')} />
    </div>

    <div>
      <label className="block text-base font-medium text-gray-700 mb-2">Required Qualifications</label>
      <textarea rows={3} className="w-full px-4 py-3 border-2 border-gray-800 rounded-lg focus:border-red-800 focus:ring-4 focus:ring-red-800/20 outline-none transition-all" placeholder="e.g. BS in Computer Science..." {...register('qualification')} />
    </div>

    <div>
      <label className="block text-base font-medium text-gray-700 mb-2">Benefits & Perks</label>
      <textarea rows={3} className="w-full px-4 py-3 border-2 border-gray-800 rounded-lg focus:border-red-800 focus:ring-4 focus:ring-red-800/20 outline-none transition-all" placeholder="e.g. Health insurance..." {...register('benefits')} />
    </div>
  </div>
);