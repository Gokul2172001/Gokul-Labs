'use client'
import { ThemeProvider } from 'next-themes'
import { MotionConfig } from 'framer-motion'

// Dark is the default; light is available from the toggle. Motion respects the
// visitor's reduced-motion setting.
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  )
}
