import React from 'react'
export function Card({ className = '', children }) { return <div className={`bg-muted/40 border border-border/50 ${className}`}>{children}</div> }
export function CardHeader({ className = '', children }) { return <div className={`p-4 ${className}`}>{children}</div> }
export function CardTitle({ className = '', children }) { return <h3 className={`font-semibold ${className}`}>{children}</h3> }
export function CardContent({ className = '', children }) { return <div className={`p-4 ${className}`}>{children}</div> }
