# Quiz Room App

A Next.js application for creating and managing quiz rooms with AI-generated questions.

## Project Structure

```
quiz-room/
├── app/                    # Next.js App Router
│   ├── actions/           # Server actions
│   ├── layout.jsx         # Root layout
│   └── page.jsx          # Home page
├── src/                   # Source code
│   ├── components/        # React components
│   │   ├── ui/           # Essential UI components (8 files)
│   │   └── quiz-room.jsx # Main quiz component
│   ├── lib/              # Utility functions
│   └── styles/           # Global styles
├── public/               # Static assets (empty)
└── package.json         # Dependencies
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   # or
   pnpm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   # or
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- Create quiz rooms with custom topics
- AI-powered question generation
- Multiple question types (multiple choice, true/false, etc.)
- Configurable difficulty levels and timing
- Modern UI with Tailwind CSS

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Radix UI components
- Lucide React icons
