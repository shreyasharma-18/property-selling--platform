import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '../../context/AuthContext'
import Button from '../common/Button'

const schema = yup.object({
  companyName: yup.string().required('Company name is required'),
  contactPerson: yup.string().required('Contact person is required'),
  registrationId: yup.string().required('Registration ID is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone number is required'),
  password: yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/^(?=.*[A-Za-z])(?=.*\d)/, 'Password must contain at least one letter and one number')
    .required('Password is required'),
  passwordConfirm: yup.string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
  website: yup.string().url('Must be a valid URL').optional(),
})

const BuilderRegisterForm = () => {
  const { register: registerBuilder } = useAuth()
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data) => {
    setLoading(true)
    await registerBuilder(data, 'builder')
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Company Name
          </label>
          <input
            {...register('companyName')}
            type="text"
            className={`w-full px-4 py-3 rounded-lg border ${
              errors.companyName ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
            } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
            placeholder="Apex Development Group"
          />
          {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Contact Person
          </label>
          <input
            {...register('contactPerson')}
            type="text"
            className={`w-full px-4 py-3 rounded-lg border ${
              errors.contactPerson ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
            } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
            placeholder="Marcus Sterling"
          />
          {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Registration ID
          </label>
          <input
            {...register('registrationId')}
            type="text"
            className={`w-full px-4 py-3 rounded-lg border ${
              errors.registrationId ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
            } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
            placeholder="REG-882910"
          />
          {errors.registrationId && <p className="text-red-500 text-xs mt-1">{errors.registrationId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Phone Number
          </label>
          <input
            {...register('phone')}
            type="tel"
            className={`w-full px-4 py-3 rounded-lg border ${
              errors.phone ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
            } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
            placeholder="+1 (555) 000-0000"
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
          Work Email
        </label>
        <input
          {...register('email')}
          type="email"
          className={`w-full px-4 py-3 rounded-lg border ${
            errors.email ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
          } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
          placeholder="marcus@apexdev.com"
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
          Website (Optional)
        </label>
        <input
          {...register('website')}
          type="url"
          className={`w-full px-4 py-3 rounded-lg border ${
            errors.website ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
          } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
          placeholder="https://apexdev.com"
        />
        {errors.website && <p className="text-red-500 text-xs mt-1">{errors.website.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Password
          </label>
          <input
            {...register('password')}
            type="password"
            className={`w-full px-4 py-3 rounded-lg border ${
              errors.password ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
            } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
            placeholder="••••••••"
          />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Confirm Password
          </label>
          <input
            {...register('passwordConfirm')}
            type="password"
            className={`w-full px-4 py-3 rounded-lg border ${
              errors.passwordConfirm ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
            } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
            placeholder="••••••••"
          />
          {errors.passwordConfirm && <p className="text-red-500 text-xs mt-1">{errors.passwordConfirm.message}</p>}
        </div>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={loading}
        className="mt-2"
      >
        Create Builder Account
      </Button>
    </form>
  )
}

export default BuilderRegisterForm