
import React from 'react';
import { Link } from 'react-router-dom';
import { localSlug, LOCAL_GUIDES } from '../content/local-guides';
import { EnhancedSEO } from '../components/EnhancedSEO';
import { MapPin } from 'lucide-react';

export const LocationsList: React.FC<{ title: string; items: string[]; type: 'bairros' | 'cidades' }> = ({ title, items, type }) => {
  return (
    <div className="py-20 bg-white">
      <EnhancedSEO 
        title={`${title} Atendidos pela Decorart Divisórias`}
        description={`Confira a lista completa de ${type} em Curitiba e RMC onde realizamos serviços de divisórias e drywall.`}
        canonical={`/${type}`}
      />
      
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black text-blue-950 mb-4 text-center">{title}</h1>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Curitiba e Região Metropolitana: selecione sua região ou consulte a equipe para confirmar o atendimento no seu endereço.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {items.filter(item => item === 'Curitiba' || LOCAL_GUIDES[localSlug(item)]).map((item, idx) => (
            <Link 
              key={idx} 
              to={item === 'Curitiba' ? '/divisorias-curitiba' : '/local/' + localSlug(item)}
              className="flex items-center p-4 rounded-xl border border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all group"
            >
              <MapPin size={18} className="text-blue-500 mr-3 group-hover:scale-110 transition-transform" />
              <span className="font-medium text-gray-700 group-hover:text-blue-700">{item}</span>
            </Link>
          ))}
        </div>
        <section className="mt-10 border-t pt-6">
          <h2 className="font-bold text-xl text-blue-950">Outras localidades para consultar</h2>
          <p className="text-slate-700 mt-3">Se o endereço ainda não tem um guia específico, fale com nossa equipe para verificar a disponibilidade.</p>
          <p className="mt-3 text-sm text-slate-600">{items.filter(item => item !== 'Curitiba' && !LOCAL_GUIDES[localSlug(item)]).join(', ')}.</p>
          <Link to="/contato" className="inline-flex mt-4 rounded-xl bg-slate-950 px-5 py-3 text-white font-semibold">Orçamento e atendimento</Link>
        </section>
      </div>
    </div>
  );
};
