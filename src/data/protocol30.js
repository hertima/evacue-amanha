export const WEEKS = [
  { week: 1, theme: 'Fundação', subtitle: 'Criar a base do hábito', color: '#FACC15', icon: '🌱' },
  { week: 2, theme: 'Ativação', subtitle: 'Intensificar o estímulo', color: '#FF5A1F', icon: '🔥' },
  { week: 3, theme: 'Consolidação', subtitle: 'Tornar automático', color: '#22C55E', icon: '⚡' },
  { week: 4, theme: 'Autonomia', subtitle: 'Intestino no piloto automático', color: '#818CF8', icon: '🏆' },
]

const HOW = {
  aguaMorna: {
    title: 'Como fazer: Água morna',
    steps: [
      '1. Misture água quente + água fria até ficar morna (uns 40°C — não queima a boca)',
      '2. Beba devagar, em 2-3 minutos, não de uma vez',
      '3. Fique em pé ou sentado, não deitado',
      '4. Quantidade: 1 copo cheio (250-300ml)',
      '5. Não coma nada por pelo menos 15 minutos depois',
    ],
    why: 'A água morna dilata os vasos intestinais e estimula o reflexo gastrocólico em 15-30 minutos.',
  },
  caminhada: {
    title: 'Como fazer: Caminhada ativadora',
    steps: [
      '1. Saia logo ao acordar, antes do café',
      '2. Caminhe em ritmo moderado — não passeio, não corrida',
      '3. Mexa os braços naturalmente — isso ativa a peristalse',
      '4. Respire pelo nariz e solte pela boca',
      '5. Não use celular — foco no movimento',
    ],
    why: 'O movimento do caminhar comprime e libera o abdômen, literalmente empurrando o conteúdo intestinal.',
  },
  massagem: {
    title: 'Como fazer: Massagem abdominal',
    steps: [
      '1. Deite ou sente confortavelmente',
      '2. Use a palma da mão (não as pontas dos dedos)',
      '3. Comece no lado direito da barriga (perto do quadril)',
      '4. Suba até as costelas, depois vá para a esquerda, depois desça',
      '5. Faça círculos GRANDES no sentido horário por 3-5 minutos',
      '6. Pressão moderada — você deve sentir, não doer',
    ],
    why: 'Essa direção segue o caminho do intestino grosso. A pressão move o conteúdo para frente.',
  },
  agachamento: {
    title: 'Como fazer: Agachamento digestivo',
    steps: [
      '1. Fique de pé com os pés afastados na largura dos ombros',
      '2. Desça devagar como se fosse sentar em uma cadeira baixa',
      '3. Vá até onde aguentar — idealmente coxa paralela ao chão',
      '4. Se não conseguir, segure em uma parede ou cadeira para apoio',
      '5. Fique nessa posição por 1-2 minutos respirando fundo',
      '6. Suba devagar sem prender o ar',
    ],
    why: 'A posição de cócoras relaxa o músculo puborretal — o "freio" biológico do intestino.',
  },
  cafeAtivo: {
    title: 'Como fazer: Café ativador',
    steps: [
      '1. Tome ANTES do café da manhã — estômago vazio',
      '2. Café preto, sem açúcar, sem leite',
      '3. Temperatura quente (não morno, não frio)',
      '4. Dose normal: 1 xícara (100-150ml)',
      '5. Após tomar, aguarde 15-20 minutos sentado',
      '6. Vá ao banheiro nesse momento — o reflexo está no pico',
    ],
    why: 'Cafeína + estômago vazio = reflexo gastrocólico máximo. O leite e o açúcar diminuem esse efeito.',
  },
  posturaBanheiro: {
    title: 'Como fazer: Postura correta no vaso',
    steps: [
      '1. Coloque um banquinho (15-20cm) na frente do vaso',
      '2. Apoie os dois pés no banquinho — joelhos ficam acima do quadril',
      '3. Incline o tronco levemente para frente',
      '4. Apoie os cotovelos nos joelhos',
      '5. Relaxe completamente o abdômen — não force',
      '6. Respire fundo e solte o ar devagar',
    ],
    why: 'Pés elevados alinham o reto em ângulo reto — como agachar. O vaso ocidental cria um ângulo que dificulta a saída.',
  },
  azeite: {
    title: 'Como fazer: Azeite em jejum',
    steps: [
      '1. Use azeite extravirgem (de preferência acidez baixa)',
      '2. Dose: 1 colher de sopa (15ml)',
      '3. Tome puro, direto na colher, em jejum',
      '4. Não misture com nada — água, suco ou café',
      '5. Aguarde pelo menos 30 minutos antes de comer',
      '6. Faça isso 1x por dia — não exagere',
    ],
    why: 'O azeite estimula a produção de bile e lubrica o intestino. É um laxante natural reconhecido pela medicina.',
  },
  respiracao: {
    title: 'Como fazer: Respiração abdominal',
    steps: [
      '1. Sente ou deite confortavelmente',
      '2. Coloque uma mão no peito e outra na barriga',
      '3. Inspire pelo nariz — a barriga deve subir, não o peito',
      '4. Segure 2 segundos',
      '5. Solte devagar pela boca — barriga desce',
      '6. Repita por 5 minutos, 5-6 respirações por minuto',
    ],
    why: 'O diafragma é um músculo que "abraça" o intestino. Respirar fundo com a barriga massageia o cólon de dentro.',
  },
  ameixa: {
    title: 'Como fazer: Ameixa/kiwi em jejum',
    steps: [
      '1. Opção A: 3-4 ameixas secas — mastigue devagar',
      '2. Opção B: 1-2 kiwis — coma com a colher direto da casca',
      '3. Consuma em jejum, antes de qualquer outra coisa',
      '4. Beba 1 copo de água logo depois',
      '5. Aguarde 30-45 minutos — o efeito vem nesse tempo',
    ],
    why: 'Ameixa tem sorbitol (laxante natural). Kiwi tem actinidina (enzima digestiva). Ambos comprovados em estudos clínicos.',
  },
  aveia: {
    title: 'Como fazer: Aveia com linhaça',
    steps: [
      '1. Use aveia em flocos (não farinha, não instantânea)',
      '2. Misture 3-4 colheres de aveia + 1 colher de linhaça dourada moída',
      '3. Adicione água quente ou leite vegetal',
      '4. Espere 2-3 minutos para a aveia absorver o líquido',
      '5. Opcional: banana amassada por cima (mais fibra)',
      '6. Coma devagar, mastigando bem',
    ],
    why: 'A aveia forma um gel no intestino que hidrata as fezes. A linhaça adiciona ômega-3 anti-inflamatório.',
  },
  yoga: {
    title: 'Como fazer: Yoga digestivo',
    steps: [
      '1. Postura do gato-vaca: fique de 4 apoios, inspire arqueando as costas para baixo, expire arredondando para cima. 10x.',
      '2. Torção espinal: deite de costas, dobre o joelho direito e leve para o lado esquerdo. Braços abertos. 1 min cada lado.',
      '3. Postura do vento: deite, puxe os dois joelhos ao peito e segure por 1 minuto respirando.',
      '4. Faça tudo devagar, sem pressa',
    ],
    why: 'As torções comprimem e liberam o intestino como uma esponja, movendo o conteúdo e aliviando gases.',
  },
  mastigacao: {
    title: 'Como fazer: Mastigação consciente',
    steps: [
      '1. Antes de comer, olhe para o prato — não para o celular',
      '2. Coloque o garfo no prato entre cada garfada',
      '3. Mastigue cada bocado 20 vezes antes de engolir',
      '4. Sinta os sabores e texturas',
      '5. Pare de comer quando sentir 80% cheio — não 100%',
      '6. Sem água durante a refeição (dilui os sucos digestivos)',
    ],
    why: 'A digestão começa na boca. Cada mordida produz enzimas salivares que pré-digerem o alimento.',
  },
}

export const PROTOCOL_30 = [
  // SEMANA 1 — Fundação
  {
    day: 1, week: 1, focus: 'Hidratação base',
    steps: [
      { icon: '💧', title: 'Beba 1 copo de água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🥦', title: 'Inclua fibra no café da manhã', time: '08:00', how: { title: 'O que conta como fibra?', steps: ['Frutas: banana, mamão, maçã com casca', 'Aveia ou granola sem açúcar', 'Pão integral (não branquinho)', 'Tapioca com chia', 'Iogurte natural com fruta'], why: 'Fibra absorve água e aumenta o volume das fezes, facilitando a saída.' } },
      { icon: '💧', title: 'Beba 2L de água ao longo do dia', time: 'Dia todo', how: { title: 'Como beber 2L sem esquecer', steps: ['1 copo ao acordar (já feito)', '1 copo antes de cada refeição', '1 copo após cada refeição', '1 copo no meio da tarde', 'Use garrafa de 500ml — 4 garrafas = 2L'], why: 'Fezes ressecadas são a causa número 1 de constipação. A água amolece e facilita a passagem.' } },
    ],
    tip: 'A água morna é o gatilho mais simples do reflexo gastrocólico.',
  },
  {
    day: 2, week: 1, focus: 'Movimento matinal',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🚶', title: 'Caminhe 10 minutos antes do café', time: '07:10', how: HOW.caminhada },
      { icon: '🚽', title: 'Sente no vaso por 5 min após o café', time: '08:15', how: HOW.posturaBanheiro },
    ],
    tip: 'Caminhar estimula a peristalse — o movimento natural do intestino.',
  },
  {
    day: 3, week: 1, focus: 'Postura no banheiro',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🚶', title: 'Caminhe 10 minutos', time: '07:10', how: HOW.caminhada },
      { icon: '🦶', title: 'Use banquinho para elevar os pés no vaso', time: '08:15', how: HOW.posturaBanheiro },
      { icon: '😮‍💨', title: 'Respire fundo 5x antes de tentar', time: '08:20', how: HOW.respiracao },
    ],
    tip: 'Pés elevados a 15-20cm simulam posição de cócoras — a posição natural humana.',
  },
  {
    day: 4, week: 1, focus: 'Fibras no almoço',
    steps: [
      { icon: '💧', title: 'Água morna + caminhada 10 min', time: '07:00', how: HOW.aguaMorna },
      { icon: '🥗', title: 'Almoço: feijão ou lentilha obrigatório', time: '12:00', how: { title: 'Como montar o prato ideal', steps: ['Metade do prato: legumes e verduras coloridas', '1/4: proteína (frango, ovo, peixe)', '1/4: carboidrato integral (arroz integral, mandioca)', '+ 2 colheres de feijão ou lentilha', 'Sem fritura — cozido, assado ou grelhado'], why: 'Feijão tem fibra solúvel e insolúvel. As duas juntas formam o combo ideal para o intestino.' } },
      { icon: '🚽', title: 'Tente ir ao banheiro 20 min após almoço', time: '12:30', how: HOW.posturaBanheiro },
    ],
    tip: 'O reflexo gastrocólico é mais forte após refeições. Aproveite.',
  },
  {
    day: 5, week: 1, focus: 'Rotina noturna',
    steps: [
      { icon: '💧', title: 'Água morna + caminhada', time: '07:00', how: HOW.aguaMorna },
      { icon: '🌙', title: 'Jantar leve — evite fritura e carne vermelha', time: '19:00', how: { title: 'O que comer no jantar', steps: ['Sopa de legumes ou caldo de vegetais', 'Omelete com verduras', 'Peixe grelhado com legumes', 'Salada com atum', 'EVITE: churrasco, pizza, fast food, fritura'], why: 'Jantar pesado bloqueia o trabalho digestivo noturno. O intestino precisa de leveza para funcionar à noite.' } },
      { icon: '🍵', title: 'Chá de erva-doce ou camomila antes de dormir', time: '21:00', how: { title: 'Como preparar o chá', steps: ['1 colher de erva-doce ou 1 sachê de camomila', 'Água quente — não fervendo', 'Deixe em infusão por 5-7 minutos coberto', 'Beba sem açúcar (ou mel se precisar)', 'Tome sentado, devagar'], why: 'A erva-doce relaxa os espasmos intestinais. A camomila reduz a inflamação do cólon.' } },
    ],
    tip: 'O intestino trabalha à noite. Uma digestão leve potencializa isso.',
  },
  {
    day: 6, week: 1, focus: 'Massagem abdominal',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🔄', title: 'Massageie barriga em círculos horários por 3 min', time: '07:05', how: HOW.massagem },
      { icon: '🚶', title: 'Caminhe 10 minutos', time: '07:15', how: HOW.caminhada },
      { icon: '🚽', title: 'Tente o banheiro após café', time: '08:15', how: HOW.posturaBanheiro },
    ],
    tip: 'A massagem no sentido horário empurra o conteúdo intestinal na direção certa.',
  },
  {
    day: 7, week: 1, focus: 'Revisão da semana',
    steps: [
      { icon: '💧', title: 'Água morna + massagem + caminhada', time: '07:00', how: HOW.massagem },
      { icon: '🥑', title: 'Dia de comida limpa — sem ultraprocessados', time: 'Dia todo', how: { title: 'O que é ultraprocessado?', steps: ['❌ Biscoito recheado, salgadinho, macarrão instantâneo', '❌ Embutidos: mortadela, salame, nuggets', '❌ Refrigerante, suco de caixinha, achocolatado', '❌ Margarina, maionese industrializada', '✅ Substitua por: frutas, castanhas, ovos, arroz, feijão'], why: 'Ultraprocessados têm emulsificantes que destroem a camada mucosa do intestino.' } },
      { icon: '🚽', title: 'Tente o banheiro 2x hoje', time: 'Manhã e tarde', how: HOW.posturaBanheiro },
    ],
    tip: 'Você completou a semana 1. Seu intestino já sentiu a diferença.',
  },

  // SEMANA 2 — Ativação
  {
    day: 8, week: 2, focus: 'Café ativador',
    steps: [
      { icon: '💧', title: 'Água morna assim que acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '☕', title: 'Café preto forte — em jejum', time: '07:10', how: HOW.cafeAtivo },
      { icon: '🔄', title: 'Massagem abdominal antes de sentar no vaso', time: '07:28', how: HOW.massagem },
      { icon: '🚽', title: 'Vá ao banheiro 15-20 min depois do café', time: '07:30', how: HOW.posturaBanheiro },
    ],
    tip: 'Cafeína em jejum é um dos maiores estimulantes do reflexo gastrocólico.',
  },
  {
    day: 9, week: 2, focus: 'Agachamento ativo',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🧎', title: 'Agache em cócoras por 2 minutos', time: '07:05', how: HOW.agachamento },
      { icon: '🚶', title: 'Caminhe 15 minutos', time: '07:10', how: HOW.caminhada },
      { icon: '🚽', title: 'Tente o banheiro com pés elevados', time: '08:00', how: HOW.posturaBanheiro },
    ],
    tip: 'O agachamento profundo relaxa o músculo puborretal — o "freio" do intestino.',
  },
  {
    day: 10, week: 2, focus: 'Ameixa + kiwi',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🍇', title: 'Coma 3 ameixas secas ou 1 kiwi em jejum', time: '07:05', how: HOW.ameixa },
      { icon: '🚶', title: 'Caminhe 15 minutos', time: '07:30', how: HOW.caminhada },
      { icon: '🚽', title: 'Tente o banheiro após a caminhada', time: '07:50', how: HOW.posturaBanheiro },
    ],
    tip: 'Ameixa e kiwi têm sorbitol — laxante natural comprovado por estudos.',
  },
  {
    day: 11, week: 2, focus: 'Respiração abdominal',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🫁', title: 'Respire com barriga (não peito) por 5 minutos', time: '07:05', how: HOW.respiracao },
      { icon: '🚶', title: 'Caminhe 15 minutos', time: '07:15', how: HOW.caminhada },
      { icon: '🚽', title: 'No vaso: inspire fundo, solte devagar', time: '08:00', how: HOW.posturaBanheiro },
    ],
    tip: 'A respiração diafragmática massageia o cólon de dentro para fora.',
  },
  {
    day: 12, week: 2, focus: 'Eliminar bloqueadores',
    steps: [
      { icon: '💧', title: 'Água morna + café em jejum', time: '07:00', how: HOW.cafeAtivo },
      { icon: '🚫', title: 'Sem celular no banheiro hoje', time: '08:00', how: { title: 'Por que sem celular?', steps: ['Limite máximo: 10 minutos no vaso', 'Celular distrai e você fica mais tempo', 'Mais tempo no vaso = mais pressão nas veias', 'Isso piora hemorroidas e constipação', 'Entre, relaxe, saia — sem distração'], why: 'A posição sentada no vaso já não é ideal. Prolongar só aumenta os danos.' } },
      { icon: '⏱️', title: 'Máximo 10 min no vaso — sair se não sair', time: '08:00', how: { title: 'Técnica do "não forçar"', steps: ['Sente no vaso no horário certo', 'Relaxe os ombros e o abdômen', 'Respire fundo 3 vezes', 'Se não vier em 10 min, levante e tente depois', 'Não empurre com força — isso machuca'], why: 'Forçar sem vontade real cria espasmos e hemorridas. O intestino responde ao relaxamento, não à força.' } },
      { icon: '🚶', title: 'Caminhada de 20 minutos à tarde', time: '15:00', how: HOW.caminhada },
    ],
    tip: 'Ficar muito tempo no vaso aumenta a pressão retal e piora a constipação.',
  },
  {
    day: 13, week: 2, focus: 'Azeite em jejum',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🫒', title: '1 colher de azeite extravirgem em jejum', time: '07:05', how: HOW.azeite },
      { icon: '🚶', title: 'Caminhe 15 minutos', time: '07:15', how: HOW.caminhada },
      { icon: '🚽', title: 'Tente o banheiro após a caminhada', time: '07:35', how: HOW.posturaBanheiro },
    ],
    tip: 'Azeite lubrica o intestino e estimula a bile — poderoso laxante natural.',
  },
  {
    day: 14, week: 2, focus: 'Protocolo completo semana 2',
    steps: [
      { icon: '💧', title: 'Água morna + azeite em jejum', time: '07:00', how: HOW.azeite },
      { icon: '🔄', title: 'Massagem abdominal 5 min', time: '07:08', how: HOW.massagem },
      { icon: '🧎', title: 'Agachamento 2 min', time: '07:13', how: HOW.agachamento },
      { icon: '🚶', title: 'Caminhada 20 min', time: '07:15', how: HOW.caminhada },
      { icon: '🚽', title: 'Banheiro com pés elevados', time: '07:40', how: HOW.posturaBanheiro },
    ],
    tip: 'Semana 2 completa. Você tem uma rotina real agora.',
  },

  // SEMANA 3 — Consolidação
  {
    day: 15, week: 3, focus: 'Horário fixo',
    steps: [
      { icon: '⏰', title: 'Defina UM horário fixo para o banheiro', time: '07:00', how: { title: 'Como escolher seu horário fixo', steps: ['Escolha 1 horário que você possa cumprir TODO dia', 'Ideal: 20-30 min após acordar OU após o café', 'Anote o horário e respeite como um compromisso', 'Mesmo que não venha — fique 5-10 min no vaso', 'O corpo aprende pelo horário em 7-14 dias'], why: 'O intestino tem um "relógio interno". Horário consistente cria reflexo automático.' } },
      { icon: '💧', title: 'Água morna + rotina da semana 2', time: '07:00', how: HOW.aguaMorna },
    ],
    tip: 'O intestino aprende por horário. Consistência cria o reflexo automático.',
  },
  {
    day: 16, week: 3, focus: 'Aveia ativadora',
    steps: [
      { icon: '💧', title: 'Água morna + rotina matinal', time: '07:00', how: HOW.aguaMorna },
      { icon: '🥣', title: 'Aveia com linhaça no café da manhã', time: '07:45', how: HOW.aveia },
      { icon: '💧', title: 'Beba 300ml de água logo após a aveia', time: '08:00', how: { title: 'Por que água depois da aveia?', steps: ['A aveia absorve muita água para formar o gel', 'Sem água suficiente, a fibra pode constipAR', 'Beba 1 copo grande logo após comer', 'Continue bebendo normalmente ao longo do dia'], why: 'Fibra sem água é pior que nada. A água é o que transforma a fibra em aliada.' } },
      { icon: '🚽', title: 'Tente o banheiro no seu horário fixo', time: 'Horário fixo', how: HOW.posturaBanheiro },
    ],
    tip: 'Aveia + linhaça + água = bomba de fibras solúveis que forma gel no intestino.',
  },
  {
    day: 17, week: 3, focus: 'Reduzir estresse',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🧘', title: '5 minutos de respiração consciente ao acordar', time: '07:02', how: HOW.respiracao },
      { icon: '🚶', title: 'Caminhada sem fone — só movimento', time: '07:15', how: HOW.caminhada },
      { icon: '🚽', title: 'Banheiro relaxado, sem pressa', time: 'Horário fixo', how: HOW.posturaBanheiro },
    ],
    tip: 'O estresse é o maior inimigo do intestino. O nervo vago conecta cérebro e intestino.',
  },
  {
    day: 18, week: 3, focus: 'Frutas da manhã',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🍓', title: 'Coma só frutas até o meio-dia', time: '07:30', how: { title: 'Quais frutas escolher?', steps: ['Mamão formoso: 1 fatia média (melhor opção)', 'Maçã com casca: 1 unidade', 'Laranja: 2 unidades (mastigadas, não no suco)', 'Ameixa: 4-5 unidades', 'Evite: banana madura (constipa), caqui', 'Varie — não coma a mesma fruta todos os dias'], why: 'Frutas têm frutose + fibra + água juntos. Essa combinação acelera o trânsito intestinal naturalmente.' } },
      { icon: '🚶', title: 'Caminhada 20 min', time: '08:00', how: HOW.caminhada },
      { icon: '🚽', title: 'Horário fixo no banheiro', time: 'Horário fixo', how: HOW.posturaBanheiro },
    ],
    tip: 'Frutas pela manhã aceleram o trânsito — frutose e fibra trabalham juntos.',
  },
  {
    day: 19, week: 3, focus: 'Mastigação consciente',
    steps: [
      { icon: '💧', title: 'Água morna + rotina matinal', time: '07:00', how: HOW.aguaMorna },
      { icon: '🍽️', title: 'Mastigue cada garfada 20 vezes', time: 'Refeições', how: HOW.mastigacao },
      { icon: '🚫', title: 'Sem água durante as refeições', time: 'Refeições', how: { title: 'Por que não beber durante a refeição?', steps: ['A água dilui os sucos gástricos (ácido clorídrico)', 'Com menos ácido, a digestão fica incompleta', 'Alimento mal digerido fermenta no intestino', 'Fermentação = gases, inchaço, prisão de ventre', 'Beba água 30 min antes ou 1h depois'], why: 'Sucos digestivos em concentração correta são essenciais. Água na refeição atrapalha esse processo.' } },
      { icon: '🚽', title: 'Horário fixo', time: 'Horário fixo', how: HOW.posturaBanheiro },
    ],
    tip: 'A digestão começa na boca. Mastigar bem reduz trabalho do intestino.',
  },
  {
    day: 20, week: 3, focus: 'Probióticos naturais',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🥛', title: 'Iogurte natural ou kefir no café ou almoço', time: '08:00', how: { title: 'Como escolher o probiótico certo', steps: ['Iogurte NATURAL integral (sem sabor, sem açúcar)', 'Kefir líquido (vendido em mercados ou feito em casa)', 'Leia o rótulo: precisa ter "Lactobacillus" ou "Bifidobacterium"', 'Quantidade: 1 copo (150-200ml) por dia', 'Não aqueça — calor mata as bactérias vivas'], why: 'A microbiota é o exército de bactérias boas no intestino. Probióticos reforçam esse exército.' } },
      { icon: '🚶', title: 'Caminhada 20 min', time: '07:15', how: HOW.caminhada },
      { icon: '🚽', title: 'Horário fixo', time: 'Horário fixo', how: HOW.posturaBanheiro },
    ],
    tip: 'Probióticos reequilibram a microbiota — exército de bactérias boas no intestino.',
  },
  {
    day: 21, week: 3, focus: 'Teste sem lembrete',
    steps: [
      { icon: '📵', title: 'Vá ao banheiro SEM esperar o app', time: 'Horário fixo', how: { title: 'Você já sabe o que fazer', steps: ['Acorde e beba água morna automaticamente', 'Faça a caminhada sem precisar do app', 'Vá ao banheiro no seu horário fixo', 'Só abra o app para marcar "feito"', 'Observe: seu corpo já sabe a rotina?'], why: '21 dias é o mínimo para formar um hábito. Se chegou até aqui, seu intestino está aprendendo.' } },
      { icon: '💧', title: 'Água morna + rotina completa', time: '07:00', how: HOW.aguaMorna },
    ],
    tip: '21 dias é o mínimo para formar um hábito. Você está chegando lá.',
  },

  // SEMANA 4 — Autonomia
  {
    day: 22, week: 4, focus: 'Manutenção ativa',
    steps: [
      { icon: '💧', title: 'Água morna — agora é automático', time: '07:00', how: HOW.aguaMorna },
      { icon: '🚶', title: 'Caminhada 25 min', time: '07:10', how: HOW.caminhada },
      { icon: '🥗', title: 'Prato colorido (mínimo 3 cores)', time: '12:00', how: { title: 'Regra do prato colorido', steps: ['🟢 Verde: brócolis, espinafre, couve, ervilha', '🟠 Laranja/vermelho: cenoura, tomate, pimentão', '🟡 Amarelo: abóbora, milho, banana', '⬜ Branco: cebola, alho, cogumelo', 'Quanto mais cor, mais fibra e nutrientes'], why: 'Cada cor representa um fitonutriente diferente. Variedade = microbiota mais rica e saudável.' } },
      { icon: '🚽', title: 'Horário fixo — sem forçar', time: 'Horário fixo', how: HOW.posturaBanheiro },
    ],
    tip: 'Você chegou na semana 4. O hábito está formado — agora é manter.',
  },
  {
    day: 23, week: 4, focus: 'Desafio sem açúcar',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🚫', title: 'Zero açúcar refinado hoje', time: 'Dia todo', how: { title: 'Como evitar o açúcar escondido', steps: ['❌ Refrigerante, suco industrializado, achocolatado', '❌ Biscoito, bolo, pão branco', '❌ Iogurte com sabor, cereal matinal', '✅ Adoce com: mel (pouco), fruta, banana amassada', '✅ Leia rótulos: "sacarose", "xarope de milho" = açúcar'], why: 'Açúcar alimenta bactérias ruins (Candida) que produzem toxinas que paralisam o intestino.' } },
      { icon: '🍌', title: 'Fruta como sobremesa', time: 'Pós refeições', how: { title: 'Melhor fruta pós-refeição', steps: ['Mamão: contém papaína (enzima digestiva)', 'Abacaxi: contém bromelina (digere proteína)', 'Maçã: a pectina ajuda a limpar o intestino', 'Pera: fibra insolúvel = mais volume nas fezes', 'Evite: manga e uva (muito açúcar natural)'], why: 'Frutas após refeição fornecem enzimas que completam a digestão iniciada no estômago.' } },
      { icon: '🚽', title: 'Horário fixo', time: 'Horário fixo', how: HOW.posturaBanheiro },
    ],
    tip: 'Açúcar alimenta bactérias ruins que inflamam e paralisam o intestino.',
  },
  {
    day: 24, week: 4, focus: 'Hidratação máxima',
    steps: [
      { icon: '💧', title: 'Beba 3L de água hoje (desafio)', time: 'Dia todo', how: { title: 'Estratégia para beber 3L', steps: ['500ml ao acordar (2 copos grandes)', '500ml antes do almoço', '500ml após almoço', '500ml durante a tarde', '500ml após o jantar', '500ml antes de dormir (se aguentar)', 'Use garrafa marcada para controlar'], why: 'Você já está no padrão de 2L. 3L é um desafio para descobrir o impacto extra na sua evacuação.' } },
      { icon: '🚶', title: 'Caminhada 25 min', time: '07:10', how: HOW.caminhada },
      { icon: '🍵', title: 'Chá de sene à noite (última vez neste ciclo)', time: '21:00', how: { title: 'Como preparar chá de sene', steps: ['1 sachê ou 1 colher de chá de folhas secas', 'Água quente — não fervendo', 'Infusão por 5 minutos coberto', 'Beba antes de dormir', 'ATENÇÃO: não use mais de 2x por semana'], why: 'Sene é um estimulante intestinal natural. Usado com moderação, não vicia.' } },
    ],
    tip: 'Você já não precisa de suporte externo. Água e movimento bastam.',
  },
  {
    day: 25, week: 4, focus: 'Yoga digestivo',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🧘', title: 'Yoga digestivo matinal (8 minutos)', time: '07:05', how: HOW.yoga },
      { icon: '🚽', title: 'Horário fixo', time: 'Horário fixo', how: HOW.posturaBanheiro },
    ],
    tip: 'Movimentos de torção massageiam o cólon profundamente.',
  },
  {
    day: 26, week: 4, focus: 'Dieta anti-inflamatória',
    steps: [
      { icon: '💧', title: 'Água morna ao acordar', time: '07:00', how: HOW.aguaMorna },
      { icon: '🥑', title: 'Inclua gordura boa nas refeições', time: 'Refeições', how: { title: 'Gorduras boas para o intestino', steps: ['Abacate: 1/4 por refeição', 'Azeite extravirgem: 1-2 colheres no prato', 'Castanhas: punhado pequeno como lanche', 'Sardinha ou atum: 2-3x por semana', 'Ovo inteiro: 1-2 por dia'], why: 'Gorduras boas reduzem inflamação intestinal e lubrificam o trânsito.' } },
      { icon: '🚫', title: 'Sem fritura, embutidos ou fast food', time: 'Dia todo', how: { title: 'O que trocar o fast food por?', steps: ['Hambúrguer → frango grelhado com salada', 'Pizza → omelete com legumes', 'Batata frita → mandioca assada', 'Refrigerante → água com limão ou chá gelado', 'Salgadinho → castanhas ou fruta'], why: 'Gordura trans e sódio excessivo do fast food desidratam e inflamam o cólon.' } },
      { icon: '🚽', title: 'Horário fixo', time: 'Horário fixo', how: HOW.posturaBanheiro },
    ],
    tip: 'Inflamação crônica é causa oculta de constipação.',
  },
  {
    day: 27, week: 4, focus: 'Mapeie seus gatilhos',
    steps: [
      { icon: '💧', title: 'Rotina matinal completa', time: '07:00', how: HOW.aguaMorna },
      { icon: '📝', title: 'Anote o que comeu nos dias em que travou', time: 'Ao longo do dia', how: { title: 'Como identificar seus gatilhos', steps: ['Pense nos 2-3 piores dias do mês passado', 'O que você comeu no dia anterior a cada um?', 'Gatilhos comuns: queijo, carne vermelha, farinha branca', 'Gatilhos emocionais: estresse, ansiedade, viagem', 'Escreva em papel — a memória falha'], why: 'Constipação tem causas individuais. Conhecer as suas é o próximo nível de controle.' } },
      { icon: '🚽', title: 'Horário fixo', time: 'Horário fixo', how: HOW.posturaBanheiro },
    ],
    tip: 'Cada pessoa tem gatilhos próprios. Conhecer os seus é o próximo nível.',
  },
  {
    day: 28, week: 4, focus: 'Teste de autonomia',
    steps: [
      { icon: '📵', title: 'Faça toda rotina SEM abrir o app', time: '07:00', how: { title: 'Checklist mental (sem app)', steps: ['✅ Acordei → água morna', '✅ Água morna → movimento (caminhada ou yoga)', '✅ Movimento → café ou fruta', '✅ Café → tentar banheiro no horário fixo', '✅ Feito → abro o app só para marcar'], why: 'Se você consegue fazer sem o app, o hábito está formado. O app vira só um registro, não uma muleta.' } },
      { icon: '✅', title: 'Só abra o app para marcar o check-in', time: 'Ao final', how: { title: 'Você já sabe tudo', steps: ['Água morna ativa o reflexo', 'Movimento empurra o conteúdo', 'Postura correta facilita a saída', 'Horário fixo cria automatismo', 'Você não precisa mais de lembretes'], why: 'A autonomia é o objetivo final. Você vai se lembrar porque o corpo vai pedir.' } },
    ],
    tip: 'Se você chegou até aqui, o hábito já é seu. O app foi só o pontapé.',
  },
  {
    day: 29, week: 4, focus: 'Compartilhe o resultado',
    steps: [
      { icon: '💧', title: 'Rotina matinal completa', time: '07:00', how: HOW.aguaMorna },
      { icon: '🚽', title: 'Horário fixo — já é automático', time: 'Horário fixo', how: HOW.posturaBanheiro },
      { icon: '💬', title: 'Conte para alguém que isso funcionou', time: 'Qualquer hora', how: { title: 'Por que compartilhar importa?', steps: ['Falar sobre o resultado reforça o comprometimento', 'Você pode ajudar alguém com o mesmo problema', 'Compartilhe: WhatsApp, família, amigo próximo', 'Diga: "Mudei minha rotina matinal e funcionou"', 'Sem precisar detalhar o que foi — só o resultado'], why: 'Estudos mostram que compartilhar resultados aumenta em 65% a manutenção do hábito a longo prazo.' } },
    ],
    tip: 'Compartilhar resultados reforça o comprometimento. Ciência comprova.',
  },
  {
    day: 30, week: 4, focus: 'Dia 30 — Missão cumprida',
    steps: [
      { icon: '🏆', title: 'Rotina completa autônoma', time: '07:00', how: { title: 'Sua rotina definitiva', steps: ['Água morna ao acordar (sempre)', '10-25 min de movimento matinal', 'Café ou fruta em jejum', 'Banheiro no horário fixo com pés elevados', 'Fibra em todas as refeições', '2L de água por dia'], why: '30 dias de consistência reprogramam o sistema nervoso entérico — o "segundo cérebro" no intestino.' } },
      { icon: '📊', title: 'Avalie: score alto? Evacuando regularmente?', time: 'Ao acordar', how: { title: 'O que é um intestino saudável?', steps: ['Evacuação 1-3x por dia OU 3x por semana mínimo', 'Fezes macias, sem esforço', 'Sem dor ou desconforto', 'Sem sensação de evacuação incompleta', 'Se ainda não chegou: repita as semanas 1 e 2'], why: 'Esses são os parâmetros clínicos de um trânsito intestinal saudável.' } },
      { icon: '🎯', title: 'Defina sua meta dos próximos 30 dias', time: 'Ao final', how: { title: 'Opções para continuar', steps: ['Opção 1: Manter a rotina atual — já funciona', 'Opção 2: Reiniciar o protocolo para consolidar mais', 'Opção 3: Adicionar atividade física regular (academia, corrida)', 'Opção 4: Consultar um nutricionista para personalizar mais', 'Você tem a base — agora evolua no seu ritmo'], why: '30 dias é o começo. A saúde intestinal é uma prática de vida, não um protocolo finito.' } },
    ],
    tip: '30 dias. Hábito formado. Intestino programado. Você venceu a constipação.',
  },
]
