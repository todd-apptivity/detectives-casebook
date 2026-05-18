import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { contactFormMiddleware } from './src/server/contactFormMiddleware';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'contact-form-middleware',
      configureServer(server) {
        server.middlewares.use(contactFormMiddleware);
      },
    },
  ],
});
