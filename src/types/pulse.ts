export type AppScreen = 'welcome' | 'onboarding' | 'app';

export type NavTab = 'inicio' | 'treino' | 'coach' | 'amigos' | 'perfil';

export type MoodKey = 'Cansada' | 'Sem ânimo' | 'Normal' | 'Animada' | 'Energia total';

export type FitnessLevel = 'Iniciante' | 'Intermediário' | 'Avançado';

export type AvatarCategory = 'Rosto' | 'Cabelo' | 'Roupa';

export interface AvatarCustomization {
  rosto: string;
  cabelo: string;
  roupa: string;
}

export interface GoalItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  selected: boolean;
  progress: number;
  detail: string;
  accent: 'primary' | 'secondary';
}

export interface WorkoutInterval {
  id: string;
  label: string;
  durationSec: number;
  paceTarget: string;
  bpmRange: string;
  zone: string;
  instruction: string;
}

export interface WorkoutPlan {
  mood: MoodKey;
  title: string;
  tag: string;
  durationLabel: string;
  durationMinutes: number;
  distanceKm: number;
  distanceLabel: string;
  pace: string;
  bpm: string;
  coachTip: string;
  intervals: WorkoutInterval[];
}

export interface WorkoutHistoryItem {
  id: string;
  title: string;
  dateLabel: string;
  durationLabel: string;
  distanceKm: number;
  pace: string;
  mood: MoodKey;
}

export interface CoachMessage {
  id: string;
  sender: 'coach' | 'user';
  text: string;
  time: string;
  suggestedMood?: MoodKey;
}

export interface FriendActivity {
  id: string;
  name: string;
  avatar: string;
  activity: string;
  metrics: string;
  timeAgo: string;
  cheers: number;
  cheered: boolean;
  accent: 'primary' | 'secondary';
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  kmWeek: number;
  streak: number;
  isCurrentUser?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: AvatarCustomization;
  level: FitnessLevel;
  sports: string[];
  goals: GoalItem[];
  streakDays: number;
  weeklyKm: number;
  weeklyWorkouts: number;
  audioCuesEnabled: boolean;
}

export interface PulseState {
  screen: AppScreen;
  activeTab: NavTab;
  selectedMood: MoodKey;
  user: UserProfile;
  workoutRunning: boolean;
  workoutElapsedSec: number;
  history: WorkoutHistoryItem[];
  coachMessages: CoachMessage[];
  friendsFeed: FriendActivity[];
}
