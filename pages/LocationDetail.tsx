import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { BUSINESS_INFO } from '../constants';
import { EnhancedSEO } from '../components/EnhancedSEO';
import { ContactForm } from '../components/ContactForm';
import { getLocalGuide, localSlug, LOCAL_GUIDES } from '../content/local-guides';

export const LocationDetail: React.FC = () => {
  const {slug=''} = useParams<{slug:string}>();
  const key=localSlug(slug);
  const local=getLocalGuide(key);
  if (!local) return <Navigate to="/bairros" replace />;
  const site='https://www.decorartdivisorias.com.br';
  const path='/local/'+key;
  const place=local.type==='bairro' ? local.name+', Curitiba' : local.name+', PR';
  const title='Divisórias e drywall em '+place+' | Decorart';
  const description='Divisórias de Eucatex, drywall e forros em '+place+'. '+local.focus+'. Consulte opções, instalação e orçamento com a Decorart.';
  const img='/assets/img/blog/decorart-'+local.image+'.jpg';
  const faq=[
    {q:'A Decorart tem uma unidade em '+local.name+'?',a:key==='capao-raso'?'A sede informada no site fica na Av. Doutor Gastão Vidigal, 2950, Capão Raso, Curitiba. Consulte o atendimento pelo telefone.':'A sede informada no site fica no Capão Raso, em Curitiba. Esta página orienta quem procura serviços na localidade; confirme a disponibilidade para seu endereço.'},
    {q:'Como solicitar orçamento para '+local.name+'?',a:'Informe o endereço da obra, medidas, quantidade de portas, o tipo de acabamento e se o espaço continua em uso. A equipe pode avaliar os detalhes e as condições de instalação.'},
    {q:'Qual é a diferença entre divisória em Eucatex e drywall?',a:'A divisória modular possibilita remanejamentos conforme a especificação. O drywall permite uma parede com acabamento contínuo e diferentes composições. A melhor opção depende da finalidade, acústica, manutenção e orçamento.'}
    ,...(local.faq ? [local.faq] : [])
  ];
  return <div className="bg-white text-slate-800">
    <EnhancedSEO title={title} description={description} canonical={site+path} image={site+img} imageDimensions={{width:1200,height:800,mimeType:'image/jpeg'}} jsonLd={{'@context':'https://schema.org','@graph':[
      {'@type':'LocalBusiness','@id':site+'/#organization',name:BUSINESS_INFO.name,url:site,telephone:BUSINESS_INFO.phones[0],email:BUSINESS_INFO.email,address:{'@type':'PostalAddress',streetAddress:'Av. Doutor Gastão Vidigal, 2950 - Capão Raso',addressLocality:'Curitiba',addressRegion:'PR',addressCountry:'BR'},areaServed:place},
      {'@type':'Service','@id':site+path+'#service',name:'Divisórias, drywall e forros em '+place,serviceType:'Instalação de divisórias de Eucatex, drywall e forros',provider:{'@id':site+'/#organization'},areaServed:{'@type':'Place',name:place},url:site+path},
      {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:site+'/'},{'@type':'ListItem',position:2,name:local.type==='bairro'?'Bairros de Curitiba':'Cidades da região',item:site+(local.type==='bairro'?'/bairros':'/cidades')},{'@type':'ListItem',position:3,name:local.name,item:site+path}]},
      {'@type':'FAQPage',mainEntity:faq.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))}
    ]}}/>
    <section className="bg-slate-950 text-white py-16 md:py-24">
       <div className="container mx-auto px-5 max-w-5xl">
         <p className="text-amber-300 font-bold mb-3 uppercase">Atendimento · {place}</p>
         <h1 className="text-3xl md:text-5xl font-black leading-tight">Divisórias e drywall em {place}</h1>
         <p className="mt-5 text-lg md:text-xl">{local.focus}</p>
         <div className="flex flex-wrap gap-3 mt-6"><a href={BUSINESS_INFO.whatsapp} className="bg-amber-300 text-slate-950 font-bold px-6 py-3 rounded-xl">Pedir orçamento no WhatsApp</a><a href={'tel:+55'+BUSINESS_INFO.phones[0].replace(/\D/g,'')} className="border border-amber-300 text-white px-6 py-3 rounded-xl font-bold">Ligar: {BUSINESS_INFO.phones[0]}</a></div>
       </div>
    </section>
    <div className="container mx-auto px-5 py-10 max-w-5xl">
      <nav aria-label="Você está em" className="text-sm text-blue-900 mb-6"><Link to="/">Início</Link> / <Link to={local.type==='bairro'?'/bairros':'/cidades'}>{local.type==='bairro'?'Bairros':'Cidades'}</Link> / {local.name}</nav>
      <figure className="mb-10 overflow-hidden rounded-2xl border border-slate-200"><img src={img} width="1200" height="800" alt={'Ilustração de ambiente com divisórias e forro para o guia de '+local.name} className="w-full h-auto"/><figcaption className="px-4 py-3 text-sm text-slate-600">Imagem ilustrativa gerada por IA; não representa obra executada nem endereço real.</figcaption></figure>
      <section className="space-y-4 mb-10"><h2 className="text-2xl font-bold text-blue-950">{local.focus} em {local.name}</h2><p className="leading-relaxed text-lg">{local.intro}</p>{local.source && <p className="text-sm text-slate-700"><a href={local.source} className="underline text-blue-900" rel="noopener noreferrer" target="_blank">Referência municipal: {local.reference}</a></p>}<h2 className="text-2xl font-bold text-blue-950">O que verificar antes da montagem</h2><p className="leading-relaxed text-lg">{local.planning}</p><h2 className="text-2xl font-bold text-blue-950">Como comparar as soluções</h2><p className="leading-relaxed text-lg">{local.decision}</p></section>
      <section className="bg-slate-50 rounded-2xl p-6 mb-10"><h2 className="text-2xl font-bold text-blue-950 mb-4">Serviços e guias para escolher</h2><ul className="space-y-3 text-blue-900 font-semibold underline"><li><Link to="/servicos/divisorias-eucatex">Divisórias modulares de Eucatex</Link></li><li><Link to="/servicos/drywall-profissional">Divisórias em drywall</Link></li><li><Link to="/servicos/forro-modular-pvc">Forros modulares mineral e PVC</Link></li><li><Link to="/artigos/drywall-preco-m2-instalado-curitiba">Como calcular preço de drywall instalado por m²</Link></li><li><Link to="/artigos/forro-mineral-removivel-curitiba">Forro mineral removível: escolha e manutenção</Link></li><li><Link to="/artigos/isolamento-acustico-residencial-drywall-curitiba">Isolamento acústico residencial com drywall</Link></li></ul></section>
      <section className="mb-10"><h2 className="text-2xl font-bold text-blue-950 mb-4">Outras localidades atendidas</h2><div className="flex flex-wrap gap-3">{local.adjacent.filter(s=>LOCAL_GUIDES[s]).map(s=><Link key={s} to={'/local/'+s} className="px-4 py-3 rounded-xl border border-slate-300 text-blue-950 font-semibold">{LOCAL_GUIDES[s].name}</Link>)}<Link className="px-4 py-3 rounded-xl bg-slate-950 text-white font-semibold" to="/bairros">Bairros de Curitiba</Link><Link className="px-4 py-3 rounded-xl bg-slate-950 text-white font-semibold" to="/cidades">Cidades da região</Link></div></section>
      <section className="mb-10"><h2 className="text-2xl text-blue-950 font-bold mb-5">Perguntas frequentes</h2><div className="space-y-4">{faq.map(f=><div key={f.q} className="rounded-xl border p-4"><h3 className="font-bold text-slate-950">{f.q}</h3><p className="mt-2">{f.a}</p></div>)}</div></section>
      <section className="max-w-2xl mx-auto mb-10"><h2 className="text-2xl text-blue-950 font-bold mb-3">Solicite uma avaliação de serviço</h2><p className="mb-5">A Decorart atende Curitiba e a região metropolitana. Confirme tipo de serviço, prazo e endereço no contato.</p><ContactForm/></section>
    </div>
  </div>;
};
