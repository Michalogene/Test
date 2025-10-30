import { DailyStats } from '@/types/stats';

const INITIAL_HEALTH = 100;
const PENALTY_THRESHOLD = 2; // kg CO2 per day
const PENALTY_ALPHA = 10;

let dailyStats: DailyStats[] = [];
let today = new Date().toISOString().slice(0, 10);

const getTodayStats = (): DailyStats => {
  let todayStats = dailyStats.find(stats => stats.date === today);
  if (!todayStats) {
    const yesterdayStats = dailyStats.find(stats => stats.date === new Date(Date.now() - 86400000).toISOString().slice(0, 10));
    const initialHealth = yesterdayStats ? yesterdayStats.earth_health : INITIAL_HEALTH;
    todayStats = {
      date: today,
      total_co2_kg: 0,
      earth_health: initialHealth,
    };
    dailyStats.push(todayStats);
  }
  return todayStats;
};

const addCO2Emission = (co2Amount: number) => {
  const currentToday = new Date().toISOString().slice(0, 10);
  if (today !== currentToday) {
    today = currentToday;
  }

  const todayStats = getTodayStats();
  const previousCO2 = todayStats.total_co2_kg;
  todayStats.total_co2_kg += co2Amount;

  // Calculate penalty
  const penalty = PENALTY_ALPHA * (todayStats.total_co2_kg / PENALTY_THRESHOLD);
  const previousPenalty = PENALTY_ALPHA * (previousCO2 / PENALTY_THRESHOLD);
  const penaltyDelta = penalty - previousPenalty;

  todayStats.earth_health = Math.max(0, todayStats.earth_health - penaltyDelta);
};

const getEarthHealth = (): number => {
  return getTodayStats().earth_health;
};

// Placeholder for recovery actions
const performRecoveryAction = (points: number) => {
  const todayStats = getTodayStats();
  todayStats.earth_health = Math.min(100, todayStats.earth_health + points);
};

export default {
  addCO2Emission,
  getEarthHealth,
  performRecoveryAction,
};
