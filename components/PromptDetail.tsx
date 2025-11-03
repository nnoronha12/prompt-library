'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Prompt } from '@/types/prompt'
import { Button } from './ui/Button'
import { X, Copy, Check, FileText, Tag, Building2 } from 'lucide-react'

interface PromptDetailProps {
  prompt: Prompt | null
  isOpen: boolean
  onClose: () => void
}

export const PromptDetail: React.FC<PromptDetailProps> = ({ prompt, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false)

  if (!prompt) return null

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(prompt.prompt_template)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-md z-40 flex items-center justify-center p-4 sm:p-6"
            onClick={onClose}
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 24 }}
              transition={{ type: 'spring', duration: 0.4, bounce: 0.25 }}
              className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Header */}
            <div className="flex items-start justify-between p-6 sm:p-8 border-b border-gray-200 bg-white">
              <div className="flex-1 pr-6 sm:pr-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#EAE4FF] text-[#7C3AED] rounded-lg text-sm font-semibold">
                    <Building2 className="w-3.5 h-3.5" />
                    {prompt.department}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-tight" style={{ fontFamily: '"SF Pro Display", -apple-system, system-ui, sans-serif' }}>
                  {prompt.title}
                </h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed" style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}>
                  {prompt.description}
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-105"
                aria-label="Close"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
              </button>
            </div>

            {/* Content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-gray-50/50">
              {/* Prompt Template */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-6">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-bold text-gray-900" style={{ fontFamily: '"SF Pro Display", -apple-system, system-ui, sans-serif' }}>
                    Prompt Template
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopyPrompt}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 mr-1.5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-1.5" />
                        Copy Prompt
                      </>
                    )}
                  </Button>
                </div>
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                  <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono leading-relaxed" style={{ fontFamily: '"SF Mono", Monaco, Menlo, monospace' }}>
                    {prompt.prompt_template}
                  </pre>
                </div>
                <div className="mt-4 p-4 bg-blue-50/50 border border-blue-200/60 rounded-xl">
                  <p className="text-sm text-blue-900 leading-relaxed" style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}>
                    <strong className="font-semibold">Note:</strong> Replace placeholders (e.g., <code className="px-1.5 py-0.5 bg-blue-100/70 rounded text-xs font-mono">{'{report_title}'}</code>, <code className="px-1.5 py-0.5 bg-blue-100/70 rounded text-xs font-mono">{'{employee_id}'}</code>) with your actual data when using this prompt.
                  </p>
                </div>
              </div>

              {/* Use Cases */}
              <div className="mb-6 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="p-1.5 bg-[#EAE4FF] rounded-lg">
                    <FileText className="w-4 h-4 text-[#7C3AED]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900" style={{ fontFamily: '"SF Pro Display", -apple-system, system-ui, sans-serif' }}>
                    Use Cases
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {prompt.use_cases.map((useCase, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-[#EAE4FF]/50 text-[#7C3AED] rounded-lg text-sm font-semibold border border-[#7C3AED]/10 hover:bg-[#EAE4FF] hover:shadow-sm transition-all"
                      style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}
                    >
                      {useCase}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="p-1.5 bg-[#EAE4FF] rounded-lg">
                    <Tag className="w-4 h-4 text-[#7C3AED]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900" style={{ fontFamily: '"SF Pro Display", -apple-system, system-ui, sans-serif' }}>
                    Tags
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {prompt.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                      style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 p-6 sm:p-8 bg-white">
              <div className="flex flex-col sm:flex-row justify-end gap-3">
                <Button variant="outline" onClick={onClose}>
                  Close
                </Button>
                <Button variant="primary" onClick={handleCopyPrompt}>
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy & Use Prompt
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}



