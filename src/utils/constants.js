export const SUBJECTS = [
  { name: 'Matematik', emoji: '📐', color: '#FFD5B8', bg: 'bg-peach' },
  { name: 'Türkçe', emoji: '📖', color: '#FFB3C6', bg: 'bg-candy-pink' },
  { name: 'Fen Bilgisi', emoji: '🔬', color: '#B8F0E6', bg: 'bg-mint' },
  { name: 'Sosyal Bilgiler', emoji: '🌍', color: '#B8E0FF', bg: 'bg-sky' },
  { name: 'İngilizce', emoji: '🌐', color: '#C9B8FF', bg: 'bg-lavender' },
  { name: 'Müzik', emoji: '🎵', color: '#FFF2B8', bg: 'bg-yellow-100' },
  { name: 'Beden Eğitimi', emoji: '⚽', color: '#B8FFD0', bg: 'bg-green-100' },
  { name: 'Resim', emoji: '🎨', color: '#FFD4B8', bg: 'bg-orange-100' },
  { name: 'Din Kültürü', emoji: '🕌', color: '#E8D5B8', bg: 'bg-amber-100' },
  { name: 'Bilişim', emoji: '💻', color: '#B8D5FF', bg: 'bg-blue-100' },
  { name: 'Diğer', emoji: '📝', color: '#E5E7EB', bg: 'bg-gray-100' },
]

export const NOTE_COLORS = [
  { key: 'pink', label: 'Pembe', bg: '#FFE4EE', text: '#C4547A' },
  { key: 'lavender', label: 'Mor', bg: '#EDE4FF', text: '#7C5DBF' },
  { key: 'blue', label: 'Mavi', bg: '#E4F0FF', text: '#3B7DD8' },
  { key: 'mint', label: 'Nane', bg: '#E4FFF8', text: '#2D9E7D' },
  { key: 'yellow', label: 'Sarı', bg: '#FFF8E4', text: '#B8860B' },
  { key: 'peach', label: 'Şeftali', bg: '#FFE8E4', text: '#C45B3B' },
]

export const TASK_EMOJIS = [
  '⭐', '📚', '✏️', '🎒', '🏠', '🦷', '🛁', '🧹', '🛏️', '🍽️',
  '💪', '🎵', '🎨', '⚽', '🏃', '🚴', '📱', '💻', '🌸', '🐱',
  '🐶', '🌈', '🦋', '🎯', '✅', '💡', '🔑', '⏰', '🎪', '🌟',
]

export const DAYS_OF_WEEK = [
  { short: 'Pzt', long: 'Pazartesi', value: 1 },
  { short: 'Sal', long: 'Salı', value: 2 },
  { short: 'Çar', long: 'Çarşamba', value: 3 },
  { short: 'Per', long: 'Perşembe', value: 4 },
  { short: 'Cum', long: 'Cuma', value: 5 },
  { short: 'Cmt', long: 'Cumartesi', value: 6 },
  { short: 'Paz', long: 'Pazar', value: 0 },
]

export const STORAGE_KEYS = {
  DAILY_TASKS: 'asya_daily_tasks',
  WEEKLY_TASKS: 'asya_weekly_tasks',
  HOMEWORK: 'asya_homework',
  NOTES: 'asya_notes',
}
