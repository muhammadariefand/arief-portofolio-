import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Enable the React JSX transform and Fast Refresh for all .jsx files.
export default defineConfig({
  plugins: [react()],
});
