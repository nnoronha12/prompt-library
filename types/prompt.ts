export interface Prompt {
  id: string
  title: string
  department: string
  description: string
  prompt_template: string
  use_cases: string[]
  tags: string[]
  author: string
  created_at: string
  status: string
}

export interface PromptLibrary {
  library_name: string
  version: string
  last_updated: string
  brand_tone: string
  description: string
  prompts: Prompt[]
}

