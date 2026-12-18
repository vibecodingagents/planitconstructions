declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URI: string
      PAYLOAD_SECRET: string
      NEXT_PUBLIC_SERVER_URL?: string
      PREVIEW_SECRET?: string
      S3_BUCKET?: string
      S3_ACCESS_KEY_ID?: string
      S3_SECRET_ACCESS_KEY?: string
      S3_ENDPOINT?: string
      S3_REGION?: string
      S3_PUBLIC_URL?: string
      RESEND_API_KEY?: string
      LEAD_NOTIFY_EMAIL?: string
      PAYLOAD_LOG_LEVEL?: string
      EMAIL_FROM?: string
      REVALIDATE_SECRET?: string
    }
  }
}

export {}
