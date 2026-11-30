import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// La librería (componentes, íconos, templates, utils) vive en `lib/` y los tokens
// en `tokens/`: son lo que se publica como paquete. `examples/` son pantallas de
// ejemplo que solo usa la documentación (ScreenFrame).
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@kit': path.resolve(__dirname, 'lib'),
      '@tokens': path.resolve(__dirname, 'tokens'),
      '@examples': path.resolve(__dirname, 'examples'),
    },
  },
});
