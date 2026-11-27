import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

// Brand marks are kept local; Lucide supplies the interface icons.
export function Github({ size = 18, ...props }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d="M9 19c-4.5 1.5-4.5-2.5-6.5-3M15 22v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.9A5.4 5.4 0 0 0 18.8 5a5 5 0 0 0-.1-3.6s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7.2 0C4.9 1 3.7 1.4 3.7 1.4A5 5 0 0 0 3.6 5a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.2 6.5 6.2 6.9a3.4 3.4 0 0 0-.9 2.5V22" /></svg>
}

export function Linkedin({ size = 18, ...props }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7.5 10v7M11.5 17v-7m0 3a3 3 0 0 1 6 0v4" /><circle cx="7.5" cy="7" r=".5" fill="currentColor" /></svg>
}
