import puppeteer from 'puppeteer';
import { preview } from 'vite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// All routes to pre-render
const routes = [
  '/',
  '/about-us',
  '/contact-us',
  '/services',
  '/team',
  '/careers',
  '/blogs',
  '/technologies/react-js',
  '/technologies/angular',
  '/technologies/next-js',
  '/technologies/vue-js',
  '/technologies/svelte',
  '/technologies/java-development-services',
  '/technologies/nodejs-development-services',
  '/technologies/dot-net-development-company',
  '/technologies/python-development-company',
  '/technologies/laravel-development-company',
  '/technologies/spring-boot',
  '/technologies/react-native-app-development',
  '/technologies/flutter-development-company',
  '/technologies/ios-app-development-company',
  '/technologies/android-app-development-company',
  '/technologies/xamarin-app-development-company',
  '/technologies/aws-services',
  '/technologies/gcp-services',
  '/technologies/azure-services',
  '/technologies/docker',
  '/technologies/kubernetes',
  '/technologies/jenkins',
  '/technologies/mysql-database-development-services-company',
  '/technologies/mongodb-development-services-company',
  '/technologies/postgresql-development-services',
  '/technologies/redis',
  '/technologies/sql-server',
  '/technologies/qa-automation',
  '/technologies/manual-testing',
  '/technologies/automation-testing',
  '/technologies/selenium',
  '/technologies/ui-ux-design',
  '/technologies/graphic-design',
  '/technologies/web-design',
  '/technologies/mobile-app-design',
  '/technologies/seo',
  '/technologies/smo',
  '/technologies/ppc-campaigns',
  '/technologies/orm',
  '/services/web-application-development',
  '/services/custom-software-development',
  '/services/product-engineering',
  '/services/qa-automation',
  '/services/mobile-app-development',
  '/services/ai-rpa-solutions',
  '/services/application-support',
  '/ai-development',
  '/ai-consulting-company',
  '/ai-model-training',
  '/generative-ai',
  '/natural-language-processing',
  '/llm-development',
  '/hire-developers',
  '/flutter-development-company-in-india',
  '/laravel-development-company',
  '/hire-developers/full-stack-developer',
  '/hire-developers/ai-ml-developer',
  '/hire-developers/react-developer',
  '/hire-developers/nodejs-developer',
  '/hire-developers/mern-stack-developer',
  '/hire-developers/mean-stack-developer',
  '/hire-developers/frontend-developer',
  '/hire-developers/devops-engineer',
  '/hire-developers/dotnet-developer',
  '/hire-developers/mobile-app-developer',
  '/hire-developers/backend-developer',
  '/hire-developers/python-developer',
];

async function prerender() {
  console.log('🚀 Starting Vite preview server...');
  const server = await preview({
    configFile: path.resolve(__dirname, 'vite.config.js'),
    preview: { port: 4173 },
  });
  console.log(`✅ Preview server running at http://localhost:4173`);

  console.log('🌐 Launching Puppeteer...');
  const browser = await puppeteer.launch({
    headless: true,
  });
  const page = await browser.newPage();

  for (const route of routes) {
    const url = `http://localhost:4173${route}`;
    console.log(`📄 Rendering: ${route}`);
    
    try {
      await page.goto(url, { waitUntil: 'networkidle0' });
      
      // Wait for React to hydrate and Helmet to update
      await page.waitForSelector('link[rel="canonical"]', { timeout: 5000 }).catch(() => {
        console.log(`  ⚠️  No canonical tag found for ${route}`);
      });
      
      const html = await page.content();
      
      // Generate file path
      const outputPath = route === '/' 
        ? path.resolve(__dirname, 'dist/index.html')
        : path.resolve(__dirname, 'dist', route.slice(1), 'index.html');
      
      // Ensure directory exists
      const dir = path.dirname(outputPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      
      // Write the rendered HTML
      fs.writeFileSync(outputPath, html);
      console.log(`✅ Saved: ${outputPath}`);
    } catch (error) {
      console.error(`❌ Error rendering ${route}:`, error.message);
    }
  }

  await browser.close();
  await server.httpServer.close();
  console.log('✨ Pre-rendering complete!');
}

prerender().catch(console.error);
