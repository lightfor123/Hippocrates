import React from 'react'
export function Button({ className = '', variant = 'default', children, ...props }) {
  const base = 'inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-2xl transition-colors'
  const variants = {
    default: 'bg-emerald-600 text-white hover:opacity-90',
    secondary: 'bg-muted/40 text-foreground hover:bg-muted/30 border border-border/50',
    ghost: 'bg-transparent hover:bg-muted/40'
  }
  return (
    <button className={`${base} ${variants[variant] || variants.default} ${className}`} {...props}>
      {children}
    </button>
  )
}
