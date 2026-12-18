declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PAYLOAD_SECRET: string
      NEXT_PUBLIC_SERVER_URL?: string
      PREVIEW_SECRET?: string
      RESEND_API_KEY?: string
      LEAD_NOTIFY_EMAIL?: string
      PAYLOAD_LOG_LEVEL?: string
      CLOUDFLARE_ENV?: string
      CLOUDFLARE_REMOTE?: string
      EMAIL_FROM?: string
      REVALIDATE_SECRET?: string
    }
  }
}

export {}
