'use client'

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Sparkles, Filter, BookOpen } from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { PromptCard } from '@/components/PromptCard'
import { PromptDetail } from '@/components/PromptDetail'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { Prompt } from '@/types/prompt'
import promptLibraryData from '@/data/prompts.json'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const prompts = promptLibraryData.prompts as Prompt[]

  // Filter prompts
  const filteredPrompts = useMemo(() => {
    return prompts.filter(prompt => {
      const matchesSearch = searchQuery === '' || 
        prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        prompt.use_cases.some(uc => uc.toLowerCase().includes(searchQuery.toLowerCase()))
      
      const matchesDepartment = selectedDepartment === 'all' || prompt.department === selectedDepartment
      
      return matchesSearch && matchesDepartment
    })
  }, [prompts, searchQuery, selectedDepartment])

  const handleViewDetails = (prompt: Prompt) => {
    setSelectedPrompt(prompt)
    setIsDetailOpen(true)
  }

  const handleCloseDetail = () => {
    setIsDetailOpen(false)
    setTimeout(() => setSelectedPrompt(null), 300)
  }

  // Get stats
  const stats = {
    total: prompts.length,
    departments: new Set(prompts.map(p => p.department)).size,
    tags: new Set(prompts.flatMap(p => p.tags)).size
  }

  return (
    <main className="min-h-screen bg-[#F9F9FB] relative overflow-hidden">
      {/* Ambient Background Layer - Apple-style depth */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Radial gradient top-left lavender */}
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-gradient-radial from-[#EEE9FF]/15 via-[#EEE9FF]/5 to-transparent blur-3xl"></div>
        
        {/* Radial gradient top-right blue-gray */}
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-gradient-radial from-[#F0F4FF]/12 via-[#F0F4FF]/4 to-transparent blur-3xl"></div>
        
        {/* Soft diagonal sweep across middle */}
        <div className="absolute top-1/4 left-1/4 w-full h-[600px] bg-gradient-to-br from-[#DDD7FE]/8 via-transparent to-[#F0F4FF]/6 blur-2xl rotate-12 transform"></div>
        
        {/* Glass reflection effect - light hitting interface */}
        <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-white/20 rounded-full blur-3xl opacity-40"></div>
        
        {/* Bottom ambient glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-gradient-to-t from-[#EEE9FF]/8 to-transparent blur-2xl"></div>
      </div>

      {/* Navigation Bar - Enhanced contrast */}
      <div className="relative z-40">
        <Navbar 
          selectedDepartment={selectedDepartment} 
          onDepartmentChange={setSelectedDepartment}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section - Apple-grade polish with depth shadow */}
        <section className="relative pt-16 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="max-w-6xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Title with depth shadow */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#7C3AED]/5 to-transparent blur-2xl opacity-50 translate-y-8"></div>
                <h1 className="relative text-6xl md:text-7xl font-bold tracking-tight text-gray-900 mb-4 leading-[1.1]" style={{ fontFamily: '"SF Pro Display", -apple-system, system-ui, sans-serif' }}>
                  AI Prompt Library
                </h1>
              </div>
              
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed opacity-70" style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}>
                {promptLibraryData.description}
              </p>

              {/* Stats - Liquid Glass Cards */}
              <div className="flex flex-wrap justify-center gap-6 text-base">
                <motion.div 
                  className="relative group"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/10 to-[#DDD7FE]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex items-center gap-4 bg-white/80 backdrop-blur-xl px-6 py-4 rounded-2xl shadow-sm border border-gray-200/50 hover:border-[#7C3AED]/30 transition-all duration-300">
                    <div className="p-2.5 bg-gradient-to-br from-[#7C3AED]/10 to-[#DDD7FE]/10 rounded-xl">
                      <BookOpen className="w-5 h-5 text-[#7C3AED]" />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold text-gray-900 text-2xl" style={{ fontFamily: '"SF Mono", "Monaco", "Menlo", "Consolas", monospace' }}>{stats.total}</span>
                      <span className="text-gray-500 text-sm font-medium">Prompts</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  className="relative group"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/10 to-[#DDD7FE]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex items-center gap-4 bg-white/80 backdrop-blur-xl px-6 py-4 rounded-2xl shadow-sm border border-gray-200/50 hover:border-[#7C3AED]/30 transition-all duration-300">
                    <div className="p-2.5 bg-gradient-to-br from-[#7C3AED]/10 to-[#DDD7FE]/10 rounded-xl">
                      <Filter className="w-5 h-5 text-[#7C3AED]" />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold text-gray-900 text-2xl" style={{ fontFamily: '"SF Mono", "Monaco", "Menlo", "Consolas", monospace' }}>{stats.departments}</span>
                      <span className="text-gray-500 text-sm font-medium">Departments</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  className="relative group"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/10 to-[#DDD7FE]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex items-center gap-4 bg-white/80 backdrop-blur-xl px-6 py-4 rounded-2xl shadow-sm border border-gray-200/50 hover:border-[#7C3AED]/30 transition-all duration-300">
                    <div className="p-2.5 bg-gradient-to-br from-[#7C3AED]/10 to-[#DDD7FE]/10 rounded-xl">
                      <Sparkles className="w-5 h-5 text-[#7C3AED]" />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold text-gray-900 text-2xl" style={{ fontFamily: '"SF Mono", "Monaco", "Menlo", "Consolas", monospace' }}>{stats.tags}</span>
                      <span className="text-gray-500 text-sm font-medium">Categories</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Frosted Glass Search Section */}
        <section className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {/* Frosted Glass Search Bar */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED]/20 to-[#DDD7FE]/20 rounded-3xl blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-700"></div>
                <div className="relative bg-white/70 backdrop-blur-2xl rounded-3xl border border-gray-200/60 shadow-lg shadow-gray-900/5 hover:border-[#7C3AED]/40 focus-within:border-[#7C3AED]/60 focus-within:ring-4 focus-within:ring-[#7C3AED]/10 transition-all duration-300">
                  <div className="flex items-center gap-4 px-6 py-4">
                    <Search className="w-5 h-5 text-gray-400 group-focus-within:text-[#7C3AED] transition-colors duration-300" />
                    <input
                      type="text"
                      placeholder="Search prompts by title, description, or tags..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 bg-transparent text-base text-gray-900 placeholder-gray-400 outline-none"
                      style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}
                      aria-label="Search prompts"
                    />
                  </div>
                </div>
              </div>
            
              {/* Results Count */}
              <motion.div 
                className="text-center pt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <span className="text-sm text-gray-500 font-medium">
                  Showing <span className="font-semibold text-[#7C3AED]" style={{ fontFamily: '"SF Mono", "Monaco", "Menlo", "Consolas", monospace' }}>{filteredPrompts.length}</span> of{' '}
                  <span className="font-semibold text-gray-900" style={{ fontFamily: '"SF Mono", "Monaco", "Menlo", "Consolas", monospace' }}>{prompts.length}</span> prompts
                  {selectedDepartment !== 'all' && (
                    <>
                      {' '}in <span className="font-semibold text-[#7C3AED]">{selectedDepartment}</span>
                      <button
                        onClick={() => setSelectedDepartment('all')}
                        className="ml-2 text-[#7C3AED] hover:text-[#6D28D9] text-sm font-semibold underline-offset-2 hover:underline transition-colors"
                      >
                        Clear Filter
                      </button>
                    </>
                  )}
                </span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Prompts Grid - Apple-grade fluid responsive grid */}
        <section className="pt-8 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {filteredPrompts.length > 0 ? (
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                layout
              >
                <AnimatePresence mode="popLayout">
                  {filteredPrompts.map((prompt, index) => (
                    <motion.div
                      key={prompt.id}
                      layout
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: Math.min(index * 0.03, 0.4),
                        ease: [0.22, 1, 0.36, 1],
                        layout: { duration: 0.4 }
                      }}
                    >
                      <PromptCard prompt={prompt} onViewDetails={handleViewDetails} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-center py-24"
              >
                <div className="relative inline-flex items-center justify-center w-24 h-24 mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/20 to-[#DDD7FE]/20 rounded-full blur-2xl"></div>
                  <div className="relative bg-gradient-to-br from-[#7C3AED]/10 to-[#DDD7FE]/10 rounded-full p-6">
                    <Search className="w-12 h-12 text-[#7C3AED]" />
                  </div>
                </div>
                <h3 className="text-3xl font-semibold text-gray-900 mb-3" style={{ fontFamily: '"SF Pro Display", -apple-system, system-ui, sans-serif' }}>No prompts found</h3>
                <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto opacity-70">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedDepartment('all')
                  }}
                  className="px-8 py-3.5 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition-all shadow-lg shadow-[#7C3AED]/25 hover:shadow-xl hover:shadow-[#7C3AED]/30 hover:scale-105 active:scale-100"
                  style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}
                >
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="relative border-t-2 border-gray-200 bg-gradient-to-b from-white to-gray-50 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <div className="mb-4">
              <Sparkles className="w-8 h-8 text-primary-text mx-auto mb-3" />
            </div>
            <p className="text-base font-semibold text-gray-900 mb-2">
              {promptLibraryData.library_name}
            </p>
            <p className="text-sm text-text-light mb-4">
              Version {promptLibraryData.version} • {promptLibraryData.brand_tone}
            </p>
            <div className="flex justify-center gap-6 text-xs text-text-light">
              <span className="flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                <span style={{ fontFamily: '"SF Mono", "Monaco", "Menlo", "Consolas", monospace' }}>{stats.total}</span> Prompts
              </span>
              <span className="flex items-center gap-1">
                <Filter className="w-3 h-3" />
                <span style={{ fontFamily: '"SF Mono", "Monaco", "Menlo", "Consolas", monospace' }}>{stats.departments}</span> Departments
              </span>
            </div>
          </div>
        </footer>
      </div>

      {/* Prompt Detail Modal */}
      <PromptDetail
        prompt={selectedPrompt}
        isOpen={isDetailOpen}
        onClose={handleCloseDetail}
      />
    </main>
  )
}



