import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode
}

export const Input: React.FC<InputProps> = ({ icon, className = '', ...props }) => {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-light">
          {icon}
        </div>
      )}
      <input
        className={`w-full px-4 py-3.5 ${icon ? 'pl-12' : ''} bg-white rounded-xl border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-text focus:border-primary-text transition-all shadow-sm hover:border-gray-300 text-base ${className}`}
        {...props}
      />
    </div>
  )
}

