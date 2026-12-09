'use client'

import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'
import { CHRISTMAS_THEME_ENABLED } from '@/lib/christmas'
import { ChristmasLoader } from '@/components/christmas/christmas-loader'

interface LoadingSpinnerProps {
  // What is loading, shown after the spinner (e.g. "Loading players").
  label?: string
  // Fill the screen (page loads) or just the surrounding box (sections).
  fullScreen?: boolean
}

export function LoadingSpinner({ label, fullScreen = true }: LoadingSpinnerProps) {
  if (CHRISTMAS_THEME_ENABLED) return <ChristmasLoader label={label} fullScreen={fullScreen} />
  return (
    <div className={cn('flex items-center justify-center gap-3', fullScreen ? 'min-h-screen' : 'py-6')}>
      <Spinner className="size-8" />
      {label && <span className="text-lg text-gray-600">{label}</span>}
    </div>
  )
}
