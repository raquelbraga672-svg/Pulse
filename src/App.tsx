import React, { useEffect, useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import { CoachView } from './components/CoachView';
import { FriendsView } from './components/FriendsView';
import { HomeView } from './components/HomeView';
import { OnboardingScreen } from './components/OnboardingScreen';
import { ProfileView } from './components/ProfileView';
import { Toast } from './components/Toast';
import { WelcomeLoginScreen } from './components/WelcomeLoginScreen';
import { WorkoutView } from './components/WorkoutView';
import {
  formatPortugueseDate,
  generateCoachReply,
  getTimeNow,
  INITIAL_STATE,
  MOOD_WORKOUTS,
  speakCoachCue,
} from './data/pulseData';
import {
  AvatarCustomization,
  FitnessLevel,
  GoalItem,
  MoodKey,
  NavTab,
  PulseState,
} from './types/pulse';

const STORAGE_KEY = 'pulse_app_state_v1';

function loadSavedState(): PulseState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<PulseState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      user: {
        ...INITIAL_STATE.user,
        ...(parsed.user ?? {}),
      },
      workoutRunning: false,
    };
  } catch {
    return INITIAL_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<PulseState>(loadSavedState);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Persist user progress in localStorage
  useEffect(() => {
    try {
      const toPersist: PulseState = { ...state, workoutRunning: false };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Live workout stopwatch ticker
  useEffect(() => {
    if (!state.workoutRunning) return;
    const id = window.setInterval(() => {
      setState((prev) => ({
        ...prev,
        workoutElapsedSec: prev.workoutElapsedSec + 1,
      }));
    }, 1000);
    return () => window.clearInterval(id);
  }, [state.workoutRunning]);

  // Cleanup toast timer
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleEmailLogin = (email: string) => {
    const derivedName =
      email.split('@')[0]?.replace(/[._-]/g, ' ').split(' ')[0] || 'Camila';
    const capitalizedName =
      derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
    setState((prev) => ({
      ...prev,
      screen: 'app',
      activeTab: 'inicio',
      user: {
        ...prev.user,
        email,
        name: email === 'camila@exemplo.com.br' ? 'Camila' : capitalizedName,
      },
    }));
    showToast('Bem-vinda de volta ao Pulse!');
  };

  const handleGoToOnboarding = () => {
    setState((prev) => ({ ...prev, screen: 'onboarding' }));
  };

  const handleCompleteOnboarding = (payload: {
    avatar: AvatarCustomization;
    level: FitnessLevel;
    sports: string[];
    goals: GoalItem[];
  }) => {
    setState((prev) => ({
      ...prev,
      screen: 'app',
      activeTab: 'inicio',
      user: {
        ...prev.user,
        avatar: payload.avatar,
        level: payload.level,
        sports: payload.sports,
        goals: payload.goals,
      },
    }));
    showToast('Perfil salvo! Seu Coach IA está pronto.');
  };

  const handleSelectMood = (mood: MoodKey) => {
    setState((prev) => ({
      ...prev,
      selectedMood: mood,
      workoutRunning: false,
      workoutElapsedSec: 0,
    }));
    showToast(`Treino adaptado para humor: ${mood}`);
  };

  const handleToggleWorkout = () => {
    setState((prev) => {
      const nextRunning = !prev.workoutRunning;
      const plan = MOOD_WORKOUTS[prev.selectedMood];
      if (nextRunning) {
        speakCoachCue(
          `Iniciando ${plan.title}. ${plan.coachTip}`,
          prev.user.audioCuesEnabled
        );
        showToast('Treino iniciado! Coach IA ativo por voz.');
      } else {
        showToast('Treino pausado.');
      }
      return { ...prev, workoutRunning: nextRunning };
    });
  };

  const handleResetWorkout = () => {
    setState((prev) => ({
      ...prev,
      workoutRunning: false,
      workoutElapsedSec: 0,
    }));
    showToast('Cronômetro reiniciado.');
  };

  const handleCompleteWorkout = () => {
    const plan = MOOD_WORKOUTS[state.selectedMood];
    const mins = Math.max(1, Math.round(state.workoutElapsedSec / 60) || plan.durationMinutes);
    const newEntry = {
      id: `h-${Date.now()}`,
      title: plan.title,
      dateLabel: formatPortugueseDate(),
      durationLabel: `${mins} min`,
      distanceKm: plan.distanceKm,
      pace: plan.pace,
      mood: state.selectedMood,
    };

    setState((prev) => ({
      ...prev,
      workoutRunning: false,
      workoutElapsedSec: 0,
      history: [newEntry, ...prev.history],
      user: {
        ...prev.user,
        weeklyWorkouts: prev.user.weeklyWorkouts + 1,
        weeklyKm: Number((prev.user.weeklyKm + plan.distanceKm).toFixed(1)),
        streakDays: prev.user.streakDays + 1,
      },
    }));
    speakCoachCue(
      `Parabéns, ${state.user.name}! Treino concluído com sucesso.`,
      state.user.audioCuesEnabled
    );
    showToast(`Treino concluído! +${plan.distanceLabel} km registrados.`);
  };

  const handleSendCoachMessage = (text: string) => {
    const nowTime = getTimeNow();
    const reply = generateCoachReply(text, state.user.name, state.user.level);
    setState((prev) => ({
      ...prev,
      coachMessages: [
        ...prev.coachMessages,
        { id: `u-${Date.now()}`, sender: 'user', text, time: nowTime },
        {
          id: `c-${Date.now() + 1}`,
          sender: 'coach',
          text: reply.text,
          time: nowTime,
          suggestedMood: reply.suggestedMood,
        },
      ],
    }));
    speakCoachCue(reply.text, state.user.audioCuesEnabled);
  };

  const handleVoiceMoodDetected = (transcript: string) => {
    const reply = generateCoachReply(
      transcript,
      state.user.name,
      state.user.level
    );
    if (reply.suggestedMood) {
      setState((prev) => ({
        ...prev,
        selectedMood: reply.suggestedMood!,
        coachMessages: [
          ...prev.coachMessages,
          { id: `u-${Date.now()}`, sender: 'user', text: transcript, time: getTimeNow() },
          {
            id: `c-${Date.now() + 1}`,
            sender: 'coach',
            text: reply.text,
            time: getTimeNow(),
            suggestedMood: reply.suggestedMood,
          },
        ],
      }));
      showToast(`Coach IA: ajustado para ${reply.suggestedMood}.`);
    } else {
      showToast('Coach IA: entendi! Treino ajustado para hoje.');
    }
  };

  const handleToggleCheer = (activityId: string) => {
    setState((prev) => ({
      ...prev,
      friendsFeed: prev.friendsFeed.map((item) =>
        item.id === activityId
          ? {
              ...item,
              cheered: !item.cheered,
              cheers: item.cheered ? Math.max(0, item.cheers - 1) : item.cheers + 1,
            }
          : item
      ),
    }));
  };

  const handleToggleAudioCues = () => {
    setState((prev) => {
      const next = !prev.user.audioCuesEnabled;
      showToast(next ? 'Dicas por voz ativadas.' : 'Dicas por voz silenciadas.');
      return {
        ...prev,
        user: { ...prev.user, audioCuesEnabled: next },
      };
    });
  };

  const handleSignOut = () => {
    setState((prev) => ({
      ...prev,
      screen: 'welcome',
      workoutRunning: false,
    }));
    showToast('Você saiu da sua conta.');
  };

  const handleSelectTab = (tab: NavTab) => {
    setState((prev) => ({ ...prev, activeTab: tab }));
  };

  return (
    <>
      {state.screen === 'welcome' && (
        <WelcomeLoginScreen
          defaultEmail={state.user.email}
          onEmailLogin={handleEmailLogin}
          onGoogleLogin={handleGoToOnboarding}
          onCreateAccount={handleGoToOnboarding}
          onShowToast={showToast}
        />
      )}

      {state.screen === 'onboarding' && (
        <OnboardingScreen
          initialName={state.user.name}
          initialAvatar={state.user.avatar}
          initialLevel={state.user.level}
          initialSports={state.user.sports}
          initialGoals={state.user.goals}
          onBack={() => setState((prev) => ({ ...prev, screen: 'welcome' }))}
          onSkip={() => setState((prev) => ({ ...prev, screen: 'app', activeTab: 'inicio' }))}
          onComplete={handleCompleteOnboarding}
        />
      )}

      {state.screen === 'app' && (
        <AppShell
          activeTab={state.activeTab}
          onSelectTab={handleSelectTab}
          user={state.user}
        >
          {state.activeTab === 'inicio' && (
            <HomeView
              user={state.user}
              selectedMood={state.selectedMood}
              workoutRunning={state.workoutRunning}
              workoutElapsedSec={state.workoutElapsedSec}
              onSelectMood={handleSelectMood}
              onToggleWorkout={handleToggleWorkout}
              onOpenWorkoutTab={() => handleSelectTab('treino')}
              onOpenCoachTab={() => handleSelectTab('coach')}
              onVoiceMoodDetected={handleVoiceMoodDetected}
              onShowToast={showToast}
            />
          )}

          {state.activeTab === 'treino' && (
            <WorkoutView
              selectedMood={state.selectedMood}
              workoutRunning={state.workoutRunning}
              workoutElapsedSec={state.workoutElapsedSec}
              audioCuesEnabled={state.user.audioCuesEnabled}
              history={state.history}
              onSelectMood={handleSelectMood}
              onToggleWorkout={handleToggleWorkout}
              onResetWorkout={handleResetWorkout}
              onCompleteWorkout={handleCompleteWorkout}
              onToggleAudioCues={handleToggleAudioCues}
            />
          )}

          {state.activeTab === 'coach' && (
            <CoachView
              userName={state.user.name}
              selectedMood={state.selectedMood}
              messages={state.coachMessages}
              onSendMessage={handleSendCoachMessage}
              onApplySuggestedMood={(mood) => {
                handleSelectMood(mood);
                handleSelectTab('inicio');
              }}
            />
          )}

          {state.activeTab === 'amigos' && (
            <FriendsView
              user={state.user}
              feed={state.friendsFeed}
              onToggleCheer={handleToggleCheer}
              onShowToast={showToast}
            />
          )}

          {state.activeTab === 'perfil' && (
            <ProfileView
              user={state.user}
              onEditOnboarding={handleGoToOnboarding}
              onToggleAudioCues={handleToggleAudioCues}
              onSignOut={handleSignOut}
            />
          )}
        </AppShell>
      )}

      <Toast message={toastMessage} hasBottomNav={state.screen === 'app'} />
    </>
  );
}
