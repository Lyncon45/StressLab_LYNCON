import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Relative assets make the production bundle work from a GitHub Pages project path.
export default defineConfig({ base: './', plugins: [react()] });
