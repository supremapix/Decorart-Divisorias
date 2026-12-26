import { StaticRouter } from 'react-router-dom/server';
import { Route, Routes } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ArticlesPage } from '../pages/ArticlesPage';
import { ArticleDetail } from '../pages/ArticleDetail';
import { ARTICLES } from '../constants';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { DrywallSection } from '../pages/DrywallServices';
import { DRYWALL_BASE, DRYWALL_SERVICES, DRYWALL_SITE, DRYWALL_WHATSAPP, drywallPath } from '../drywall-services';

const pageHtml = readFileSync('dist/index.html', 'utf8');
if (!/<div id="root"><\/div>/.test(pageHtml)) throw new Error('Vite did not emit the expected #root shell');
const htmlWithoutTitle = pageHtml.replace(/<title>[^<]*<\/title>/i, '');
const htmlShell = htmlWithoutTitle.replace(/<!-- og-static:[\s\S]*?<!-- \/og-static -->/, '');
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const routes = [{ path: DRYWALL_BASE, file: 'central', service: undefined }, ...DRYWALL_SERVICES.map(service => ({
  path: drywallPath(service.slug), file: service.slug, service,
}))];
if (routes.length !== 17 || new Set(routes.map(route => route.path)).size !== 17) throw new Error('Drywall route list invalid');
const rewriteRules = JSON.parse(readFileSync('vercel.json', 'utf8')).rewrites as {source: string; destination: string}[];
mkdirSync('dist/_drywall', { recursive: true });
for (const {path, file, service} of routes) {
  const context = {} as { helmet: HelmetServerState };
  const body = renderToStaticMarkup(<HelmetProvider context={context}><DrywallSection service={service} /></HelmetProvider>);
  const meta = context.helmet;
  const head = [meta.title, meta.meta, meta.link, meta.script].map(item => item.toString()).join('\n');
  const html = htmlShell.replace('</head>', head + '\n</head>').replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
  const canonical = DRYWALL_SITE + path;
  const destination = '/_drywall/' + file + '.html';
  if (!head.includes('href="' + canonical + '"') ||
      !sitemap.includes('<loc>' + canonical + '</loc>') ||
      !rewriteRules.some(rule => rule.source === path && rule.destination === destination)) throw new Error('SEO or route mismatch: ' + path);
  const links = Array.from(body.matchAll(/href="((?:https:\/\/wa\.me\/|mailto:|tel:)[^"]+)"/g), match => match[1].replace(/&amp;/g, '&'));
  if (links.filter(href => href === DRYWALL_WHATSAPP).length < 3 || !links.includes('mailto:contato@engeumengenharia.com.br') || links.some(href => href !== DRYWALL_WHATSAPP && href !== 'mailto:contato@engeumengenharia.com.br') || !body.includes('href="https://engeumengenharia.com.br/"')) throw new Error('Contact scope mismatch: ' + path);
  const assets = Array.from(body.matchAll(/src="(\/imagens\/drywall\/[^"]+)"/g), match => match[1]);
  if (!assets.length || assets.some(asset => !existsSync('dist' + asset))) throw new Error('Missing illustration: ' + path);
  if ((body.match(/<h1(?:>| )/g) || []).length !== 1 || !body.includes('Imagem ilustrativa gerada por IA')) throw new Error('Content markup missing: ' + path);
  writeFileSync('dist' + destination, html, 'utf8');
}
console.log('Validated and prerendered ' + routes.length + ' Decorart drywall routes');

const articleRoutes = [{path:'/artigos', file:'central', article: undefined}, ...ARTICLES.map(article => ({path:'/artigos/' + article.slug, file:article.slug, article}))];
mkdirSync('dist/_artigos',{recursive:true});
for (const {path,file,article} of articleRoutes) {
  const context = {} as {helmet: HelmetServerState};
  const body = renderToStaticMarkup(<HelmetProvider context={context}><StaticRouter location={path}><div className="flex flex-col min-h-screen"><Header /><main className="flex-grow"><Routes><Route path="/artigos" element={<ArticlesPage />} /><Route path="/artigos/:slug" element={<ArticleDetail />} /></Routes></main><Footer /></div></StaticRouter></HelmetProvider>);
  const head = [context.helmet.title,context.helmet.meta,context.helmet.link,context.helmet.script].map(item=>item.toString()).join('\n');
  const canonical = 'https://www.decorartdivisorias.com.br' + path;
  const destination = '/_artigos/' + file + '.html';
  if (!head.includes('href="' + canonical + '"') || !sitemap.includes('<loc>' + canonical + '</loc>') || !rewriteRules.some(rule=>rule.source===path && rule.destination===destination) || (body.match(/<h1(?:>| )/g)||[]).length!==1) throw new Error('Blog SEO, route or heading mismatch: ' + path);
  if(article?.imagemAlt && !existsSync('dist'+article.imagem)) throw new Error('Missing article illustration: '+path);
  if (file === 'historia-do-gesso-e-das-sancas') {
    const images = [...body.matchAll(/src="(\/assets\/img\/blog\/historia-gesso-sanca-[^"]+)"/g)].map(match => match[1]);
    if (new Set(images).size !== 2 || images.some(image => !existsSync('dist' + image)) ||
      !head.includes('max-image-preview:large') || !head.includes('image/webp') || !head.includes('og:image:width" content="1200"') ||
      !body.includes('prefers-reduced-motion') || !body.includes('Três momentos na história do teto')) {
      throw new Error('Sanca article editorial checks failed');
    }
  }
  const html = htmlShell.replace('</head>', head + '\n</head>').replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
  writeFileSync('dist'+destination,html,'utf8');
}
console.log('Validated and prerendered ' + articleRoutes.length + ' Decorart blog routes');


// Existing public pages previously returned only the Vite shell and the homepage canonical.
// Render the same React route components server-side, with no new independent templates.
import { Home } from '../pages/Home';
import { DivisoriaLocalLanding } from '../pages/DivisoriaLocalLanding';
import { ServiceDetail } from '../pages/ServiceDetail';
import { ServicesPage } from '../pages/ServicesPage';
import { LocationsList } from '../pages/LocationsList';
import { LocationDetail } from '../pages/LocationDetail';
import { BAIRROS, CIDADES, SERVICES } from '../constants';
import { publishedLocalSlugs } from '../content/local-guides';
const localLandingKeys = ['curitiba','eucatex-curitiba','escritorio-curitiba','comerciais-curitiba','sao-jose-dos-pinhais'] as const;
const commercialRoutes = [
  {path:'/',file:'index.html', element:<Home/>},
  ...localLandingKeys.map(slug=>({path:'/divisorias-'+slug,file:'_public/divisorias-'+slug+'.html',element:<DivisoriaLocalLanding slugKey={slug}/> })),
  {path:'/servicos',file:'_public/servicos.html',element:<ServicesPage/>},
  ...SERVICES.map(service=>({path:'/servicos/'+service.slug,file:'_public/servicos-'+service.slug+'.html',element:<Routes><Route path="/servicos/:slug" element={<ServiceDetail/>}/></Routes>})),
  {path:'/bairros',file:'_public/bairros.html',element:<LocationsList title="Divisórias em Bairros de Curitiba" items={BAIRROS} type="bairros"/>},
  {path:'/cidades',file:'_public/cidades.html',element:<LocationsList title="Divisórias em Cidades da RMC" items={CIDADES} type="cidades"/>},
  ...publishedLocalSlugs.map(slug=>({path:'/local/'+slug,file:'_public/local-'+slug+'.html',element:<Routes><Route path="/local/:slug" element={<LocationDetail/>}/></Routes>}))
];
if(new Set(commercialRoutes.map(route=>route.path)).size!==commercialRoutes.length) throw new Error('Duplicate commercial routes');
mkdirSync('dist/_public',{recursive:true});
for(const route of commercialRoutes){
  const context={} as {helmet:HelmetServerState};
  const body=renderToStaticMarkup(<HelmetProvider context={context}><StaticRouter location={route.path}><div className="flex flex-col min-h-screen"><Header/><main className="flex-grow">{route.element}</main><Footer/></div></StaticRouter></HelmetProvider>);
  const head=[context.helmet.title,context.helmet.meta,context.helmet.link,context.helmet.script].map(item=>item.toString()).join('\n');
  const canonical='https://www.decorartdivisorias.com.br'+route.path;
  if(!head.includes('href="'+canonical+'"') || !sitemap.includes('<loc>'+canonical+'</loc>') || (body.match(/<h1(?:>| )/g)||[]).length!==1 || (route.path!=='/'&&!rewriteRules.some(r=>r.source===route.path&&r.destination==='/'+route.file))) throw new Error('Commercial route SEO mismatch: '+route.path);
  if(route.path.startsWith('/local/') && !body.includes('Imagem ilustrativa gerada por IA')) throw new Error('Local guide missing disclosure: '+route.path);
  const html=htmlShell.replace('</head>',head+'\n</head>').replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>');
  writeFileSync('dist/'+route.file,html,'utf8');
}
console.log('Validated and prerendered '+commercialRoutes.length+' Decorart commercial and regional routes');
