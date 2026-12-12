import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  // Social crawlers need an absolute image URL. Use the actual Vercel host,
  // not the original portfolio's domain, when building a new deployment.
  const env = loadEnv(mode, '.', 'VERCEL_')
  const host = env.VERCEL_ENV === 'production'
    ? env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL
    : env.VERCEL_URL
  return {
    plugins: [react(), tailwindcss(), {
      name: 'deployment-social-preview',
      transformIndexHtml(html) {
        if (!host) return html
        const origin = new URL('https://' + host).origin
        return {
          html: html.replace('content="/social-preview.jpg"', 'content="' + origin + '/social-preview.jpg"'),
          tags: [{ tag: 'meta', attrs: { property: 'og:url', content: origin + '/' }, injectTo: 'head' }],
        }
      },
    }],
  }
})
