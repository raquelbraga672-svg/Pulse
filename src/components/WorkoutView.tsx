import React, { useState } from 'react';
import {
  formatClock,
  formatKmPt,
  MOOD_OPTIONS,
  MOOD_WORKOUTS,
  speakCoachCue,
  WEEKLY_SCHEDULE,
} from '../data/pulseData';
import { MoodKey, WorkoutHistoryItem } from '../types/pulse';
import { Icon } from './Icon';

interface WorkoutViewProps {
  selectedMood: MoodKey;
  workoutRunning: boolean;
  workoutElapsedSec: number;
  audioCuesEnabled: boolean;
  history: WorkoutHistoryItem[];
  onSelectMood: (mood: MoodKey) => void;
  onToggleWorkout: () => void;
  onResetWorkout: () => void;
  onCompleteWorkout: () => void;
  onToggleAudioCues: () => void;
}

export const WorkoutView: React.FC<WorkoutViewProps> = ({
  selectedMood,
  workoutRunning,
  workoutElapsedSec,
  audioCuesEnabled,
  history,
  onSelectMood,
  onToggleWorkout,
  onResetWorkout,
  onCompleteWorkout,
  onToggleAudioCues,
}) => {
  const plan = MOOD_WORKOUTS[selectedMood];
  const [activeIntervalIdx, setActiveIntervalIdx] = useState(0);

  const safeIdx = Math.min(activeIntervalIdx, plan.intervals.length - 1);
  const currentInterval = plan.intervals[safeIdx];
  const totalSec = plan.durationMinutes * 60;
  const progressPct = Math.min(100, Math.round((workoutElapsedSec / totalSec) * 100));

  const handleSelectInterval = (idx: number) => {
    setActiveIntervalIdx(idx);
    const chosen = plan.intervals[idx];
    if (chosen) {
      speakCoachCue(`${chosen.label}. ${chosen.instruction}`, audioCuesEnabled);
    }
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-surface-enter">
      <header className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-primary">
            Sessão ativa · {selectedMood}
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface">
            {plan.title}
          </h1>
        </div>
        <button
          type="button"
          onClick={onToggleAudioCues}
          aria-pressed={audioCuesEnabled}
          aria-label={audioCuesEnabled ? 'Silenciar voz do Coach' : 'Ativar voz do Coach'}
          className={`min-h-[44px] px-3.5 rounded-full border font-label text-label-sm inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
            audioCuesEnabled
              ? 'bg-primary-container border-primary text-on-primary-container'
              : 'bg-surface-container border-outline-variant text-on-surface-variant'
          }`}
        >
          <Icon
            name={audioCuesEnabled ? 'volume_up' : 'volume_off'}
            className="text-[18px]"
          />
          <span>{audioCuesEnabled ? 'Voz ativa' : 'Voz off'}</span>
        </button>
      </header>

      {/* Seletor rápido de intensidade por humor */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {MOOD_OPTIONS.map((m) => {
          const isSelected = selectedMood === m.key;
          return (
            <button
              key={m.key}
              type="button"
              onClick={() => {
                onSelectMood(m.key);
                setActiveIntervalIdx(0);
              }}
              className={`min-h-[40px] px-3.5 rounded-full border font-label text-label-sm whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                isSelected
                  ? 'bg-primary-container border-primary text-on-primary-container'
                  : 'bg-surface-container border-outline-variant text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span aria-hidden="true">{m.emoji}</span>
              <span>{m.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Player do treino */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <section className="p-6 rounded-xl bg-surface-container/80 backdrop-blur-md border border-outline-variant/60 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">
                  {plan.tag}
                </span>
                <span className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface tabular-nums">
                  {formatClock(workoutElapsedSec)}
                </span>
              </div>
              <div className="text-right flex flex-col gap-0.5">
                <span className="font-mono text-mono-md text-primary tabular-nums">
                  {progressPct}%
                </span>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  Meta: {plan.durationLabel}
                </span>
              </div>
            </div>

            <div className="w-full h-2.5 rounded-full bg-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
            </div>

            {/* Bloco atual */}
            <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/70 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-title text-title-md text-on-surface">
                  {safeIdx + 1}. {currentInterval.label}
                </span>
                <span className="font-mono text-mono-md text-secondary tabular-nums whitespace-nowrap">
                  {currentInterval.paceTarget} /km
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                {currentInterval.instruction}
              </p>
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                {currentInterval.zone} · {currentInterval.bpmRange} bpm
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onToggleWorkout}
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 rounded-full bg-primary text-on-primary font-label text-label-lg whitespace-nowrap transition-transform hover:scale-[1.01] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              >
                <Icon name={workoutRunning ? 'pause' : 'play_arrow'} className="text-[20px]" />
                <span>{workoutRunning ? 'Pausar' : workoutElapsedSec > 0 ? 'Retomar' : 'Iniciar'}</span>
              </button>
              <button
                type="button"
                onClick={onCompleteWorkout}
                className="min-h-[48px] px-5 rounded-full bg-surface-container-high border border-primary/60 text-primary font-label text-label-lg whitespace-nowrap transition-transform active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              >
                Concluir
              </button>
              {workoutElapsedSec > 0 && (
                <button
                  type="button"
                  onClick={onResetWorkout}
                  aria-label="Reiniciar cronômetro"
                  className="w-12 h-12 shrink-0 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <Icon name="restart_alt" className="text-[20px]" />
                </button>
              )}
            </div>
          </section>

          {/* Blocos / Intervalos */}
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-on-surface">
              Estrutura da sessão
            </h2>
            <div className="flex flex-col gap-2">
              {plan.intervals.map((interval, idx) => {
                const isActive = idx === safeIdx;
                return (
                  <button
                    key={interval.id}
                    type="button"
                    onClick={() => handleSelectInterval(idx)}
                    className={`w-full p-4 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                      isActive
                        ? 'bg-primary-container/50 border-primary'
                        : 'bg-surface-container border-outline-variant/60 hover:border-outline'
                    }`}
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-title text-title-md text-on-surface truncate">
                        {idx + 1}. {interval.label}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                        {Math.round(interval.durationSec / 60)} min · {interval.zone} · {interval.bpmRange} bpm
                      </span>
                    </div>
                    <span
                      className={`font-mono text-mono-md tabular-nums shrink-0 ${
                        isActive ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      {interval.paceTarget}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Coluna direita: Agenda semanal & Histórico */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <section className="p-5 rounded-xl bg-surface-container border border-outline-variant/60 flex flex-col gap-3.5">
            <h2 className="font-headline text-headline-md text-on-surface">
              Plano da semana
            </h2>
            <div className="flex flex-col divide-y divide-outline-variant/40">
              {WEEKLY_SCHEDULE.map((item) => (
                <div
                  key={item.day}
                  className="py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-label text-label-sm shrink-0 ${
                        item.active
                          ? 'bg-primary text-on-primary'
                          : item.done
                          ? 'bg-primary-container text-primary'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {item.day}
                    </span>
                    <span className="font-title text-title-md text-on-surface truncate">
                      {item.label}
                    </span>
                  </div>
                  <span
                    className={`font-label text-label-sm whitespace-nowrap ${
                      item.active
                        ? 'text-primary'
                        : item.done
                        ? 'text-on-primary-container'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-on-surface">
              Histórico recente
            </h2>
            <div className="flex flex-col gap-2.5">
              {history.map((entry) => (
                <article
                  key={entry.id}
                  className="p-4 rounded-xl bg-surface-container border border-outline-variant/60 flex items-center justify-between gap-3"
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-on-surface truncate">
                      {entry.title}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {entry.dateLabel} · {entry.durationLabel}
                    </span>
                  </div>
                  <span className="font-mono text-mono-md text-primary tabular-nums whitespace-nowrap shrink-0">
                    {entry.distanceKm > 0 ? `${formatKmPt(entry.distanceKm)} km` : entry.pace}
                  </span>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
