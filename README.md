# linc-ui

A modern UI component library built with Vite, Material-UI, TypeScript, and Storybook.

## Features

- 🚀 Built with Vite for fast development and optimized builds
- 📘 TypeScript support with strict type checking
- 🎨 Material-UI integration for consistent design
- 📚 Storybook for component documentation and testing
- 🔧 ESLint and Prettier for code quality
- 📦 pnpm for efficient package management
- 👥 Developed by 大连林创科技有限公司 (songxiulin@linc-soft.com)
- 🔄 Supports React 18+ as peer dependency
- 🏷️ Package keywords: ui, components, react, typescript, material-ui, storybook

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 10.12.4

### Installation

```bash
pnpm install
```

### Development

Start the development server:

```bash
pnpm dev
```

Start Storybook for component development:

```bash
pnpm storybook
```

### Building

Build the library for production:

```bash
pnpm build
```

The build process creates the following distribution files:

- `./dist/linc-ui.cjs` - CommonJS build for Node.js
- `./dist/linc-ui.js` - ES Module build
- `./dist/index.d.ts` - Type definitions

### Code Quality

Run linting:

```bash
pnpm lint
```

Format code:

```bash
pnpm format
```

Type checking:

```bash
pnpm typecheck
```

## Available Scripts

The following scripts are available in the `package.json`:

- `pnpm dev` - Starts the development server
- `pnpm build` - Builds the library for production
- `pnpm storybook` - Starts Storybook in development mode on port 6006
- `pnpm build-storybook` - Builds the Storybook documentation
- `pnpm lint` - Runs ESLint to check code quality
- `pnpm format` - Formats code using Prettier
- `pnpm typecheck` - Performs TypeScript type checking
- `pnpm clean` - Cleans dist, storybook-static, and node_modules directories


## Tech Stack

The library uses the following technologies:

- **React** (^19.2.3) - A JavaScript library for building user interfaces
- **React DOM** (^19.2.3) - React package for working with the DOM
- **@types/react** (^19.2.8) - TypeScript definitions for React
- **@types/react-dom** (^19.2.3) - TypeScript definitions for React DOM
- **@vitejs/plugin-react** (^5.1.2) - Vite plugin for React projects
- **Material-UI** (^7.3.7) - A popular React UI framework
- **Emotion** (^11.14.0, ^11.14.1) - For styling components
- **TypeScript** (^5.9.3) - For static type checking
- **Vite** (^7.3.1) - For fast development and building
- **Storybook** (^10.1.11) - For component development and documentation

## Project Structure

```
linc-ui/
├── src/                    # Component source code
│   ├── components/         # UI components
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Utility functions
│   └── index.ts            # Main entry point
├── stories/                # Storybook story files
├── dist/                   # Build output
└── package.json            # Project dependencies and scripts
```

## License

ISC