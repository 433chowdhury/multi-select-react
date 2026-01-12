# Build and Deployment Configuration

## NPM Package Structure

This project is configured to build and publish as an npm package with the following outputs:

### Build Outputs
- **dist/index.js** - CommonJS format for Node.js
- **dist/index.esm.js** - ES Module format for modern bundlers
- **dist/index.d.ts** - TypeScript type definitions
- **dist/styles.css** - Standalone CSS file
- **dist/*.d.ts** - Declaration files for all exported modules

## Package.json Key Fields

```json
{
  "name": "@tchowdhury/multi-select-react",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "types": "dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.esm.js",
      "require": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./styles": "./dist/styles.css"
  },
  "files": ["dist"]
}
```

## How to Import

Users can import the component in different ways:

```tsx
// ESM (recommended)
import { MultiSelect } from '@tchowdhury/multi-select-react';

// CommonJS
const { MultiSelect } = require('@tchowdhury/multi-select-react');

// With styles
import '@tchowdhury/multi-select-react/styles';
```

## Build Process

### Development
```bash
npm run dev
# Watches src/ for changes and compiles TypeScript
```

### Production Build
```bash
npm run build
# 1. Compiles TypeScript to JavaScript
# 2. Generates type definitions
# 3. Bundles ESM version
# 4. Creates CommonJS version
# 5. Generates source maps
```

## Peer Dependencies

The package defines React and React-DOM as peer dependencies:

```json
"peerDependencies": {
  "react": "^16.8.0 || ^17.0.0 || ^18.0.0",
  "react-dom": "^16.8.0 || ^17.0.0 || ^18.0.0"
}
```

This means:
- Users must have React and React-DOM installed
- Component works with React 16.8+, 17.x, and 18.x
- Reduces bundle size by not bundling React

## Publishing Steps

### 1. Prepare Release
```bash
# Update version
npm version minor

# Build
npm run build

# Verify dist/ has all files
ls -la dist/
```

### 2. Create .npmrc (optional but recommended)
```bash
# In project root or home directory
echo "//registry.npmjs.org/:_authToken=YOUR_NPM_TOKEN" > ~/.npmrc
```

### 3. Publish
```bash
# Dry run (preview what will be published)
npm publish --dry-run

# Actual publish
npm publish

# For scoped package
npm publish --access public
```

### 4. Verify
```bash
npm view @tchowdhury/multi-select-react
```

## CI/CD Integration

### GitHub Actions Example
```yaml
name: Publish to NPM

on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'
      - run: npm ci
      - run: npm run build
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

## Version Management

Follow semantic versioning:
- **MAJOR** (1.0.0) - Breaking changes
- **MINOR** (1.1.0) - New features, backward compatible
- **PATCH** (1.0.1) - Bug fixes

```bash
npm version major|minor|patch
```

## Distribution Files Checklist

After `npm run build`, verify:

- [ ] dist/index.js (CommonJS)
- [ ] dist/index.esm.js (ES Module)
- [ ] dist/index.d.ts (Type definitions)
- [ ] dist/styles.css (Styles)
- [ ] dist/*.map (Source maps)

## Important Notes

1. **No dist/ in version control** - dist/ is generated from src/
2. **Add to .gitignore** - dist/ is already in .gitignore
3. **Update package version before publish** - Use `npm version`
4. **Test locally first** - Use `npm link` to test before publishing
5. **Include README and LICENSE** - npm requires these

## Testing Package Locally

Before publishing to npm:

```bash
# Create link
npm link

# In another project
npm link @tchowdhury/multi-select-react

# Test the integration
# ... use the component ...

# Unlink when done
npm unlink @tchowdhury/multi-select-react
```

## Troubleshooting

### Build fails
```bash
# Clean and rebuild
rm -rf dist/
npm run build
```

### TypeScript errors
```bash
# Check tsconfig.json
npx tsc --noEmit
```

### Module not found after install
- Verify `package.json` has correct `main` and `module` fields
- Check `files` array includes dist/
- Rebuild: `npm run build`

## Version History Template

```markdown
# Changelog

## [1.0.0] - 2024-01-08
### Added
- Initial release
- Multi/single select modes
- Search functionality
- Keyboard navigation
- WCAG accessibility

### Fixed
- Initial release

### Changed
- Initial release
```

## Troubleshooting Common Issues

### Issue: Module not found in consuming project
**Solution**: Verify `main`, `module`, and `types` fields in package.json

### Issue: CSS not imported
**Solution**: Users need to explicitly import styles: `import '@tchowdhury/multi-select-react/styles'`

### Issue: Types not found
**Solution**: Build must be run: `npm run build` generates .d.ts files

### Issue: Can't publish
**Solution**: 
- Check npm login: `npm whoami`
- Verify package name is available
- Check for private field: `"private": false`

---

For more info, see [NPM Package Documentation](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)
