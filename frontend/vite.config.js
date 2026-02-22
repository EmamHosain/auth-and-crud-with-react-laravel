import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from '@tailwindcss/vite'; // Import the plugin

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
        tailwindcss(), // Add the plugin

  ],
  server:{
    // host: true,
    port : 3000,
    proxy: {
      '/api': 'http://localhost:8025',
    },
  }

});
