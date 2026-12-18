import { cn } from '@/utilities/cn'

type Props = { heading?: string | null; eyebrow?: string; className?: string; align?: 'left' | 'center' }

export function SectionHeading({ heading, eyebrow, className, align = 'left' }: Props) {
  if (!heading) return null
  return (
    <div className={cn('reveal mb-10 sm:mb-14', align === 'center' && 'text-center', className)}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className={cn('heading-lg max-w-3xl', align === 'center' && 'mx-auto')}>{heading}</h2>
    </div>
  )
}
