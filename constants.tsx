import React from 'react';
import { NEW_ARTICLES } from './content/seo-articles';
import { Service, FAQItem, Project, Article } from './types';
import { Box, Zap, DollarSign, Truck, CheckCircle, Building2 } from 'lucide-react';

export const BUSINESS_INFO = {
  name: "Decorart Divisórias",
  phones: ["(41) 99967-8730", "(41) 98517-1966"],
  whatsapp: "https://wa.me/5541999267150?text=Ol%C3%A1%2C%20achei%20seu%20site%20no%20*Google%20e%20gostaria%20de%20or%C3%A7amento%20de%20Divis%C3%B3rias%3A*",
  email: "contato@decorartdivisorias.com.br",
  address: "Av. Doutor Gastão Vidigal, 2950 - Capão Raso, Curitiba/PR",
  domain: "https://www.decorartdivisorias.com.br"
};

export const SERVICES: Service[] = [
  {
    slug: "divisorias-eucatex",
    categoria: "partitions",
    imagem: "https://img.supremasite.com.br/modern_office_curitiba.webp",
    titulo: "Divisórias em Eucatex em Curitiba",
    texto: "Divisórias modulares Eucatex de alta durabilidade e montagem limpa. Solução ideal para escritórios, salas comerciais, clínicas e empresas.",
    descricaoDetalhada: "As divisórias em Eucatex (Eucplac/Naval) são a solução líder absoluto para subdivisão de ambientes corporativos e comerciais em Curitiba e Região Metropolitana. Com postas por painéis modulares de 35mm e perfis de aço galvanizado estrutural, oferecem rápida montagem, excelente isolamento termoacústico e reaproveitamento total em caso de mudança de layout. Permitem rápida criação de salas de reunião, gerências e recepções sem a sujeira de obras tradicionais.",
    link: "/servicos/divisorias-eucatex"
  },
  {
    slug: "divisorias-escritorio",
    categoria: "partitions",
    imagem: "https://img.supremasite.com.br/eucatex_office_curitiba.webp",
    titulo: "Divisórias para Escritórios em Curitiba",
    texto: "Projetos e instalação sob medida de divisórias corporativas para salas de reunião, escritórios, consultórios e recepções no Batel, Centro e toda Curitiba.",
    descricaoDetalhada: "Especialmente desenvolvidas para o mercado corporativo de Curitiba, nossas divisórias para escritórios combinam estética refinada, privacidade acústica e versatilidade espacial. Disponíveis em acabamentos amadeirados, neutros ou com módulos de vidro, permitem organizar departamentos, estantes de trabalho e salas executivas com máximo aproveitamento de luz natural e conforto para a equipe.",
    link: "/servicos/divisorias-escritorio"
  },
  {
    slug: "divisorias-comerciais",
    categoria: "partitions",
    imagem: "https://img.supremasite.com.br/showroom_modular_partitions.webp",
    titulo: "Divisórias Comerciais em Curitiba",
    texto: "Divisórias para lojas, consultórios, clínicas, faculdades e indústrias em Curitiba. Soluções robustas para divisão rápida de espaços comerciais.",
    descricaoDetalhada: "Projetadas para atender comércios, clínicas, escritórios e galpões industriais em Curitiba e RMC, nossas divisórias comerciais garantem alta resistência ao uso intenso, facilidade de higienização e adequação às normas sanitárias e de segurança. Ideais para quem precisa inaugurar ou reestruturar um ponto comercial sem perder dias de faturamento.",
    link: "/servicos/divisorias-comerciais"
  },
  {
    slug: "drywall-profissional",
    categoria: "drywall",
    imagem: "https://img.supremasite.com.br/drywall_office_installation.webp",
    titulo: "Divisórias em Drywall e Gesso Acartonado",
    texto: "Paredes divisórias em Drywall para isolamento acústico e térmico superior. Acabamento liso pronto para pintura em residências e empresas.",
    descricaoDetalhada: "O sistema de paredes divisórias em Drywall (gesso acartonado) é a escolha perfeita para quem busca paredes com acabamento liso e idêntico à alvenaria, porém com instalação 3 vezes mais rápida. Utilizadas para separação de dormitórios, criação de closets, salas acústicas de reunião e divisões residenciais ou comerciais de alto padrão em Curitiba.",
    link: "/servicos/drywall-profissional"
  },
  {
    slug: "forro-modular-pvc",
    categoria: "walls",
    imagem: "https://img.supremasite.com.br/office_ceiling_mixed_panels.webp",
    titulo: "Forros Modulares em PVC e Mineral",
    texto: "Serviço complementar de instalação de forros em PVC e modulares, resistentes à umidade e de fácil manutenção para ambientes corporativos.",
    descricaoDetalhada: "Complementando nossas soluções de divisórias, oferecemos a instalação de forros modulares em PVC e fibra mineral para escritórios, comércios e depósitos em Curitiba. Proteção contra umidade, cupins e facilidade para passagem de fiações elétricas e dutos de ar-condicionado.",
    link: "/servicos/forro-modular-pvc"
  },
  {
    slug: "sanca-de-gesso",
    categoria: "gypsum",
    imagem: "https://img.supremasite.com.br/luxury_office_cove_lighting.webp",
    titulo: "Sancas de Gesso e Iluminação",
    texto: "Acabamentos decorativos e sancas de gesso para composição arquitetônica em projetos com divisórias e drywall em Curitiba.",
    descricaoDetalhada: "Valorização estética para tetos e ambientes integrados. Desenvolvemos sancas abertas, fechadas e rasgos de luz em LED que harmonizam perfeitamente com projetos de divisórias e drywall corporativos e residenciais.",
    link: "/servicos/sanca-de-gesso"
  }
];

export const ARTICLES: Article[] = [
  ...NEW_ARTICLES,
{
  "slug": "historia-do-gesso-e-das-sancas",
  "titulo": "A história das sancas: dos tetos ornamentados à luz indireta",
  "resumo": "Conheça a história do gesso decorativo e como as sancas ganharam uma nova função com a iluminação indireta. Veja quando vale adotar a solução.",
  "data": "22/11/2026",
  "dataISO": "2026-11-22",
  "tempoLeitura": "5 min de leitura",
  "categoria": "História e design",
  "imagem": "/assets/img/blog/historia-gesso-sanca-hero.webp",
  "imagemAlt": "Teto clássico com relevos em gesso, cornija ornamentada e luz natural",
  "conteudo": "### Por que hoje se fala em sanca de luz?\nEm interiores, sanca é um detalhe moldado ou construído no encontro entre parede e teto ou em um recorte do forro. Pode ser fechada, com acabamento liso, ou prever um vão para a luz refletir no teto ou na parede. Rebaixar o teto, por si só, não cria uma sanca: um forro plano também pode ser rebaixado.\n\nNo teto ornamentado, a luz e a sombra revelam o desenho da moldura. Numa sanca iluminada, o detalhe construtivo orienta a luz para outra superfície. Não houve uma troca de um estilo pelo outro: os dois continuam possíveis.\n\n### Uma curiosidade: o ornamento nem sempre era só gesso\nDocumentos de conservação registram revestimentos históricos feitos com cal, por vezes reforçados com pelos ou fibras vegetais. A composição mudava conforme a época, o lugar e o acabamento. A ligação com os tetos modernos é o cuidado com o relevo e as sombras, não a repetição exata da técnica antiga.\n\n### O que a iluminação indireta resolve (e o que não resolve)\n- **Sala de estar:** a luz rebatida suaviza contrastes e ajuda a criar um ambiente confortável para conversar. Para leitura, uma luminária direcionada costuma ser mais útil que aumentar a fita de LED.\n- **Loja ou recepção:** a sanca pode destacar uma parede ou marcar o caminho de entrada. Combine com luz direcionada se a intenção for realçar produtos, materiais ou sinalização.\n- **Escritório:** um forro liso com iluminação bem distribuída pode ser mais útil que uma sanca, especialmente quando é preciso ter acesso frequente às instalações acima do teto.\n\n### Três decisões antes de fechar o forro\n1. **Defina a função da luz.** É para orientar o caminho, valorizar uma parede ou complementar a iluminação principal? A resposta orienta o desenho da sanca antes de escolher a fita.\n2. **Faça um teste de canto.** Veja a fita e o perfil acesos, de pé e sentado, para conferir se os pontos de LED aparecem. Observe como a cor do teto muda a luz refletida.\n3. **Planeje manutenção e acesso.** Combine com a equipe o local da fonte de alimentação e dos pontos de inspeção antes do fechamento. Assim, uma troca não precisa começar com a abertura do forro.\n\n### A sanca precisa ocupar o teto inteiro?\nNão. Uma linha em apenas uma parede pode resolver a composição, por exemplo atrás da área de recepção. Quando o teto já tem pouca altura, vale comparar com uma luminária de parede ou um perfil aparente.\n\n### Sanca substitui a iluminação geral?\nEm geral, não. Luz rebatida funciona bem para ambientação, mas locais de leitura, trabalho e exposição podem precisar de luz direta. Faça o teste no ambiente com as outras luminárias ligadas e desligadas.\n\n### Placa de drywall é igual a moldura de gesso?\nNão. A placa integra um sistema de forro com estrutura e tratamento de juntas. A moldura é uma peça de acabamento. É possível obter um resultado visual parecido com técnicas diferentes, então confirme qual solução o orçamento inclui.",
  "servicos": [
    {
      "label": "Sancas de gesso em Curitiba",
      "path": "/servicos/drywall-gesso-fechamentos/sancas-de-gesso"
    },
    {
      "label": "Sancas com iluminação LED",
      "path": "/servicos/drywall-gesso-fechamentos/sancas-com-iluminacao-led"
    },
    {
      "label": "Forro modular ou drywall",
      "path": "/artigos/forro-modular-ou-drywall"
    }
  ],
  "fontes": [
    {
      "label": "Historic England: história e conservação do gesso fibroso",
      "url": "https://historicengland.org.uk/whats-new/research/back-issues/an-overlooked-heritage-fibrous-plaster-in-the-united-kingdom/"
    },
    {
      "label": "Departamento para Comunidades da Irlanda do Norte: revestimentos históricos",
      "url": "https://www.communities-ni.gov.uk/ga/articles/technical-note-historic-internal-wall-finishes"
    },
    {
      "label": "Prêmio Nobel de Física de 2014: do LED azul à iluminação branca",
      "url": "https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2014.pdf"
    }
  ]
},
{
  "slug": "forro-modular-ou-drywall",
  "titulo": "Forro modular ou drywall? Compare acesso e acabamento",
  "resumo": "Saiba quando priorizar acesso ao entreforro ou acabamento contínuo e o que informar no orçamento para sua loja, clínica ou escritório.",
  "data": "20/11/2026",
  "dataISO": "2026-11-20",
  "tempoLeitura": "3 min de leitura",
  "categoria": "Forros e manutenção",
  "imagem": "/imagens/drywall/forros-1200.png",
  "imagemAlt": "Ilustração de um ambiente interno com forro e iluminação",
  "servicos": [
    {
      "label": "Forros modulares em PVC e mineral",
      "path": "/servicos/forro-modular-pvc"
    },
    {
      "label": "Forro de drywall",
      "path": "/servicos/drywall-gesso-fechamentos/forro-de-drywall"
    }
  ],
  "fontes": [
    {
      "label": "Knauf: ficha técnica de forro removível",
      "url": "https://knauf.com/api/download-center/v1/assets/f47113f6-cd29-458b-827d-f2c3999cba1c?download=true"
    }
  ],
  "conteudo": "Antes de comparar materiais, pergunte: alguém vai precisar acessar regularmente o espaço entre o teto e o forro? Se houver válvulas, fiação, equipamentos ou dutos que exigem vistoria, marque onde estão e com que frequência são atendidos.\n\n### Quando faz sentido avaliar placas removíveis\nUm sistema modular removível permite abrir pontos do entreforro, quando o sistema e a montagem foram projetados para isso. É um critério útil em uma clínica ou loja que precisa acessar instalações com frequência. Confirme quais placas são realmente removíveis, como os equipamentos serão apoiados e onde manter peças de reposição. Não assuma que todo forro em PVC é removível.\n\n### Quando o acabamento contínuo pesa mais\nEm um sistema fixo de drywall, o acabamento pode formar uma superfície contínua. Planeje com antecedência alçapões nos pontos em que haverá manutenção e defina os recortes de luminárias, grelhas e outros elementos. Informe se já existem desníveis ou se há limite para rebaixar o teto.\n\n### Como comparar duas propostas sem comparar escopos diferentes\n- Envie medidas aproximadas, fotos do teto atual e planta, se houver.\n- Marque luminárias, dutos e equipamentos e explique quem coordena as respectivas instalações.\n- Pergunte se a proposta inclui perfis, recortes, acabamentos, alçapões, proteção do piso e retirada de sobras.\n- Informe as restrições de horário e se a obra deve ocorrer com a equipe ou clientes no local.\n\n### Qual tem melhor isolamento acústico?\nNão há resposta só pelo nome do forro. Se esse for o objetivo, descreva se o problema é eco dentro da sala ou som vindo do ambiente vizinho. A avaliação considera o conjunto e os caminhos do som, não apenas a placa. Peça que a proposta deixe claro qual problema a solução pretende tratar."
},
{
  "slug": "planejar-divisorias-para-loja-em-funcionamento",
  "titulo": "Como planejar divisórias em uma loja que continua funcionando",
  "resumo": "Organize fases da obra, rotas de clientes e itens do orçamento antes de instalar divisórias em um comércio em funcionamento.",
  "data": "20/11/2026",
  "dataISO": "2026-11-20",
  "tempoLeitura": "3 min de leitura",
  "categoria": "Divisórias comerciais",
  "imagem": "/imagens/drywall/paredes-1200.png",
  "imagemAlt": "Ilustração de parede divisória em ambiente interno",
  "servicos": [
    {
      "label": "Divisórias comerciais",
      "path": "/servicos/divisorias-comerciais"
    },
    {
      "label": "Divisórias em drywall",
      "path": "/servicos/drywall-gesso-fechamentos/divisorias-em-drywall"
    }
  ],
  "fontes": [
    {
      "label": "Ministério da Justiça: guia de boas práticas de acessibilidade",
      "url": "https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/defesadoconsumidor/Biblioteca/conteudos-diversos-upload/programa-de-responsabilidade-social-e-inclusao_v10-sem-logo.pdf"
    }
  ],
  "conteudo": "A melhor hora de organizar a obra é antes de mover a primeira gôndola. Faça um esboço simples com a porta da loja, o caixa, os trajetos dos clientes, o estoque e a entrada de entregas. Mostre também o ponto em que a divisória começa e termina.\n\n### Separe obra e atendimento\n- Identifique a entrada e os corredores que precisam permanecer livres e acessíveis.\n- Combine uma área de trabalho isolada e um local para guardar materiais sem bloquear a circulação.\n- Marque os períodos de menor movimento e pergunte quais etapas podem acontecer neles.\n- Defina quem orienta a equipe e os clientes caso o percurso ou o horário precise mudar.\n\n### Faça a escolha pelo uso do espaço\nSe você pretende reconfigurar o ponto no futuro, pergunte sobre sistemas desmontáveis e quais partes podem ser reaproveitadas. Se precisar de um fechamento contínuo para separar atendimento e estoque, avalie também o drywall. Antes de decidir, diga se a parede vai receber prateleiras, placas, portas ou equipamentos: peso, posição e reforços fazem parte da conversa.\n\n### O que conferir antes de fechar o orçamento\nPeça que a proposta separe levantamento, materiais, perfis, portas, acabamento, proteção do mobiliário, limpeza e retirada de sobras. Informe se existe administração do edifício ou do shopping, limitação de ruído e horários permitidos para entrega. Combine como a obra será retomada se uma fase não puder ser liberada no horário previsto.\n\n### Dá para garantir que a loja não precise fechar?\nNão antes de avaliar o local e a segurança de quem circula. Uma obra por fases pode ser possível, mas às vezes é melhor reservar um período sem público para uma etapa específica. Se o projeto alterar rotas acessíveis, saídas ou instalações essenciais, busque a orientação de um profissional responsável antes de executar."
},
  {
    slug: "tipos-de-divisorias-para-escritorios",
    titulo: "Tipos de Divisórias para Escritórios em Curitiba: Guia Completo 2026",
    resumo: "Descubra qual é a melhor opção de divisória para a sua empresa em Curitiba: Eucatex, Drywall, Vidro ou Biombos Modulares.",
    data: "05/02/2026",
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias Corporativas",
    imagem: "https://img.supremasite.com.br/office_dividers_showroom.webp",
    conteudo: `Organizar um ambiente corporativo exige planejamento inteligente do espaço. Em Curitiba, onde o mercado empresarial exige agilidade e requinte, a escolha do tipo certo de divisória impacta diretamente a produtividade e a acústica das equipes.

### 1. Divisórias de Eucatex (Naval)
A divisória de Eucatex é a mais utilizada em escritórios comerciais pela sua incrível relação custo-benefício. Composta por painéis modulares e perfis de aço galvanizado, permite montagem ultra-rápida sem geração de entulho. É ideal para salas administrativas, recepções e consultórios.

### 2. Divisórias em Drywall
Se o seu objetivo é um acabamento idêntico ao de uma parede de alvenaria, com pintura lisa ou papel de parede, o Drywall é a indicação perfeita. Permite a inclusão de lã de rocha no miolo para isolamento acústico de alto padrão em salas de reunião executivas.

### 3. Divisórias com Módulos de Vidro
Combinar divisórias de Eucatex ou Drywall com visores em vidro temperado ou laminado permite a passagem de luz natural entre salas, garantindo sensação de amplitude e elegância para escritórios modernos.

### Como escolher para sua empresa em Curitiba?
Considere o prazo disponível para a obra, a necessidade de isolamento acústico e se o imóvel é próprio ou alugado. As divisórias de Eucatex, por exemplo, podem ser 100% desmontadas e reaproveitadas em outro imóvel.`
  },
  {
    slug: "como-escolher-divisorias-para-empresas",
    titulo: "Como Escolher Divisórias para Empresas e Ambientes Corporativos",
    resumo: "Passo a passo prático para gestores e arquitetos planejarem divisórias em salas comerciais e escritórios em Curitiba.",
    data: "28/01/2026",
    tempoLeitura: "4 min de leitura",
    categoria: "Guia Empresarial",
    imagem: "https://img.supremasite.com.br/eucatex_office_curitiba.webp",
    conteudo: `Mudar o layout ou criar novos departamentos na sua empresa não precisa ser sinônimo de pesadelo com obras demoradas. As divisórias modulares transformam metros quadrados em espaços funcionais em questão de poucas horas.

### Fatores cruciais na escolha:
1. **Intenção do Espaço**: Salas de diretoria pedem privacidade e isolamento acústico superior (Drywall com lã mineral ou Eucatex reforçado).
2. **Flexibilidade Futura**: Se sua equipe costuma crescer ou mudar de layout, opte por sistemas modulares Eucatex que aceitam remanejamento rápido.
3. **Prazo de Execução**: Com a Decorart Divisórias, uma sala comercial de 100m² pode ser totalmente dividida em apenas 2 a 3 dias úteis.
4. **Adequação às Normas**: Verifique os requisitos de circulação, saídas de emergência e iluminação do seu condomínio comercial em Curitiba.`
  },
  {
    slug: "divisoria-eucatex-ou-drywall",
    titulo: "Divisória de Eucatex ou Drywall: Qual Escolher para Seu Projeto?",
    resumo: "Comparativo técnico completo entre divisória de Eucatex e parede em Drywall para você tomar a decisão certa.",
    data: "15/01/2026",
    tempoLeitura: "6 min de leitura",
    categoria: "Comparativo Técnico",
    imagem: "https://img.supremasite.com.br/drywall_office_installation.webp",
    conteudo: `Uma das dúvidas mais comuns de quem vai reformar um imóvel comercial ou residencial em Curitiba é: **devo instalar divisória de Eucatex ou parede de Drywall?**

### Divisória de Eucatex:
- **Instalação**: Pronta entrega, vem com acabamento de fábrica (branca, areia, carvalho, cinza).
- **Montagem**: Extremamente rápida, sem poeira ou necessidade de pintura.
- **Remoção**: Pode ser desmontada e remontada sem perda de peças.
- **Melhor Uso**: Escritórios, lojas, clínicas, depósitos e galpões.

### Paredes em Drywall:
- **Acabamento**: Liso e uniforme, pronto para receber pintura, textura ou papel de parede.
- **Desempenho Acústico**: Excelente quando instalado com lã de rocha interior.
- **Tubulações**: Permite embutir facilmente fiações elétricas, hidráulica e dutos.
- **Melhor Uso**: Salas executivas, divisões residenciais, clínicas médicas e salas de reunião.

Na Decorart Divisórias, auxiliamos você a selecionar a melhor opção para o seu orçamento e necessidade técnica.`
  },
  {
    slug: "quanto-custa-instalar-divisorias-curitiba",
    titulo: "Quanto Custa Instalar Divisórias em Curitiba em 2026?",
    resumo: "Veja o que incluir no orçamento de divisórias em Curitiba: medidas, portas, materiais, instalação, logística e comparação do valor total.",
    data: "10/01/2026",
    tempoLeitura: "4 min de leitura",
    categoria: "Orçamento & Custo",
    imagem: "https://img.supremasite.com.br/showroom_modular_partitions.webp",
    conteudo: `O preço de uma divisória em Curitiba depende do sistema, das medidas, dos acessórios e do trabalho necessário no imóvel. Para comparar propostas, peça o valor total do mesmo escopo: um preço por metro quadrado isolado pode não incluir portas, visores, acabamento, transporte ou instalação.

### Quais medidas ajudam no primeiro orçamento?

Informe o comprimento e a altura de cada trecho que pretende fechar. Acrescente a quantidade e as dimensões aproximadas de portas e visores. A área do piso da sala não é a mesma coisa que a área das divisórias. Fotos e um croqui ajudam na conversa inicial, mas não substituem a medição e a avaliação antes da execução.

### O que deve estar discriminado na proposta?

1. Sistema e materiais: tipo de painel ou chapa, estrutura, espessura, acabamento e componentes previstos.
2. Aberturas: quantidade de portas, ferragens, fechaduras e visores, com as respectivas medidas.
3. Montagem e acabamento: mão de obra, tratamento de juntas quando necessário, pintura e proteção do ambiente.
4. Logística: frete, descarga, acesso ao andar, estacionamento e retirada dos resíduos.
5. Condições: valor total, forma de pagamento, validade da proposta, prazo combinado e garantia por escrito.

Confirme quais itens estão incluídos, quais serão contratados à parte e quem fornecerá cada material. Não assuma que pintura, elétrica, desmontagem de uma divisória antiga ou reparos no piso fazem parte do preço.

### Eucatex ou drywall: compare o projeto, não apenas o metro quadrado

Descreva como o espaço será usado: recepção, sala de reunião, posto de trabalho ou depósito. Informe se precisa de passagem de luz, privacidade, instalação de equipamentos ou futura mudança do layout. Peça uma solução especificada para essas necessidades. Desempenho acústico e resistência dependem do conjunto projetado e instalado, não apenas do nome do material.

### O que muda a logística em Curitiba e região?

Em salas comerciais e condomínios, confirme com a administração os horários de obra, regras para elevador, proteção das áreas comuns e entrada de materiais. Informe o bairro ou a cidade, o andar e as condições de descarga. A equipe poderá avaliar a disponibilidade de atendimento e combinar as condições para o endereço, sem tratar uma estimativa inicial como agendamento confirmado.

### Como comparar duas propostas sem cair em um preço incompleto?

Coloque lado a lado as mesmas medidas, materiais, quantidades de portas e serviços. Se uma proposta não detalha algum item, pergunte antes de decidir. Uma opção aparentemente menor pode deixar etapas para outro fornecedor. Registre também como serão aprovadas mudanças de medidas ou de acabamento após a contratação.

### Preciso esvaziar o ambiente antes da instalação?

Informe se a empresa continuará funcionando durante o serviço e quais móveis ou equipamentos ocupam a área. Combine proteção, remanejamento, circulação e limpeza com os responsáveis. Não presuma montagem sem poeira, sem ruído ou sem interrupção: isso depende do trabalho e das condições do local.

### O que enviar para a Decorart?

Prepare fotos do ambiente, medidas preliminares, bairro ou cidade, tipo de uso e quantidade de portas. Acrescente suas dúvidas sobre acabamento e prazo desejado. Use o formulário abaixo para preparar a mensagem e revise o pedido no WhatsApp. A cotação e a disponibilidade são confirmadas pela equipe após avaliar as informações; não há preço ou prazo universal para todos os projetos.`
  },
  {
    slug: "divisoria-para-clinica-curitiba",
    titulo: "Divisória para Clínica em Curitiba: Privacidade, Acústica e Higiene",
    resumo: "Saiba como escolher divisórias para clínicas e consultórios em Curitiba: privacidade visual, isolamento acústico, higiene e montagem rápida sem interromper o atendimento.",
    conteudo: `Montar um consultório ou uma clínica em Curitiba exige mais do que bons equipamentos e uma boa localização. O ambiente precisa proteger a conversa entre profissional e paciente, facilitar a limpeza e permitir mudanças de leiaute sem obra pesada. É aí que a divisória certa faz diferença: ela divide os ambientes, organiza o fluxo de pessoas e mantém a privacidade sem transformar a reforma em transtorno.

A Decorart Divisórias fornece e instala divisórias modulares de Eucatex e drywall para clínicas, consultórios e salas comerciais em Curitiba e na Região Metropolitana. A escolha entre um sistema e outro depende do que o ambiente mais precisa: velocidade de montagem, isolamento acústico, possibilidade de remoção ou acabamento idêntico ao da alvenaria.

### 1. Privacidade visual: o primeiro requisito do consultório

Em um consultório, a privacidade começa no olhar. A divisória precisa fechar o campo visual entre recepção, corredores e salas de atendimento, para que o paciente se sinta à vontade desde a chegada. Os painéis modulares de Eucatex formam paredes completas, do piso ao teto, e podem receber portas no mesmo padrão dos painéis, mantendo o conjunto uniforme.

Para salas de atendimento, o ideal é fechar o ambiente por completo. Já a recepção pode usar divisórias com visores, que organizam o espaço sem isolar a equipe. O projeto define essas alturas e posições antes da montagem, junto com a quantidade de portas.

### 2. Isolamento acústico: a conversa não pode vazar

Privacidade visual não basta: em consultórios e clínicas, a conversa precisa ficar dentro da sala. O drywall é o sistema indicado quando o isolamento acústico é prioridade, porque as paredes em gesso acartonado recebem isolamento termoacústico e têm acabamento idêntico ao da alvenaria, com pintura lisa.

Em muitos projetos, a solução combina os dois sistemas: Eucatex nas áreas de circulação e recepção, onde a velocidade de montagem pesa mais, e drywall nas salas de atendimento, onde o silêncio é fundamental. A avaliação considera o conjunto e os caminhos do som, não apenas a placa — por isso o orçamento depende de uma visita técnica, que a Decorart realiza gratuitamente em Curitiba.

### 3. Higiene e limpeza no dia a dia

Clínicas e consultórios precisam de superfícies lisas e de fácil limpeza. As divisórias de Eucatex já vêm pré-acabadas de fábrica, com superfície lisa que aceita limpeza rotineira sem danificar o material. O drywall recebe pintura lisa, no mesmo padrão das paredes de alvenaria, e pode ser repintado quando necessário.

Na hora de planejar, vale mapear as áreas de maior circulação e os pontos de contato frequente, como portas e maçanetas, e prever materiais e acabamentos adequados para cada uso. Ambientes de atendimento, recepção e circulação têm exigências diferentes — e o projeto deve tratar cada um deles.

### 4. Montagem rápida sem parar o atendimento

Uma das maiores vantagens da divisória modular de Eucatex é a velocidade: em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis, sem a poeira das obras tradicionais. A montagem é limpa, com painéis e perfis de aço galvanizado, e o trabalho pode ser organizado em fases para não interromper o atendimento.

Para clínicas em funcionamento, o planejamento define as fases da obra, a proteção das áreas em uso e os horários de montagem. Informe à equipe se o atendimento continuará durante o serviço, quais salas precisam ficar livres e quais móveis ou equipamentos ocupam a área. Assim a instalação acontece sem surpresas.

### 5. Portas e visores de vidro: luz sem abrir mão da privacidade

As divisórias de Eucatex possuem opção com portas completas, combinando com a cor dos painéis, e quadros com visores de vidro simples, duplo ou temperado. O visor permite a passagem de luz natural e a identificação de que a sala está ocupada, sem expor o atendimento.

Na recepção e nas salas de reunião da clínica, o visor ajuda a equipe a organizar o fluxo sem precisar abrir a porta a todo momento. Nas salas de atendimento, a porta fechada com visor mantém a privacidade e ainda aproveita a luz do ambiente vizinho.

### Como pedir o orçamento da divisória para sua clínica

Para solicitar o orçamento, entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. Caso tenha a metragem ou a planta baixa, envie junto: a equipe devolve o orçamento em poucas horas. A visita técnica em Curitiba é gratuita e define medidas, materiais, quantidade de portas e prazos.

Todas as instalações de divisórias da Decorart em Curitiba e na Região Metropolitana têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais. Informe o bairro ou a cidade, o tipo de uso do ambiente e a quantidade de portas para receber uma proposta completa.`,
    data: "07/12/2026",
    dataISO: "2026-12-07",
    imagem: "/assets/img/blog/divisoria-para-clinica-curitiba.svg",
    imagemAlt: "Imagem ilustrativa: consultório dividido com divisória de Eucatex e porta com visor de vidro em Curitiba",
    servicos: [
      { label: "Divisórias Comerciais", path: "/servicos/divisorias-comerciais" },
      { label: "Divisórias para Escritório", path: "/servicos/divisorias-escritorio" },
      { label: "Drywall Profissional", path: "/servicos/drywall-profissional" }
    ],
    faq: [
    {
      pergunta: "Qual divisória é melhor para consultório: Eucatex ou drywall?",
      resposta: "Depende da prioridade do ambiente. O Eucatex é modular, monta rápido, já vem pré-acabado de fábrica e pode ser reaproveitado em caso de mudança. O drywall é fixo, tem acabamento idêntico ao da alvenaria e recebe isolamento termoacústico. Em muitos projetos os dois sistemas são combinados: Eucatex na recepção e na circulação, drywall nas salas de atendimento."
    },
    {
      pergunta: "A instalação atrapalha o atendimento da clínica?",
      resposta: "Não precisa atrapalhar. A divisória modular de Eucatex é instalada em poucos dias — em média 2 a 3 dias úteis para um ambiente de 100m² — sem a poeira das obras tradicionais, e o trabalho pode ser organizado em fases para o atendimento continuar."
    },
    {
      pergunta: "Divisória para clínica precisa de porta com visor de vidro?",
      resposta: "Não é obrigatório, mas ajuda muito: as portas podem combinar com a cor dos painéis e os visores de vidro simples, duplo ou temperado permitem a passagem de luz natural e a identificação de sala ocupada sem expor o atendimento."
    },
    {
      pergunta: "Dá para instalar divisória em uma clínica alugada?",
      resposta: "Sim. As divisórias modulares de Eucatex são fixadas de forma não destrutiva e podem ser 100% removidas ao término do contrato de locação, o que as torna ideais para imóveis alugados."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações de divisórias em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ],
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias Comerciais"
  },
  {
    slug: "forro-pvc-ou-forro-modular-mineral",
    titulo: "Forro de PVC ou Forro Modular Mineral: Qual Escolher em Curitiba?",
    resumo: "Compare forro de PVC e forro modular mineral para lojas, escritórios e clínicas em Curitiba: acesso ao entreforro, acústica, umidade e quando cada um vale a pena.",
    conteudo: `Quem vai reformar uma loja, um escritório ou uma clínica em Curitiba logo esbarra na escolha do forro. O forro de PVC e o forro modular mineral são os dois sistemas mais usados em ambientes comerciais, mas eles resolvem problemas diferentes. Entender essa diferença antes de fechar o orçamento evita retrabalho e garante um teto adequado ao uso do ambiente.

A Decorart Divisórias instala forros como complemento aos projetos de divisórias e drywall em Curitiba e na Região Metropolitana. A escolha entre PVC e mineral depende de três fatores: umidade, acústica e acesso ao entreforro — o espaço entre o forro e a laje, onde passam fiação, dutos de ar-condicionado e tubulações.

### 1. Forro de PVC: praticidade e resistência à umidade

O forro de PVC é formado por réguas plásticas encaixadas, com superfície lisa e de fácil limpeza. Por ser um material plástico, ele não absorve umidade, o que o torna uma boa opção para banheiros, cozinhas, áreas de serviço e comércios em que a limpeza frequente faz parte da rotina.

A instalação é rápida e o sistema aceita embutidos de iluminação. Como as réguas são leves e o acabamento já vem pronto, o ambiente volta a funcionar logo após a montagem. Para lojas e escritórios que precisam de um teto prático, com manutenção simples, o PVC costuma ser a escolha mais direta.

### 2. Forro modular mineral: acústica e acesso ao entreforro

O forro modular mineral é formado por placas apoiadas em uma estrutura metálica aparente. A principal vantagem dele é o acesso: qualquer placa pode ser retirada e recolocada, o que facilita a manutenção da fiação, do ar-condicionado e das luminárias sem quebrar nada.

Além do acesso, a fibra mineral ajuda na absorção sonora, o que faz diferença em escritórios com muitas pessoas falando ao mesmo tempo, salas de reunião e clínicas. É o sistema mais usado em ambientes corporativos, justamente porque combina acústica com manutenção simples. A avaliação acústica considera o conjunto do ambiente, não apenas a placa — por isso a visita técnica define a melhor solução para cada caso.

### 3. Quando escolher cada um

- **Escolha o forro de PVC** quando o ambiente tem umidade frequente, precisa de limpeza simples e o acesso ao entreforro não é prioridade: banheiros, cozinhas, copas e áreas de serviço de comércios.
- **Escolha o forro modular mineral** quando o ambiente precisa de acústica melhor e de acesso constante à infraestrutura do teto: escritórios, salas de reunião, recepções e clínicas.
- **Considere o custo total, não só o da placa**: compare as mesmas medidas, a estrutura, os acabamentos e os serviços inclusos. Uma proposta que não detalha algum item pode deixar etapas para outro fornecedor.

Em lojas e escritórios, os dois sistemas podem conviver: PVC nas áreas úmidas e mineral nas áreas de trabalho. O projeto define essa divisão antes da instalação.

### 4. E o forro de drywall ou gesso?

O forro de drywall ou gesso tem acabamento contínuo, idêntico ao de um teto de alvenaria, e permite sancas com iluminação em LED — uma opção quando o objetivo é um visual mais sofisticado. A diferença é o acesso: no drywall, qualquer intervenção no entreforro exige abrir o teto. Por isso, quando a prioridade é acessar a fiação ou o ar-condicionado com frequência, o forro modular mineral leva vantagem. Veja também o guia sobre forro modular ou drywall, que compara acesso e acabamento.

### Como pedir o orçamento do forro

Para solicitar o orçamento, entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. Envie as medidas do ambiente, fotos do teto atual e o tipo de uso: a equipe devolve o orçamento em poucas horas. A visita técnica em Curitiba é gratuita e define o sistema ideal, as medidas e os prazos. Todas as instalações da Decorart em Curitiba e na Região Metropolitana têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais.`,
    data: "07/12/2026",
    dataISO: "2026-12-07",
    imagem: "/assets/img/blog/forro-pvc-ou-forro-modular-mineral.svg",
    imagemAlt: "Imagem ilustrativa: forro de PVC e forro modular mineral instalados em loja em Curitiba",
    servicos: [
      { label: "Forro Modular PVC", path: "/servicos/forro-modular-pvc" },
      { label: "Drywall Profissional", path: "/servicos/drywall-profissional" },
      { label: "Sanca de Gesso", path: "/servicos/sanca-de-gesso" }
    ],
    faq: [
    {
      pergunta: "Forro de PVC pode ser instalado em banheiro e cozinha?",
      resposta: "Sim. O PVC não absorve umidade e tem superfície lisa de fácil limpeza, o que o torna adequado para banheiros, cozinhas, copas e áreas de serviço."
    },
    {
      pergunta: "O forro modular mineral ajuda na acústica?",
      resposta: "Sim. A fibra mineral ajuda na absorção sonora, o que faz diferença em escritórios, salas de reunião e clínicas. A avaliação acústica considera o conjunto do ambiente, não apenas a placa."
    },
    {
      pergunta: "Dá para trocar uma placa do forro modular sem quebrar nada?",
      resposta: "Sim. As placas do forro modular mineral são apoiadas na estrutura e podem ser retiradas e recolocadas, o que facilita a manutenção da fiação, do ar-condicionado e das luminárias."
    },
    {
      pergunta: "Qual forro instala mais rápido: PVC ou modular mineral?",
      resposta: "Os dois são sistemas a seco, de montagem rápida. O tempo depende da metragem, das condições do teto e dos acabamentos — a visita técnica define o prazo para cada projeto."
    },
    {
      pergunta: "A Decorart instala forro em loja em funcionamento?",
      resposta: "Sim. O trabalho pode ser organizado em fases para não interromper o atendimento, como no planejamento de divisórias em lojas que continuam funcionando. Informe os horários de funcionamento e as áreas que precisam ficar livres."
    }
    ],
    tempoLeitura: "5 min de leitura",
    categoria: "Forros"
  },
  {
    slug: "sanca-de-gesso-com-led-curitiba",
    titulo: "Sanca de Gesso com LED em Curitiba: Aberta, Fechada ou Rasgo de Luz?",
    resumo: "Entenda a diferença entre sanca aberta, fechada e rasgo de luz em LED para escritórios, recepções e lojas em Curitiba, e como escolher o modelo certo para o seu teto.",
    conteudo: `A sanca de gesso é o acabamento que transforma o teto de uma sala comercial, de um escritório ou de uma recepção em Curitiba. Combinada com iluminação em LED, ela cria luz indireta, valoriza o ambiente e esconde a transição entre parede e forro. Mas nem toda sanca serve para todo ambiente: aberta, fechada ou rasgo de luz, cada modelo resolve um problema diferente.

A Decorart Divisórias desenvolve sancas abertas, fechadas e rasgos de luz em LED que harmonizam com projetos de divisórias e drywall corporativos e residenciais em Curitiba e na Região Metropolitana. Este guia explica como escolher o modelo certo antes de fechar o orçamento.

### 1. Sanca aberta: luz indireta para o teto

Na sanca aberta, o vão fica voltado para cima e a fita de LED reflete a luz no teto. O resultado é uma iluminação suave e uniforme, sem pontos de luz aparentes, ideal para salas de reunião, recepções e salas de estar corporativas. É o modelo mais usado quando o objetivo é conforto visual e um visual sofisticado.

Para funcionar bem, a sanca aberta precisa de espaço entre o forro e o teto para a luz se espalhar. Em ambientes com pé-direito baixo, a avaliação técnica define se o modelo cabe ou se uma alternativa aparente resolve melhor.

### 2. Sanca fechada: acabamento limpo e contínuo

A sanca fechada é o acabamento liso no encontro entre parede e teto, sem vão para iluminação. Ela organiza visualmente o ambiente, esconde imperfeições do encontro e combina com forro de drywall ou gesso de acabamento contínuo, idêntico ao de um teto de alvenaria.

É a escolha certa quando a iluminação já está resolvida por luminárias embutidas ou pendentes e o que se busca é um teto limpo, fácil de manter e de repintar.

### 3. Rasgo de luz em LED: desenho e destaque

O rasgo de luz é um recorte no forro por onde a iluminação em LED aparece em linha. Ele marca caminhos, destaca uma parede ou delimita áreas dentro de um ambiente integrado — por exemplo, separando visualmente a recepção da área de trabalho sem nenhuma divisória.

Em lojas e recepções no Centro, no Batel ou no Água Verde, o rasgo de luz ajuda a orientar o olhar do cliente. Combine com luz direcionada quando a intenção for realçar produtos, materiais ou sinalização, porque a luz indireta, sozinha, não substitui a iluminação geral de trabalho e leitura.

### 4. Sanca substitui a iluminação principal?

Em geral, não. A luz rebatida da sanca funciona muito bem para ambientação, mas mesas de trabalho, leitura e exposição de produtos pedem luz direta e bem distribuída. O projeto ideal combina as duas: sanca para o conforto e luminárias para a tarefa.

Antes de fechar o forro, defina três pontos: a função da luz (ambientar, destacar ou complementar), um teste de canto com a fita acesa para conferir se os pontos de LED aparecem, e o local da fonte de alimentação e dos pontos de inspeção, para a manutenção não exigir abertura do teto.

### 5. Sanca com divisórias e drywall: projeto integrado

Quando a sanca faz parte de um projeto com divisórias de Eucatex ou paredes de drywall, o desenho do teto acompanha o leiaute das salas: cada ambiente ganha seu acabamento e sua iluminação, e os rasgos podem marcar as divisões. Planejar teto e divisórias juntos evita retrabalho e garante harmonia entre os acabamentos.

Lembre que o forro de drywall ou gesso tem acesso limitado ao entreforro: qualquer intervenção na fiação ou no ar-condicionado exige abrir o teto. Quando o acesso frequente à infraestrutura é prioridade, o forro modular mineral pode ser mais indicado — compare no guia de forro de PVC ou modular mineral.

### Como pedir o orçamento da sanca de gesso

Para solicitar o orçamento, entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. Envie as medidas do ambiente, fotos do teto atual e o modelo desejado (aberta, fechada ou rasgo de luz): a equipe devolve o orçamento em poucas horas. A visita técnica em Curitiba é gratuita e define o desenho, as medidas e os prazos. Todas as instalações da Decorart em Curitiba e na Região Metropolitana têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais.`,
    data: "08/12/2026",
    dataISO: "2026-12-08",
    imagem: "/assets/img/blog/sanca-de-gesso-com-led-curitiba.svg",
    imagemAlt: "Foto ilustrativa: sala de reunião em Curitiba com sanca de gesso e iluminação indireta em LED no teto",
    servicos: [
      { label: "Sanca de Gesso", path: "/servicos/sanca-de-gesso" },
      { label: "Drywall Profissional", path: "/servicos/drywall-profissional" },
      { label: "Forro Modular PVC", path: "/servicos/forro-modular-pvc" }
    ],
    faq: [
    {
      pergunta: "Qual a diferença entre sanca aberta e sanca fechada?",
      resposta: "Na sanca aberta, o vão voltado para cima recebe a fita de LED e reflete a luz no teto, criando iluminação indireta e suave. A sanca fechada é o acabamento liso no encontro entre parede e teto, sem vão para iluminação, indicada quando a luz já está resolvida por luminárias."
    },
    {
      pergunta: "O que é rasgo de luz em LED?",
      resposta: "É um recorte no forro de gesso ou drywall por onde a iluminação em LED aparece em linha. Ele marca caminhos, destaca paredes e delimita áreas em ambientes integrados, como recepção e área de trabalho."
    },
    {
      pergunta: "Sanca com LED substitui a iluminação principal do escritório?",
      resposta: "Em geral, não. A luz indireta da sanca é para ambientação e conforto visual. Mesas de trabalho, leitura e exposição de produtos pedem luz direta complementar, bem distribuída."
    },
    {
      pergunta: "Dá para fazer sanca de gesso em ambiente com pé-direito baixo?",
      resposta: "Depende da altura disponível e do modelo. A visita técnica gratuita em Curitiba avalia o pé-direito e define se a sanca aberta cabe ou se uma alternativa aparente resolve melhor."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ],
    tempoLeitura: "5 min de leitura",
    categoria: "Sancas e Gesso"
  },
  {
    slug: "divisoria-eucatex-com-porta-e-visor",
    titulo: "Divisória de Eucatex com Porta e Visor de Vidro em Curitiba",
    resumo: "Veja como a divisória de Eucatex com porta e visor de vidro simples, duplo ou temperado leva luz natural e privacidade para escritórios e salas comerciais em Curitiba.",
    conteudo: `Quem divide um escritório ou uma sala comercial em Curitiba logo percebe que a porta faz parte do projeto — não é um detalhe. A divisória de Eucatex com porta e visor de vidro resolve três coisas ao mesmo tempo: privacidade para atender e reunir, luz natural circulando entre os ambientes e identificação rápida de sala ocupada, sem abrir a porta a todo momento.

A Decorart Divisórias fornece e instala divisórias modulares de Eucatex (Eucplac/Naval), com painéis de 35mm e perfis de aço galvanizado, para escritórios, salas comerciais, clínicas e empresas em Curitiba e na Região Metropolitana. As portas completas combinam com a cor dos painéis e os quadros com visores de vidro podem ser simples, duplos ou temperados.

### 1. Por que o visor de vidro faz diferença

Ambientes internos, longe das janelas, tendem a ficar escuros quando fechados por divisórias completas. O visor de vidro permite a passagem da iluminação natural entre a sala e a circulação, reduzindo a sensação de confinamento e o uso de luz artificial durante o dia.

Além da luz, o visor ajuda na rotina: dá para ver se a sala de reunião está ocupada, se o atendimento terminou ou se a equipe está disponível, sem interromper ninguém. Em recepções e salas de gerência, esse controle visual organiza o fluxo do escritório.

### 2. Vidro simples, duplo ou temperado: qual escolher

- **Visor simples:** atende ambientes internos de circulação tranquila, onde a função principal é a passagem de luz e a identificação visual.
- **Visor duplo:** dois vidros no mesmo quadro, indicados quando se busca um pouco mais de isolamento acústico entre a sala e o corredor.
- **Vidro temperado:** a opção de segurança para áreas de maior circulação e uso intenso, como recepções, clínicas e comércios com fluxo de público.

A escolha depende do uso de cada sala. Em um mesmo projeto é comum combinar: visor temperado na recepção, duplo nas salas de reunião e porta fechada, sem visor, onde a privacidade visual é total, como em consultórios.

### 3. Porta combinando com os painéis

As portas das divisórias de Eucatex são completas e combinam com a cor dos painéis, mantendo o conjunto uniforme. Isso importa em escritórios que recebem clientes: a divisória deixa de parecer uma adaptação e passa a fazer parte do desenho do ambiente, com acabamentos amadeirados, neutros ou com módulos de vidro.

Na hora de planejar, defina a quantidade de portas, o sentido de abertura de cada uma e a posição dos visores em relação às mesas e à circulação. Uma porta que abre sobre a mesa ou bloqueia o corredor vira problema diário — o projeto define isso antes da montagem.

### 4. Montagem rápida e imóvel alugado

A divisória modular de Eucatex é instalada sem a poeira das obras tradicionais: em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis. Os painéis já vêm pré-acabados de fábrica, com superfície lisa de fácil limpeza.

Para imóveis alugados, o sistema é ideal: a fixação é não destrutiva e as divisórias podem ser 100% removidas ao término do contrato de locação, com reaproveitamento total em caso de mudança de leiaute ou de endereço.

### 5. E quando a prioridade é silêncio?

O visor ajuda na luz, mas a privacidade acústica tem limite em qualquer sistema modular. Quando o isolamento acústico é a prioridade — salas de atendimento, consultórios e reuniões sigilosas —, o drywall com isolamento termoacústico pode ser o complemento certo, ou a solução principal. Em muitos projetos os dois sistemas convivem: Eucatex com porta e visor na circulação e nas salas de equipe, drywall nas salas que exigem silêncio.

### Como pedir o orçamento

Para solicitar o orçamento, entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. Caso tenha a metragem ou a planta baixa, envie junto, informando a quantidade de portas e visores desejada: a equipe devolve o orçamento em poucas horas. A visita técnica em Curitiba é gratuita e define medidas, materiais e prazos. Todas as instalações de divisórias da Decorart em Curitiba e na Região Metropolitana têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais.`,
    data: "08/12/2026",
    dataISO: "2026-12-08",
    imagem: "/assets/img/blog/divisoria-eucatex-com-porta-e-visor.svg",
    imagemAlt: "Foto ilustrativa: escritório em Curitiba dividido com divisórias de Eucatex amadeiradas e visor de vidro",
    servicos: [
      { label: "Divisórias em Eucatex", path: "/servicos/divisorias-eucatex" },
      { label: "Divisórias para Escritório", path: "/servicos/divisorias-escritorio" },
      { label: "Divisórias Comerciais", path: "/servicos/divisorias-comerciais" }
    ],
    faq: [
    {
      pergunta: "A divisória de Eucatex tem opção com porta e visor de vidro?",
      resposta: "Sim. As portas são completas e combinam com a cor dos painéis, e os quadros com visores de vidro podem ser simples, duplos ou temperados, para passagem de iluminação natural e identificação de sala ocupada."
    },
    {
      pergunta: "Qual visor escolher: simples, duplo ou temperado?",
      resposta: "O simples atende ambientes internos tranquilos; o duplo ajuda um pouco mais no isolamento acústico; o temperado é a opção de segurança para áreas de maior circulação, como recepções e clínicas."
    },
    {
      pergunta: "Quanto tempo leva para instalar divisórias com porta em um escritório?",
      resposta: "Em média, um ambiente comercial de 100m² pode ter suas divisórias modulares de Eucatex instaladas em apenas 2 a 3 dias úteis, sem a poeira das obras tradicionais."
    },
    {
      pergunta: "Dá para instalar divisória Eucatex em imóvel alugado?",
      resposta: "Sim. A fixação é não destrutiva e as divisórias podem ser 100% removidas ao término do contrato de locação, com reaproveitamento em caso de mudança de leiaute."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações de divisórias em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ],
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias em Eucatex"
  },
  {
    slug: "divisoria-para-industria-e-galpao-curitiba",
    titulo: "Divisória para Indústria e Galpão em Curitiba: Área Administrativa sem Obra Pesada",
    resumo: "Veja como criar salas administrativas, de reunião e recepção dentro do galpão industrial em Curitiba com divisórias modulares, visor de vidro e forro, sem parar a produção.",
    conteudo: `Quem precisa criar uma área administrativa dentro de um galpão industrial em Curitiba — no CIC, em Araucária, em São José dos Pinhais ou em Pinhais — enfrenta um problema conhecido: o pavilhão é alto, aberto e pensado para produção e estoque, mas o escritório precisa de salas fechadas, silenciosas e apresentáveis para receber clientes, fornecedores e a própria equipe. A divisória modular resolve isso sem transformar o galpão em canteiro de obra.

A Decorart Divisórias fornece e instala divisórias comerciais para galpões e indústrias em Curitiba e na Região Metropolitana, com painéis modulares de Eucatex (Eucplac/Naval) de 35mm e perfis de aço galvanizado estrutural. Este guia mostra como planejar a área administrativa dentro do pavilhão e o que conferir antes de fechar o orçamento.

### 1. O que costuma entrar na área administrativa do galpão

- **Salas de trabalho:** administrativo, financeiro, compras, RH e gerência, com portas completas combinando com a cor dos painéis.
- **Sala de reunião:** para atender clientes e fornecedores sem atravessar a área de produção.
- **Recepção e controle de acesso:** um ponto de entrada definido separa quem chega de fora da operação interna.
- **Forro modular:** sobre as salas, o forro em PVC ou fibra mineral fecha o ambiente, ajuda no conforto e facilita a passagem de fiações e dutos de ar-condicionado.

Definir essa lista antes do orçamento evita o erro mais comum: pedir só a metragem da divisória e esquecer portas, visores e forro, que mudam o projeto e o uso diário das salas.

### 2. Por que a divisória modular funciona bem em pavilhão industrial

A montagem é rápida e limpa, sem a poeira e o entulho de uma parede de alvenaria — ponto decisivo para quem não pode parar a produção. Em média, um ambiente comercial de 100m² pode ter suas divisórias modulares de Eucatex instaladas em apenas 2 a 3 dias úteis. Os painéis já vêm pré-acabados de fábrica, com superfície lisa de fácil limpeza, adequada ao uso intenso de um ambiente industrial.

Outro ponto é a flexibilidade: se a empresa crescer, mudar o leiaute ou trocar de galpão, as divisórias podem ser desmontadas e reaproveitadas. Para galpões alugados, a fixação não destrutiva permite remover tudo ao término do contrato de locação.

### 3. Visor de vidro, luz e supervisão

Em áreas administrativas dentro do galpão, o visor de vidro cumpre duas funções: leva luz natural para salas internas e permite ver a movimentação da operação sem abrir a porta. Os quadros com visores podem ser simples, duplos ou temperados — o temperado é a opção de segurança para áreas de maior circulação. Em salas que exigem privacidade visual total, como RH e gerência, a porta fechada sem visor é a escolha certa. Combinar os dois no mesmo projeto é comum e recomendado.

### 4. E o barulho da produção?

A divisória modular ajuda a organizar e separar, mas tem limite acústico. Quando o silêncio dentro das salas é prioridade — reuniões, atendimento telefônico, trabalho concentrado ao lado de máquinas —, o drywall com isolamento termoacústico em lã mineral pode ser o complemento ou a solução principal, com acabamento liso idêntico ao de uma parede de alvenaria. Em muitos projetos os dois sistemas convivem: Eucatex na maior parte da área administrativa e drywall acústico nas salas críticas. A visita técnica avalia o ruído real do pavilhão e indica o conjunto adequado, sem promessa genérica.

### 5. Forro sobre as salas: acesso à infraestrutura

Galpão tem muita infraestrutura aparente: fiação, dutos, tubulações. O forro modular em PVC ou fibra mineral fecha o teto das salas e, por ser removível nos sistemas projetados para isso, mantém o acesso ao entreforro para manutenção. Informe no orçamento onde passam dutos e equipamentos e com que frequência eles são acessados — isso define o tipo de forro e os recortes necessários.

### Como pedir o orçamento para o seu galpão

Para solicitar o orçamento, entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. Envie as medidas da área, fotos do pavilhão e a lista de salas desejada, informando portas, visores e se o forro entra no projeto: a equipe devolve o orçamento em poucas horas. A visita técnica em Curitiba é gratuita e define medidas, materiais e prazos. Todas as instalações da Decorart em Curitiba e na Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais.`,
    data: "11/12/2026",
    dataISO: "2026-12-11",
    imagem: "/assets/img/blog/divisoria-para-industria-e-galpao-curitiba.svg",
    imagemAlt: "Foto ilustrativa: área administrativa com divisórias modulares dentro de pavilhão industrial no CIC, em Curitiba",
    servicos: [
      { label: "Divisórias Comerciais", path: "/servicos/divisorias-comerciais" },
      { label: "Divisórias em Eucatex", path: "/servicos/divisorias-eucatex" },
      { label: "Forro Modular PVC", path: "/servicos/forro-modular-pvc" }
    ],
    faq: [
    {
      pergunta: "Dá para criar escritório dentro de um galpão industrial com divisórias?",
      resposta: "Sim. As divisórias comerciais modulares de Eucatex criam salas administrativas, de reunião e recepção dentro do pavilhão, com montagem rápida e limpa, sem parar a produção e sem obra de alvenaria."
    },
    {
      pergunta: "Quanto tempo leva para instalar divisórias em um galpão?",
      resposta: "Em média, um ambiente comercial de 100m² pode ter suas divisórias modulares de Eucatex instaladas em apenas 2 a 3 dias úteis. A visita técnica define o prazo exato de cada projeto."
    },
    {
      pergunta: "A divisória ajuda contra o barulho da produção?",
      resposta: "Ela separa e organiza os ambientes, mas tem limite acústico. Para salas que exigem silêncio, o drywall com isolamento termoacústico em lã mineral pode complementar ou substituir a divisória modular naqueles ambientes."
    },
    {
      pergunta: "Precisa de forro sobre as salas do galpão?",
      resposta: "O forro modular em PVC ou fibra mineral fecha o teto das salas, ajuda no conforto e facilita a passagem e o acesso a fiações e dutos de ar-condicionado. A necessidade é definida na visita técnica."
    },
    {
      pergunta: "A Decorart atende indústrias fora de Curitiba?",
      resposta: "Sim. O atendimento cobre Curitiba e a Região Metropolitana: São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande, com garantia de 5 anos nas instalações."
    }
    ],
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias Comerciais"
  },
  {
    slug: "divisoria-para-escritorio-alugado-curitiba",
    titulo: "Divisória para Escritório Alugado em Curitiba: Divida sem Perder o Depósito",
    resumo: "Divisória modular de Eucatex para sala comercial e escritório alugado em Curitiba: fixação não destrutiva, remoção ao fim do contrato, reaproveitamento e montagem limpa.",
    conteudo: `Alugou uma sala comercial ou um andar de escritório em Curitiba e precisa dividir o espaço em salas de reunião, atendimento e estações de trabalho — sem obra pesada e sem perder o depósito no fim do contrato? Esse é exatamente o cenário em que a divisória modular de Eucatex mais se destaca: ela organiza o imóvel alugado hoje e pode ser removida e reaproveitada amanhã.

A Decorart Divisórias instala divisórias para escritórios e salas comerciais alugadas em Curitiba e na Região Metropolitana, com painéis modulares de 35mm e perfis de aço galvanizado. Este guia explica o que conferir no contrato, no projeto e na instalação para dividir sem dor de cabeça.

### 1. Por que a divisória modular é a escolha do imóvel alugado

- **Fixação não destrutiva:** os sistemas modulares de Eucatex são perfeitos para imóveis alugados porque podem ser 100% removidos ao término do contrato de locação, devolvendo a sala ao estado original.
- **Reaproveitamento total:** em caso de mudança de endereço ou de leiaute, painéis, portas e perfis são desmontados e remontados no novo espaço.
- **Montagem rápida e limpa:** em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis, sem a poeira das obras tradicionais — importante em prédios comerciais com regras de horário e de ruído.
- **Acabamento de fábrica:** os painéis já vêm pré-acabados, com acabamentos amadeirados, neutros ou com módulos de vidro, e as portas combinam com a cor dos painéis.

### 2. Antes de instalar: contrato e condomínio

Mesmo com fixação não destrutiva, vale confirmar três pontos antes da montagem: se o contrato de locação pede comunicação ou autorização para benfeitorias removíveis, quais são os horários permitidos para entrega de material e instalação no prédio, e onde ficam os pontos que não podem ser bloqueados, como saídas, quadros elétricos e detectores. Levar essas informações para a visita técnica evita retrabalho e conflito com a administração do edifício.

### 3. Como desenhar as salas sem escurecer o escritório

O erro clássico em sala alugada é fechar ambientes internos longe das janelas e perder a luz natural. A solução está nos módulos de vidro e nos visores: quadros com visores de vidro simples, duplos ou temperados permitem a passagem da iluminação entre a sala e a circulação e ajudam a identificar sala ocupada sem interromper ninguém. Reserve a privacidade visual total — porta fechada, sem visor — para consultórios e salas de atendimento sigiloso, e use visor nas salas de reunião e de gerência.

Planeje também o sentido de abertura de cada porta em relação às mesas e à circulação: uma porta que abre sobre a estação de trabalho vira problema diário.

### 4. E quando a empresa crescer dentro do mesmo imóvel?

Como o sistema é modular, novas salas podem ser acrescentadas e divisórias existentes podem ser reposicionadas quando a equipe cresce ou o leiaute muda — sem demolir nada. Se a prioridade passar a ser isolamento acústico maior em alguma sala específica, o drywall com lã mineral pode complementar o projeto naquele ambiente, mantendo o restante em Eucatex.

### 5. O que enviar para receber o orçamento

Metragem ou planta baixa da sala, fotos do espaço atual, quantidade de salas e portas desejada e a informação de que o imóvel é alugado. Com isso, a equipe devolve o orçamento em poucas horas, já considerando a solução removível e reaproveitável.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A visita técnica em Curitiba é gratuita e define medidas, materiais e prazos, inclusive as regras do prédio comercial. Todas as instalações da Decorart em Curitiba e na Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais. A Decorart fica na Av. Doutor Gastão Vidigal, 2950, no Capão Raso, em Curitiba/PR.`,
    data: "11/12/2026",
    dataISO: "2026-12-11",
    imagem: "/assets/img/blog/divisoria-para-escritorio-alugado-curitiba.svg",
    imagemAlt: "Foto ilustrativa: escritório em Curitiba dividido com divisórias modulares claras e sala de reunião",
    servicos: [
      { label: "Divisórias para Escritório", path: "/servicos/divisorias-escritorio" },
      { label: "Divisórias em Eucatex", path: "/servicos/divisorias-eucatex" },
      { label: "Divisórias Comerciais", path: "/servicos/divisorias-comerciais" }
    ],
    faq: [
    {
      pergunta: "Posso instalar divisórias em escritório alugado?",
      resposta: "Sim. Os sistemas modulares de Eucatex são fixados de forma não destrutiva e podem ser 100% removidos ao término do contrato de locação, devolvendo a sala ao estado original."
    },
    {
      pergunta: "Dá para reaproveitar as divisórias se eu mudar de endereço?",
      resposta: "Sim. Painéis, portas e perfis são desmontados e remontados no novo espaço, com reaproveitamento total em caso de mudança de leiaute ou de endereço."
    },
    {
      pergunta: "Quanto tempo leva a instalação em uma sala comercial alugada?",
      resposta: "Em média, um ambiente comercial de 100m² pode ter suas divisórias modulares instaladas em apenas 2 a 3 dias úteis, sem a poeira das obras tradicionais."
    },
    {
      pergunta: "Como não escurecer as salas internas do escritório?",
      resposta: "Com módulos de vidro e visores simples, duplos ou temperados, que permitem a passagem da iluminação natural entre a sala e a circulação. A privacidade visual total fica para as salas que realmente precisam dela."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ],
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias para Escritórios"
  },
  {
    slug: "divisoria-acustica-sala-de-reuniao-curitiba",
    titulo: "Divisória Acústica para Sala de Reunião em Curitiba: Privacidade sem Obra Pesada",
    resumo: "Como criar uma sala de reunião reservada no escritório em Curitiba: Eucatex ou drywall com lã mineral, porta, visor e forro decidindo a acústica.",
    conteudo: `Reunião que vaza para o corredor, videoconferência ouvida pela sala ao lado, negociação que todo o escritório acompanha: em Curitiba, a sala de reunião é o ambiente onde o isolamento acústico mais faz falta — e onde uma divisória mal especificada mais decepciona. A boa notícia é que dá para criar uma sala de reunião reservada dentro do escritório atual, sem obra pesada, combinando os sistemas que a Decorart Divisórias instala todos os dias.

A Decorart fornece e instala divisórias para escritórios em Curitiba e na Região Metropolitana, com painéis modulares de Eucatex (Eucplac/Naval) de 35mm, perfis de aço galvanizado estrutural e, quando o silêncio é prioridade, drywall com isolamento termoacústico em lã mineral. Este guia mostra como especificar a sala de reunião para ela funcionar de verdade.

### 1. Primeiro, defina o nível de privacidade que você precisa

Nem toda sala de reunião pede o mesmo isolamento. Vale separar três situações:

- **Reuniões internas do dia a dia:** a divisória modular de Eucatex organiza o espaço, fecha visualmente e reduz bem a propagação da voz. Para a maioria dos escritórios no Batel, no Centro ou no Água Verde, ela resolve com montagem rápida e limpa.
- **Negociações, RH e atendimento sigiloso:** aqui o drywall com lã mineral é o sistema indicado, porque a parede em gesso acartonado com isolamento termoacústico entrega um nível de reserva superior, com acabamento liso idêntico ao de uma parede de alvenaria.
- **Sala híbrida, com visor:** o visor de vidro mantém a luz natural e a sensação de abertura, mas é o ponto mais sensível para o som. Visor duplo ajuda mais que o simples, e o temperado é a opção de segurança para áreas de maior circulação.

Definir esse nível antes do orçamento evita pagar por isolamento que você não precisa — ou descobrir depois que a sala não ficou reservada o bastante.

### 2. Porta, visor e forro: os três pontos que decidem a acústica

A parede é só parte do conjunto. Três itens costumam decidir se a conversa fica dentro da sala:

- **Porta completa combinando com os painéis:** porta bem ajustada, sem folgas exageradas, é essencial. Informe no projeto se a sala terá fechadura, porque isso muda a especificação.
- **Visor na medida certa:** visor grande demais em sala sigilosa é contradição. Em salas de diretoria e reunião reservada, muita gente prefere porta fechada sem visor e compensa a luz com iluminação bem planejada.
- **Forro sobre a sala:** se o forro é compartilhado com o restante do escritório, o som pode passar por cima da divisória. O forro modular em PVC ou fibra mineral fecha o teto da sala e ajuda no conforto acústico e térmico do conjunto.

Na visita técnica gratuita em Curitiba, a equipe avalia esses três pontos no local e indica a combinação adequada ao seu uso real, sem promessa genérica.

### 3. Eucatex ou drywall na sala de reunião?

A divisória de Eucatex é modular, já vem pré-acabada de fábrica, monta rápido — em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis — e pode ser desmontada e reaproveitada em caso de mudança de leiaute ou de endereço, o que pesa muito em imóvel alugado.

O drywall é fixo, tem acabamento de alvenaria e permite o melhor isolamento acústico com lã mineral. Em muitos projetos os dois sistemas convivem: Eucatex dividindo as estações de trabalho e a recepção, e drywall acústico fechando justamente a sala de reunião e a diretoria. É a forma de concentrar o investimento onde o silêncio importa.

### 4. O que informar para orçar a sua sala de reunião

Para o orçamento sair certo de primeira, envie pelo WhatsApp as medidas do espaço, fotos do ambiente e estas informações: quantas pessoas a sala precisa acomodar, se haverá visor (simples, duplo ou temperado), se a porta precisa de fechadura, se o forro entra no projeto e qual o nível de privacidade esperado. Com isso, a equipe devolve o orçamento em poucas horas.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A visita técnica em Curitiba é gratuita e define medidas, materiais e prazos. Todas as instalações da Decorart em Curitiba e na Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais.`,
    data: "15/12/2026",
    dataISO: "2026-12-15",
    imagem: "/assets/img/blog/divisoria-acustica-sala-de-reuniao-curitiba.svg",
    imagemAlt: "Sala de reunião corporativa em Curitiba fechada com divisórias e visores de vidro, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias para Escritórios",
    faq: [
    {
      pergunta: "Divisória de Eucatex isola o som da sala de reunião?",
      resposta: "Ela organiza o espaço, fecha visualmente e reduz bem a propagação da voz, atendendo as reuniões internas do dia a dia. Para negociações e atendimento sigiloso, o drywall com isolamento termoacústico em lã mineral entrega um nível de reserva superior."
    },
    {
      pergunta: "Visor de vidro atrapalha a acústica da sala?",
      resposta: "O visor é o ponto mais sensível para o som. Visor duplo ajuda mais que o simples, e o temperado é a opção de segurança para áreas de maior circulação. Em sala sigilosa, muita gente prefere porta fechada sem visor."
    },
    {
      pergunta: "Preciso de forro sobre a sala de reunião?",
      resposta: "Se o forro é compartilhado com o restante do escritório, o som pode passar por cima da divisória. O forro modular em PVC ou fibra mineral fecha o teto da sala e ajuda no conforto acústico e térmico."
    },
    {
      pergunta: "Posso combinar Eucatex e drywall no mesmo escritório?",
      resposta: "Sim, é comum: Eucatex dividindo estações de trabalho e recepção, e drywall acústico fechando a sala de reunião e a diretoria, concentrando o investimento onde o silêncio importa."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ]
  },
  {
    slug: "forro-modular-para-escritorio-curitiba",
    titulo: "Forro Modular para Escritório em Curitiba: PVC ou Mineral, Iluminação e Manutenção",
    resumo: "Forro modular em PVC ou fibra mineral para escritório em Curitiba: entreforro acessível, iluminação embutida, acústica e o que informar no orçamento.",
    conteudo: `Quem reforma ou monta um escritório em Curitiba costuma olhar primeiro para as divisórias e deixar o teto para depois — até perceber que é o forro que esconde a fiação, recebe a iluminação, ajuda no conforto térmico e acústico e define a cara do ambiente. O forro modular é a escolha mais prática para escritórios, salas comerciais e clínicas, e este guia explica por quê e como especificar o seu.

A Decorart Divisórias fornece e instala forros modulares em PVC e fibra mineral em Curitiba e na Região Metropolitana, como complemento das divisórias de Eucatex e do drywall. São mais de 15 anos de tradição atendendo escritórios, clínicas, comércios e indústrias.

### 1. O que é o forro modular e onde ele funciona melhor

O forro modular é formado por placas apoiadas em uma estrutura metálica aparente ou oculta, formando um teto plano e uniforme. Ele funciona especialmente bem em escritórios e salas comerciais porque:

- **Esconde a infraestrutura:** fiação, dutos de ar-condicionado e tubulações ficam no entreforro, fora da vista.
- **Permite manutenção sem quebra-quebra:** nos sistemas removíveis, as placas saem e voltam para acessar o entreforro, sem demolir o teto.
- **Recebe iluminação embutida:** luminárias e spots se integram ao desenho do teto, inclusive combinando com sanca de gesso com LED na recepção ou na sala de reunião.
- **Acompanha o leiaute:** quando as divisórias mudam de lugar, o forro modular se adapta com muito mais facilidade que um teto fixo.

### 2. PVC ou fibra mineral no escritório?

Os dois sistemas são modulares, mas atendem prioridades diferentes. O forro em PVC é leve, resistente à umidade e fácil de limpar — boa pedida para áreas de apoio, copas e ambientes com maior umidade. O forro modular mineral tem apelo maior em conforto acústico, o que ajuda em escritórios abertos e salas de reunião, onde o eco atrapalha a concentração e as videoconferências.

Na prática, muita empresa combina: mineral nas salas de trabalho e de reunião, PVC nas áreas molhadas e de serviço. A visita técnica gratuita em Curitiba avalia umidade, altura do pé-direito e uso de cada ambiente antes de indicar o sistema.

### 3. Forro e divisória precisam ser pensados juntos

O erro mais comum é orçar divisória e forro separados, com fornecedores diferentes e sem conversa entre os projetos. Quando os dois entram no mesmo orçamento, a equipe define a altura final das salas, o encontro da divisória com o teto e a passagem de fiação e ar-condicionado de uma vez — o que também importa para a acústica, porque o som não deve passar por cima da divisória pelo entreforro compartilhado.

Se o seu escritório é alugado, vale saber: assim como as divisórias modulares, o forro modular é uma solução de montagem limpa, sem a poeira e o entulho de uma obra tradicional, e pode ser removido ao término do contrato de locação.

### 4. O que informar para orçar o forro do seu escritório

Envie pelo WhatsApp as medidas dos ambientes, fotos do teto atual e informe: altura do pé-direito, se há ar-condicionado e dutos no entreforro, onde ficam os pontos de iluminação desejados e se as divisórias também entram no projeto. Com essas informações, a equipe devolve o orçamento em poucas horas e agenda a visita técnica gratuita em Curitiba para fechar medidas e materiais.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A Decorart atende Curitiba e a Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — com garantia de 5 anos em todas as instalações, cobrindo alinhamento, estrutura e materiais.`,
    data: "15/12/2026",
    dataISO: "2026-12-15",
    imagem: "/assets/img/blog/forro-modular-para-escritorio-curitiba.svg",
    imagemAlt: "Escritório em Curitiba com forro modular e iluminação embutida, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Forros",
    faq: [
    {
      pergunta: "Forro modular em PVC ou mineral: qual é melhor para escritório?",
      resposta: "O PVC é leve, resistente à umidade e fácil de limpar, ideal para áreas de apoio e copas. O mineral tem apelo maior em conforto acústico, ajudando em escritórios abertos e salas de reunião. Muita empresa combina os dois."
    },
    {
      pergunta: "Consigo acessar a fiação depois de instalar o forro modular?",
      resposta: "Sim. Nos sistemas removíveis, as placas saem e voltam para acessar o entreforro — fiação, dutos de ar-condicionado e tubulações — sem demolir o teto."
    },
    {
      pergunta: "Forro modular funciona em escritório alugado?",
      resposta: "Sim. É uma solução de montagem limpa, sem poeira e entulho de obra tradicional, e pode ser removida ao término do contrato de locação, assim como as divisórias modulares."
    },
    {
      pergunta: "Devo orçar forro e divisórias juntos?",
      resposta: "Sim. No mesmo orçamento a equipe define altura das salas, encontro da divisória com o teto e passagem de fiação e ar-condicionado de uma vez, o que também importa para a acústica."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ]
  },
  {
    slug: "divisoria-para-escola-e-curso-em-curitiba",
    titulo: "Divisória para Escola e Curso em Curitiba: Salas Novas sem Interditar o Prédio",
    resumo: "Como criar salas de aula, secretaria e coordenação em escolas e cursos em Curitiba com divisórias de Eucatex e drywall acústico, sem obra pesada.",
    conteudo: `Escola que cresce ganha turma nova no meio do ano, curso livre que abre uma sala de reforço, faculdade que precisa de uma secretaria separada da sala dos professores: em Curitiba, instituições de ensino mudam de leiaute o tempo todo — e obra tradicional, com poeira, barulho e entulho, não combina com aula acontecendo. É por isso que as divisórias modulares viraram a solução padrão para dividir ambientes de ensino sem interditar o prédio.

A Decorart Divisórias fornece e instala divisórias de Eucatex, drywall e forros modulares em Curitiba e na Região Metropolitana, com mais de 15 anos de tradição atendendo escritórios, clínicas, comércios, indústrias e instituições de ensino. Este guia mostra como planejar a divisão da sua escola ou curso.

### 1. Onde as divisórias entram numa escola ou curso

Os usos mais pedidos por escolas, cursos livres e centros de treinamento são:

- **Salas de aula novas:** turmas que crescem ou cursos que abrem horários novos pedem salas fechadas, com porta completa e, quando a turma é de conversação ou música, atenção redobrada ao som.
- **Secretaria e atendimento aos pais:** a secretaria recebe público o dia todo e precisa ficar separada da circulação dos alunos, com visor para enxergar quem chega.
- **Coordenação e sala dos professores:** ambientes de trabalho e reunião que pedem reserva, sem fechar a luz natural de todo o andar.
- **Laboratório, biblioteca e sala de reforço:** espaços de uso específico que nascem de um salão grande subdividido, sem mexer na estrutura do prédio.

### 2. Eucatex ou drywall nas salas de aula?

A divisória de Eucatex é modular, já vem pré-acabada de fábrica, monta rápido e pode ser desmontada e reaproveitada quando a escola muda de leiaute ou de endereço — o que acontece bastante em imóvel alugado. Para secretaria, coordenação e salas de apoio, ela costuma resolver com montagem limpa e sem interditar o restante do prédio.

O drywall é fixo, tem acabamento idêntico ao de alvenaria e permite isolamento termoacústico com lã mineral. Ele é o indicado onde o som é o problema: sala de música, sala de idiomas com conversação, sala de aula ao lado de outra turma e ambientes de prova ou atendimento individual.

Na prática, os dois sistemas convivem: Eucatex nas áreas administrativas e drywall acústico nas salas onde o silêncio faz parte da aula.

### 3. Porta, visor e forro no ambiente de ensino

Três itens decidem se o ambiente funciona no dia a dia:

- **Porta completa combinando com os painéis:** em escola, a porta abre e fecha o dia inteiro; informe no projeto se precisa de fechadura, porque isso muda a especificação.
- **Visor de vidro:** na secretaria e na coordenação, o visor simples, duplo ou temperado mantém a visão de quem chega e a luz natural circulando. O temperado é a opção de segurança para áreas de maior circulação de alunos.
- **Forro modular:** o forro em PVC ou fibra mineral esconde fiação e dutos, recebe a iluminação das salas e ajuda no conforto acústico e térmico — e as placas removíveis permitem manutenção no entreforro sem quebra-quebra nas férias ou no fim de semana.

### 4. Quando fazer a instalação

Como a montagem das divisórias modulares é limpa e rápida — em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis — muita escola agenda a instalação para o recesso ou para um fim de semana prolongado, e recebe os alunos já com as salas prontas. A visita técnica gratuita em Curitiba define medidas, materiais e o melhor momento de executar.

### O que informar para orçar a sua escola ou curso

Envie pelo WhatsApp as medidas do espaço, fotos do ambiente e informe: quantas salas você precisa criar, se haverá visores, se as portas precisam de fechadura, se o forro entra no projeto e quais salas pedem isolamento de som. Com isso, a equipe devolve o orçamento em poucas horas.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A visita técnica em Curitiba é gratuita. Todas as instalações da Decorart em Curitiba e na Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais.`,
    data: "18/12/2026",
    dataISO: "2026-12-18",
    imagem: "/assets/img/blog/divisoria-para-escola-e-curso-em-curitiba.svg",
    imagemAlt: "Sala de aula em Curitiba dividida com divisórias modulares e porta completa, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias Comerciais",
    faq: [
    {
      pergunta: "Divisória de Eucatex serve para sala de aula?",
      resposta: "Sim. Ela é modular, pré-acabada de fábrica, monta rápido e pode ser desmontada e reaproveitada em mudança de leiaute ou de endereço. Para salas onde o som é o problema, como música e idiomas, o indicado é o drywall com isolamento termoacústico em lã mineral."
    },
    {
      pergunta: "Preciso interditar a escola durante a instalação?",
      resposta: "A montagem das divisórias modulares é limpa e rápida, sem poeira e entulho de obra tradicional. Muita escola agenda a instalação para o recesso ou um fim de semana prolongado e recebe os alunos com as salas prontas."
    },
    {
      pergunta: "Dá para ter visor na secretaria e na coordenação?",
      resposta: "Sim. Os quadros com visores de vidro simples, duplo ou temperado mantêm a visão de quem chega e a luz natural circulando; o temperado é a opção de segurança para áreas de maior circulação de alunos."
    },
    {
      pergunta: "O forro entra no projeto da escola?",
      resposta: "Pode entrar. O forro modular em PVC ou fibra mineral esconde fiação e dutos, recebe a iluminação e permite manutenção no entreforro sem quebra-quebra, removendo as placas."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ]
  },
  {
    slug: "divisoria-naval-ou-eucatex-curitiba",
    titulo: "Divisória Naval ou Eucatex em Curitiba: Qual Escolher para o Seu Escritório?",
    resumo: "Eucatex (Eucplac) ou naval em Curitiba: o que os dois painéis modulares têm em comum, onde cada um é indicado e quando o drywall acústico entra no projeto.",
    conteudo: `Quem pesquisa divisória para escritório em Curitiba encontra dois nomes o tempo todo: Eucatex e naval. Os dois são painéis modulares usados para dividir ambientes comerciais sem obra de alvenaria — e a Decorart Divisórias fornece e instala os dois (painéis Eucplac/Naval de 35mm, com perfis de aço galvanizado estrutural). Então qual escolher? A resposta depende do uso do ambiente, da umidade do local e do que você espera de acabamento e reaproveitamento.

### 1. O que os dois sistemas têm em comum

Eucatex e naval fazem parte da mesma família de divisórias modulares que a Decorart instala em Curitiba e na Região Metropolitana:

- **Montagem rápida e limpa:** sem a poeira e o entulho de uma parede de alvenaria; em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis.
- **Painéis pré-acabados de fábrica:** o ambiente fica pronto para uso assim que a montagem termina, sem pintura posterior.
- **Portas e visores combinando:** portas completas na cor dos painéis e quadros com visores de vidro simples, duplo ou temperado para a luz natural circular.
- **Reaproveitamento:** por serem modulares e fixados de forma não destrutiva, os painéis podem ser desmontados e reaproveitados em mudança de leiaute ou de endereço — decisivo em escritório alugado.

### 2. Onde cada um costuma ser indicado

Sem promessa genérica: a indicação final sai da visita técnica, que avalia o ambiente. Mas, como ponto de partida:

- **Eucatex (Eucplac):** é o painel mais pedido para escritórios, salas comerciais, recepções e áreas administrativas em geral. Tem grande variedade de padrões e cores, o que facilita combinar com a identidade da empresa e com as portas do conjunto.
- **Naval:** é a alternativa tradicionalmente escolhida quando o projeto pede um painel de miolo mais robusto para áreas de maior circulação e uso intenso, como corredores internos, áreas operacionais e ambientes de apoio.

Nos dois casos, quem decide é o conjunto: largura dos vãos, altura do pé-direito, presença de visores e o nível de privacidade que cada sala pede.

### 3. E quando nenhum dos dois resolve sozinho?

Se a prioridade é isolamento de som — sala de reunião sigilosa, diretoria, atendimento de RH — o sistema indicado costuma ser o drywall com isolamento termoacústico em lã mineral, que a Decorart também instala. É comum o mesmo escritório combinar: Eucatex ou naval dividindo estações de trabalho e recepção, e drywall fechando as salas reservadas. O forro modular em PVC ou fibra mineral completa o conjunto, escondendo fiação e ajudando no conforto acústico.

### 4. O que informar para orçar

Para o orçamento sair certo de primeira, envie pelo WhatsApp as medidas do espaço, fotos do ambiente e informe: quantas salas você quer criar, se haverá visores (simples, duplo ou temperado), se as portas precisam de fechadura, se o forro entra no projeto e se alguma sala pede isolamento de som reforçado. Com isso, a equipe devolve o orçamento em poucas horas e agenda a visita técnica gratuita em Curitiba para confirmar material e medidas.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A Decorart atende Curitiba e a Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — com garantia de 5 anos em todas as instalações, cobrindo alinhamento, estrutura e materiais. São mais de 15 anos de tradição em divisórias para escritórios e empresas.`,
    data: "18/12/2026",
    dataISO: "2026-12-18",
    imagem: "/assets/img/blog/divisoria-naval-ou-eucatex-curitiba.svg",
    imagemAlt: "Escritório em Curitiba dividido com painéis modulares de divisória e visores de vidro, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias para Escritórios",
    faq: [
    {
      pergunta: "Qual é a diferença entre divisória naval e Eucatex?",
      resposta: "Os dois são painéis modulares pré-acabados de fábrica, com montagem rápida e limpa e possibilidade de reaproveitamento. O Eucatex (Eucplac) é o mais pedido para escritórios e áreas administrativas, com grande variedade de padrões e cores; o naval é a alternativa tradicional para áreas de maior circulação e uso intenso. A indicação final sai da visita técnica."
    },
    {
      pergunta: "Divisória modular pode ser reaproveitada em outro endereço?",
      resposta: "Sim. Por ser modular e fixada de forma não destrutiva, ela pode ser desmontada e reaproveitada em mudança de leiaute ou de endereço, o que pesa muito em escritório alugado."
    },
    {
      pergunta: "Eucatex e naval aceitam porta e visor de vidro?",
      resposta: "Sim. Os dois sistemas recebem portas completas combinando com a cor dos painéis e quadros com visores de vidro simples, duplo ou temperado."
    },
    {
      pergunta: "Quando devo escolher drywall em vez de Eucatex ou naval?",
      resposta: "Quando a prioridade é isolamento de som, como sala de reunião sigilosa, diretoria e atendimento de RH, o drywall com isolamento termoacústico em lã mineral costuma ser o indicado. Os sistemas podem conviver no mesmo escritório."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ]
  },
  {
    slug: "divisoria-para-coworking-curitiba",
    titulo: "Divisória para Coworking em Curitiba: Salas Flexíveis sem Parar a Operação",
    resumo: "Como criar salas privativas, sala de reunião e cabines em coworkings em Curitiba com divisórias de Eucatex e drywall acústico, sem interditar o espaço.",
    conteudo: `Coworking que abre sala nova a cada trimestre, escritório compartilhado que precisa de uma sala de reunião reservada e estações que mudam de tamanho conforme o cliente entra ou sai: em Curitiba, esse tipo de operação vive de leiaute flexível — e obra tradicional, com poeira e entulho, não combina com espaço funcionando e cliente trabalhando ao lado.

A Decorart Divisórias fornece e instala divisórias de Eucatex, drywall e forros modulares em Curitiba e na Região Metropolitana, com mais de 15 anos de tradição atendendo escritórios, clínicas, comércios e coworkings. Este guia mostra como planejar a divisão de um espaço compartilhado.

### 1. Onde as divisórias entram num coworking

Os usos mais pedidos por coworkings e escritórios compartilhados são:

- **Salas privativas novas:** empresas pequenas que crescem dentro do coworking pedem sala fechada própria, com porta completa e visor para a luz natural circular.
- **Sala de reunião compartilhada:** o ambiente mais disputado do espaço; pede reserva de som para videoconferência e negociação sem vazar para as estações.
- **Estações e áreas de apoio:** recepção, copa, cabines de ligação e áreas administrativas separadas da circulação dos membros.
- **Ampliação por etapas:** salas que nascem de um salão grande subdividido, sem mexer na estrutura do prédio e sem interditar o restante do andar.

### 2. Eucatex ou drywall no espaço compartilhado?

A divisória de Eucatex é modular, já vem pré-acabada de fábrica, monta rápido e pode ser desmontada e reaproveitada quando o leiaute muda — rotina num coworking. Para salas privativas, recepção e áreas administrativas, ela costuma resolver com montagem limpa e rápida: em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis.

O drywall é fixo, tem acabamento idêntico ao de alvenaria e permite isolamento termoacústico com lã mineral. Ele é o indicado onde o som é o problema: sala de reunião, cabines de videoconferência e salas de atendimento individual.

Na prática, os dois sistemas convivem: Eucatex nas salas que podem mudar de lugar e drywall acústico nas salas onde o silêncio faz parte do serviço vendido.

### 3. Porta, visor e forro no coworking

Três itens decidem se o ambiente funciona no dia a dia:

- **Porta completa combinando com os painéis:** em coworking, a porta abre e fecha o dia inteiro; informe no projeto se precisa de fechadura, porque isso muda a especificação.
- **Visor de vidro:** nas salas privativas, o visor simples, duplo ou temperado mantém a visão da circulação e a luz natural entrando. O temperado é a opção de segurança para áreas de maior circulação.
- **Forro modular:** o forro em PVC ou fibra mineral esconde fiação e dutos, recebe a iluminação das salas e ajuda no conforto acústico e térmico — e as placas removíveis permitem manutenção no entreforro sem quebra-quebra.

### 4. Instalação sem parar a operação

Como a montagem das divisórias modulares é limpa e rápida, muito coworking agenda a instalação para o fim de semana ou para horários de menor movimento, e abre a semana já com as salas prontas para locação. A visita técnica gratuita em Curitiba define medidas, materiais e o melhor momento de executar.

### O que informar para orçar o seu coworking

Envie pelo WhatsApp as medidas do espaço, fotos do ambiente e informe: quantas salas você precisa criar, se haverá visores, se as portas precisam de fechadura, se o forro entra no projeto e quais salas pedem isolamento de som. Com isso, a equipe devolve o orçamento em poucas horas.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A visita técnica em Curitiba é gratuita. Todas as instalações da Decorart em Curitiba e na Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais.`,
    data: "22/12/2026",
    dataISO: "2026-12-22",
    imagem: "/assets/img/blog/divisoria-para-coworking-curitiba.svg",
    imagemAlt: "Coworking em Curitiba dividido com divisórias modulares, salas privativas e visores de vidro, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias para Escritórios",
    faq: [
    {
      pergunta: "Divisória de Eucatex serve para coworking?",
      resposta: "Sim. Ela é modular, pré-acabada de fábrica, monta rápido e pode ser desmontada e reaproveitada quando o leiaute muda, o que é rotina em coworking. Para a sala de reunião e cabines de videoconferência, o indicado é o drywall com isolamento termoacústico em lã mineral."
    },
    {
      pergunta: "Preciso parar a operação do coworking durante a instalação?",
      resposta: "A montagem das divisórias modulares é limpa e rápida, sem poeira e entulho de obra tradicional. Muito coworking agenda a instalação para o fim de semana ou horários de menor movimento e abre a semana com as salas prontas."
    },
    {
      pergunta: "Dá para ter visor nas salas privativas?",
      resposta: "Sim. Os quadros com visores de vidro simples, duplo ou temperado mantêm a visão da circulação e a luz natural circulando; o temperado é a opção de segurança para áreas de maior circulação."
    },
    {
      pergunta: "O forro entra no projeto do coworking?",
      resposta: "Pode entrar. O forro modular em PVC ou fibra mineral esconde fiação e dutos, recebe a iluminação e permite manutenção no entreforro sem quebra-quebra, removendo as placas."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ]
  },
  {
    slug: "forro-de-pvc-para-comercio-curitiba",
    titulo: "Forro de PVC para Comércio em Curitiba: Prático, Limpo e sem Fechar a Loja",
    resumo: "Forro de PVC em lojas e comércios em Curitiba: onde funciona melhor, PVC ou fibra mineral, manutenção sem quebra-quebra e como orçar junto com as divisórias.",
    conteudo: `Loja que reforma sem fechar, restaurante que precisa separar a área de atendimento do apoio, comércio que quer esconder fiação, dutos e tubulações sem rebaixar o teto com obra pesada: em Curitiba, o forro de PVC virou a solução prática para o teto do comércio — leve, resistente à umidade e fácil de limpar. Este guia explica onde ele funciona melhor e como especificar o seu.

A Decorart Divisórias fornece e instala forros modulares em PVC e fibra mineral em Curitiba e na Região Metropolitana, como complemento das divisórias de Eucatex e do drywall que instala em lojas, escritórios, clínicas e comércios em geral. São mais de 15 anos de tradição.

### 1. Por que o comércio escolhe o forro de PVC

O forro modular em PVC é formado por placas ou réguas apoiadas em estrutura própria, formando um teto plano e uniforme. No comércio, ele costuma ser pedido porque:

- **Esconde a infraestrutura:** fiação, dutos de ar-condicionado e tubulações ficam no entreforro, fora da vista do cliente.
- **Resiste bem à umidade:** é a opção natural para copas, áreas de apoio, banheiros de loja e ambientes que pedem limpeza frequente.
- **Permite manutenção sem quebra-quebra:** nos sistemas removíveis, as placas saem e voltam para acessar o entreforro, sem demolir o teto nem fechar a loja.
- **Recebe a iluminação da loja:** luminárias e spots se integram ao desenho do teto, valorizando vitrine e balcão.

### 2. PVC ou fibra mineral no seu comércio?

Os dois sistemas são modulares, mas atendem prioridades diferentes. O forro em PVC é leve, resistente à umidade e fácil de limpar — boa pedida para áreas molhadas, copas e comércios de alimentação e serviços. O forro modular mineral tem apelo maior em conforto acústico, o que ajuda em salões de atendimento e salas onde o eco atrapalha a conversa com o cliente.

Na prática, muito comércio combina: PVC nas áreas de apoio e molhadas, mineral no salão de atendimento. A visita técnica gratuita em Curitiba avalia umidade, altura do pé-direito e uso de cada ambiente antes de indicar o sistema.

### 3. Forro e divisória pensados juntos

Quem reforma a loja costuma orçar divisória e forro ao mesmo tempo — e faz bem. Quando os dois entram no mesmo projeto, a equipe define a altura final dos ambientes, o encontro da divisória com o teto e a passagem de fiação e ar-condicionado de uma vez. Isso também importa para ambientes reservados, porque o som não deve passar por cima da divisória pelo entreforro compartilhado.

Se o ponto é alugado, vale saber: assim como as divisórias modulares, o forro modular é uma solução de montagem limpa, sem a poeira e o entulho de uma obra tradicional.

### 4. O que informar para orçar o forro da sua loja

Envie pelo WhatsApp as medidas do espaço, fotos do teto atual e informe: a área aproximada, se há fiação ou dutos para esconder, se o ambiente tem umidade, se a iluminação entra no projeto e se alguma divisória será instalada junto. Com isso, a equipe devolve o orçamento em poucas horas e agenda a visita técnica gratuita em Curitiba.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A Decorart atende Curitiba e a Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — com garantia de 5 anos em todas as instalações, cobrindo alinhamento, estrutura e materiais.`,
    data: "22/12/2026",
    dataISO: "2026-12-22",
    imagem: "/assets/img/blog/forro-de-pvc-para-comercio-curitiba.svg",
    imagemAlt: "Loja em Curitiba com forro modular de PVC e iluminação embutida, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Forros",
    faq: [
    {
      pergunta: "Forro de PVC serve para loja e comércio?",
      resposta: "Sim. Ele é leve, resistente à umidade e fácil de limpar, esconde fiação e dutos no entreforro e recebe a iluminação da loja. É muito pedido em comércios, áreas de apoio, copas e banheiros de loja."
    },
    {
      pergunta: "Preciso fechar a loja para instalar o forro?",
      resposta: "A montagem do forro modular é limpa, sem a poeira e o entulho de uma obra tradicional, e as placas removíveis permitem manutenção no entreforro sem demolir o teto."
    },
    {
      pergunta: "PVC ou fibra mineral: qual escolher?",
      resposta: "O PVC atende melhor áreas úmidas e de limpeza frequente; a fibra mineral tem apelo maior em conforto acústico para salões de atendimento. Os dois podem conviver no mesmo comércio, e a indicação final sai da visita técnica."
    },
    {
      pergunta: "Vale orçar forro e divisória juntos?",
      resposta: "Sim. No mesmo projeto, a equipe define altura final dos ambientes, encontro da divisória com o teto e passagem de fiação e ar-condicionado de uma vez, evitando som passando por cima da divisória pelo entreforro."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ]
  },
  {
    slug: "divisoria-para-escritorio-de-advocacia-curitiba",
    titulo: "Divisória para Escritório de Advocacia e Contabilidade em Curitiba: Privacidade de Verdade",
    resumo: "Salas de atendimento com sigilo, reunião, baias e arquivo em escritórios de advocacia e contabilidade em Curitiba, com divisórias de Eucatex e drywall acústico.",
    conteudo: `Atendimento de cliente que não pode vazar para a sala ao lado, reunião de sócios, arquivo de processos e documentos, equipe trabalhando em baias abertas: escritórios de advocacia e de contabilidade em Curitiba vivem de confidencialidade — e o leiaute do escritório precisa acompanhar isso. A boa notícia é que dá para criar salas reservadas e organizar o atendimento sem obra pesada, com os sistemas que a Decorart Divisórias instala todos os dias.

A Decorart fornece e instala divisórias de Eucatex, drywall e forros modulares em Curitiba e na Região Metropolitana, com mais de 15 anos de tradição atendendo escritórios, clínicas e comércios. Este guia mostra como planejar a divisão de um escritório onde a privacidade é parte do serviço.

### 1. Onde as divisórias entram no escritório de advocacia e contabilidade

Os usos mais pedidos por escritórios profissionais são:

- **Sala de atendimento reservada:** onde o cliente conta o caso ou abre os números da empresa; pede porta completa e o melhor isolamento de som do conjunto.
- **Sala de reunião e de sócios:** negociações, audiências por vídeo e decisões internas longe da circulação.
- **Baias e estações de trabalho:** a equipe ganha organização e foco sem fechar totalmente o ambiente.
- **Recepção, arquivo e apoio:** recepção separada das salas, espaço para arquivo e documentos e áreas de apoio fora da vista do cliente.

### 2. Eucatex ou drywall: o que decide é o sigilo

A divisória de Eucatex é modular, pré-acabada de fábrica, monta rápido e pode ser desmontada e reaproveitada quando o escritório muda de sala ou cresce. Para recepção, baias, arquivo e salas administrativas, ela costuma resolver com montagem limpa: em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis.

O drywall é fixo, tem acabamento idêntico ao de alvenaria e permite isolamento termoacústico com lã mineral. É o sistema indicado onde a conversa não pode sair da sala: atendimento ao cliente, sala de reunião e sala dos sócios.

Na prática, os escritórios combinam os dois: drywall acústico nas salas de sigilo e Eucatex nas divisões que podem mudar com o crescimento da equipe.

### 3. Porta, visor e forro no escritório profissional

- **Porta completa combinando com os painéis:** informe no projeto se a sala precisa de fechadura — em salas de atendimento e arquivo, ela costuma fazer parte da especificação.
- **Visor de vidro:** na recepção e nas salas de reunião, o visor simples, duplo ou temperado mantém a luz natural e a sensação de amplitude sem abrir mão da divisão; onde o sigilo visual é total, o painel vai fechado.
- **Forro modular:** esconde fiação e dutos, recebe a iluminação das salas e ajuda no conforto acústico — ponto importante, porque o som não deve passar por cima da divisória pelo entreforro compartilhado.

### 4. Instalação sem parar o atendimento

A montagem das divisórias modulares é limpa e rápida, sem a poeira e o entulho de uma obra tradicional. Escritórios costumam agendar a instalação para o fim de semana ou para horários fora do atendimento, e a visita técnica gratuita em Curitiba define medidas, materiais e o melhor momento de executar.

### O que informar para orçar o seu escritório

Envie pelo WhatsApp as medidas do espaço, fotos do ambiente e informe: quantas salas você precisa criar, quais pedem isolamento de som, se haverá visores, se as portas precisam de fechadura e se o forro entra no projeto. Com isso, a equipe devolve o orçamento em poucas horas.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A visita técnica em Curitiba é gratuita. Todas as instalações da Decorart em Curitiba e na Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais.`,
    data: "25/12/2026",
    dataISO: "2026-12-25",
    imagem: "/assets/img/blog/divisoria-para-escritorio-de-advocacia-curitiba.svg",
    imagemAlt: "Escritório profissional em Curitiba com sala de atendimento reservada em divisória e porta completa, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias para Escritórios",
    faq: [
    {
      pergunta: "Qual divisória usar na sala de atendimento ao cliente?",
      resposta: "Onde a conversa não pode sair da sala, o indicado é o drywall com isolamento termoacústico em lã mineral e porta completa. Nas demais divisões do escritório, a divisória de Eucatex costuma resolver com montagem limpa e reaproveitamento futuro."
    },
    {
      pergunta: "Dá para ter sala reservada sem fechar todo o escritório?",
      resposta: "Sim. O projeto combina sistemas: drywall acústico nas salas de sigilo, Eucatex nas baias, recepção e arquivo, e visor de vidro onde a luz natural precisa circular."
    },
    {
      pergunta: "Preciso parar o atendimento durante a instalação?",
      resposta: "A montagem das divisórias modulares é limpa e rápida, sem poeira e entulho de obra tradicional. Escritórios costumam agendar para o fim de semana ou fora do horário de atendimento."
    },
    {
      pergunta: "A porta da sala de atendimento pode ter fechadura?",
      resposta: "Pode. Informe no projeto quais salas precisam de fechadura — atendimento e arquivo são os casos mais comuns — porque isso entra na especificação da porta completa."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ]
  },
  {
    slug: "divisoria-com-vidro-para-escritorio-curitiba",
    titulo: "Divisória com Vidro para Escritório em Curitiba: Luz Natural e Presença",
    resumo: "Divisórias com visor de vidro simples, duplo ou temperado em escritórios em Curitiba: onde o vidro entra, onde o painel fechado é melhor e como orçar.",
    conteudo: `Recepção que recebe bem, sala de diretoria com presença, ambiente claro mesmo longe da janela: em Curitiba, a divisória com vidro virou a escolha de escritórios que querem dividir o espaço sem escurecer nem encolher o ambiente. Este guia explica onde o vidro entra no projeto, quais são as opções de visor e como combinar vidro, painel fechado e drywall na mesma obra.

A Decorart Divisórias fornece e instala divisórias de Eucatex com quadros e visores de vidro, drywall e forros modulares em Curitiba e na Região Metropolitana, com mais de 15 anos de tradição atendendo escritórios, clínicas, comércios e empresas.

### 1. Por que dividir com vidro

Fechar salas com painéis totalmente opacos resolve a divisão, mas pode deixar o miolo do escritório escuro e com sensação de corredor. O vidro entra para equilibrar:

- **Luz natural circulando:** salas internas continuam recebendo a claridade das janelas da fachada.
- **Sensação de amplitude:** recepção e circulação enxergam as salas sem perder a separação física.
- **Presença na recepção e na diretoria:** o conjunto vidro + painel passa a imagem organizada que o cliente vê ao chegar.
- **Visão de controle:** gestores acompanham a operação sem precisar abrir a porta a todo momento.

### 2. Visor simples, duplo ou temperado

Nos projetos da Decorart, os quadros com visores aparecem em três configurações:

- **Visor simples:** uma folha de vidro no quadro da divisória; atende bem salas internas e divisões administrativas.
- **Visor duplo:** duas folhas, opção que ajuda no conjunto acústico da sala quando combinada ao restante do projeto.
- **Vidro temperado:** a opção de segurança para áreas de maior circulação, recepções e salas com mais movimento de pessoas.

A escolha sai da visita técnica gratuita em Curitiba, que avalia circulação, uso da sala e o nível de privacidade de cada ambiente.

### 3. Vidro não é tudo: onde o painel fechado e o drywall entram

Nem toda sala pede vidro. Sala de atendimento confidencial, arquivo e ambientes de negociação costumam ir de painel fechado ou de drywall com isolamento termoacústico em lã mineral — o vidro, nesses casos, fica restrito a uma faixa alta ou sai do projeto. Já recepção, diretoria e salas de reunião de uso geral são as candidatas naturais ao visor amplo.

O forro modular completa o conjunto: esconde fiação e dutos, recebe a iluminação e evita que o som passe por cima da divisória pelo entreforro compartilhado.

### 4. Montagem limpa, sem obra pesada

As divisórias modulares de Eucatex são pré-acabadas de fábrica e de montagem limpa e rápida: em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis, sem a poeira e o entulho de uma obra tradicional — e, se o escritório mudar de sala, o conjunto pode ser desmontado e reaproveitado.

### O que informar para orçar a sua divisória com vidro

Envie pelo WhatsApp as medidas do espaço, fotos do ambiente e informe: quantas salas você precisa criar, em quais o vidro entra, se alguma sala pede sigilo total, se as portas precisam de fechadura e se o forro entra no projeto. Com isso, a equipe devolve o orçamento em poucas horas.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A Decorart atende Curitiba e a Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — com garantia de 5 anos em todas as instalações, cobrindo alinhamento, estrutura e materiais.`,
    data: "25/12/2026",
    dataISO: "2026-12-25",
    imagem: "/assets/img/blog/divisoria-com-vidro-para-escritorio-curitiba.svg",
    imagemAlt: "Escritório em Curitiba dividido com divisórias com visores de vidro e luz natural, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias para Escritórios",
    faq: [
    {
      pergunta: "Quais são as opções de vidro nas divisórias da Decorart?",
      resposta: "Os quadros com visores aparecem em visor simples, visor duplo e vidro temperado. O temperado é a opção de segurança para áreas de maior circulação e recepções."
    },
    {
      pergunta: "Divisória com vidro mantém a privacidade da sala?",
      resposta: "O vidro mantém a separação física e a luz circulando, mas o sigilo visual é menor. Salas de atendimento confidencial costumam ir de painel fechado ou drywall acústico, com o vidro restrito ou fora do projeto."
    },
    {
      pergunta: "O vidro ajuda na acústica da sala de reunião?",
      resposta: "O visor duplo ajuda no conjunto acústico quando combinado ao restante do projeto, incluindo porta completa e forro que impeça o som de passar pelo entreforro. A indicação final sai da visita técnica."
    },
    {
      pergunta: "Dá para reaproveitar a divisória com vidro se o escritório mudar?",
      resposta: "As divisórias modulares de Eucatex podem ser desmontadas e reaproveitadas em caso de mudança de layout ou de sala, o que inclui os quadros com visores do conjunto."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ]
  },
  {
    slug: "divisoria-para-restaurante-e-lanchonete-curitiba",
    titulo: "Divisória para Restaurante e Lanchonete em Curitiba: Salão, Cozinha e Estoque Organizados",
    resumo: "Divisórias em restaurantes e lanchonetes em Curitiba: separar salão, cozinha, estoque e banheiros com Eucatex ou drywall e forro de PVC na cozinha, sem fechar o restaurante.",
    conteudo: `Restaurante que mistura salão, fila do caixa e entra-e-sai da cozinha no mesmo espaço perde cliente sem perceber: mesa ao lado da porta do banheiro, estoque à vista de quem está almoçando, equipe cruzando o salão com bandeja no meio dos clientes. Em Curitiba, a divisória modular resolve essa organização sem fechar o restaurante para uma obra longa — e este guia mostra onde ela entra em restaurantes e lanchonetes.

A Decorart Divisórias fornece e instala divisórias de Eucatex, drywall e forros modulares em Curitiba e na Região Metropolitana, com mais de 15 anos de tradição atendendo comércios, escritórios e empresas. Em Santa Felicidade, o bairro gastronômico da cidade, e nos demais polos de restaurantes e lanchonetes, o projeto costuma combinar divisória, porta e forro no mesmo orçamento.

### 1. Onde as divisórias entram no restaurante e na lanchonete

Os usos mais pedidos por restaurantes e lanchonetes são:

- **Separação do salão:** criar um canto mais reservado para grupos e eventos, dividir o ambiente de mesas da área de espera e do caixa e dar privacidade às mesas sem fechar o salão.
- **Cozinha e área de preparo fora da vista:** fechar a passagem entre cozinha e salão com divisória e porta completa, mantendo a circulação da equipe separada da circulação dos clientes.
- **Estoque e área de apoio:** criar o depósito de bebidas, embalagens e produtos de limpeza em um canto do imóvel, com porta com fechadura, em vez de ocupar mesa ou corredor.
- **Banheiros e vestiário da equipe:** separar o acesso aos banheiros do salão e criar o cantinho de troca e guarda de pertences dos funcionários.
- **Escritório e caixa nos fundos:** a parte administrativa — computador, cofre e fechamento do dia — ganha uma salinha fechada no fundo do imóvel.

### 2. Eucatex ou drywall no restaurante

A divisória de Eucatex é modular, pré-acabada de fábrica, monta rápido e pode ser desmontada e reaproveitada se o restaurante mudar de ponto ou ampliar o salão. Para salão, estoque, apoio e escritório, ela costuma resolver com montagem limpa: em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis.

O drywall é fixo, tem acabamento idêntico ao de alvenaria e permite isolamento termoacústico com lã mineral. Ele entra onde o restaurante pede uma parede mais robusta e definitiva — por exemplo, separando o salão de um salão de eventos ou de um espaço vizinho barulhento.

Na prática, os dois sistemas se combinam: Eucatex nas divisões que podem mudar com o crescimento do negócio e drywall nas separações definitivas.

### 3. Forro de PVC na cozinha e forro modular no salão

O teto faz parte do projeto. Na cozinha e nas áreas de preparo, o forro de PVC é leve, resistente à umidade e fácil de limpar — características que combinam com vapor, gordura e higienização frequente. No salão, o forro modular em PVC ou fibra mineral esconde fiação e dutos de ar-condicionado, recebe a iluminação das mesas e, nos sistemas removíveis, permite acessar o entreforro para manutenção sem quebra-quebra.

Pensar divisória e forro juntos evita o erro de fechar as paredes e descobrir depois que a iluminação e o ar-condicionado do salão ficaram no lugar errado.

### 4. Instalação sem fechar o restaurante

A montagem das divisórias modulares é limpa e rápida, sem a poeira e o entulho de uma obra tradicional. Restaurantes costumam agendar a instalação para os dias de menor movimento ou para o período entre o almoço e o jantar, e a visita técnica gratuita em Curitiba define medidas, materiais e o melhor momento de executar — inclusive em imóveis alugados, onde a divisória modular pode ser removida ao fim do contrato.

### O que informar para orçar o seu restaurante ou lanchonete

Envie pelo WhatsApp as medidas do espaço, fotos do ambiente e informe: quais ambientes você precisa separar (salão, cozinha, estoque, banheiros, escritório), se as portas precisam de fechadura, se há área que pede isolamento de som e se o forro da cozinha ou do salão entra no projeto. Com isso, a equipe devolve o orçamento em poucas horas.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A visita técnica em Curitiba é gratuita. Todas as instalações da Decorart em Curitiba e na Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais.`,
    data: "29/12/2026",
    dataISO: "2026-12-29",
    imagem: "/assets/img/blog/divisoria-para-restaurante-e-lanchonete-curitiba.svg",
    imagemAlt: "Restaurante em Curitiba com salão organizado por divisórias modulares e área de atendimento separada, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias Comerciais",
    faq: [
    {
      pergunta: "Quais ambientes do restaurante dá para separar com divisórias?",
      resposta: "Salão e área de espera, passagem entre cozinha e salão, estoque e área de apoio, acesso aos banheiros, vestiário da equipe e o escritório/caixa nos fundos. O projeto sai da visita técnica gratuita em Curitiba, que avalia circulação de clientes e de equipe."
    },
    {
      pergunta: "Eucatex ou drywall: qual usar no restaurante?",
      resposta: "A divisória de Eucatex é modular, monta rápido e pode ser desmontada e reaproveitada se o restaurante mudar de ponto ou ampliar o salão. O drywall é fixo, com acabamento de alvenaria e isolamento termoacústico em lã mineral, indicado nas separações definitivas. Os dois costumam se combinar no mesmo projeto."
    },
    {
      pergunta: "Qual forro usar na cozinha do restaurante?",
      resposta: "O forro de PVC é leve, resistente à umidade e fácil de limpar, o que combina com vapor, gordura e higienização frequente. No salão, o forro modular em PVC ou fibra mineral esconde fiação e dutos e recebe a iluminação das mesas."
    },
    {
      pergunta: "Preciso fechar o restaurante durante a instalação?",
      resposta: "A montagem das divisórias modulares é limpa e rápida, sem poeira e entulho de obra tradicional. Restaurantes costumam agendar para os dias de menor movimento ou entre o almoço e o jantar, conforme definido na visita técnica."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ]
  },
  {
    slug: "manutencao-e-troca-de-divisoria-eucatex-curitiba",
    titulo: "Manutenção e Troca de Divisória Eucatex em Curitiba: Reformar ou Trocar?",
    resumo: "Painel danificado, porta desalinhada ou ferragem frouxa na divisória de Eucatex em Curitiba: o que a manutenção resolve, quando trocar só painéis e portas e quando vale trocar o conjunto.",
    conteudo: `Painel riscado, porta que não fecha mais direito, ferragem frouxa, um trecho da divisória danificado por uma batida de carrinho ou por umidade: divisória de Eucatex bem instalada dura muitos anos, mas o uso diário cobra manutenção — e a vantagem do sistema modular é que quase sempre dá para consertar só o que estragou, sem trocar a divisória inteira. Este guia explica o que a manutenção resolve, o que a troca de painéis resolve e quando vale mais a pena trocar o conjunto.

A Decorart Divisórias fornece e instala divisórias de Eucatex em Curitiba e na Região Metropolitana, com mais de 15 anos de tradição, e o sistema modular que ela instala foi feito para isso: painéis, portas e perfis que se desmontam, se substituem e se reaproveitam.

### 1. O que a manutenção de divisória Eucatex costuma resolver

Os problemas mais comuns em divisórias existentes são localizados:

- **Painel danificado:** furo, trinca, mancha de umidade ou desgaste em um trecho — troca-se só o painel afetado, mantendo o restante do conjunto.
- **Porta com problema:** porta que arrasta, não fecha ou perdeu o alinhamento costuma pedir ajuste, troca de ferragens ou substituição da folha da porta.
- **Ferragens e fechaduras:** dobradiças, fechaduras e trincos desgastados pelo abre-e-fecha diário são itens de troca simples dentro do sistema modular.
- **Desalinhamento localizado:** um trecho fora de prumo depois de uma mudança de leiaute ou de uma batida mais forte pode ser realinhado na manutenção.

Como os painéis são modulares e pré-acabados de fábrica, a troca de um painel ou de uma porta é um serviço limpo e rápido, sem a poeira e o entulho de uma obra tradicional — e sem parar o escritório ou a loja por dias.

### 2. Reformar ou trocar: o que decide

A manutenção vale a pena quando a estrutura está boa: perfis firmes, a maior parte dos painéis conservada e o leiaute ainda atendendo a empresa. Nesse caso, trocar os painéis e as portas danificados devolve o aspecto e o funcionamento do conjunto por uma fração do caminho de uma divisória nova.

A troca do conjunto passa a fazer sentido quando:

- **Os perfis estão comprometidos:** estrutura empenada ou danificada em vários trechos deixa de ser problema localizado.
- **O leiaute mudou de vez:** a empresa cresceu, encolheu ou mudou o uso das salas — e aí o projeto novo pode reaproveitar parte dos painéis existentes em outras divisões.
- **O dano é generalizado:** muitos painéis, portas e ferragens comprometidos ao mesmo tempo tornam a soma das trocas pouco vantajosa.
- **O imóvel vai mudar:** em caso de mudança de endereço, a divisória modular pode ser desmontada e reaproveitada no novo espaço, com complementos apenas onde o leiaute novo pedir.

A visita técnica gratuita em Curitiba avalia o estado dos perfis, dos painéis e das portas e indica, com base no que existe hoje, se o seu caso é de manutenção, de troca parcial ou de conjunto novo.

### 3. Aproveite a manutenção para melhorar o conjunto

Quem abre a divisória para consertar pode aproveitar o momento para corrigir o que sempre incomodou: incluir um visor de vidro simples, duplo ou temperado onde faltava luz, trocar uma porta comum por porta com fechadura na sala que virou arquivo, ou estender a divisória para criar uma sala a mais. Como o sistema é modular, esses complementos entram no mesmo serviço, sem recomeçar o projeto do zero.

### 4. E a garantia?

As instalações novas da Decorart têm garantia de 5 anos em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais. Na avaliação da visita técnica, a equipe informa o que a garantia cobre no seu caso e o que entra como manutenção do conjunto existente.

### O que informar para avaliar a sua divisória

Envie pelo WhatsApp fotos dos painéis, portas e trechos danificados, as medidas aproximadas da divisória e informe: quantos painéis ou portas estão com problema, se há desalinhamento e se você quer aproveitar para mudar algo no leiaute. Com isso, a equipe devolve a orientação e o orçamento em poucas horas.

### Como pedir a avaliação

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A visita técnica em Curitiba é gratuita. A Decorart atende Curitiba e a Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — com mais de 15 anos de tradição em divisórias para escritórios, comércios e empresas.`,
    data: "29/12/2026",
    dataISO: "2026-12-29",
    imagem: "/assets/img/blog/manutencao-e-troca-de-divisoria-eucatex-curitiba.svg",
    imagemAlt: "Divisória de Eucatex em escritório em Curitiba com painéis e porta completa alinhados, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias Comerciais",
    faq: [
    {
      pergunta: "Dá para trocar só um painel danificado da divisória de Eucatex?",
      resposta: "Sim. O sistema é modular: painéis, portas e perfis se desmontam e se substituem de forma localizada. Um painel furado, trincado ou manchado por umidade pode ser trocado mantendo o restante do conjunto, em um serviço limpo e rápido."
    },
    {
      pergunta: "Porta da divisória que não fecha tem conserto?",
      resposta: "Na maioria dos casos, sim: ajuste de alinhamento, troca de ferragens e fechaduras ou substituição da folha da porta resolvem. A avaliação na visita técnica gratuita em Curitiba indica o que o seu caso pede."
    },
    {
      pergunta: "Quando vale mais a pena trocar a divisória inteira?",
      resposta: "Quando os perfis estão comprometidos em vários trechos, o dano é generalizado ou o leiaute mudou de vez. Se a empresa mudar de endereço, a divisória modular pode ser desmontada e reaproveitada no novo espaço, com complementos só onde o projeto novo pedir."
    },
    {
      pergunta: "Posso aproveitar a manutenção para mudar o leiaute?",
      resposta: "Pode. Como o sistema é modular, dá para incluir visor de vidro simples, duplo ou temperado, porta com fechadura ou estender a divisória para criar uma sala a mais no mesmo serviço, sem recomeçar o projeto do zero."
    },
    {
      pergunta: "A manutenção tem garantia?",
      resposta: "As instalações novas da Decorart têm garantia de 5 anos em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais. Na visita técnica, a equipe informa o que a garantia cobre no seu caso e o que entra como manutenção do conjunto existente."
    }
    ]
  },
  {
    slug: "divisoria-para-salao-de-beleza-e-barbearia-curitiba",
    titulo: "Divisória para Salão de Beleza e Barbearia em Curitiba: Recepção, Sala Reservada e Estoque",
    resumo: "Divisórias em salões de beleza e barbearias em Curitiba: separar recepção, sala reservada de procedimentos, estoque e novas estações de trabalho com Eucatex ou drywall, sem fechar o salão.",
    conteudo: `Salão de beleza e barbearia vivem de agenda cheia e de cliente que volta — e o espaço precisa acompanhar esse ritmo: recepção que organiza a espera, bancadas com privacidade, uma salinha para procedimentos mais reservados, estoque de produtos fora da vista e, quando o salão cresce, novas estações de trabalho sem fechar as portas para reformar. Em Curitiba, a divisória modular resolve essa organização com montagem limpa e rápida, e este guia mostra onde ela entra em salões e barbearias.

A Decorart Divisórias fornece e instala divisórias de Eucatex, drywall e forros modulares em Curitiba e na Região Metropolitana, com mais de 15 anos de tradição atendendo comércios, escritórios e empresas. No Batel, no Água Verde, no Portão e nos demais bairros com comércio de beleza forte, o projeto costuma combinar divisória, porta, visor e forro no mesmo orçamento.

### 1. Onde as divisórias entram no salão e na barbearia

Os usos mais pedidos por salões e barbearias são:

- **Recepção e espera separadas das bancadas:** quem chega não atravessa a área de atendimento, e quem está sendo atendido não fica exposto à porta da rua.
- **Sala reservada para procedimentos:** depilação, estética, maquiagem definitiva, massagem ou atendimento de noivas pedem um ambiente fechado, com porta completa — a divisória cria essa sala sem obra de alvenaria.
- **Estoque e copa fora da vista:** produtos, toalhas, equipamentos e a copa da equipe ganham um fechamento próprio, com porta com fechadura, em vez de prateleiras à vista dos clientes.
- **Novas estações de trabalho:** quando entra mais um profissional, a divisória reorganiza o salão e cria bancadas novas mantendo a circulação livre.
- **Escritório e caixa nos fundos:** computador, fechamento do dia e documentos ganham uma salinha fechada no fundo do imóvel.

### 2. Eucatex ou drywall no salão de beleza

A divisória de Eucatex é modular, pré-acabada de fábrica, monta rápido e pode ser desmontada e reaproveitada se o salão mudar de ponto ou ampliar o espaço. Para recepção, estoque, copa e estações de trabalho, ela costuma resolver com montagem limpa: em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis.

O drywall é fixo, tem acabamento idêntico ao de alvenaria e permite isolamento termoacústico com lã mineral. Ele entra onde o salão pede mais reserva de som e um fechamento definitivo — por exemplo, na sala de procedimentos reservados ou separando o salão de um espaço vizinho barulhento.

Na prática, os dois sistemas se combinam: Eucatex nas divisões que podem mudar com o crescimento do negócio e drywall nas separações definitivas.

### 3. Visor de vidro, porta e forro no projeto

O visor de vidro simples, duplo ou temperado mantém a luz natural circulando e dá sensação de amplitude — muito usado entre a recepção e a área de bancadas. Já a sala reservada pede painel fechado e porta completa combinando com os painéis, com fechadura quando há produtos e equipamentos guardados.

O teto faz parte do projeto: o forro modular em PVC ou fibra mineral esconde fiação e dutos de ar-condicionado, recebe a iluminação das bancadas e, nos sistemas removíveis, permite acessar o entreforro para manutenção sem quebra-quebra. Pensar divisória e forro juntos evita fechar as paredes e descobrir depois que a iluminação de trabalho ficou no lugar errado.

### 4. Instalação sem fechar o salão

A montagem das divisórias modulares é limpa e rápida, sem a poeira e o entulho de uma obra tradicional — ponto crítico em salão, onde poeira e produto químico não combinam. Salões costumam agendar a instalação para os dias de menor movimento, e a visita técnica gratuita em Curitiba define medidas, materiais e o melhor momento de executar — inclusive em imóveis alugados, onde a divisória modular pode ser removida ao fim do contrato.

### O que informar para orçar o seu salão ou barbearia

Envie pelo WhatsApp as medidas do espaço, fotos do ambiente e informe: quais ambientes você precisa separar (recepção, sala reservada, estoque, copa, escritório), quantas estações de trabalho novas pretende criar, se as portas precisam de fechadura, se há sala que pede isolamento de som e se o forro entra no projeto. Com isso, a equipe devolve o orçamento em poucas horas.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A visita técnica em Curitiba é gratuita. Todas as instalações da Decorart em Curitiba e na Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais.`,
    data: "01/01/2027",
    dataISO: "2027-01-01",
    imagem: "/assets/img/blog/divisoria-para-salao-de-beleza-e-barbearia-curitiba.svg",
    imagemAlt: "Salão de beleza em Curitiba com recepção e bancadas organizadas por divisórias modulares, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias Comerciais",
    faq: [
    {
      pergunta: "Quais ambientes do salão dá para separar com divisórias?",
      resposta: "Recepção e espera, sala reservada para procedimentos, estoque e copa fora da vista dos clientes, novas estações de trabalho e o escritório/caixa nos fundos. O projeto sai da visita técnica gratuita em Curitiba, que avalia a circulação de clientes e equipe."
    },
    {
      pergunta: "Eucatex ou drywall: qual usar no salão de beleza?",
      resposta: "A divisória de Eucatex é modular, monta rápido e pode ser desmontada e reaproveitada se o salão mudar de ponto ou ampliar o espaço. O drywall é fixo, com acabamento de alvenaria e isolamento termoacústico em lã mineral, indicado na sala de procedimentos reservados e nas separações definitivas."
    },
    {
      pergunta: "Dá para ter visor de vidro na divisória do salão?",
      resposta: "Sim. O visor de vidro simples, duplo ou temperado mantém a luz natural e a sensação de amplitude entre a recepção e as bancadas. Na sala reservada, o indicado é painel fechado com porta completa e fechadura."
    },
    {
      pergunta: "Preciso fechar o salão durante a instalação?",
      resposta: "A montagem das divisórias modulares é limpa e rápida, sem poeira e entulho de obra tradicional. Salões costumam agendar para os dias de menor movimento, conforme definido na visita técnica."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ]
  },
  {
    slug: "divisoria-para-academia-e-studio-curitiba",
    titulo: "Divisória para Academia e Studio em Curitiba: Recepção, Avaliação e Sala de Aula Separadas",
    resumo: "Divisórias em academias e studios em Curitiba: separar recepção, sala de avaliação física, sala de aula coletiva, vestiários e estoque com Eucatex ou drywall acústico, sem parar a academia.",
    conteudo: `Academia e studio vivem de horários de pico: recepção com fila na hora do check-in, alunos circulando entre os aparelhos, aula acontecendo ao lado da área de musculação e a avaliação física pedindo uma salinha reservada. Quando tudo isso divide o mesmo espaço aberto, o ambiente fica confuso e barulhento. Em Curitiba, a divisória modular organiza a academia sem interditar o espaço para uma obra longa — e este guia mostra onde ela entra em academias, studios de pilates, funcional e personal.

A Decorart Divisórias fornece e instala divisórias de Eucatex, drywall e forros modulares em Curitiba e na Região Metropolitana, com mais de 15 anos de tradição atendendo comércios, escritórios e empresas. O projeto costuma combinar divisória, porta, visor e forro no mesmo orçamento, pensado para o fluxo de alunos e equipe.

### 1. Onde as divisórias entram na academia e no studio

Os usos mais pedidos por academias e studios são:

- **Recepção e atendimento separados da área de treino:** check-in, venda de planos e espera de acompanhantes fora do fluxo de quem está treinando.
- **Sala de avaliação física reservada:** medidas, anamnese e conversa sobre objetivos pedem privacidade — uma salinha fechada com porta completa resolve sem obra de alvenaria.
- **Sala de aula coletiva separada:** spinning, funcional, dança ou pilates em ambiente próprio, sem disputar espaço e som com a musculação.
- **Vestiários e área da equipe:** fechamento para troca de roupa, guarda de pertences e o cantinho administrativo da equipe.
- **Estoque e escritório nos fundos:** produtos, materiais de aula e a parte administrativa ganham um espaço fechado, com porta com fechadura.

### 2. Eucatex ou drywall na academia

A divisória de Eucatex é modular, pré-acabada de fábrica, monta rápido e pode ser desmontada e reaproveitada se a academia mudar de ponto ou ampliar a área. Para recepção, estoque, escritório e vestiários, ela costuma resolver com montagem limpa: em média, um ambiente comercial de 100m² pode ter suas divisórias instaladas em apenas 2 a 3 dias úteis.

O drywall é fixo, tem acabamento idêntico ao de alvenaria e permite isolamento termoacústico com lã mineral. Ele é o sistema indicado onde o som é o problema: a sala de aula coletiva ao lado da musculação, ou a sala de avaliação que precisa de conversa reservada. Em academias de condomínio e studios em prédios comerciais, esse cuidado com o som também protege a relação com os vizinhos.

Na prática, os dois sistemas se combinam: Eucatex nas divisões que podem mudar com o crescimento da academia e drywall nas separações que pedem isolamento de som.

### 3. Visor de vidro, ventilação e forro

O visor de vidro simples, duplo ou temperado permite que a equipe acompanhe a sala de aula e a área de treino a partir da recepção, mantendo a luz natural circulando. Nas salas de avaliação e vestiários, o painel fechado e a porta completa garantem a privacidade.

O teto faz parte do projeto: o forro modular em PVC ou fibra mineral esconde fiação, dutos de ar-condicionado e som, recebe a iluminação dos ambientes e, nos sistemas removíveis, permite acessar o entreforro para manutenção sem quebra-quebra. Em áreas úmidas de apoio, o forro de PVC é leve, resistente à umidade e fácil de limpar. Pensar divisória e forro juntos evita fechar as paredes e descobrir depois que iluminação, som e ar-condicionado ficaram nos lugares errados.

### 4. Instalação sem parar a academia

A montagem das divisórias modulares é limpa e rápida, sem a poeira e o entulho de uma obra tradicional. Academias costumam agendar a instalação para os horários de menor movimento ou para o dia de fechamento semanal, e a visita técnica gratuita em Curitiba define medidas, materiais e o melhor momento de executar — inclusive em imóveis alugados, onde a divisória modular pode ser removida ao fim do contrato.

### O que informar para orçar a sua academia ou studio

Envie pelo WhatsApp as medidas do espaço, fotos do ambiente e informe: quais ambientes você precisa separar (recepção, avaliação, aula coletiva, vestiários, estoque, escritório), se há sala que pede isolamento de som, se as portas precisam de fechadura e se o forro entra no projeto. Com isso, a equipe devolve o orçamento em poucas horas.

### Como pedir o orçamento

Entre em contato via WhatsApp (41) 99926-7150 ou telefone (41) 99967-8730. A visita técnica em Curitiba é gratuita. Todas as instalações da Decorart em Curitiba e na Região Metropolitana — São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Fazenda Rio Grande — têm garantia de 5 anos, cobrindo alinhamento, estrutura e materiais.`,
    data: "01/01/2027",
    dataISO: "2027-01-01",
    imagem: "/assets/img/blog/divisoria-para-academia-e-studio-curitiba.svg",
    imagemAlt: "Academia em Curitiba com recepção e sala de aula separadas por divisórias modulares com visor de vidro, com telefone e endereço da Decorart Divisórias no rodapé da imagem",
    tempoLeitura: "5 min de leitura",
    categoria: "Divisórias Comerciais",
    faq: [
    {
      pergunta: "Quais ambientes da academia dá para separar com divisórias?",
      resposta: "Recepção e atendimento, sala de avaliação física reservada, sala de aula coletiva, vestiários e área da equipe, estoque e escritório nos fundos. O projeto sai da visita técnica gratuita em Curitiba, que avalia o fluxo de alunos e equipe."
    },
    {
      pergunta: "Como reduzir o som da sala de aula ao lado da musculação?",
      resposta: "Com drywall e isolamento termoacústico em lã mineral, porta completa bem ajustada e forro fechando o teto da sala. É o sistema indicado onde o som é o problema, como aula coletiva ao lado da área de treino e sala de avaliação reservada."
    },
    {
      pergunta: "A divisória de Eucatex serve para academia?",
      resposta: "Sim, para recepção, estoque, escritório e vestiários. Ela é modular, monta rápido e pode ser desmontada e reaproveitada se a academia mudar de ponto ou ampliar a área. Onde o isolamento de som é prioridade, entra o drywall acústico."
    },
    {
      pergunta: "Preciso parar a academia durante a instalação?",
      resposta: "A montagem das divisórias modulares é limpa e rápida, sem poeira e entulho de obra tradicional. Academias costumam agendar para os horários de menor movimento ou para o dia de fechamento semanal, conforme definido na visita técnica."
    },
    {
      pergunta: "Qual é a garantia da instalação?",
      resposta: "A Decorart oferece garantia de 5 anos em todas as instalações em Curitiba e na Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
    }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    imagem: "https://img.supremasite.com.br/batel_office_interior.webp",
    titulo: "Escritório Corporativo Batel",
    descricao: "Projeto com divisórias de Eucatex e módulos com visores de vidro temperado para salas executivas no Batel.",
    cta: "Solicitar Orçamento Similar"
  },
  {
    imagem: "https://img.supremasite.com.br/corporate_hallway_curitiba.webp",
    titulo: "Centro Empresarial Rebouças",
    descricao: "Instalação de 350m² de divisórias modulares para criação de estações de trabalho e salas de reunião no Rebouças.",
    cta: "Ver Solução em Divisórias"
  },
  {
    imagem: "https://img.supremasite.com.br/clinic_interior_ecoville.webp",
    titulo: "Clínica Médica Ecoville",
    descricao: "Divisórias em Drywall acústico com isolamento em lã de rocha para consultórios no Ecoville / Campo Comprido.",
    cta: "Solicitar Igual"
  },
  {
    imagem: "https://img.supremasite.com.br/industrial_pavilion_interior.webp",
    titulo: "Pavilhão Industrial CIC",
    descricao: "Montagem de divisórias comerciais e forro modular para área administrativa de grande indústria na CIC.",
    cta: "Orçamento para Indústria"
  }
];

export const BENEFITS = [
  { icon: <Box size={32} />, title: "Especialista em Divisórias", description: "Foco absoluto no fornecimento e montagem de divisórias corporativas e comerciais." },
  { icon: <Zap size={32} />, title: "Montagem Rápida e Limpa", description: "Sistemas modulares sem entulho e sem necessidade de paralisação da sua empresa." },
  { icon: <DollarSign size={32} />, title: "Preço Direto de Fábrica", description: "Excelente custo-benefício por m² para projetos de todos os portes em Curitiba." },
  { icon: <Truck size={32} />, title: "Frota Própria e Agilidade", description: "Logística ágil garantindo cumprimento rigoroso de prazos em toda a RMC." },
  { icon: <CheckCircle size={32} />, title: "Garantia Estendida de 5 Anos", description: "Cobertura total com suporte técnico especializado e nota fiscal garantida." },
  { icon: <Building2 size={32} />, title: "Mais de 15 Anos de Tradição", description: "Tradição em Curitiba atendendo escritórios, clínicas, comércios e indústrias." }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    pergunta: "Quanto tempo leva para instalar divisórias em um escritório em Curitiba?",
    resposta: "Em média, um ambiente comercial de 100m² pode ter suas divisórias modulares de Eucatex instaladas em apenas 2 a 3 dias úteis, sem a poeira de obras tradicionais."
  },
  {
    pergunta: "Qual a diferença entre divisória de Eucatex e divisória em Drywall?",
    resposta: "A divisória de Eucatex é modular, rápida de montar, já vem pré-acabada de fábrica e permite reaproveitamento em caso de mudança. O Drywall é fixo, oferece acabamento idêntico à alvenaria e permite excelente isolamento acústico com lã mineral."
  },
  {
    pergunta: "A Decorart instala divisórias em escritórios e salas comerciais alugadas?",
    resposta: "Sim! Nossos sistemas de divisórias modulares de Eucatex são perfeitos para imóveis alugados, pois são fixados de forma não destrutiva e podem ser 100% removidos ao término do contrato de locação."
  },
  {
    pergunta: "Como solicitar um orçamento de divisórias em Curitiba?",
    resposta: "Basta entrar em contato via WhatsApp (41 99926-7150) ou telefone. Caso tenha a metragem ou planta baixa, enviamos o orçamento em poucas horas. Também realizamos visitas técnicas gratuitas em Curitiba e RMC."
  },
  {
    pergunta: "As divisórias de Eucatex possuem opção com portas e visores de vidro?",
    resposta: "Sim! Disponibilizamos portas completas combinando com a cor dos painéis, bem como quadros com visores de vidro simples, duplo ou temperado para passagem de iluminação natural."
  },
  {
    pergunta: "Qual é a garantia oferecida pela Decorart Divisórias?",
    resposta: "Oferecemos garantia de 5 anos em todas as nossas instalações de divisórias em Curitiba e Região Metropolitana, cobrindo alinhamento, estrutura e materiais."
  }
];

export const BAIRROS: string[] = [
  "Água Verde", "Batel", "Centro", "Rebouças", "Portão", "Capão Raso", 
  "CIC", "Boqueirão", "Xaxim", "Hauer", "Bigorrilho", "Cabral", 
  "Juvevê", "Alto da XV", "Cristo Rei", "Prado Velho", "Pinheirinho", 
  "Novo Mundo", "Fanny", "Guaíra", "Ecoville", "Mossunguê", "Campo Comprido", 
  "Santa Felicidade", "Pilarzinho", "Boa Vista", "Bacacheri", "Tarumã", 
  "Jardim Botânico", "Jardim das Américas", "Cajuru", "Mercês", "São Francisco",
  "Bom Retiro", "Centro Cívico", "Ahú", "Alto da Glória", "Hugo Lange",
  "Jardim Social", "Campina do Siqueira", "Seminário", "Santa Quitéria", "Fazendinha",
  "Sítio Cercado", "Alto Boqueirão", "Bairro Alto", "Santa Cândida", "Atuba", "Uberaba"
];

export const CIDADES: string[] = [
  "Curitiba", "São José dos Pinhais", "Araucária", "Pinhais", "Colombo", 
  "Fazenda Rio Grande", "Campo Largo", "Campina Grande do Sul", "Almirante Tamandaré", 
  "Quatro Barras", "Piraquara", "Campo Magro", "Balsa Nova", "Contenda", "Mandirituba"
];


