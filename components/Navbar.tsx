'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { BookOpen, Building2, Scale, DollarSign, Package } from 'lucide-react'

interface NavbarProps {
  selectedDepartment: string
  onDepartmentChange: (department: string) => void
}

const departments = [
  { id: 'all', label: 'All Prompts', icon: BookOpen },
  { id: 'HR', label: 'HR', icon: Building2 },
  { id: 'Legal', label: 'Legal', icon: Scale },
  { id: 'Finance', label: 'Finance', icon: DollarSign },
  { id: 'Procurement', label: 'Procurement', icon: Package },
]

export const Navbar: React.FC<NavbarProps> = ({ selectedDepartment, onDepartmentChange }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl border-b border-gray-200/50 shadow-sm shadow-gray-900/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo/Brand */}
          <div className="flex items-center gap-3">
            <Image
              src="/solutions-logo.png"
              alt="Solutions+"
              width={200}
              height={50}
              priority
              className="h-12 w-auto"
            />
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-3">
            {departments.map((dept) => {
              const Icon = dept.icon
              const isActive = selectedDepartment === dept.id
              
              return (
                <motion.button
                  key={dept.id}
                  onClick={() => onDepartmentChange(dept.id)}
                  className={`
                    relative flex items-center gap-2.5 px-5 py-3 font-semibold text-sm transition-all
                    ${isActive 
                      ? 'text-[#7C3AED]' 
                      : 'text-gray-600 hover:text-gray-900'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}
                >
                  <Icon className="w-4 h-4" />
                  <span>{dept.label}</span>
                  
                  {/* Smooth underline animation */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7C3AED] rounded-full"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  
                  {/* Background pill on active */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabBackground"
                      className="absolute inset-0 bg-[#7C3AED]/5 rounded-xl -z-10"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <select
              value={selectedDepartment}
              onChange={(e) => onDepartmentChange(e.target.value)}
              className="px-4 py-3 bg-white border-2 border-gray-200 rounded-xl font-bold text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-text focus:border-primary-text transition-all"
            >
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  )
}

