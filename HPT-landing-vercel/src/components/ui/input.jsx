import React from 'react'
export function Input({ className = '', ...props }) {
  return <input className={`w-full px-3 py-2 rounded-2xl bg-muted/40 border border-border/50 outline-none focus:ring-2 focus:ring-emerald-600 ${className}`} {...props} />
}
