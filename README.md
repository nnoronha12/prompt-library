# Solutions+ AI Prompt Library

A curated collection of tested prompt templates designed to help employees across departments interact effectively with AI tools.

![Version](https://img.shields.io/badge/version-1.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

## 🌟 Features

- **10 Pre-Built Prompt Templates** across HR, Legal, Finance, Procurement, and general use
- **Sticky Navigation Bar** - Quick access to all departments with active tab highlighting
- **Advanced Search & Filtering** - Find prompts by title, description, tags, or use cases
- **Department-Based Organization** - Filter prompts by department via navbar or mobile dropdown
- **Beautiful Modern UI** - Professional design with smooth animations
- **Copy-to-Clipboard** - Easily copy prompt templates for use
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Detailed Prompt Views** - View full prompt templates with metadata and usage instructions

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd prompt-library-s+
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Project Structure

```
prompt-library-s+/
├── app/                      # Next.js app directory
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── components/              # React components
│   ├── ui/                  # Reusable UI components
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── Select.tsx
│   ├── Navbar.tsx           # Navigation bar with department tabs
│   ├── PromptCard.tsx       # Prompt card component
│   └── PromptDetail.tsx     # Prompt detail modal
├── data/                    # Data files
│   └── prompts.json         # Prompt library data
├── types/                   # TypeScript types
│   └── prompt.ts
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Project dependencies
```

## 🎨 Design System

The application uses a cohesive design system based on Solutions+ branding:

### Colors
- **Primary**: Purple gradient (#DED7FE, #C7BFF0, #EDE9FE)
- **Primary Text**: #7437FF
- **Secondary**: #A78BFA
- **Accent**: #F3E8FF

### Design Patterns
- Glass morphism effects with backdrop blur
- Smooth animations using Framer Motion
- Premium shadows and gradients
- Floating blob animations in the background

## 📝 Available Prompts

The library includes 10 prompt templates:

1. **PR-001**: Summarize Report for Executive (All)
2. **PR-002**: Leave Balance Query (HR)
3. **PR-003**: Performance Review Schedule (HR)
4. **PR-004**: Draft Governance Memo (Legal)
5. **PR-005**: Compare Vendor Quotes (Procurement)
6. **PR-006**: Expense Variance Report (Finance)
7. **PR-007**: Generate Purchase Order (Procurement)
8. **PR-008**: Create Meeting Agenda (All)
9. **PR-009**: Summarize Legal Document (Legal)
10. **PR-010**: Generate Revenue Chart (Finance)

## 🔧 Customization

### Adding New Prompts

Edit `data/prompts.json` and add a new prompt object:

```json
{
  "id": "PR-XXX",
  "title": "Your Prompt Title",
  "department": "Department Name",
  "description": "Brief description",
  "prompt_template": "Your prompt template with {placeholders}",
  "use_cases": ["Use case 1", "Use case 2"],
  "tags": ["tag1", "tag2"],
  "author": "Author Name",
  "created_at": "YYYY-MM-DD",
  "status": "approved"
}
```

### Modifying Brand Colors

Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: {
    DEFAULT: '#YOUR_COLOR',
    // ...
  }
}
```

## 🛠️ Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

### Build for production:
```bash
npm run build
```

### Start production server:
```bash
npm start
```

### Deploy to Vercel:
```bash
vercel
```

## 📄 License

This project is proprietary to Solutions+ and is intended for internal use only.

## 👥 Contributing

To contribute new prompts or improvements:

1. Create a new branch from `main`
2. Make your changes
3. Submit a pull request with a clear description
4. Ensure prompts follow the company's formal, professional tone

## 📞 Support

For questions or support, contact the AI Team at Solutions+.

---

**Last Updated**: October 29, 2025  
**Version**: 1.0

