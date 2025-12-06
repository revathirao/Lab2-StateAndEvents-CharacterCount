# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```


import React from 'react';
import { TextInput } from '../TextInput/TextInput';
import { StatsDisplay } from '../StatsDisplay/StatsDisplay';
import type { CharacterCounterProps, TextStats } from '../../types';

// Props interface: combines runtime data + optional config
interface Props extends CharacterCounterProps {
  text: string;
  stats: TextStats;
  onTextChange: (value: string) => void;
}

export const CharacterCounter: React.FC<Props> = ({
  text,
  stats,
  onTextChange,
  minWords,
  maxWords,
  targetReadingTime,
}) => {
  const isTooShort = minWords ? stats.wordCount < minWords : false;
  const isTooLong = maxWords ? stats.wordCount > maxWords : false;
  const readingTimeReached = targetReadingTime
    ? stats.readingTime >= targetReadingTime
    : false;

  return (
    <div className="space-y-4">
      <TextInput onTextChange={onTextChange} initialValue={text} />

      <StatsDisplay stats={stats} showReadingTime={true} />

      <div className="text-sm space-y-1">
        {minWords && (
          <p className={isTooShort ? 'text-red-600 font-bold' : ''}>
            Min Words: {minWords}
          </p>
        )}
        {maxWords && (
          <p className={isTooLong ? 'text-red-600 font-bold' : ''}>
            Max Words: {maxWords}
          </p>
        )}
        {targetReadingTime && (
          <p className={readingTimeReached ? 'text-green-600 font-bold' : ''}>
            Target Reading Time: {targetReadingTime} min
          </p>
        )}
      </div>

      {targetReadingTime && (
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 transition-all"
            style={{
              width: `${Math.min((stats.readingTime / targetReadingTime) * 100, 100)}%`,
            }}
          />
        </div>
      )}
    </div>
  );
};
