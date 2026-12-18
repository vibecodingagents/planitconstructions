import { getServices, getSiteSettings } from '@/lib/payload'
import { LeadForm } from './LeadForm'

type Props = { defaultServiceId?: number; tone?: 'light' | 'dark' }

/** Server wrapper that feeds the LeadForm its service options and WhatsApp number. */
export async function LeadFormSection({ defaultServiceId, tone }: Props) {
  const [services, settings] = await Promise.all([getServices(), getSiteSettings()])
  return (
    <LeadForm
      services={services.map(({ id, title }) => ({ id, title }))}
      whatsappNumber={settings.whatsappNumber}
      defaultServiceId={defaultServiceId}
      tone={tone}
    />
  )
}
