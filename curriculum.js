// 10-Day React Study Plan (26 Main Topics) + 7 Extra Post-10-Day Topics = 33 Topics (1-to-1 with all 33 Bosses)
// Each topic grants ONE automatic upgrade tailored to its corresponding boss bottleneck!
window.REACT_CURRICULUM = [
  // ================= DIA 1 (Chefes 01 - 03) =================
  {
    id: 1,
    day: 1,
    dayTitle: 'Dia 1 — Fundamentos & JSX',
    isExtra: false,
    topic: 'O que é React, Virtual DOM e Sintaxe JSX',
    summary: 'Entender componentes como funções, regras do JSX (tag única, className, expressões {}).',
    upgradeType: 'atk',
    upgradeLabel: '🔫 CANHÃO Nv.1 (+Dano)',
    upgradeEffect: 'ATK 6 → 14 (fura blindagem inicial)'
  },
  {
    id: 2,
    day: 1,
    dayTitle: 'Dia 1 — Fundamentos & JSX',
    isExtra: false,
    topic: 'Criando e Compondo Componentes Funcionais',
    summary: 'Dividir uma interface em componentes reutilizáveis, exportar e importar arquivos.',
    upgradeType: 'hp',
    upgradeLabel: '❤ BLINDAGEM Nv.1 (+Vida)',
    upgradeEffect: 'Vida 4 → 7 ❤'
  },
  {
    id: 3,
    day: 1,
    dayTitle: 'Dia 1 — Fundamentos & JSX',
    isExtra: false,
    topic: 'Estilização Básica no React (CSS, Modules e Inline)',
    summary: 'Aplicar classes dinâmicas, estilos inline como objeto e organizar folhas de estilo.',
    upgradeType: 'dash',
    upgradeLabel: '💨 PROPULSOR Nv.1 (+Dash)',
    upgradeEffect: 'Dash 1.65s → 1.25s + Velocidade'
  },

  // ================= DIA 2 (Chefes 04 - 06) =================
  {
    id: 4,
    day: 2,
    dayTitle: 'Dia 2 — Props & Listas',
    isExtra: false,
    topic: 'Passando Dados com Props e Desestruturação',
    summary: 'Enviar dados do pai para o filho, valores padrão e composição com props.children.',
    upgradeType: 'cadence',
    upgradeLabel: '⚡ CADÊNCIA Nv.1 (Tiro 2x)',
    upgradeEffect: 'Desbloqueia Tiro Duplo (quebra nódulos!)'
  },
  {
    id: 5,
    day: 2,
    dayTitle: 'Dia 2 — Props & Listas',
    isExtra: false,
    topic: 'Renderizando Listas com .map() e a Prop key',
    summary: 'Transformar arrays de objetos em elementos JSX e entender por que key única importa.',
    upgradeType: 'atk',
    upgradeLabel: '🔫 CANHÃO Nv.2 (+Dano)',
    upgradeEffect: 'ATK 14 → 24'
  },
  {
    id: 6,
    day: 2,
    dayTitle: 'Dia 2 — Props & Listas',
    isExtra: false,
    topic: 'Filtrando e Ordenando Listas (.filter e .sort)',
    summary: 'Criar listas dinâmicas sem mutar o array original.',
    upgradeType: 'cadence',
    upgradeLabel: '⚡ CADÊNCIA Nv.2 (+Velocidade)',
    upgradeEffect: 'Disparo mais rápido contra enxames'
  },

  // ================= DIA 3 (Chefes 07 - 09) =================
  {
    id: 7,
    day: 3,
    dayTitle: 'Dia 3 — Estado (useState) & Eventos',
    isExtra: false,
    topic: 'Eventos no React (onClick, onChange, onSubmit)',
    summary: 'Conectar ações do usuário a funções handlers sem executá-las na renderização.',
    upgradeType: 'hp',
    upgradeLabel: '❤ BLINDAGEM Nv.2 (+Vida)',
    upgradeEffect: 'Vida 7 → 10 ❤'
  },
  {
    id: 8,
    day: 3,
    dayTitle: 'Dia 3 — Estado (useState) & Eventos',
    isExtra: false,
    topic: 'Introdução ao useState e Re-renderização',
    summary: 'Guardar estado local que atualiza a tela automaticamente e usar atualização funcional prev => ...',
    upgradeType: 'ult',
    upgradeLabel: '💥 OVERDRIVE [E] Nv.1',
    upgradeEffect: 'DESBLOQUEIA Especial limpa-balas!'
  },
  {
    id: 9,
    day: 3,
    dayTitle: 'Dia 3 — Estado (useState) & Eventos',
    isExtra: false,
    topic: 'Estado com Objetos e Arrays (Imutabilidade)',
    summary: 'Atualizar objetos e arrays com spread (...), .map() e .filter() sem mutação direta.',
    upgradeType: 'dash',
    upgradeLabel: '💨 PROPULSOR Nv.2 (+Dash)',
    upgradeEffect: 'Dash 1.25s → 0.95s + Mais agilidade'
  },

  // ================= DIA 4 (Chefes 10 - 12) =================
  {
    id: 10,
    day: 4,
    dayTitle: 'Dia 4 — Condicionais & Formulários',
    isExtra: false,
    topic: 'Renderização Condicional (Ternário, && e Early Return)',
    summary: 'Mostrar/ocultar telas, alertas e estados vazios de forma limpa.',
    upgradeType: 'atk',
    upgradeLabel: '🔫 CANHÃO Nv.3 (+Dano)',
    upgradeEffect: 'ATK 24 → 38'
  },
  {
    id: 11,
    day: 4,
    dayTitle: 'Dia 4 — Condicionais & Formulários',
    isExtra: false,
    topic: 'Formulários Controlados (Controlled Components)',
    summary: 'Ligar inputs, selects e checkboxes ao estado com value + onChange.',
    upgradeType: 'cadence',
    upgradeLabel: '⚡ CADÊNCIA Nv.3 (Tiro 3x)',
    upgradeEffect: 'Desbloqueia Tiro Triplo (3x)!'
  },
  {
    id: 12,
    day: 4,
    dayTitle: 'Dia 4 — Condicionais & Formulários',
    isExtra: false,
    topic: 'Lifting State Up (Elevando o Estado)',
    summary: 'Compartilhar estado entre componentes irmãos elevando-o ao pai comum.',
    upgradeType: 'hp',
    upgradeLabel: '❤ BLINDAGEM Nv.3 (+Vida)',
    upgradeEffect: 'Vida 10 → 13 ❤'
  },

  // ================= DIA 5 (Chefes 13 - 15) =================
  {
    id: 13,
    day: 5,
    dayTitle: 'Dia 5 — Efeitos Colaterais (useEffect)',
    isExtra: false,
    topic: 'Entendendo o useEffect e Array de Dependências',
    summary: 'Sincronizar o componente com o mundo externo ([] na montagem, [dep] ao mudar).',
    upgradeType: 'dash',
    upgradeLabel: '💨 PROPULSOR Nv.3 (+Dash)',
    upgradeEffect: 'Dash 0.95s → 0.75s + Invulnerabilidade+'
  },
  {
    id: 14,
    day: 5,
    dayTitle: 'Dia 5 — Efeitos Colaterais (useEffect)',
    isExtra: false,
    topic: 'Cleanup Function (Timers, Listeners e Vazamentos)',
    summary: 'Retornar função de limpeza no useEffect para cancelar intervalos e eventos.',
    upgradeType: 'ult',
    upgradeLabel: '💥 OVERDRIVE Nv.2',
    upgradeEffect: 'Raio maior + recarga mais rápida'
  },
  {
    id: 15,
    day: 5,
    dayTitle: 'Dia 5 — Efeitos Colaterais (useEffect)',
    isExtra: false,
    topic: 'Persistência com localStorage + useEffect',
    summary: 'Salvar e carregar dados do usuário automaticamente no navegador.',
    upgradeType: 'atk',
    upgradeLabel: '🔫 CANHÃO Nv.4 (+Dano)',
    upgradeEffect: 'ATK 38 → 58'
  },

  // ================= DIA 6 (Chefes 16 - 18) =================
  {
    id: 16,
    day: 6,
    dayTitle: 'Dia 6 — Refs & Custom Hooks',
    isExtra: false,
    topic: 'useRef para Acessar o DOM e Guardar Valores Mutáveis',
    summary: 'Focar inputs, medir elementos e guardar IDs de timer sem causar re-render.',
    upgradeType: 'cadence',
    upgradeLabel: '⚡ CADÊNCIA Nv.4 (+Velocidade)',
    upgradeEffect: 'Disparo turbo contra escudos pesados'
  },
  {
    id: 17,
    day: 6,
    dayTitle: 'Dia 6 — Refs & Custom Hooks',
    isExtra: false,
    topic: 'Criando seus Próprios Custom Hooks (use...)',
    summary: 'Extrair lógica reutilizável (ex.: useLocalStorage, useFetch, useDebounce).',
    upgradeType: 'hp',
    upgradeLabel: '❤ BLINDAGEM Nv.4 (+Vida)',
    upgradeEffect: 'Vida 13 → 16 ❤'
  },
  {
    id: 18,
    day: 6,
    dayTitle: 'Dia 6 — Refs & Custom Hooks',
    isExtra: false,
    topic: 'Composição Avançada e Padrão de Slots / Children',
    summary: 'Evitar prop drilling estruturando layouts flexíveis com children.',
    upgradeType: 'atk',
    upgradeLabel: '🔫 CANHÃO Nv.5 (+Dano)',
    upgradeEffect: 'ATK 58 → 86'
  },

  // ================= DIA 7 (Chefes 19 - 20) =================
  {
    id: 19,
    day: 7,
    dayTitle: 'Dia 7 — Context API',
    isExtra: false,
    topic: 'Criando Contextos com createContext e Provider',
    summary: 'Compartilhar tema, usuário logado ou idioma sem passar props por 5 níveis.',
    upgradeType: 'ult',
    upgradeLabel: '💥 OVERDRIVE Nv.3',
    upgradeEffect: 'Explosão de plasma ampliada'
  },
  {
    id: 20,
    day: 7,
    dayTitle: 'Dia 7 — Context API',
    isExtra: false,
    topic: 'Consumindo Contexto com useContext e Boas Práticas',
    summary: 'Encapsular Provider + Hook customizado e evitar re-renders desnecessários.',
    upgradeType: 'dash',
    upgradeLabel: '💨 PROPULSOR Nv.4 (+Dash)',
    upgradeEffect: 'Dash 0.75s → 0.62s + Super mobilidade'
  },

  // ================= DIA 8 (Chefes 21 - 22) =================
  {
    id: 21,
    day: 8,
    dayTitle: 'Dia 8 — Rotas (React Router)',
    isExtra: false,
    topic: 'Rotas, Links e Layouts com React Router',
    summary: 'Criar SPAs multipáginas com BrowserRouter, Routes, Route, Link e Outlet.',
    upgradeType: 'cadence',
    upgradeLabel: '⚡ CADÊNCIA Nv.5 (Tiro 4x)',
    upgradeEffect: 'Desbloqueia Tiro Quádruplo (4x)!'
  },
  {
    id: 22,
    day: 8,
    dayTitle: 'Dia 8 — Rotas (React Router)',
    isExtra: false,
    topic: 'Rotas Dinâmicas (useParams), Navegação e Rota 404',
    summary: 'Ler parâmetros da URL (/produto/:id), navegar via useNavigate e proteger rotas.',
    upgradeType: 'atk',
    upgradeLabel: '🔫 CANHÃO Nv.6 (+Dano)',
    upgradeEffect: 'ATK 86 → 125'
  },

  // ================= DIA 9 (Chefes 23 - 24) =================
  {
    id: 23,
    day: 9,
    dayTitle: 'Dia 9 — APIs & Dados Assíncronos',
    isExtra: false,
    topic: 'Consumindo APIs REST com fetch + async/await',
    summary: 'Buscar dados reais, cancelar requisições com AbortController e tipar respostas.',
    upgradeType: 'hp',
    upgradeLabel: '❤ BLINDAGEM Nv.5 (+Vida)',
    upgradeEffect: 'Vida 16 → 20 ❤'
  },
  {
    id: 24,
    day: 9,
    dayTitle: 'Dia 9 — APIs & Dados Assíncronos',
    isExtra: false,
    topic: 'Estados de Loading, Erro, Empty State e Envio (POST/PUT)',
    summary: 'Construir UX profissional para requisições assíncronas e tratamento de falhas.',
    upgradeType: 'ult',
    upgradeLabel: '💥 OVERDRIVE Nv.4',
    upgradeEffect: 'Nova de alta energia + quebra nódulos'
  },

  // ================= DIA 10 (Chefes 25 - 26) =================
  {
    id: 25,
    day: 10,
    dayTitle: 'Dia 10 — Performance & Projeto Final',
    isExtra: false,
    topic: 'Otimização: React.memo, useMemo e useCallback',
    summary: 'Identificar gargalos de renderização e memorizar cálculos/funções apenas quando faz sentido.',
    upgradeType: 'atk',
    upgradeLabel: '🔫 CANHÃO Nv.7 (+Dano)',
    upgradeEffect: 'ATK 125 → 180'
  },
  {
    id: 26,
    day: 10,
    dayTitle: 'Dia 10 — Performance & Projeto Final',
    isExtra: false,
    topic: 'Arquitetura, Build de Produção (Vite) e Deploy',
    summary: 'Organizar pastas por feature, variáveis de ambiente (.env) e publicar seu app React.',
    upgradeType: 'atk',
    upgradeLabel: '👑 CANHÃO SUPREMO (Campanha)',
    upgradeEffect: 'ATK 180 → 245 + Crit Supremo!'
  },

  // ================= ESTUDOS EXTRAS PÓS-10 DIAS (Chefes 27 - 33) =================
  {
    id: 27,
    day: 11,
    dayTitle: 'Extra — Especialização React',
    isExtra: true,
    topic: 'TypeScript no React (Props, State e Eventos Tipados)',
    summary: 'Adicionar segurança de tipos com interfaces, generics e tipagem de hooks.',
    upgradeType: 'atk',
    upgradeLabel: '🔫 CANHÃO VAZIO I',
    upgradeEffect: 'ATK 245 → 330'
  },
  {
    id: 28,
    day: 11,
    dayTitle: 'Extra — Especialização React',
    isExtra: true,
    topic: 'useReducer e Máquinas de Estado Previsíveis',
    summary: 'Gerenciar transições complexas de estado com actions e reducers puros.',
    upgradeType: 'hp',
    upgradeLabel: '❤ BLINDAGEM VAZIO',
    upgradeEffect: 'Vida 20 → 24 ❤'
  },
  {
    id: 29,
    day: 11,
    dayTitle: 'Extra — Especialização React',
    isExtra: true,
    topic: 'Estilização Moderna com Tailwind CSS + Design System',
    summary: 'Criar componentes rápidos, responsivos e acessíveis com classes utilitárias.',
    upgradeType: 'dash',
    upgradeLabel: '💨 PROPULSOR VAZIO',
    upgradeEffect: 'Dash 0.62s → 0.48s + Vel. Máx'
  },
  {
    id: 30,
    day: 11,
    dayTitle: 'Extra — Especialização React',
    isExtra: true,
    topic: 'TanStack Query (React Query) para Cache e Server State',
    summary: 'Substituir useEffect manual por cache inteligente, refetch e mutations.',
    upgradeType: 'cadence',
    upgradeLabel: '⚡ CADÊNCIA VAZIO',
    upgradeEffect: 'Cadência máxima absoluta!'
  },
  {
    id: 31,
    day: 11,
    dayTitle: 'Extra — Especialização React',
    isExtra: true,
    topic: 'Estado Global Escalável com Zustand',
    summary: 'Criar stores leves, seletores performáticos e estado persistente sem boilerplate.',
    upgradeType: 'ult',
    upgradeLabel: '💥 OVERDRIVE VAZIO',
    upgradeEffect: 'Overdrive de alcance quase total!'
  },
  {
    id: 32,
    day: 11,
    dayTitle: 'Extra — Especialização React',
    isExtra: true,
    topic: 'Testes Automatizados (Vitest + React Testing Library)',
    summary: 'Testar comportamento real de componentes, interações e mocks de API.',
    upgradeType: 'atk',
    upgradeLabel: '🔫 CANHÃO VAZIO II',
    upgradeEffect: 'ATK 330 → 440'
  },
  {
    id: 33,
    day: 11,
    dayTitle: 'Extra — Especialização React',
    isExtra: true,
    topic: 'Next.js (App Router, Server Components & Fullstack)',
    summary: 'Entrar no ecossistema fullstack de React com SSR, rotas de API e SEO.',
    upgradeType: 'atk',
    upgradeLabel: '🌌 PROTOCOLO OMEGA FINAL',
    upgradeEffect: 'ATK 440 → 580 + Poder Máximo!'
  }
];
