import React, {useEffect,useState} from 'react';
const words = [
  'Especialista em divisórias para escritórios',
  'Divisórias comerciais e corporativas',
  'Instalação de divisórias de Eucatex'
];
export const Typewriter: React.FC = () => {
  const [index,setIndex]=useState(0);
  const [letters,setLetters]=useState(words[0].length);
  const [reverse,setReverse]=useState(false);
  useEffect(()=>{
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const word=words[index];
    const timer=window.setTimeout(()=>{
      if(!reverse && letters>=word.length){setReverse(true);return;}
      if(reverse && letters<=0){setIndex((index+1)%words.length);setReverse(false);return;}
      setLetters(current=>current+(reverse?-1:1));
    },!reverse && letters>=word.length?2500:reverse?40:80);
    return ()=>window.clearTimeout(timer);
  },[index,letters,reverse]);
  return <div>
    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight uppercase tracking-tighter">Divisórias em Curitiba | Eucatex e Drywall</h1>
    <div aria-hidden="true" className="mt-3 min-h-[3.5rem] text-base sm:text-lg font-semibold text-amber-200">{words[index].substring(0,letters)}<span className="ml-1 motion-safe:animate-pulse">▍</span></div>
  </div>;
};
