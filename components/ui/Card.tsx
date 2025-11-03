'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  onClick
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-2xl p-6 border border-gray-200 shadow-md ${hover ? 'hover:shadow-xl hover:border-primary-text cursor-pointer' : ''} transition-all duration-300 ${className}`}
      onClick={onClick}
      whileHover={hover ? { y: -4 } : {}}
    >
      {children}
    </motion.div>
  )
}

