import { CMSLink } from '@/components/CMSLink'
import { LeadFormSection } from '@/components/LeadFormSection'
import type { CTABlock as Props } from '@/payload-types'
import { cn } from '@/utilities/cn'

export function CTABlock({ heading, text, showLeadForm, button }: Props) {
  return (
    <section id="request-a-call" className="section scroll-mt-20 bg-brand text-white">
      <div className={cn('container-site grid gap-10', showLeadForm && 'lg:grid-cols-[1fr_1.2fr] lg:gap-16')}>
        <div className={cn('reveal', !showLeadForm && 'mx-auto max-w-2xl text-center')}>
          <h2 className="heading-lg text-white">{heading}</h2>
          {text && <p className="mt-5 whitespace-pre-line text-lg text-white/85">{text}</p>}
          {button?.label && <CMSLink href={button.url} className="btn-light mt-8">{button.label}</CMSLink>}
        </div>
        {showLeadForm && (
          <div className="rounded-3xl bg-white/10 p-5 sm:p-8">
            <LeadFormSection tone="dark" />
          </div>
        )}
      </div>
    </section>
  )
}
