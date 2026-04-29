import type { InputHTMLAttributes } from 'react'
import { forwardRef as reactForwardRef } from 'react'
import { cn } from '../../utils/cn'
import { Search } from 'lucide-react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: 'search' | 'none'
  containerClassName?: string
}

const Input = reactForwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, icon = 'none', containerClassName, id, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
    
    const baseStyles = 'w-full px-3 py-2 border rounded-lg text-gray-900 placeholder-gray-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed'
    
    const variants = {
      default: 'border-gray-300 focus:border-blue-500',
      error: 'border-red-500 focus:border-red-500 focus:ring-red-500'
    }

    return (
      <div className={cn('space-y-1', containerClassName)}>
        {label && (
          <label 
            htmlFor={inputId}
            className="block text-sm font-medium text-gray-700"
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          {icon === 'search' && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
          )}
          
          <input
            id={inputId}
            className={cn(
              baseStyles,
              variants[error ? 'error' : 'default'],
              icon === 'search' && 'pl-10',
              className
            )}
            ref={ref}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
        </div>
        
        {error && (
          <p 
            id={`${inputId}-error`}
            className="text-sm text-red-600"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
