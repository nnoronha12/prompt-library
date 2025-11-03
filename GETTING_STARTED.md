# Getting Started with Solutions+ AI Prompt Library

## Quick Start

Follow these steps to run the application:

### 1. Install Dependencies

```bash
cd /Users/Nigel/prompt-library-s+
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (for animations)
- Lucide React (for icons)

### 2. Run the Development Server

```bash
npm run dev
```

The application will start on [http://localhost:3000](http://localhost:3000)

### 3. Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000) to see your AI Prompt Library!

## What You'll See

### Home Page Features:
1. **Hero Section** - Library title, description, and stats
2. **Search Bar** - Search prompts by title, description, tags, or use cases
3. **Department Filter** - Filter prompts by department (All, HR, Legal, Finance, Procurement)
4. **Prompt Cards** - Grid of all available prompts with:
   - Department badge
   - Title and description
   - Use cases
   - Tags
   - "View Details" button

### Prompt Details:
Click any prompt card to see:
- Full prompt template
- Complete metadata (author, created date, department)
- All use cases and tags
- Copy-to-clipboard functionality

## Design Features

✨ **Glass Morphism Design** - Modern, semi-transparent cards with backdrop blur  
🎨 **Purple Brand Theme** - Consistent with Solutions+ branding  
⚡ **Smooth Animations** - Framer Motion powered transitions  
📱 **Fully Responsive** - Works on desktop, tablet, and mobile  
🔍 **Advanced Search** - Filter by multiple criteria  
🎯 **Intuitive UX** - Easy navigation and clear information hierarchy

## Next Steps

### Add More Prompts
Edit `data/prompts.json` to add new prompt templates.

### Customize Branding
Edit `tailwind.config.ts` to adjust colors and design tokens.

### Deploy
```bash
npm run build
npm start
```

Or deploy to Vercel for free hosting:
```bash
npx vercel
```

## Need Help?

Check the main README.md for full documentation, or contact the AI Team.

---

**Happy Prompting! 🚀**

