import React, { useRef, useState } from 'react';
import {
  CAMILA_AVATAR_URL,
  formatClock,
  formatKmPt,
  formatPortugueseDate,
  MOOD_OPTIONS,
  MOOD_WORKOUTS,
} from '../data/pulseData';
import { MoodKey, UserProfile } from '../types/pulse';
import { AvatarPreview } from './AvatarPreview';
import { Icon } from './Icon';

interface HomeViewProps {
  user: UserProfile;
  selectedMood: MoodKey;
  workoutRunning: boolean;
  workoutElapsedSec: number;
  onSelectMood: (mood: MoodKey) => void;
  onToggleWorkout: () => void;
  onOpenWorkoutTab: () => void;
  onOpenCoachTab: (initialPrompt?: string) => void;
  onVoiceMoodDetected: (transcript: string) => void;
  onShowToast: (message: string) => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  selectedMood,
  workoutRunning,
  workoutElapsedSec,
  onSelectMood,
  onToggleWorkout,
  onOpenWorkoutTab,
  onOpenCoachTab,
  onVoiceMoodDetected,
  onShowToast,
}) => {
  const [micActive, setMicActive] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const currentWorkout = MOOD_WORKOUTS[selectedMood];

  const handleToggleVoiceMic = () => {
    if (micActive) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
        recognitionRef.current = null;
      }
      setMicActive(false);
      onVoiceMoodDetected('Quero adaptar meu treino para hoje');
      return;
    }

    setMicActive(true);

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (SpeechRec) {
      try {
        const recognition = new SpeechRec();
        recognition.lang = 'pt-BR';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.onresult = (event) => {
          const transcript = event.results[0]?.[0]?.transcript;
          setMicActive(false);
          recognitionRef.current = null;
          if (transcript) {
            onVoiceMoodDetected(transcript);
          }
        };
        recognition.onerror = () => {
          setMicActive(false);
          recognitionRef.current = null;
          onShowToast('Coach IA: entendi! Treino ajustado para hoje.');
        };
        recognition.onend = () => {
          setMicActive(false);
          recognitionRef.current = null;
        };
        recognitionRef.current = recognition;
        recognition.start();
        return;
      } catch {
        // Fallback below
      }
    }
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-surface-enter">
      {/* Cabeçalho: Saudação com nome e avatar da usuária */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <AvatarPreview
            src={CAMILA_AVATAR_URL}
            alt={`Avatar de ${user.name}`}
            sizeClass="w-12 h-12"
            roupa={user.avatar.roupa}
          />
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-on-surface-variant truncate">
              {formatPortugueseDate()}
            </span>
            <h1 className="font-headline text-headline-lg text-on-surface truncate">
              Olá, {user.name}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-secondary-container border border-secondary text-on-secondary-container font-label text-label-sm tabular-nums whitespace-nowrap">
            <Icon name="local_fire_department" className="text-[16px] text-secondary" />
            {user.streakDays} dias
          </span>
          <button
            type="button"
            aria-label="Notificações"
            onClick={() => onShowToast('Coach IA: seu treino de hoje está pronto!')}
            className="w-11 h-11 rounded-full bg-surface-container border border-outline-variant hover:border-primary/60 flex items-center justify-center text-on-surface transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
          >
            <Icon name="notifications" className="text-[20px]" />
          </button>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
        {/* Coluna esquerda desktop: Check-in de humor + Treino de hoje */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Card de destaque: Check-in de humor + Microfone por voz */}
          <section className="w-full p-6 rounded-xl bg-surface-container/80 backdrop-blur-md border border-outline-variant/60 flex flex-col gap-5">
            <header className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-primary">
                  Coach IA • Check-in diário
                </span>
                <h2 className="font-headline text-headline-md text-on-surface text-balance">
                  Como você está se sentindo hoje?
                </h2>
              </div>
              <button
                type="button"
                aria-label="Abrir conversa com Coach IA"
                onClick={() => onOpenCoachTab()}
                className="w-10 h-10 -mr-1.5 -mt-1 rounded-full flex items-center justify-center text-primary hover:bg-primary-container/50 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
              >
                <Icon name="graphic_eq" className="text-[22px]" />
              </button>
            </header>

            {/* Opções de humor em emojis */}
            <div
              className="grid grid-cols-5 gap-1.5 sm:gap-2"
              role="radiogroup"
              aria-label="Humor de hoje"
            >
              {MOOD_OPTIONS.map((mood) => {
                const isSelected = selectedMood === mood.key;
                return (
                  <button
                    key={mood.key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectMood(mood.key)}
                    className={`min-h-[68px] p-2 rounded-lg flex flex-col items-center justify-center gap-1 transition-all duration-150 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                      isSelected
                        ? 'bg-primary-container border border-primary'
                        : 'bg-surface-container-low border border-outline-variant hover:border-outline'
                    }`}
                  >
                    <span className="text-[20px] leading-6" aria-hidden="true">
                      {mood.emoji}
                    </span>
                    <span
                      className={`font-label text-[11px] sm:text-label-sm truncate max-w-full ${
                        isSelected ? 'text-on-primary-container' : 'text-on-surface-variant'
                      }`}
                    >
                      {mood.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Botão grande de microfone para responder por voz */}
            <div className="flex flex-col items-center gap-2.5 pt-1">
              <div className="relative flex items-center justify-center">
                <span
                  className={`absolute w-20 h-20 rounded-full pointer-events-none transition-colors ${
                    micActive
                      ? 'bg-secondary animate-mic-halo-fast'
                      : 'bg-primary animate-mic-halo'
                  }`}
                />
                <button
                  type="button"
                  aria-label={
                    micActive ? 'Concluir resposta por voz' : 'Responder por voz ao Coach IA'
                  }
                  onClick={handleToggleVoiceMic}
                  className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 cursor-pointer ${
                    micActive
                      ? 'bg-secondary text-on-secondary focus-visible:outline-secondary'
                      : 'bg-primary text-on-primary focus-visible:outline-primary'
                  }`}
                >
                  <Icon name={micActive ? 'graphic_eq' : 'mic'} className="text-[28px]" />
                </button>
              </div>
              <span className="font-label text-label-sm text-on-surface-variant text-center">
                {micActive
                  ? 'Ouvindo você... toque para concluir'
                  : 'Toque para responder por voz'}
              </span>
            </div>
          </section>

          {/* Treino do dia sugerido pela IA */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">
                Treino de hoje
              </h2>
              <span className="font-label text-label-sm text-primary whitespace-nowrap">
                Sugerido pela IA
              </span>
            </div>

            <article className="w-full p-6 rounded-xl bg-surface-container-low/90 backdrop-blur-md border border-outline-variant/60 flex flex-col gap-5">
              <header className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-primary font-label text-label-sm">
                    <Icon name="directions_run" className="text-[16px]" />
                    <span className="truncate">{currentWorkout.tag}</span>
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface text-balance">
                    {currentWorkout.title}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container-high font-mono text-mono-md text-on-surface tabular-nums shrink-0 whitespace-nowrap">
                  {workoutRunning || workoutElapsedSec > 0
                    ? formatClock(workoutElapsedSec)
                    : currentWorkout.durationLabel}
                </span>
              </header>

              {/* Métricas previstas grandes e fortes */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-outline-variant/50">
                <div className="flex flex-col">
                  <span className="font-display text-display-md-mobile text-on-surface tabular-nums">
                    {currentWorkout.distanceLabel}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    km previstos
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-display-md-mobile text-primary tabular-nums">
                    {currentWorkout.pace}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    pace alvo /km
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-display-md-mobile text-secondary tabular-nums">
                    {currentWorkout.bpm}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    bpm médio
                  </span>
                </div>
              </div>

              <footer className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onToggleWorkout}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-6 rounded-full bg-primary text-on-primary font-label text-label-lg whitespace-nowrap transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
                >
                  <Icon
                    name={workoutRunning ? 'pause' : 'play_arrow'}
                    className="text-[20px]"
                  />
                  <span>
                    {workoutRunning ? 'Treino em andamento' : 'Iniciar treino'}
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Ver detalhes e ajustar treino"
                  onClick={onOpenWorkoutTab}
                  className="w-12 h-12 shrink-0 rounded-full bg-surface-container-high border border-outline-variant hover:border-primary/60 text-on-surface flex items-center justify-center transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                >
                  <Icon name="tune" className="text-[20px]" />
                </button>
              </footer>
            </article>
          </section>
        </div>

        {/* Coluna direita desktop: Resumo semanal + Metas em andamento */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Resumo da semana */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">
                Resumo semanal
              </h2>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-container border border-secondary text-on-secondary-container font-label text-label-sm shrink-0 whitespace-nowrap">
                <Icon name="bolt" className="text-[15px] text-secondary" />
                Recorde de ritmo
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 items-stretch">
              <article className="h-full p-3.5 rounded-xl bg-surface-container/80 backdrop-blur-md border border-outline-variant/60 flex flex-col justify-between gap-3">
                <Icon name="route" className="text-primary text-[20px]" />
                <div className="flex flex-col">
                  <span className="font-display text-display-md-mobile text-on-surface tabular-nums">
                    {formatKmPt(user.weeklyKm)}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    km totais
                  </span>
                </div>
              </article>

              <article className="h-full p-3.5 rounded-xl bg-surface-container/80 backdrop-blur-md border border-outline-variant/60 flex flex-col justify-between gap-3">
                <Icon name="fitness_center" className="text-primary text-[20px]" />
                <div className="flex flex-col">
                  <span className="font-display text-display-md-mobile text-on-surface tabular-nums">
                    {user.weeklyWorkouts}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    treinos
                  </span>
                </div>
              </article>

              <article className="h-full p-3.5 rounded-xl bg-surface-container/80 backdrop-blur-md border border-outline-variant/60 flex flex-col justify-between gap-3">
                <Icon name="local_fire_department" className="text-secondary text-[20px]" />
                <div className="flex flex-col">
                  <span className="font-display text-display-md-mobile text-secondary tabular-nums">
                    {user.streakDays}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    sequência
                  </span>
                </div>
              </article>
            </div>
          </section>

          {/* Metas em andamento */}
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-on-surface">
              Metas em andamento
            </h2>
            <div className="flex flex-col gap-2.5">
              {user.goals.map((goal) => {
                const isCoral = goal.accent === 'secondary';
                const displayTitle =
                  goal.id === 'goal-5k' ? 'Correr 5 km abaixo de 26 min' : goal.title;
                return (
                  <article
                    key={goal.id}
                    className="p-4 rounded-xl bg-surface-container border border-outline-variant/60 flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-title text-title-md text-on-surface truncate">
                        {displayTitle}
                      </span>
                      <span
                        className={`font-mono text-mono-md tabular-nums shrink-0 ${
                          isCoral ? 'text-secondary' : 'text-primary'
                        }`}
                      >
                        {goal.progress}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isCoral ? 'bg-secondary' : 'bg-primary'
                        }`}
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {goal.detail}
                    </span>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
