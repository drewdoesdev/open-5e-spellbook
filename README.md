# React Vite Boilerplate

A production-ready React boilerplate (built with v0) following Bulletproof React architecture standards with Vite and SCSS modules (mostly; this project isn't about pitch perfect SCSS module and Vite best practices so there might be some human tweaking needed here).

## Features

- ⚡️ Vite for fast development and optimized builds
- ⚛️ React 18 with TypeScript
- 🎨 SCSS Modules for scoped styling
- 📁 Feature-based folder structure (Bulletproof React)
- 🛣️ React Router for navigation
- 🎯 Path aliases for clean imports
- 🔧 ESLint configuration

## Project Structure

\`\`\`
src/
├── features/          # Feature-based modules
│   └── home/
│       ├── components/
│       └── routes/
├── components/        # Shared components
│   ├── layouts/
│   └── ui/
├── hooks/            # Custom React hooks
├── lib/              # Third-party library configurations
├── utils/            # Utility functions
├── types/            # TypeScript type definitions
├── config/           # App configuration
├── styles/           # Global styles and variables
├── providers/        # React context providers
└── routes/           # Route definitions
\`\`\`

## Getting Started

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Start development server:
\`\`\`bash
npm run dev
\`\`\`

3. Build for production:
\`\`\`bash
npm run build
\`\`\`

## Path Aliases

The project uses path aliases for cleaner imports:

- `@/` - src directory
- `@/features` - features directory
- `@/components` - shared components
- `@/hooks` - custom hooks
- `@/utils` - utility functions
- `@/types` - type definitions
- `@/config` - configuration
- `@/styles` - styles

## SCSS Modules

All component styles use SCSS modules for scoped styling. Global variables are automatically imported in all SCSS files.
