# linc-ui

A modern UI component library built with TypeScript, Vite, Material-UI, and Storybook.

## Features

- 🚀 Built with Vite for fast development and optimized builds
- 📘 TypeScript support with strict type checking
- 🎨 Material-UI integration for consistent design
- 📚 Storybook for component documentation and testing
- 🔧 ESLint and Prettier for code quality
- 📦 pnpm for efficient package management

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0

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

## Project Structure

```
linc-ui/
├── src/                    # Component source code
│   ├── components/         # UI components
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Utility functions
│   └── index.ts           # Main entry point
├── stories/               # Storybook story files
├── dist/                  # Build output
├── .storybook/            # Storybook configuration
└── package.json           # Project dependencies and scripts
```

## License

MIT