const variants = {
  primary:
    'bg-gradient-to-r from-accent to-accent-light text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:brightness-110',
  secondary:
    'border border-white/15 bg-white/5 text-white backdrop-blur-sm hover:border-accent-light/50 hover:bg-white/10',
  ghost: 'text-gray-300 hover:text-accent-light hover:bg-white/5',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-3.5 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  download,
  loading = false,
  disabled = false,
  ...props
}) {
  const classes = `btn-ripple inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`

  const content = loading ? (
    <>
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      Sending...
    </>
  ) : (
    children
  )

  if (href) {
    return (
      <a href={href} download={download} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} disabled={disabled || loading} {...props}>
      {content}
    </button>
  )
}
