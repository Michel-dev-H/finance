import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // ATENÇÃO AQUI: O nome entre as barras deve ser IGUAL ao nome do repositório no GitHub
  base: '/finance/', 
})