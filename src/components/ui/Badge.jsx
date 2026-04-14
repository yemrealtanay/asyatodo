export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-gray-100 text-gray-600',
    overdue: 'bg-coral text-white',
    today: 'bg-candy-pink text-text-dark',
    soon: 'bg-peach text-text-dark',
    done: 'bg-mint text-text-dark',
    weekly: 'bg-lavender text-text-dark',
  }

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
