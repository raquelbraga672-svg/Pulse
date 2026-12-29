import {
  AvatarCategory,
  FitnessLevel,
  FriendActivity,
  GoalItem,
  LeaderboardEntry,
  MoodKey,
  PulseState,
  WorkoutHistoryItem,
  WorkoutPlan,
} from '../types/pulse';

export const HERO_IMAGE_URL = import.meta.env.BASE_URL + 'src/assets/images/workout_running_hero_1797884507220.jpg';
export const CAMILA_AVATAR_URL = import.meta.env.BASE_URL + 'src/assets/images/avatar_camila_1797884506613.jpg';
export const LUCAS_AVATAR_URL = import.meta.env.BASE_URL + 'src/assets/images/avatar_lucas_1797884507717.jpg';
export const MARIANA_AVATAR_URL = import.meta.env.BASE_URL + 'src/assets/images/avatar_mariana_1797884507858.jpg';

export interface AvatarOption {
  id: string;
  icon: string;
  label: string;
  ringColor?: string;
}

export const AVATAR_OPTIONS: Record<AvatarCategory, AvatarOption[]> = {
  Rosto: [
    { id: 'foco', icon: 'sentiment_satisfied', label: 'Foco' },
    { id: 'sorrindo', icon: 'mood', label: 'Sorrindo' },
    { id: 'intenso', icon: 'bolt', label: 'Intenso' },
    { id: 'sereno', icon: 'auto_awesome', label: 'Sereno' },
  ],
  Cabelo: [
    { id: 'coque', icon: 'face_3', label: 'Coque' },
    { id: 'solto', icon: 'face_4', label: 'Solto' },
    { id: 'tranca', icon: 'spa', label: 'Trança' },
    { id: 'curto', icon: 'face_6', label: 'Curto' },
  ],
  Roupa: [
    { id: 'neon', icon: 'bolt', label: 'Neon', ringColor: '#C6FF3D' },
    { id: 'grafite', icon: 'checkroom', label: 'Grafite', ringColor: '#ABABAF' },
    { id: 'coral', icon: 'local_fire_department', label: 'Coral', ringColor: '#FF6B57' },
    { id: 'preto', icon: 'dark_mode', label: 'Preto', ringColor: '#5E5E62' },
  ],
};

export const FITNESS_LEVELS: { value: FitnessLevel; label: string; icon: string }[] = [
  { value: 'Iniciante', label: 'Iniciante', icon: 'directions_walk' },
  { value: 'Intermediário', label: 'Intermediário', icon: 'directions_run' },
  { value: 'Avançado', label: 'Avançado', icon: 'sprint' },
];

export const SPORTS_OPTIONS = [
  'Corrida',
  'Musculação',
  'Calistenia',
  'Ciclismo',
  'Yoga & Mobilidade',
];

export const INITIAL_GOALS: GoalItem[] = [
  {
    id: 'goal-5k',
    title: 'Correr 5 km sem parar',
    subtitle: 'Plano progressivo de resistência',
    icon: 'timer',
    selected: true,
    progress: 82,
    detail: 'Melhor marca atual: 26:42 min',
    accent: 'primary',
  },
  {
    id: 'goal-pullup',
    title: 'Fazer a primeira barra fixa',
    subtitle: 'Força de costas e pegada',
    icon: 'fitness_center',
    selected: false,
    progress: 60,
    detail: 'Fase 3: negativas controladas',
    accent: 'secondary',
  },
];

export const MOOD_OPTIONS: {
  key: MoodKey;
  emoji: string;
  shortLabel: string;
  spokenHint: string;
}[] = [
  { key: 'Cansada', emoji: '😴', shortLabel: 'Cansada', spokenHint: 'Hoje estou bem cansada' },
  { key: 'Sem ânimo', emoji: '😕', shortLabel: 'Desanim.', spokenHint: 'Estou meio sem ânimo' },
  { key: 'Normal', emoji: '😐', shortLabel: 'Normal', spokenHint: 'Me sinto normal hoje' },
  { key: 'Animada', emoji: '😊', shortLabel: 'Animada', spokenHint: 'Estou animada para treinar!' },
  { key: 'Energia total', emoji: '⚡', shortLabel: 'Com gás', spokenHint: 'Com energia total hoje!' },
];

export const MOOD_WORKOUTS: Record<MoodKey, WorkoutPlan> = {
  Cansada: {
    mood: 'Cansada',
    title: 'Caminhada leve & mobilidade',
    tag: 'Recuperação Ativa • Zona 1',
    durationLabel: '22 min',
    durationMinutes: 22,
    distanceKm: 2.4,
    distanceLabel: '2,4',
    pace: '8:30',
    bpm: '112',
    coachTip: 'Priorize respiração nasal e passos soltos. Hoje é dia de recuperar sem perder a constância.',
    intervals: [
      {
        id: 'w-c-1',
        label: 'Respiração e soltura',
        durationSec: 240,
        paceTarget: '9:15',
        bpmRange: '98–108',
        zone: 'Zona 1',
        instruction: 'Solte ombros e pescoço enquanto inicia a caminhada leve.',
      },
      {
        id: 'w-c-2',
        label: 'Caminhada constante',
        durationSec: 720,
        paceTarget: '8:20',
        bpmRange: '108–118',
        zone: 'Zona 1',
        instruction: 'Mantenha cadência confortável e foco no apoio suave dos pés.',
      },
      {
        id: 'w-c-3',
        label: 'Mobilidade final',
        durationSec: 360,
        paceTarget: 'Livre',
        bpmRange: '95–105',
        zone: 'Zona 1',
        instruction: 'Finalize com alongamento de panturrilha, quadril e torácica.',
      },
    ],
  },
  'Sem ânimo': {
    mood: 'Sem ânimo',
    title: 'Trote leve de ativação',
    tag: 'Ativação • Zona 2',
    durationLabel: '25 min',
    durationMinutes: 25,
    distanceKm: 3.5,
    distanceLabel: '3,5',
    pace: '6:20',
    bpm: '132',
    coachTip: 'Combine os primeiros 5 minutos com uma música que você ama. Só começar já vence 80% do dia.',
    intervals: [
      {
        id: 'w-s-1',
        label: 'Caminhada acelerada',
        durationSec: 300,
        paceTarget: '7:40',
        bpmRange: '112–124',
        zone: 'Zona 1',
        instruction: 'Desperte a circulação gradualmente, sem pressa.',
      },
      {
        id: 'w-s-2',
        label: 'Trote contínuo leve',
        durationSec: 900,
        paceTarget: '6:20',
        bpmRange: '128–138',
        zone: 'Zona 2',
        instruction: 'Ritmo conversável. Se conseguir falar frases curtas, está perfeito.',
      },
      {
        id: 'w-s-3',
        label: 'Desaquecimento',
        durationSec: 300,
        paceTarget: '8:00',
        bpmRange: '105–118',
        zone: 'Zona 1',
        instruction: 'Reduza o passo até normalizar os batimentos.',
      },
    ],
  },
  Normal: {
    mood: 'Normal',
    title: 'Corrida contínua 4 km',
    tag: 'Base Aeróbica • Zona 2-3',
    durationLabel: '28 min',
    durationMinutes: 28,
    distanceKm: 4.0,
    distanceLabel: '4,0',
    pace: '5:45',
    bpm: '146',
    coachTip: 'Mantenha o tronco firme e braços relaxados a 90°. Excelente dia para consolidar resistência.',
    intervals: [
      {
        id: 'w-n-1',
        label: 'Aquecimento progressivo',
        durationSec: 360,
        paceTarget: '6:30',
        bpmRange: '124–136',
        zone: 'Zona 2',
        instruction: 'Comece controlado para preparar tendões e articulações.',
      },
      {
        id: 'w-n-2',
        label: 'Ritmo aeróbico estável',
        durationSec: 1080,
        paceTarget: '5:45',
        bpmRange: '142–150',
        zone: 'Zona 3',
        instruction: 'Cadência constante, passos curtos e silenciosos.',
      },
      {
        id: 'w-n-3',
        label: 'Volta à calma',
        durationSec: 240,
        paceTarget: '7:10',
        bpmRange: '115–128',
        zone: 'Zona 1',
        instruction: 'Desacelere suavemente e hidrate-se em seguida.',
      },
    ],
  },
  Animada: {
    mood: 'Animada',
    title: 'Tiros progressivos 5 km',
    tag: 'Corrida Intervalada • Zona 3-4',
    durationLabel: '34 min',
    durationMinutes: 34,
    distanceKm: 5.0,
    distanceLabel: '5,0',
    pace: '5:18',
    bpm: '158',
    coachTip: 'Aproveite a boa disposição! Foque em acelerar nos últimos 200 m de cada tiro mantendo a postura.',
    intervals: [
      {
        id: 'w-a-1',
        label: 'Aquecimento leve',
        durationSec: 420,
        paceTarget: '6:15',
        bpmRange: '126–138',
        zone: 'Zona 2',
        instruction: 'Ative pernas e quadril com trote solto antes dos tiros.',
      },
      {
        id: 'w-a-2',
        label: 'Bloco 1 — Tiro 1 km',
        durationSec: 300,
        paceTarget: '5:05',
        bpmRange: '158–168',
        zone: 'Zona 4',
        instruction: 'Impulsão firme e olhar no horizonte.',
      },
      {
        id: 'w-a-3',
        label: 'Recuperação ativa',
        durationSec: 150,
        paceTarget: '6:40',
        bpmRange: '134–144',
        zone: 'Zona 2',
        instruction: 'Solte os braços e recupere o fôlego trotando bem leve.',
      },
      {
        id: 'w-a-4',
        label: 'Bloco 2 — Tiro 1,2 km',
        durationSec: 360,
        paceTarget: '4:58',
        bpmRange: '162–172',
        zone: 'Zona 4',
        instruction: 'Mantenha ritmo forte mas sustentável até o final.',
      },
      {
        id: 'w-a-5',
        label: 'Trote progressivo final',
        durationSec: 510,
        paceTarget: '5:25',
        bpmRange: '152–160',
        zone: 'Zona 3',
        instruction: 'Feche com constância para consolidar sua marca de 5 km.',
      },
      {
        id: 'w-a-6',
        label: 'Desaquecimento',
        durationSec: 300,
        paceTarget: '7:30',
        bpmRange: '112–126',
        zone: 'Zona 1',
        instruction: 'Excelente trabalho! Caminhe e respire fundo.',
      },
    ],
  },
  'Energia total': {
    mood: 'Energia total',
    title: 'HIIT + Ritmo forte 6 km',
    tag: 'Alta Performance • Zona 4-5',
    durationLabel: '38 min',
    durationMinutes: 38,
    distanceKm: 6.0,
    distanceLabel: '6,0',
    pace: '4:52',
    bpm: '170',
    coachTip: 'Energia no máximo! Controle o início do primeiro bloco para sobrar fôlego no sprint final.',
    intervals: [
      {
        id: 'w-e-1',
        label: 'Aquecimento técnico',
        durationSec: 420,
        paceTarget: '6:00',
        bpmRange: '130–142',
        zone: 'Zona 2',
        instruction: 'Inclua 2 acelerações curtas de 20 s no final do aquecimento.',
      },
      {
        id: 'w-e-2',
        label: 'Fartlek forte 15 min',
        durationSec: 900,
        paceTarget: '4:48',
        bpmRange: '166–176',
        zone: 'Zona 4-5',
        instruction: 'Alterne 2 min em pace forte com 1 min controlado.',
      },
      {
        id: 'w-e-3',
        label: 'Fechamento de ritmo',
        durationSec: 660,
        paceTarget: '4:55',
        bpmRange: '162–172',
        zone: 'Zona 4',
        instruction: 'Mantenha cadência alta e relaxe a mandíbula.',
      },
      {
        id: 'w-e-4',
        label: 'Volta à calma',
        durationSec: 300,
        paceTarget: '7:20',
        bpmRange: '118–132',
        zone: 'Zona 1',
        instruction: 'Reduza devagar e comemore o ritmo de hoje.',
      },
    ],
  },
};

export const WEEKLY_SCHEDULE = [
  { day: 'Seg', label: 'Tiros 5 km', status: 'Hoje', done: false, active: true },
  { day: 'Ter', label: 'Calistenia & Core', status: '25 min', done: false, active: false },
  { day: 'Qua', label: 'Trote leve 4 km', status: 'Feito', done: true, active: false },
  { day: 'Qui', label: 'Mobilidade', status: '20 min', done: false, active: false },
  { day: 'Sex', label: 'Força superiores', status: '35 min', done: false, active: false },
  { day: 'Sáb', label: 'Longão 7 km', status: 'Feito', done: true, active: false },
  { day: 'Dom', label: 'Descanso ativo', status: 'Livre', done: false, active: false },
];

export const INITIAL_HISTORY: WorkoutHistoryItem[] = [
  {
    id: 'h-1',
    title: 'Corrida contínua 4,5 km',
    dateLabel: 'Sábado, 19 dez',
    durationLabel: '26 min',
    distanceKm: 4.5,
    pace: '5:38',
    mood: 'Animada',
  },
  {
    id: 'h-2',
    title: 'Calistenia + Negativas barra',
    dateLabel: 'Quinta, 17 dez',
    durationLabel: '32 min',
    distanceKm: 0,
    pace: 'Força',
    mood: 'Normal',
  },
  {
    id: 'h-3',
    title: 'Tiros curtos 3,8 km',
    dateLabel: 'Terça, 15 dez',
    durationLabel: '24 min',
    distanceKm: 3.8,
    pace: '5:12',
    mood: 'Energia total',
  },
];

export const INITIAL_FRIENDS_FEED: FriendActivity[] = [
  {
    id: 'f-1',
    name: 'Mariana Costa',
    avatar: MARIANA_AVATAR_URL,
    activity: 'Concluiu Tiros progressivos 5 km',
    metrics: '5,0 km · 25:48 · pace 5:10',
    timeAgo: 'há 24 min',
    cheers: 9,
    cheered: false,
    accent: 'primary',
  },
  {
    id: 'f-2',
    name: 'Lucas Mendes',
    avatar: LUCAS_AVATAR_URL,
    activity: 'Completou Calistenia + Mobilidade',
    metrics: '36 min · 142 bpm médio',
    timeAgo: 'há 2 h',
    cheers: 6,
    cheered: true,
    accent: 'secondary',
  },
];

export function buildLeaderboard(userName: string, userKm: number, userStreak: number): LeaderboardEntry[] {
  return [
    { id: 'lb-mariana', name: 'Mariana Costa', avatar: MARIANA_AVATAR_URL, kmWeek: 22.8, streak: 11 },
    { id: 'lb-user', name: userName, avatar: CAMILA_AVATAR_URL, kmWeek: userKm, streak: userStreak, isCurrentUser: true },
    { id: 'lb-lucas', name: 'Lucas Mendes', avatar: LUCAS_AVATAR_URL, kmWeek: 15.2, streak: 5 },
  ].sort((a, b) => b.kmWeek - a.kmWeek);
}

export const INITIAL_STATE: PulseState = {
  screen: 'welcome',
  activeTab: 'inicio',
  selectedMood: 'Animada',
  user: {
    name: 'Camila',
    email: 'camila@exemplo.com.br',
    avatar: {
      rosto: 'Foco',
      cabelo: 'Coque',
      roupa: 'Neon',
    },
    level: 'Intermediário',
    sports: ['Corrida', 'Calistenia'],
    goals: INITIAL_GOALS,
    streakDays: 7,
    weeklyKm: 18.4,
    weeklyWorkouts: 4,
    audioCuesEnabled: true,
  },
  workoutRunning: false,
  workoutElapsedSec: 0,
  history: INITIAL_HISTORY,
  coachMessages: [
    {
      id: 'm-welcome',
      sender: 'coach',
      text: 'Oi, Camila! Vi que sua sequência está em 7 dias. Hoje preparei Tiros progressivos 5 km — mas posso adaptar na hora se você me contar como dormiu ou está se sentindo.',
      time: 'Agora',
    },
  ],
  friendsFeed: INITIAL_FRIENDS_FEED,
};

export function generateCoachReply(
  input: string,
  userName: string,
  level: FitnessLevel
): { text: string; suggestedMood?: MoodKey } {
  const lower = input.toLowerCase();

  if (lower.includes('cansad') || lower.includes('sono') || lower.includes('exaust') || lower.includes('pesad')) {
    return {
      text: `Entendido, ${userName}. Quando o corpo pede descanso, forçar não compensa. Ajustei seu treino de hoje para Caminhada leve & mobilidade (22 min, Zona 1) para manter sua sequência sem desgaste.`,
      suggestedMood: 'Cansada',
    };
  }

  if (lower.includes('desanim') || lower.includes('pregui') || lower.includes('sem ânimo') || lower.includes('sem animo')) {
    return {
      text: `Dias assim fazem parte, ${userName}. Vamos combinar só 25 min de Trote leve de ativação? Já atualizei seu treino de hoje para um ritmo confortável na Zona 2.`,
      suggestedMood: 'Sem ânimo',
    };
  }

  if (lower.includes('gás') || lower.includes('gas') || lower.includes('energia') || lower.includes('forte') || lower.includes('rápid') || lower.includes('rapid')) {
    return {
      text: `Boa! Vamos aproveitar essa energia. Como seu nível é ${level}, subi o treino de hoje para HIIT + Ritmo forte 6 km com pace alvo de 4:52/km. Controle o primeiro bloco!`,
      suggestedMood: 'Energia total',
    };
  }

  if (lower.includes('barra') || lower.includes('calistenia') || lower.includes('força') || lower.includes('forca')) {
    return {
      text: 'Para acelerar sua primeira barra fixa, foque em 3 séries de 4 negativas controladas descendo em 5 segundos, mais 30 s de dead hang ao final da corrida.',
    };
  }

  if (lower.includes('recupera') || lower.includes('dor') || lower.includes('alonga')) {
    return {
      text: 'Capriche em 500 ml de água com eletrólitos nos próximos 30 min e faça 2 séries de mobilidade de tornozelo e quadril. Se houver dor articular aguda, troque por caminhada leve.',
    };
  }

  if (lower.includes('5 km') || lower.includes('5k') || lower.includes('meta') || lower.includes('tempo')) {
    return {
      text: 'Você está muito perto de quebrar 26 min nos 5 km (melhor marca 26:42)! Hoje os tiros progressivos vão trabalhar exatamente a transição para o pace abaixo de 5:10/km.',
      suggestedMood: 'Animada',
    };
  }

  return {
    text: `Perfeito, ${userName}! Mantive o foco no seu nível ${level}. Se quiser, diga como está sua energia hoje (ex.: "estou cansada" ou "estou com energia total") que eu recalculo seu treino em segundos.`,
    suggestedMood: 'Normal',
  };
}

export function formatPortugueseDate(): string {
  return 'Segunda-feira, 21 dez';
}

export function formatClock(totalSec: number): string {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatKmPt(value: number): string {
  return value.toFixed(1).replace('.', ',');
}

export function getTimeNow(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

export function speakCoachCue(text: string, enabled: boolean): void {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.02;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Gracefully ignore speech synthesis failures in restricted browsers
  }
}

export function getRoupaRingColor(roupa: string): string {
  const match = AVATAR_OPTIONS.Roupa.find((opt) => opt.label === roupa);
  return match?.ringColor ?? '#C6FF3D';
}
