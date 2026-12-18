import { whatsappHref } from '@/utilities/contact'
import { Icon } from './Icon'

type Props = { number: string | null | undefined }

/** Floating WhatsApp button on every page. Sits above the mobile call bar on phones. */
export function WhatsAppButton({ number }: Props) {
  if (!number) return null
  return (
    <a
      href={whatsappHref(number, 'Hi, I would like to know more about building with Planit.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-20 right-4 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform duration-200 hover:scale-105 lg:bottom-6 lg:right-6"
    >
      <Icon name="whatsapp" size={28} />
    </a>
  )
}
