export const PROTOCOL = {
  day1: [
    { id: 1, time: '07:00', icon: '💧', title: 'Beba água morna agora', desc: '1 copo (250ml) assim que acordar', duration: 2 },
    { id: 2, time: '07:10', icon: '🚶', title: 'Caminhe 5 minutos', desc: 'Ativa o intestino pelo movimento', duration: 5 },
    { id: 3, time: '07:30', icon: '☕', title: 'Tome café ou chá quente', desc: 'Estimula o reflexo gastrocólico', duration: 5 },
    { id: 4, time: '08:00', icon: '🍌', title: 'Coma algo com fibra', desc: 'Banana, mamão, aveia ou laranja', duration: 10 },
    { id: 5, time: '08:15', icon: '🚽', title: 'Sente no vaso por 5 min', desc: 'Sem forçar. Só relaxe e respire', duration: 5 },
    { id: 6, time: '12:00', icon: '💧', title: 'Beba mais 2 copos d\'água', desc: 'Hidratação é essencial pro processo', duration: 2 },
    { id: 7, time: '14:00', icon: '🔄', title: 'Massageie a barriga', desc: 'Círculos no sentido horário por 3 min', duration: 3 },
    { id: 8, time: '18:00', icon: '🥗', title: 'Jantar leve com fibras', desc: 'Verduras, frutas, evite fritura', duration: 15 },
    { id: 9, time: '20:00', icon: '🧘', title: 'Agache por 1 minuto', desc: 'Posição de cócoras relaxa o reto', duration: 1 },
    { id: 10, time: '21:00', icon: '💊', title: 'Beba chá de sene ou erva-doce', desc: 'Auxilia o trânsito noturno', duration: 5 },
  ],
  day2: [
    { id: 11, time: '07:00', icon: '💧', title: 'Água morna — agora!', desc: 'Mais quente que ontem. 300ml', duration: 2 },
    { id: 12, time: '07:15', icon: '🚶', title: 'Caminhe 10 minutos', desc: 'Mais intenso. O intestino está pronto', duration: 10 },
    { id: 13, time: '07:30', icon: '☕', title: 'Café forte em jejum', desc: 'Máximo estímulo gastrocólico', duration: 5 },
    { id: 14, time: '08:00', icon: '🍎', title: 'Fruta de fibra alta', desc: 'Mamão, ameixa ou kiwi — escolha 1', duration: 10 },
    { id: 15, time: '08:20', icon: '🚽', title: 'Vá ao banheiro AGORA', desc: 'Sente, relaxe o abdômen, respire fundo', duration: 10 },
    { id: 16, time: '10:00', icon: '🔄', title: 'Massagem abdominal intensa', desc: '5 minutos em círculos firmes', duration: 5 },
    { id: 17, time: '12:00', icon: '🥣', title: 'Almoço rico em fibras', desc: 'Feijão, lentilha, vegetais', duration: 20 },
    { id: 18, time: '14:00', icon: '🚽', title: 'Tente novamente', desc: 'Posição ideal: pés elevados 15cm', duration: 10 },
  ],
}

export const ALL_ACTIONS = [...PROTOCOL.day1, ...PROTOCOL.day2]
