// Sample mock data for dashboard development and testing

export const mockLogs = [
  {
    id: 1,
    user_id: '1',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    craving_intensity: 7,
    trigger: 'Stress',
    resisted: true,
    notes: 'Took a walk instead'
  },
  {
    id: 2,
    user_id: '1',
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    craving_intensity: 8,
    trigger: 'After meal',
    resisted: false,
    notes: null
  },
  {
    id: 3,
    user_id: '1',
    timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
    craving_intensity: 5,
    trigger: 'Social situation',
    resisted: true,
    notes: 'Chewed gum instead'
  },
  {
    id: 4,
    user_id: '1',
    timestamp: new Date(Date.now() - 96 * 60 * 60 * 1000).toISOString(),
    craving_intensity: 6,
    trigger: 'Boredom',
    resisted: true,
    notes: null
  },
  {
    id: 5,
    user_id: '1',
    timestamp: new Date(Date.now() - 120 * 60 * 60 * 1000).toISOString(),
    craving_intensity: 9,
    trigger: 'Seeing someone smoke',
    resisted: false,
    notes: 'Need to avoid these situations'
  }
];

export const mockStats = {
  total_cravings: 25,
  resisted: 18,
  success_rate: 72,
  avg_intensity: 6.4,
  top_triggers: [
    ['Stress', 8] as [string, number],
    ['After meal', 5] as [string, number],
    ['Boredom', 4] as [string, number],
    ['Social situation', 3] as [string, number],
    ['Seeing someone smoke', 2] as [string, number]
  ],
  progress: null
};

export const mockProgress = {
  id: 1,
  user_id: '1',
  date: new Date().toISOString().split('T')[0],
  cigarettes_avoided: 72,
  money_saved: 36.00,
  current_streak: 5,
  longest_streak: 7
}; 