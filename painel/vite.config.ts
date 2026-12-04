import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: o build abre de qualquer pasta, inclusive como arquivo estático
export default defineConfig({ plugins: [react()], base: './' })
