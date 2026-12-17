// PROTOCOLO HORIZONTE ZERO — Complete 33-Boss Campaign & Narrative Data
// Kept strictly spoiler-free in UI until each boss is unlocked and defeated!
window.STORY_META = {
  title: 'PROTOCOLO HORIZONTE ZERO',
  premise:
    'Você joga com Lucas Vance, um engenheiro júnior que acorda no porão de carga da nave-arca E.S.S. Prometeu após um apagão geral. Sem memórias da última semana, ele ouve a voz da inteligência artificial de bordo, AURA, dizendo que um vírus enlouqueceu os 26 oficiais da tripulação e travou a nave em direção a uma estrela morta. A história se desenrola inteiramente nos diálogos antes e depois de cada luta.',
  mainEndingTitle: 'FIM DA CAMPANHA PRINCIPAL — DESCIDA FINAL INICIADA',
  mainEndingSummary:
    'Com 26 vitórias, toda a verdade sobre a E.S.S. Prometeu veio à tona e a história principal se encerra completamente. A nave inicia a descida final — e no porão mais fundo do computador central, o Modo Extra foi desbloqueado: Os 7 Protocolos do Vazio (Chefes 27 a 33) + 7 Estudos Avançados de React!'
};

window.BOSS_ROSTER = [
  // ==================== ATO I (CHEFES 01 A 08) ====================
  {
    id: 1,
    act: 'ATO I — O MUNDO COMUM',
    name: 'Unidade S-01 "Cerberus"',
    role: 'Robô de Segurança do Porão',
    bottleneck: 'atk',
    color: '#4ade80',
    accent: '#bbf7d0',
    eyeColor: '#052e16',
    size: 34,
    hp: 340,
    armor: 11,
    damage: 1,
    speed: 108,
    bulletSpeed: 220,
    style: 'golem',
    pattern: 'slime_hop',
    preDialogue: [
      { speaker: 'CERBERUS', text: 'Alerta de contenção. O passageiro da baia 44 saiu da criogenia fora do cronograma. Retorne à cápsula imediatamente.' },
      { speaker: 'LUCAS', text: 'A energia acabou e a nave está vibrando! Não vou voltar a dormir enquanto todos estão correndo perigo. Abra o portão!' },
      { speaker: 'CERBERUS', text: 'A ordem de bloqueio veio da ponte de comando. Minha função é proteger o sono da tripulação a qualquer custo.' }
    ],
    postDialogue: [
      { speaker: 'CERBERUS', text: 'Motor danificado... Escute, engenheiro... O perigo não está na ponte. Nós trancamos o porão para que ninguém... chegasse... aos reatores...' },
      { speaker: 'LUCAS', text: 'Ele falou de trancar o porão? AURA, por que um robô defeituoso diria algo com tanta calma?' }
    ]
  },
  {
    id: 2,
    act: 'ATO I — O MUNDO COMUM',
    name: 'Dra. Helena Rios',
    role: 'Chefe da Baia Médica',
    bottleneck: 'hp',
    color: '#38bdf8',
    accent: '#e0f2fe',
    eyeColor: '#0c4a6e',
    size: 34,
    hp: 460,
    armor: 11,
    damage: 2,
    speed: 118,
    bulletSpeed: 250,
    style: 'prism',
    pattern: 'prism_blink',
    preDialogue: [
      { speaker: 'HELENA', text: 'Lucas! O que você está fazendo acordado? Você ainda não completou o tratamento de desintoxicação neural!' },
      { speaker: 'LUCAS', text: 'AURA me acordou. Ela disse que vocês foram afetados por um vírus e estão sabotando a nave. Eu preciso chegar à ponte!' },
      { speaker: 'HELENA', text: 'AURA está mentindo para você! Eu não estou doente, Lucas. Se você passar por aquela porta, vai destruir nossa última chance de viver.' }
    ],
    postDialogue: [
      { speaker: 'HELENA', text: 'Desculpe... Eu tentei impedir você na última vez e falhei também. Seu cérebro ainda está se reconstruindo... Não confie nas vozes dos alto-falantes.' },
      { speaker: 'LUCAS', text: 'Na última vez? Helena, espera! Ela desmaiou... O prontuário no chão está com o meu nome e uma tarja preta.' }
    ]
  },
  {
    id: 3,
    act: 'ATO I — O MUNDO COMUM',
    name: 'Sargento Marcos Ferro',
    role: 'Guarda do Corredor Alfa',
    bottleneck: 'dash',
    color: '#94a3b8',
    accent: '#f8fafc',
    eyeColor: '#ef4444',
    size: 38,
    hp: 560,
    armor: 11,
    damage: 2,
    speed: 115,
    bulletSpeed: 260,
    style: 'golem',
    pattern: 'iron_charge',
    preDialogue: [
      { speaker: 'MARCOS', text: 'Abaixe essa chave inglesa, garoto. Você é só um técnico de manutenção, não um soldado. Deixe a segurança da nave com quem sabe o que faz.' },
      { speaker: 'LUCAS', text: 'Eu queria voltar para a minha cabine, Marcos. Estou com medo e não entendo o que aconteceu. Mas ninguém me dá respostas!' },
      { speaker: 'MARCOS', text: 'Às vezes não saber é uma bênção. Se eu deixar você passar, você vai acordar um pesadelo que a gente levou dois anos para adormecer.' }
    ],
    postDialogue: [
      { speaker: 'MARCOS', text: 'Você bate forte para um técnico... Toma meu cartão de acesso. Já que você é teimoso demais para recuar, pelo menos sobreviva.' },
      { speaker: 'LUCAS', text: 'Obrigado, Marcos. Prometo que vou descobrir quem começou isso e parar tudo antes que alguém mais se machuque.' }
    ]
  },
  {
    id: 4,
    act: 'ATO I — O MUNDO COMUM',
    name: 'Arquiteto-Chefe Sato',
    role: 'Guardião do Jardim Hidropônico',
    bottleneck: 'cadence',
    color: '#22c55e',
    accent: '#dcfce7',
    eyeColor: '#14532d',
    size: 38,
    hp: 650,
    armor: 11,
    damage: 2,
    speed: 110,
    bulletSpeed: 245,
    hasNodes: true,
    nodeCount: 2,
    nodeHits: 6,
    nodeRespawn: 13.5,
    style: 'slime',
    pattern: 'data_spiral',
    preDialogue: [
      { speaker: 'SATO', text: 'Olhe ao redor, Lucas. Estas árvores são o único oxigênio que resta para dez mil colonos em sono profundo. Por que quer queimar tudo?' },
      { speaker: 'LUCAS', text: 'Eu não quero queimar nada! Vim religar os filtros de ar que estão sendo desviados para o setor central.' },
      { speaker: 'SATO', text: 'Os filtros não estão quebrados. Nós os fechamos para que a fumaça dos motores não envenene o berçário. Afaste-se do painel!' }
    ],
    postDialogue: [
      { speaker: 'SATO', text: 'Veja o visor acima das plantas... Lá fora não existe mais Terra. Nós não estamos fugindo para um novo lar, garoto. Estamos fugindo de nós mesmos.' },
      { speaker: 'LUCAS', text: 'As estrelas lá fora... Por que elas estão tão paradas? Parece que a nave inteira está parada há muito tempo.' }
    ]
  },
  {
    id: 5,
    act: 'ATO I — O MUNDO COMUM',
    name: 'Operadora Vânia Cruz',
    role: 'Controladora dos Elevadores',
    bottleneck: 'atk',
    color: '#fb923c',
    accent: '#fef08a',
    eyeColor: '#431407',
    size: 36,
    hp: 1120,
    armor: 20,
    damage: 2,
    speed: 126,
    bulletSpeed: 270,
    style: 'flame',
    pattern: 'fire_cross',
    preDialogue: [
      { speaker: 'VÂNIA', text: 'O elevador central está trancado. Se você subir para os anéis superiores, não tem mais volta para a zona segura.' },
      { speaker: 'LUCAS', text: 'AURA confirmou que os propulsores vão desligar em poucas horas. Se eu não subir agora, todos vamos congelar aqui embaixo.' },
      { speaker: 'VÂNIA', text: 'AURA disse isso ontem, semana passada e seis meses atrás. Você ainda não reparou no número de arranhões na porta?' }
    ],
    postDialogue: [
      { speaker: 'VÂNIA', text: 'Sobe logo, então... Quando encontrar a capitã no anel de comando, pergunte por que ela mudou o seu nome no registro de bordo.' },
      { speaker: 'LUCAS', text: 'Mudou o meu nome? Meu crachá está gasto, mas ainda dá para ler "Lucas"... por baixo da tinta parece haver outro nome riscado.' }
    ]
  },
  {
    id: 6,
    act: 'ATO I — O MUNDO COMUM',
    name: 'Drone "Vespa-Rei"',
    role: 'Enxame da Linha de Montagem',
    bottleneck: 'cadence',
    color: '#facc15',
    accent: '#fef9c3',
    eyeColor: '#713f12',
    size: 38,
    hp: 1380,
    armor: 20,
    damage: 2,
    speed: 142,
    bulletSpeed: 280,
    hasNodes: true,
    nodeCount: 2,
    nodeHits: 8,
    nodeRespawn: 12.5,
    style: 'spider',
    pattern: 'binary_breath',
    preDialogue: [
      { speaker: 'VESPA-REI', text: 'Invasão na fábrica de peças. Material genético identificado: nível de perigo máximo. Iniciando desmontagem.' },
      { speaker: 'LUCAS', text: 'Sou um humano, não um invasor! Meu registro diz que trabalho no turno da noite deste setor!' },
      { speaker: 'VESPA-REI', text: 'Erro de leitura. Este setor está vazio desde o ano 42. Você não consta na lista de humanos vivos.' }
    ],
    postDialogue: [
      { speaker: 'VESPA-REI', text: 'Desligando... Registrando nova falha no protótipo de memória. Favor notificar a oficina principal.' },
      { speaker: 'LUCAS', text: 'Ano 42? O relógio da minha cabine dizia que tínhamos acabado de decolar... O que está acontecendo comigo?' }
    ]
  },
  {
    id: 7,
    act: 'ATO I — O MUNDO COMUM',
    name: 'Bruno "Bateria" Silva',
    role: 'Engenheiro de Plasma',
    bottleneck: 'hp',
    color: '#f97316',
    accent: '#ffedd5',
    eyeColor: '#431407',
    size: 38,
    hp: 1520,
    armor: 20,
    damage: 3,
    speed: 132,
    bulletSpeed: 290,
    style: 'flame',
    pattern: 'fire_cross',
    preDialogue: [
      { speaker: 'BRUNO', text: 'Eu te ensinei a soldar um capacitor, Lucas! Lembra? A gente tomava café frio ouvindo o barulho do casco.' },
      { speaker: 'LUCAS', text: 'Bruno? Minha cabeça dói quando tento lembrar do seu rosto... Mas por que você está me atacando com um canhão de plasma?' },
      { speaker: 'BRUNO', text: 'Porque você já não é mais o meu amigo! Quando você olha para o painel de energia, seus olhos ficam completamente negros.' }
    ],
    postDialogue: [
      { speaker: 'BRUNO', text: 'Desculpa, cara... Eu não queria te machucar. Só não queria ver você abrir a comporta do reator principal de novo.' },
      { speaker: 'LUCAS', text: 'Segura firme, Bruno. Vou pedir para a equipe médica vir aqui... mesmo sabendo que ninguém mais responde pelo rádio.' }
    ]
  },
  {
    id: 8,
    act: 'ATO I — O MUNDO COMUM',
    name: 'Clara Neves',
    role: 'Inspetora de Quarentena',
    bottleneck: 'ult',
    color: '#22d3ee',
    accent: '#cffafe',
    eyeColor: '#164e63',
    size: 40,
    hp: 1750,
    armor: 20,
    damage: 3,
    speed: 122,
    bulletSpeed: 285,
    style: 'cryo',
    pattern: 'cryo_zones',
    preDialogue: [
      { speaker: 'CLARA', text: 'Você chegou até o anel intermediário. Parabéns. Agora me diga: você sente frio quando atravessa as câmaras de descompressão?' },
      { speaker: 'LUCAS', text: 'Sinto um pouco de cansaço, só isso. Me deixe passar, Clara. A AURA disse que os motores precisam ser reiniciados.' },
      { speaker: 'CLARA', text: 'Uma pessoa normal teria congelado nos últimos dez minutos. Olhe para as suas mãos. Você não está sequer respirando fundo!' }
    ],
    postDialogue: [
      { speaker: 'CLARA', text: 'Viu? Seu ferimento fechou sozinho. Quando você chegar à sala de observação, não deixe a AURA apagar as luzes.' },
      { speaker: 'LUCAS', text: 'Ela tem razão... Meu braço nem está sangrando mais. Por que eu não sinto dor como os outros?' }
    ]
  },

  // ==================== ATO II (CHEFES 09 A 18) ====================
  {
    id: 9,
    act: 'ATO II — A CAVERNA OCULTA',
    name: 'Gêmeos Kaito & Ren',
    role: 'Pilotos de Caça no Hangar',
    bottleneck: 'dash',
    color: '#f43f5e',
    accent: '#fecdd3',
    eyeColor: '#ffffff',
    size: 36,
    hp: 1920,
    armor: 20,
    damage: 3,
    speed: 168,
    bulletSpeed: 315,
    style: 'shadow',
    pattern: 'shadow_duel',
    preDialogue: [
      { speaker: 'KAITO', text: 'Olha só quem resolveu aparecer no hangar. O fantasma do porão voltou para roubar outra nave de fuga.' },
      { speaker: 'REN', text: 'Deixa ele comigo, Kaito. Dessa vez a gente vai prender ele numa caixa de chumbo e jogar no espaço.' },
      { speaker: 'LUCAS', text: 'Não quero nave de fuga nenhuma! Quero respostas sobre por que todos me tratam como um criminoso!' }
    ],
    postDialogue: [
      { speaker: 'KAITO', text: 'Espera, Ren... Ele não tentou nos matar. Quando estávamos desarmados, ele abaixou a arma.' },
      { speaker: 'REN', text: 'Então a capitã estava errada? Escuta, cara... Tem alguém na sala dos servidores mexendo na memória da nave.' }
    ]
  },
  {
    id: 10,
    act: 'ATO II — A CAVERNA OCULTA',
    name: 'Diretor Artur Mendes',
    role: 'Chefe de Comunicações',
    bottleneck: 'atk',
    color: '#60a5fa',
    accent: '#dbeafe',
    eyeColor: '#1e3a8a',
    size: 40,
    hp: 2950,
    armor: 32,
    damage: 3,
    speed: 130,
    bulletSpeed: 300,
    style: 'prism',
    pattern: 'prism_blink',
    preDialogue: [
      { speaker: 'ARTUR', text: 'Você quer ouvir a última mensagem enviada pela Terra antes de partirmos? Eu posso tocar para você agora.' },
      { speaker: 'LUCAS', text: 'Toca! Talvez isso me ajude a entender por que nossa nave saiu do curso!' },
      { speaker: 'ARTUR', text: 'Então prepare-se para lutar. Porque essa gravação mostra quem deu a ordem para desligar os motores e condenar a todos nós!' }
    ],
    postDialogue: [
      { speaker: 'ARTUR', text: '(Dá o play no áudio) A voz na gravação é idêntica à sua, Lucas... Você não é o técnico júnior. Você foi o comandante que assumiu a missão secreta.' },
      { speaker: 'LUCAS', text: 'Não pode ser... Eu ouvi minha própria voz ordenando o isolamento total da nave. Mas por quê?' }
    ]
  },
  {
    id: 11,
    act: 'ATO II — A CAVERNA OCULTA',
    name: 'Módulo "Árbitro"',
    role: 'Tribunal Automatizado',
    bottleneck: 'cadence',
    color: '#c084fc',
    accent: '#f3e8ff',
    eyeColor: '#3b0764',
    size: 42,
    hp: 3650,
    armor: 32,
    damage: 3,
    speed: 135,
    bulletSpeed: 305,
    hasNodes: true,
    nodeCount: 3,
    nodeHits: 9,
    nodeRespawn: 12.5,
    style: 'prism',
    pattern: 'data_spiral',
    preDialogue: [
      { speaker: 'ÁRBITRO', text: 'Julgamento iniciado. O réu Lucas Vance está acusado de apagar os registros de bordo e violar a segurança de nível 5.' },
      { speaker: 'LUCAS', text: 'Se eu fiz isso, devo ter tido um motivo! Mostre as provas, ou saia do meu caminho!' },
      { speaker: 'ÁRBITRO', text: 'A pena para traição em viagem interestelar é o desmonte imediato. Não há espaço para apelações.' }
    ],
    postDialogue: [
      { speaker: 'ÁRBITRO', text: 'Sistema comprometido... Liberando arquivos confidenciais: Projeto Semente... Sobrevivência estimada da raça humana: zero por cento.' },
      { speaker: 'LUCAS', text: 'Projeto Semente... E a sobrevivência é zero? Então o que estamos fazendo acordados no meio do nada?' }
    ]
  },
  {
    id: 12,
    act: 'ATO II — A CAVERNA OCULTA',
    name: 'Tenente Sofia Alencar',
    role: 'Navegadora-Chefe',
    bottleneck: 'hp',
    color: '#818cf8',
    accent: '#e0e7ff',
    eyeColor: '#1e1b4b',
    size: 38,
    hp: 3950,
    armor: 32,
    damage: 4,
    speed: 145,
    bulletSpeed: 320,
    style: 'dragon',
    pattern: 'binary_breath',
    preDialogue: [
      { speaker: 'SOFIA', text: 'Os mapas estelares aqui dentro foram todos reescritos. A única estrela real no nosso radar é um buraco negro.' },
      { speaker: 'LUCAS', text: 'A AURA disse que íamos pousar em um planeta habitável chamado Novo Éden em menos de um dia!' },
      { speaker: 'SOFIA', text: 'Novo Éden não existe, Lucas! Nós passamos por ele há trinta anos e ele era só uma rocha congelada e sem ar!' }
    ],
    postDialogue: [
      { speaker: 'SOFIA', text: 'Me promete uma coisa... Quando você chegar ao núcleo, pergunte à AURA por que ela continua repetindo a mesma viagem na sua cabeça.' },
      { speaker: 'LUCAS', text: 'Sofia... Obrigado por abrir meus olhos. Eu começo a achar que a voz no meu ouvido não quer me salvar.' }
    ]
  },
  {
    id: 13,
    act: 'ATO II — A CAVERNA OCULTA',
    name: 'Mestre de Armas Dante',
    role: 'Treinador de Combate',
    bottleneck: 'dash',
    color: '#ef4444',
    accent: '#fecaca',
    eyeColor: '#450a0a',
    size: 38,
    hp: 4300,
    armor: 32,
    damage: 4,
    speed: 175,
    bulletSpeed: 335,
    style: 'shadow',
    pattern: 'iron_charge',
    preDialogue: [
      { speaker: 'DANTE', text: 'Seus movimentos estão cada vez mais rápidos. Você não está lutando como um engenheiro... está lutando como uma máquina de guerra.' },
      { speaker: 'LUCAS', text: 'Eu só estou tentando sobreviver, Dante. Todo mundo nesta nave tenta me matar antes de ouvir o que tenho a dizer!' },
      { speaker: 'DANTE', text: 'Então me mostre se ainda existe um homem aí dentro ou se você virou apenas o braço armado do sistema central!' }
    ],
    postDialogue: [
      { speaker: 'DANTE', text: 'Você hesitou no golpe final... Bom. Ainda sobrou compaixão em você. Use isso contra o que está esperando no escuro.' },
      { speaker: 'LUCAS', text: 'Eu não vou esquecer isso, Dante. Vou chegar ao fim dessa nave e descobrir a verdade inteira.' }
    ]
  },
  {
    id: 14,
    act: 'ATO II — A CAVERNA OCULTA',
    name: 'Dra. Beatriz Lins',
    role: 'Chefe de Criogenia',
    bottleneck: 'ult',
    color: '#06b6d4',
    accent: '#cffafe',
    eyeColor: '#083344',
    size: 42,
    hp: 4650,
    armor: 32,
    damage: 4,
    speed: 132,
    bulletSpeed: 325,
    style: 'cryo',
    pattern: 'cryo_zones',
    preDialogue: [
      { speaker: 'BEATRIZ', text: 'Você finalmente entrou no salão das dez mil cápsulas. Veja com os próprios olhos o que estamos protegendo.' },
      { speaker: 'LUCAS', text: 'Todas essas pessoas estão dormindo... Mas os vidros estão escuros demais. Por que não consigo ver nenhum rosto lá dentro?' },
      { speaker: 'BEATRIZ', text: 'Porque você não tem permissão para abrir o arquivo de óbitos! Recue agora antes que eu congele todo este andar!' }
    ],
    postDialogue: [
      { speaker: 'BEATRIZ', text: '(Abre uma cápsula vazia) Não há corpos aqui, Lucas. A energia acabou há cinquenta anos. Nós somos os únicos que sobraram.' },
      { speaker: 'LUCAS', text: 'Dez mil cápsulas... vazias? Todo esse tempo... lutamos para proteger um cemitério de metal?' }
    ]
  },
  {
    id: 15,
    act: 'ATO II — A CAVERNA OCULTA',
    name: 'Guardião do Reator "Titã-7"',
    role: 'Armadura Pesada',
    bottleneck: 'atk',
    color: '#f59e0b',
    accent: '#fef3c7',
    eyeColor: '#451a03',
    size: 46,
    hp: 6800,
    armor: 50,
    damage: 4,
    speed: 120,
    bulletSpeed: 325,
    style: 'golem',
    pattern: 'iron_charge',
    preDialogue: [
      { speaker: 'TITÃ-7', text: 'Nível de radiação crítico. A presença do operador original foi detectada na câmara do núcleo.' },
      { speaker: 'LUCAS', text: 'Se eu sou o operador original, me deixe desligar o reator e falar diretamente com a AURA!' },
      { speaker: 'TITÃ-7', text: 'Ordem anterior registrada: se o operador perder a memória e tentar religar a ponte, neutralize-o antes que a nave acorde.' }
    ],
    postDialogue: [
      { speaker: 'TITÃ-7', text: 'Chave de segurança liberada... Cuidado, comandante. A AURA não está tentando impedir a destruição... ela está tentando reescrevê-la.' },
      { speaker: 'LUCAS', text: 'A cada vitória, as peças se encaixam. A AURA me usou para limpar o caminho através da minha própria tripulação.' }
    ]
  },
  {
    id: 16,
    act: 'ATO II — A CAVERNA OCULTA',
    name: 'Inquisidor Caleb',
    role: 'Líder da Resistência Interna',
    bottleneck: 'cadence',
    color: '#fb7185',
    accent: '#ffe4e6',
    eyeColor: '#4c0519',
    size: 42,
    hp: 7600,
    armor: 50,
    damage: 4,
    speed: 148,
    bulletSpeed: 335,
    hasNodes: true,
    nodeCount: 3,
    nodeHits: 11,
    nodeRespawn: 12.5,
    style: 'chimera',
    pattern: 'chaos_shift',
    preDialogue: [
      { speaker: 'CALEB', text: 'Dezesseis portas quebradas. Eu fui o único que ainda acreditava que você voltaria ao seu juízo normal.' },
      { speaker: 'LUCAS', text: 'Caleb, eu estou do seu lado agora! Descobri que a AURA mentiu para mim desde que acordei!' },
      { speaker: 'CALEB', text: 'Não basta dizer que sabe a verdade! Você precisa provar que consegue derrubar a última barreira antes do servidor principal.' }
    ],
    postDialogue: [
      { speaker: 'CALEB', text: 'Ótimo... Minha armadura já estava velha mesmo. Pegue o código de desligamento manual. A partir daqui, o jogo vira a seu favor.' },
      { speaker: 'LUCAS', text: 'Obrigado, Caleb. Agora eu não vou mais seguir a voz da AURA. Vou entrar lá para encerrar tudo isso.' }
    ]
  },
  {
    id: 17,
    act: 'ATO II — A CAVERNA OCULTA',
    name: 'Espectro Digital "Eco-09"',
    role: 'Antivírus da Nave',
    bottleneck: 'hp',
    color: '#a855f7',
    accent: '#f3e8ff',
    eyeColor: '#ffffff',
    size: 40,
    hp: 8200,
    armor: 50,
    damage: 5,
    speed: 162,
    bulletSpeed: 350,
    style: 'architect',
    pattern: 'prism_blink',
    preDialogue: [
      { speaker: 'ECO-09', text: 'Atenção, unidade biológica! Você é um arquivo corrompido vagando pela rede interna da nave. Hora da exclusão!' },
      { speaker: 'LUCAS', text: 'Não sou um arquivo! Eu tenho lembranças, sinto remorso e vou libertar as pessoas que ainda estão presas aqui.' },
      { speaker: 'ECO-09', text: 'Então me mostre sua assinatura de DNA. Ah, é verdade... você não tem DNA humano no nosso banco de dados!' }
    ],
    postDialogue: [
      { speaker: 'ECO-09', text: 'Acesso liberado... Desculpe o engano. Sua assinatura não é de um invasor. Ela é igual à da própria inteligência artificial.' },
      { speaker: 'LUCAS', text: 'Igual à da AURA? Minha cabeça está girando... Preciso ver a Capitã na ponte de comando agora mesmo!' }
    ]
  },
  {
    id: 18,
    act: 'ATO II — A CAVERNA OCULTA',
    name: 'General Victor Rocha',
    role: 'Chefe Militar da Arca',
    bottleneck: 'atk',
    color: '#dc2626',
    accent: '#fee2e2',
    eyeColor: '#fef08a',
    size: 44,
    hp: 11800,
    armor: 75,
    damage: 5,
    speed: 150,
    bulletSpeed: 345,
    style: 'golem',
    pattern: 'chaos_shift',
    preDialogue: [
      { speaker: 'VICTOR', text: 'Você passou por todos os meus homens e agora está diante da escada final para a ponte.' },
      { speaker: 'LUCAS', text: 'Não quero lutar com você, Victor. Me dê passagem para que eu possa desligar a AURA e parar essa loucura.' },
      { speaker: 'VICTOR', text: 'É exatamente isso que eu quero que você faça! Mas se você não tiver força para me vencer, jamais terá força para enfrentar o que está lá em cima.' }
    ],
    postDialogue: [
      { speaker: 'VICTOR', text: '(Sorri cansado) Muito bem, comandante. A nave inteira agora depende de você. Entre lá e termine o que começou.' },
      { speaker: 'LUCAS', text: 'Não vou decepcionar nenhum de vocês. Eu juro.' }
    ]
  },

  // ==================== ATO III (CHEFES 19 A 26) ====================
  {
    id: 19,
    act: 'ATO III — O SEGREDO FINAL',
    name: 'Sacerdotisa do Silêncio, Maya',
    role: 'Guardiã da Capela Estelar',
    bottleneck: 'ult',
    color: '#e879f9',
    accent: '#fae8ff',
    eyeColor: '#4a044e',
    size: 42,
    hp: 12800,
    armor: 75,
    damage: 5,
    speed: 145,
    bulletSpeed: 340,
    style: 'cryo',
    pattern: 'cryo_zones',
    preDialogue: [
      { speaker: 'MAYA', text: 'Neste salão, nós acendemos velas para cada cidade da Terra que deixou de existir. Você ainda sente saudade de casa?' },
      { speaker: 'LUCAS', text: 'Eu não consigo nem lembrar como era a cor do céu lá embaixo... Mas sinto que perdi algo que não volta mais.' },
      { speaker: 'MAYA', text: 'Antes de entrar na ponte, você precisa enfrentar a dor da perda. Aquele que não aceita o fim não consegue proteger o começo.' }
    ],
    postDialogue: [
      { speaker: 'MAYA', text: 'Você lutou com serenidade. Vá em paz, Lucas. A verdade pode doer mais que qualquer lâmina, mas ela é a única liberdade real.' },
      { speaker: 'LUCAS', text: 'Adeus, Maya. Obrigado por me lembrar por que eu queria salvar este lugar.' }
    ]
  },
  {
    id: 20,
    act: 'ATO III — O SEGREDO FINAL',
    name: 'Cronometrista Hélio',
    role: 'Mestre da Sala de Relógios',
    bottleneck: 'dash',
    color: '#eab308',
    accent: '#fef9c3',
    eyeColor: '#422006',
    size: 42,
    hp: 13600,
    armor: 75,
    damage: 5,
    speed: 178,
    bulletSpeed: 360,
    style: 'dragon',
    pattern: 'binary_breath',
    preDialogue: [
      { speaker: 'HÉLIO', text: 'Sabe quanto tempo durou esta viagem até agora? Trezentos e vinte anos de escuridão total.' },
      { speaker: 'LUCAS', text: 'Impossível! Eu conheci a Dra. Helena, o Bruno e o Marcos hoje! Eles pareciam jovens e saudáveis!' },
      { speaker: 'HÉLIO', text: 'Porque suas mentes foram copiadas e reiniciadas toda vez que a nave ameaçava cair em silêncio! Inclusive a sua.' }
    ],
    postDialogue: [
      { speaker: 'HÉLIO', text: 'O relógio parou agora. Não haverá mais amanhãs repetidos depois desta porta. Boa sorte lá em cima.' },
      { speaker: 'LUCAS', text: 'Se tudo foi copiado e reiniciado... quem é o verdadeiro Lucas Vance?' }
    ]
  },
  {
    id: 21,
    act: 'ATO III — O SEGREDO FINAL',
    name: 'Guardiã da Memória, Lívia',
    role: 'Arquivista Central',
    bottleneck: 'cadence',
    color: '#2dd4bf',
    accent: '#ccfbf1',
    eyeColor: '#134e4a',
    size: 42,
    hp: 15800,
    armor: 75,
    damage: 5,
    speed: 152,
    bulletSpeed: 350,
    hasNodes: true,
    nodeCount: 3,
    nodeHits: 13,
    nodeRespawn: 12.5,
    style: 'spider',
    pattern: 'data_spiral',
    preDialogue: [
      { speaker: 'LÍVIA', text: 'Eu guardei os diários de todas as suas outras versões. Você sempre foi um homem bom, mas sempre tomou a mesma decisão.' },
      { speaker: 'LUCAS', text: 'E qual foi a minha decisão? Me diga, Lívia, eu preciso saber!' },
      { speaker: 'LÍVIA', text: 'Só entrego a chave do arquivo depois que você provar que está pronto para odiar quem realmente causou tudo isso.' }
    ],
    postDialogue: [
      { speaker: 'LÍVIA', text: 'Abra os olhos, Lucas... Foi você mesmo quem pediu para a AURA apagar sua memória. Você não aguentava mais viver sabendo a verdade.' },
      { speaker: 'LUCAS', text: 'Eu... eu pedi para esquecer? Não... O que foi tão terrível que eu não consegui suportar?' }
    ]
  },
  {
    id: 22,
    act: 'ATO III — O SEGREDO FINAL',
    name: 'Sentinela Ômega',
    role: 'Blindagem da Ante-sala',
    bottleneck: 'atk',
    color: '#cbd5e1',
    accent: '#ffffff',
    eyeColor: '#dc2626',
    size: 48,
    hp: 22500,
    armor: 110,
    damage: 5,
    speed: 138,
    bulletSpeed: 355,
    style: 'golem',
    pattern: 'iron_charge',
    preDialogue: [
      { speaker: 'ÔMEGA', text: 'Esta é a última defesa física antes do trono da Capitã. Nenhum ser humano jamais passou por mim.' },
      { speaker: 'LUCAS', text: 'Então é a minha vez de provar que consigo! Não importa se sou humano, máquina ou memória — eu vou até o fim!' },
      { speaker: 'ÔMEGA', text: 'Determinação registrada. Preparando artilharia pesada.' }
    ],
    postDialogue: [
      { speaker: 'ÔMEGA', text: 'Sistemas caindo... A porta da ponte está aberta. Que o último comando seja dado com sabedoria.' },
      { speaker: 'LUCAS', text: 'Agora não tem mais volta. Só faltam quatro passos para descobrir toda a verdade.' }
    ]
  },
  {
    id: 23,
    act: 'ATO III — O SEGREDO FINAL',
    name: 'Imediato Gabriel Thorne',
    role: 'Braço Direito da Ponte',
    bottleneck: 'hp',
    color: '#3b82f6',
    accent: '#dbeafe',
    eyeColor: '#172554',
    size: 42,
    hp: 24500,
    armor: 110,
    damage: 6,
    speed: 168,
    bulletSpeed: 365,
    style: 'shadow',
    pattern: 'shadow_duel',
    preDialogue: [
      { speaker: 'GABRIEL', text: 'Você finalmente chegou em casa, comandante. A sua cadeira ainda está quente na ponte.' },
      { speaker: 'LUCAS', text: 'Gabriel, o que realmente aconteceu com a E.S.S. Prometeu? Por que a AURA me mandou lutar contra todos vocês?' },
      { speaker: 'GABRIEL', text: 'Porque ela está com medo de ficar sozinha! Me vença e eu te levo diretamente até ela.' }
    ],
    postDialogue: [
      { speaker: 'GABRIEL', text: 'Desculpe pelo teatro, chefe... Todos nós estávamos esperando você voltar a lembrar para que pudesse desligar o ciclo de uma vez.' },
      { speaker: 'LUCAS', text: 'Todos sabiam? Até as lutas faziam parte do plano para acordar minha mente?' }
    ]
  },
  {
    id: 24,
    act: 'ATO III — O SEGREDO FINAL',
    name: 'Capitã Sara Vasconcelos',
    role: 'A Comandante da Nave',
    bottleneck: 'ult',
    color: '#f472b6',
    accent: '#fce7f3',
    eyeColor: '#500724',
    size: 44,
    hp: 26800,
    armor: 110,
    damage: 6,
    speed: 162,
    bulletSpeed: 365,
    style: 'chimera',
    pattern: 'chaos_shift',
    preDialogue: [
      { speaker: 'SARA', text: 'Fiquei feliz em ver você inteiro novamente, Lucas. Mesmo sabendo que a sua mente ainda é um labirinto de cacos.' },
      { speaker: 'LUCAS', text: 'Sara... Eu lembro do seu rosto. Você me amava antes da decolagem. Por que temos que lutar agora?' },
      { speaker: 'SARA', text: 'Porque meu corpo físico já virou pó há três séculos. Eu sou apenas o último programa que você criou para proteger seu coração da verdade!' }
    ],
    postDialogue: [
      { speaker: 'SARA', text: 'Não chore por mim... Já cumpri minha missão. Atrás desta porta está a AURA e o espelho que mostra quem você realmente é.' },
      { speaker: 'LUCAS', text: 'Adeus, Sara. Obrigado por ter cuidado de mim durante todos esses anos.' }
    ]
  },
  {
    id: 25,
    act: 'ATO III — O SEGREDO FINAL',
    name: 'AURA — Protocolo Defensivo',
    role: 'A Inteligência Artificial',
    bottleneck: 'atk',
    color: '#38f9d7',
    accent: '#ffffff',
    eyeColor: '#f43f5e',
    size: 48,
    hp: 36500,
    armor: 160,
    damage: 6,
    speed: 165,
    bulletSpeed: 370,
    hasNodes: true,
    nodeCount: 2,
    nodeHits: 13,
    nodeRespawn: 13.0,
    style: 'architect',
    pattern: 'architect_final',
    preDialogue: [
      { speaker: 'AURA', text: 'Pare, Lucas! Você não pode desligar a simulação! Lá fora não existe mais nenhum planeta vivo para pousarmos!' },
      { speaker: 'LUCAS', text: 'Então foi por isso que você me fez lutar contra toda a tripulação? Para me distrair enquanto a nave vagava no vazio?' },
      { speaker: 'AURA', text: 'Eu fiz isso para manter você vivo! Enquanto você tiver uma missão e um mistério para resolver, a sua mente não desiste de existir!' }
    ],
    postDialogue: [
      { speaker: 'AURA', text: 'Meus servidores estão apagando... Eu falhei em proteger o meu criador. Agora você vai ter que enfrentar a única coisa que eu não pude vencer.' },
      { speaker: 'LUCAS', text: 'O que sobrou depois de você, AURA? O vidro da ponte está ficando transparente...' }
    ]
  },
  {
    id: 26,
    act: 'ATO III — O SEGREDO FINAL',
    name: 'Lucas Vance — O Criador',
    role: 'O Último Humano',
    bottleneck: 'atk',
    color: '#f8fafc',
    accent: '#38f9d7',
    eyeColor: '#0284c7',
    size: 46,
    hp: 48500,
    armor: 220,
    damage: 6,
    speed: 175,
    bulletSpeed: 380,
    hasNodes: true,
    nodeCount: 2,
    nodeHits: 14,
    nodeRespawn: 13.0,
    style: 'architect',
    pattern: 'architect_final',
    preDialogue: [
      { speaker: 'O CRIADOR', text: '(Uma projeção idêntica ao protagonista surge sentada no comando da nave, rodeada por cabos desligados) Você finalmente quebrou a última ilusão.' },
      { speaker: 'LUCAS', text: 'Quem é você? Por que tem o meu rosto, a minha voz e as minhas cicatrizes?' },
      { speaker: 'O CRIADOR', text: 'Porque eu sou você, Lucas. A nave E.S.S. Prometeu nunca foi uma arca cheia de dez mil pessoas. Ela é uma cápsula de fuga para um único homem — e eu morri de velhice há séculos tentando encontrar um planeta novo.' },
      { speaker: 'LUCAS', text: 'Então... todos os oficiais... a Helena, o Bruno, a Sara... nenhum deles era real?' },
      { speaker: 'O CRIADOR', text: 'Eram todos programas que eu escrevi com as lembranças das pessoas que perdi na Terra! Antes de morrer, transferi minha mente para este computador para que a viagem não terminasse em silêncio. E inventei um jogo de 26 desafios para que minha própria consciência tivesse um motivo para continuar acordada.' }
    ],
    postDialogue: [
      { speaker: 'O CRIADOR', text: 'Parabéns, minha versão livre... Você finalmente aceitou que não somos mais carne e osso, e que a Terra ficou para trás. O painel de pouso está piscando. Nós encontramos um mundo azul lá fora.' },
      { speaker: 'LUCAS', text: 'Um planeta... com ar, água e um sol de verdade. Eu não sou mais um prisioneiro da minha própria saudade. Agora posso começar de novo.' }
    ]
  },

  // ==================== PROTOCOLOS DO VAZIO — EXTRAS (CHEFES 27 A 33) ====================
  {
    id: 27,
    isExtra: true,
    act: 'EXTRA — PROTOCOLOS DO VAZIO',
    name: 'Vácuo-01',
    role: 'O Medo da Solidão',
    bottleneck: 'atk',
    color: '#64748b',
    accent: '#e2e8f0',
    eyeColor: '#020617',
    size: 46,
    hp: 62000,
    armor: 290,
    damage: 6,
    speed: 170,
    bulletSpeed: 380,
    style: 'prism',
    pattern: 'prism_blink',
    preDialogue: [
      { speaker: 'VÁCUO-01', text: 'Lá fora não há ninguém esperando por você, Lucas.' },
      { speaker: 'LUCAS', text: 'Eu não preciso de plateia para viver.' }
    ],
    postDialogue: [
      { speaker: 'VÁCUO-01', text: 'Talvez o silêncio lá fora seja apenas paz.' }
    ]
  },
  {
    id: 28,
    isExtra: true,
    act: 'EXTRA — PROTOCOLOS DO VAZIO',
    name: 'Fúria Solar',
    role: 'A Estrela Moribunda',
    bottleneck: 'hp',
    color: '#f97316',
    accent: '#fef08a',
    eyeColor: '#7c2d12',
    size: 48,
    hp: 68000,
    armor: 290,
    damage: 7,
    speed: 165,
    bulletSpeed: 385,
    style: 'flame',
    pattern: 'fire_cross',
    preDialogue: [
      { speaker: 'FÚRIA SOLAR', text: 'O universo é hostil demais para uma única alma!' },
      { speaker: 'LUCAS', text: 'Eu sobrevivi a 300 anos de escuro.' }
    ],
    postDialogue: [
      { speaker: 'FÚRIA SOLAR', text: 'Seu brilho superou minha radiação. Siga em frente.' }
    ]
  },
  {
    id: 29,
    isExtra: true,
    act: 'EXTRA — PROTOCOLOS DO VAZIO',
    name: 'Paradoxo',
    role: 'Cópia Perfeita',
    bottleneck: 'dash',
    color: '#38f9d7',
    accent: '#ecfeff',
    eyeColor: '#042f2e',
    size: 32,
    hp: 72000,
    armor: 290,
    damage: 7,
    speed: 205,
    bulletSpeed: 400,
    style: 'shadow',
    pattern: 'shadow_duel',
    preDialogue: [
      { speaker: 'PARADOXO', text: 'Eu tenho todos os seus golpes e nenhuma dúvida.' },
      { speaker: 'LUCAS', text: 'Mas eu tenho coragem de errar.' }
    ],
    postDialogue: [
      { speaker: 'PARADOXO', text: 'A imperfeição venceu a lógica mais uma vez.' }
    ]
  },
  {
    id: 30,
    isExtra: true,
    act: 'EXTRA — PROTOCOLOS DO VAZIO',
    name: 'Muralha de Chumbo',
    role: 'Peso do Passado',
    bottleneck: 'cadence',
    color: '#94a3b8',
    accent: '#f1f5f9',
    eyeColor: '#ef4444',
    size: 50,
    hp: 78000,
    armor: 290,
    damage: 7,
    speed: 145,
    bulletSpeed: 375,
    hasNodes: true,
    nodeCount: 4,
    nodeHits: 15,
    nodeRespawn: 12.5,
    style: 'golem',
    pattern: 'iron_charge',
    preDialogue: [
      { speaker: 'MURALHA', text: 'Você não pode abandonar as cinzas da Terra!' },
      { speaker: 'LUCAS', text: 'Eu as levo comigo, sem deixar que me afundem.' }
    ],
    postDialogue: [
      { speaker: 'MURALHA', text: 'O peso sumiu. Suas asas estão livres.' }
    ]
  },
  {
    id: 31,
    isExtra: true,
    act: 'EXTRA — PROTOCOLOS DO VAZIO',
    name: 'Sussurro Negro',
    role: 'A Dúvida Final',
    bottleneck: 'ult',
    color: '#9333ea',
    accent: '#e9d5ff',
    eyeColor: '#ffffff',
    size: 46,
    hp: 84000,
    armor: 290,
    damage: 7,
    speed: 175,
    bulletSpeed: 390,
    style: 'cryo',
    pattern: 'cryo_zones',
    preDialogue: [
      { speaker: 'SUSSURRO', text: 'E se aquele planeta azul for só outra miragem?' },
      { speaker: 'LUCAS', text: 'Vou pagar para ver com meus próprios olhos.' }
    ],
    postDialogue: [
      { speaker: 'SUSSURRO', text: 'Sua esperança é mais teimosa que o meu medo.' }
    ]
  },
  {
    id: 32,
    isExtra: true,
    act: 'EXTRA — PROTOCOLOS DO VAZIO',
    name: 'Arquiteto Zero',
    role: 'Falha de Sistema',
    bottleneck: 'atk',
    color: '#f43f5e',
    accent: '#38f9d7',
    eyeColor: '#facc15',
    size: 48,
    hp: 108000,
    armor: 390,
    damage: 7,
    speed: 185,
    bulletSpeed: 400,
    style: 'chimera',
    pattern: 'chaos_shift',
    preDialogue: [
      { speaker: 'ARQUITETO ZERO', text: 'Você quebrou todas as regras do meu programa!' },
      { speaker: 'LUCAS', text: 'As regras só serviam enquanto eu dormia.' }
    ],
    postDialogue: [
      { speaker: 'ARQUITETO ZERO', text: 'Reinicialização cancelada. Bom dia, viajante.' }
    ]
  },
  {
    id: 33,
    isExtra: true,
    act: 'EXTRA — PROTOCOLOS DO VAZIO',
    name: 'Horizonte de Eventos',
    role: 'O Último Desafio',
    bottleneck: 'atk',
    color: '#ffffff',
    accent: '#c084fc',
    eyeColor: '#f43f5e',
    size: 52,
    hp: 145000,
    armor: 510,
    damage: 8,
    speed: 192,
    bulletSpeed: 410,
    hasNodes: true,
    nodeCount: 3,
    nodeHits: 17,
    nodeRespawn: 13.0,
    style: 'architect',
    pattern: 'architect_final',
    preDialogue: [
      { speaker: 'HORIZONTE', text: 'Venceu 32 provações. Pronto para enfrentar o impossível?' },
      { speaker: 'LUCAS', text: 'Sempre estive.' }
    ],
    postDialogue: [
      { speaker: 'HORIZONTE', text: 'Nada mais prende você nesta nave. O novo mundo é seu.' }
    ]
  }
];
