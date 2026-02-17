import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '../../context/AuthContext'
import Button from '../common/Button'

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().required('Password is required'),
})

const LoginForm = ({ userType = 'user' }) => {
  const { login } = useAuth()
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data) => {
    setLoading(true)
    await login(data.email, data.password, userType)
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">
          Email Address
        </label>
        <div className="relative group">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
            mail
          </span>
          <input
            {...register('email')}
            type="email"
            className={`w-full pl-12 pr-4 py-3.5 bg-white dark:bg-slate-800/50 border ${
              errors.email ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
            } rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all dark:text-white`}
            placeholder="e.g. james@example.com"
          />
        </div>
        {errors.email && (
          <p className="text-red-500 text-xs mt-1 ml-1">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center ml-1">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Password
          </label>
          <a href="/forgot-password" className="text-sm font-bold text-primary hover:text-primary-dark transition-colors">
            Forgot password?
          </a>
        </div>
        <div className="relative group">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
            lock
          </span>
          <input
            {...register('password')}
            type="password"
            className={`w-full pl-12 pr-4 py-3.5 bg-white dark:bg-slate-800/50 border ${
              errors.password ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
            } rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all dark:text-white`}
            placeholder="••••••••"
          />
        </div>
        {errors.password && (
          <p className="text-red-500 text-xs mt-1 ml-1">{errors.password.message}</p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={loading}
        className="mt-4"
      >
        Sign In
      </Button>
    </form>
  )
}

export default LoginForm