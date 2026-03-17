# oh-my-pi-goodies

Open source extensions, skills, and tools for [OMP (Oh-My-Pi)](https://github.com/can1357/oh-my-pi), the AI coding agent for the terminal.

## What's Inside

This monorepo contains a collection of OMP add-ons:

- **Extensions** — Tools, commands, hooks, and custom renderers for the coding agent
- **Skills** — Reusable knowledge/instructions context
- **Tools** — Custom utilities and integrations

## Installation

### Install Everything

```bash
omp plugin install @egyptianbman/omp-goodies[*]
```

### Install Specific Packages

Each package can be installed independently:

```bash
omp plugin install @egyptianbman/omp-goodies-safety        # Safety gates
omp plugin install @egyptianbman/omp-goodies-utils         # Utility tools
# ... more packages
```

### Install with Feature Selection

Some packages support optional features:

```bash
omp plugin install @egyptianbman/omp-goodies-safety[strict-mode,logging]
```

## Packages

| Package | Type | Description |
|---------|------|-------------|
| (add packages as they're created) | | |

## Development

### Setup

```bash
npm install
```

### Testing

```bash
npm run test          # Run tests once
npm run test:watch   # Run tests in watch mode
```

### Linting & Type Checking

```bash
npm run lint         # Check formatting and issues
npm run lint:fix     # Auto-fix formatting
npm run typecheck    # Run TypeScript compiler
npm run check        # Run all checks
```

### Add a New Package

```bash
mkdir -p packages/omp-my-extension
cd packages/omp-my-extension

# Create package.json with:
# - "name": "@egyptianbman/omp-my-extension"
# - "omp": { "extensions": ["./index.ts"] }
# - peer dependency on @oh-my-pi/pi-coding-agent
```

## Publishing

Packages are automatically published to npm on release:

1. Update version in package `package.json`
2. Create and push a git tag: `git tag v1.0.0`
3. GitHub Actions publishes to npm

## Contributing

Contributions welcome! Please ensure:

- Code passes `npm run check`
- Tests exist and pass
- Changes are documented in README

## License

MIT

## Links

- [OMP Documentation](https://github.com/can1357/oh-my-pi/tree/main/packages/coding-agent/docs)
- [Extension Examples](https://github.com/can1357/oh-my-pi/tree/main/packages/coding-agent/examples/extensions)
- [Plugin Manager Docs](https://github.com/can1357/oh-my-pi/blob/main/docs/plugin-manager-installer-plumbing.md)
