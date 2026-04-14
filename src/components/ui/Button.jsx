export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-bold rounded-full transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-bubblegum text-white hover:bg-pink-500 shadow-sm',
    secondary: 'bg-lavender text-text-dark hover:bg-lavender-dark hover:text-white shadow-sm',
    ghost: 'bg-transparent text-text-dark hover:bg-gray-100',
    danger: 'bg-coral text-white hover:bg-red-400 shadow-sm',
    success: 'bg-mint text-text-dark hover:bg-mint-dark shadow-sm',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
    icon: 'w-10 h-10 p-0',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  )
}
