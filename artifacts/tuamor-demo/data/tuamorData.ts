import { ImageSourcePropType, Linking } from 'react-native';
import { LETTER_COLORS, PHASE_COLORS, TuAmorLetter } from '@/constants/colors';

export interface GestureItem {
  id: string;
  letter: TuAmorLetter;
  duration: string;
  title: string;
  steps: [string, string, string];
}

export interface DimensionInfo {
  letter: TuAmorLetter;
  name: string;
  description: string;
  color: string;
  gestures: GestureItem[];
}

export interface JourneyPhase {
  id: string;
  name: string;
  daysLabel: string;
  minDay: number;
  maxDay: number;
  color: string;
}

export const CASINHA_IMAGES: Record<number, ImageSourcePropType> = {
  1: require('@/assets/images/casinha-dia-1.png'),
  2: require('@/assets/images/casinha-dia-2.png'),
  3: require('@/assets/images/casinha-dia-3.png'),
  4: require('@/assets/images/casinha-dia-4.png'),
  5: require('@/assets/images/casinha-dia-5.png'),
  6: require('@/assets/images/casinha-dia-6.png'),
  7: require('@/assets/images/casinha-dia-7.png'),
};

export const BRAND_IMAGES = {
  logoHorizontal: require('@/assets/images/tuamor-logo-horizontal.png'),
  mascot: require('@/assets/images/tuamor-mascot.png'),
  birdPerched: require('@/assets/images/passaro-pousado.png'),
};

export const CASINHA_STAGE_TITLES: Record<number, string> = {
  1: 'A base de barro',
  2: 'As primeiras bordas',
  3: 'As paredes sobem',
  4: 'A casa toma forma',
  5: 'O abrigo ganha altura',
  6: 'Quase fechando o teto',
  7: 'A chama acendeu dentro',
};

export const DIMENSIONS: Record<TuAmorLetter, DimensionInfo> = {
  T: {
    letter: 'T',
    name: 'Tempo',
    description: 'Reservar minutos inteiros de presença, sem pressa e sem distração.',
    color: LETTER_COLORS.T,
    gestures: [
      {
        id: 't-1',
        letter: 'T',
        duration: '5 min',
        title: 'Sente junto por 5 minutos tomando café ou água, sem olhar o celular.',
        steps: [
          'Sirva duas xícaras ou dois copos sem avisar antes.',
          'Deixe o celular em outro cômodo ou virado para baixo.',
          'Aproveite o silêncio ou uma conversa leve sem pressa.',
        ],
      },
      {
        id: 't-2',
        letter: 'T',
        duration: '5 min',
        title: 'Dê um abraço demorado de 20 segundos antes de sair ou ao chegar.',
        steps: [
          'Aproxime-se sem estar segurando chaves, bolsa ou telefone.',
          'Respire fundo junto com a pessoa até o corpo relaxar.',
          'Termine com um sorriso calmo, sem precisar explicar nada.',
        ],
      },
    ],
  },
  U: {
    letter: 'U',
    name: 'União',
    description: 'Lembrar que vocês estão no mesmo time, nos dias leves e nos corridos.',
    color: LETTER_COLORS.U,
    gestures: [
      {
        id: 'u-1',
        letter: 'U',
        duration: '5 min',
        title: 'Assuma uma pequena tarefa que normalmente fica com seu par hoje.',
        steps: [
          'Observe algo simples que aliviaria a rotina da pessoa hoje.',
          'Faça com cuidado, sem cobrar reconhecimento depois.',
          'Se ela notar, responda apenas que quis deixar o dia mais leve.',
        ],
      },
      {
        id: 'u-2',
        letter: 'U',
        duration: '5 min',
        title: 'Pergunte qual pequena coisa você pode tirar das costas dela esta semana.',
        steps: [
          'Escolha um momento tranquilo da manhã ou do fim da tarde.',
          'Pergunte de forma aberta: "O que deixaria sua semana mais leve?"',
          'Anote e cumpra o combinado ainda nos próximos dias.',
        ],
      },
    ],
  },
  A: {
    letter: 'A',
    name: 'Atenção',
    description: 'Perceber, escutar e reconhecer o que acontece com a pessoa.',
    color: LETTER_COLORS.A,
    gestures: [
      {
        id: 'a-1',
        letter: 'A',
        duration: '5 min',
        title: 'Pergunte como foi a melhor parte do dia e escute até o fim.',
        steps: [
          'Escolha um momento sem celular por perto.',
          'Pergunte e deixe a pessoa contar sem interromper.',
          'No fim, diga uma coisa que você ouviu.',
        ],
      },
      {
        id: 'a-2',
        letter: 'A',
        duration: '5 min',
        title: 'Elogie um detalhe concreto que você reparou hoje no seu amor.',
        steps: [
          'Repare em algo específico: um jeito de falar, um cuidado ou um esforço.',
          'Diga olhando nos olhos, com palavras simples e verdadeiras.',
          'Evite emendar outro assunto logo em seguida; deixe o elogio pousar.',
        ],
      },
      {
        id: 'a-3',
        letter: 'A',
        duration: '5 min',
        title: 'Mande uma mensagem no meio do dia dizendo que lembrou dela agora.',
        steps: [
          'Pense em algo que acabou de te lembrar seu par.',
          'Escreva duas linhas curtas, sem cobrar resposta imediata.',
          'Feche com carinho, só para aquecer o meio do expediente.',
        ],
      },
    ],
  },
  M: {
    letter: 'M',
    name: 'Memória',
    description: 'Guardar e revisitar as histórias boas que tornam vocês dois únicos.',
    color: LETTER_COLORS.M,
    gestures: [
      {
        id: 'm-1',
        letter: 'M',
        duration: '5 min',
        title: 'Relembre uma risada ou viagem boa que vocês viveram juntos.',
        steps: [
          'Escolha uma lembrança que ainda faz você sorrir sozinho.',
          'Conte qual detalhe daquele dia nunca saiu da sua cabeça.',
          'Pergunte do que a pessoa mais lembra daquele mesmo momento.',
        ],
      },
      {
        id: 'm-2',
        letter: 'M',
        duration: '5 min',
        title: 'Escolha uma foto antiga de vocês dois e envie com uma frase carinhosa.',
        steps: [
          'Abra a galeria e ache um registro espontâneo de vocês.',
          'Envie junto com o motivo de você gostar tanto daquela foto.',
          'Se estiverem juntos, mostre a tela e relembrem onde estavam.',
        ],
      },
    ],
  },
  O: {
    letter: 'O',
    name: 'Olhar',
    description: 'Ver a pessoa de novo com curiosidade, como quem continua descobrindo.',
    color: LETTER_COLORS.O,
    gestures: [
      {
        id: 'o-1',
        letter: 'O',
        duration: '5 min',
        title: 'Olhe nos olhos do seu par e diga uma coisa que você admira nele hoje.',
        steps: [
          'Espere um instante calmo, sem correria ao redor.',
          'Fale de uma qualidade atual, não só do começo da relação.',
          'Segure a mão da pessoa enquanto diz.',
        ],
      },
      {
        id: 'o-2',
        letter: 'O',
        duration: '5 min',
        title: 'Pergunte algo novo que ela tem vontade de aprender ou experimentar este ano.',
        steps: [
          'Mostre curiosidade genuína, sem julgar nem planejar demais.',
          'Escute com interesse os detalhes do que ela imaginar.',
          'Apoie a ideia com uma frase de incentivo.',
        ],
      },
    ],
  },
  R: {
    letter: 'R',
    name: 'Recomeço',
    description: 'Soltar pequenos ruídos do dia e escolher a leveza de novo.',
    color: LETTER_COLORS.R,
    gestures: [
      {
        id: 'r-1',
        letter: 'R',
        duration: '5 min',
        title: 'Se houve algum cansaço hoje, puxe um gesto de paz antes de dormir.',
        steps: [
          'Respire fundo e escolha a relação antes de ter razão.',
          'Diga algo simples como "quero encerrar o dia bem com você".',
          'Toque no ombro ou na mão para selar a leveza.',
        ],
      },
      {
        id: 'r-2',
        letter: 'R',
        duration: '5 min',
        title: 'Agradeça por uma pequena coisa de hoje que passou quase despercebida.',
        steps: [
          'Lembre de um cuidado miúdo que aconteceu ao longo do dia.',
          'Nomeie exatamente o que foi e diga "obrigado por isso".',
          'Deixe o ambiente mais leve para amanhã começar bem.',
        ],
      },
    ],
  },
};

export const DAY_TO_LETTER: Record<number, TuAmorLetter> = {
  1: 'T',
  2: 'U',
  3: 'A',
  4: 'A',
  5: 'M',
  6: 'O',
  7: 'R',
};

// Ordered from Lar (top) to Faísca (bottom), matching the reference screen 4
export const JOURNEY_PHASES: JourneyPhase[] = [
  {
    id: 'lar',
    name: 'Lar',
    daysLabel: 'Dias 25 a 30',
    minDay: 25,
    maxDay: 30,
    color: PHASE_COLORS.lar,
  },
  {
    id: 'lareira',
    name: 'Lareira',
    daysLabel: 'Dias 19 a 24',
    minDay: 19,
    maxDay: 24,
    color: PHASE_COLORS.lareira,
  },
  {
    id: 'fogueira',
    name: 'Fogueira',
    daysLabel: 'Dias 13 a 18',
    minDay: 13,
    maxDay: 18,
    color: PHASE_COLORS.fogueira,
  },
  {
    id: 'chama',
    name: 'Chama',
    daysLabel: 'Dias 7 a 12',
    minDay: 7,
    maxDay: 12,
    color: PHASE_COLORS.chama,
  },
  {
    id: 'faisca',
    name: 'Faísca',
    daysLabel: 'Dias 1 a 6',
    minDay: 1,
    maxDay: 6,
    color: PHASE_COLORS.faisca,
  },
];

export const FEELING_OPTIONS = ['Leve', 'Gostoso', 'Difícil, mas fiz'] as const;
export type FeelingOption = (typeof FEELING_OPTIONS)[number];

export const INVITE_LINK = 'https://tuamor.app/convite/ana';

export function buildWhatsAppGestureUrl(gestureText: string): string {
  const clean = gestureText.replace(/\.$/, '');
  const message = `Hoje eu quero cuidar de nós com um gesto pequeno: ${clean}. Topa?`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export async function openWhatsAppWithGesture(gestureText: string): Promise<void> {
  const url = buildWhatsAppGestureUrl(gestureText);
  await Linking.openURL(url);
}

export function buildInviteMessage(): string {
  return `Estou usando o TuAmor, um app que ajuda a cuidar da relação com um gesto por dia. Pelo meu convite você ganha 14 dias de Premium grátis: ${INVITE_LINK}`;
}

export async function openWhatsAppWithInvite(): Promise<void> {
  const url = `https://wa.me/?text=${encodeURIComponent(buildInviteMessage())}`;
  await Linking.openURL(url);
}

export function getFormattedPortugueseDate(): string {
  const now = new Date();
  const weekdays = [
    'Domingo',
    'Segunda',
    'Terça',
    'Quarta',
    'Quinta',
    'Sexta',
    'Sábado',
  ];
  const months = [
    'janeiro',
    'fevereiro',
    'março',
    'abril',
    'maio',
    'junho',
    'julho',
    'agosto',
    'setembro',
    'outubro',
    'novembro',
    'dezembro',
  ];
  return `${weekdays[now.getDay()]}, ${now.getDate()} de ${months[now.getMonth()]}`;
}
