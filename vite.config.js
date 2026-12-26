import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
const url=(process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && 'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL) || process.env.URL || 'http://localhost:4173').replace(/\/$/,'')
export default defineConfig({plugins:[react(),tailwind(),{name:'seo',generateBundle(){
for(const [fileName,source] of Object.entries({'robots.txt':'User-agent: *\nAllow: /\nSitemap: '+url+'/sitemap.xml','sitemap.xml':'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+url+'/</loc></url></urlset>'}))this.emitFile({type:'asset',fileName,source})
}}]})
