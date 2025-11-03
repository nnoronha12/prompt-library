'use client'

import React from 'react'
import { Prompt } from '@/types/prompt'
import { ArrowRight } from 'lucide-react'

interface PromptCardProps {
  prompt: Prompt
  onViewDetails: (prompt: Prompt) => void
}

export const PromptCard: React.FC<PromptCardProps> = ({ prompt, onViewDetails }) => {

  return (
    <div 
      onClick={() => onViewDetails(prompt)}
      className="relative group h-full cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={`View details for ${prompt.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onViewDetails(prompt)
        }
      }}
    >
      {/* Liquid Glass Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-br from-[#7C3AED]/0 to-[#DDD7FE]/0 group-hover:from-[#7C3AED]/30 group-hover:to-[#DDD7FE]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
      
      {/* Card Container */}
      <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl border border-gray-200/60 shadow-sm group-hover:shadow-xl group-hover:border-[#7C3AED]/40 group-hover:scale-[1.02] transition-all duration-300 p-7 h-full flex flex-col">
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/0 to-[#DDD7FE]/0 group-hover:from-[#7C3AED]/5 group-hover:to-[#DDD7FE]/5 rounded-2xl transition-all duration-300 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col h-full">
          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#7C3AED] transition-colors leading-snug" style={{ fontFamily: '"SF Pro Display", -apple-system, system-ui, sans-serif' }}>
            {prompt.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-[15px] leading-relaxed mb-5 line-clamp-2 flex-grow opacity-80" style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}>
            {prompt.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {prompt.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="text-xs px-3 py-1.5 bg-gray-100/80 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors backdrop-blur-sm"
                style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}
              >
                {tag}
              </span>
            ))}
            {prompt.tags.length > 3 && (
              <span className="text-xs px-3 py-1.5 bg-gray-100/80 text-gray-700 rounded-lg font-semibold backdrop-blur-sm">
                +{prompt.tags.length - 3}
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-5 border-t border-gray-200/60">
            <span className="text-xs font-semibold px-4 py-2 rounded-full bg-gradient-to-br from-[#7C3AED]/10 to-[#DDD7FE]/10 text-[#7C3AED] border border-[#7C3AED]/20">
              {prompt.department}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onViewDetails(prompt)
              }}
              className="flex items-center gap-2 text-sm font-semibold text-[#7C3AED] hover:gap-3 transition-all"
              style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}
              aria-label={`View details for ${prompt.title}`}
            >
              View Details
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

