import { defineConfig, type PluginOption } from 'vite'

export default defineConfig(() => {
  const plugins: PluginOption[] = []
  return {
    plugins,
    base: './',
    server: {
      allowedHosts: true as const,
    },
  }
})
