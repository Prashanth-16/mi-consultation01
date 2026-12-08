import Image from 'next/image'
import { cn } from '@/lib/utils'

const variants = {
  lockup: { src: '/brand/mi-logo-lockup-white.png', width: 1122, height: 851 },
  full: { src: '/brand/mi-logo-full-white.png', width: 1157, height: 945 },
  symbol: { src: '/brand/mi-logo-symbol-white.png', width: 519, height: 585 },
} as const

export function Logo({
  variant = 'lockup',
  className,
  priority,
}: {
  variant?: keyof typeof variants
  className?: string
  priority?: boolean
}) {
  const v = variants[variant]
  return (
    <Image
      src={v.src}
      width={v.width}
      height={v.height}
      alt="MI Consultation — India & GCC"
      priority={priority}
      sizes="240px"
      className={cn('h-14 w-auto select-none', className)}
      draggable={false}
    />
  )
}
