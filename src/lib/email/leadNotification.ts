type LeadEmailInput = {
  name: string
  phone: string
  email?: string
  message?: string
  serviceTitle?: string
  sourcePage?: string
  adminUrl: string
}

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)

/** Notification email sent to LEAD_NOTIFY_EMAIL for every new lead. */
export const leadNotification = (lead: LeadEmailInput): { subject: string; html: string; text: string } => {
  const rows: [string, string | undefined][] = [
    ['Name', lead.name],
    ['Phone', lead.phone],
    ['Email', lead.email],
    ['Service', lead.serviceTitle],
    ['Message', lead.message],
    ['Submitted from', lead.sourcePage],
  ]
  const filled = rows.filter((row): row is [string, string] => Boolean(row[1]))

  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#1d1c1a">
<h2 style="font-weight:normal">New enquiry from ${escapeHtml(lead.name)}</h2>
<table cellpadding="8" style="border-collapse:collapse">${filled
    .map(
      ([label, value]) =>
        `<tr><td style="color:#6f6a63;vertical-align:top">${label}</td><td style="white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join('')}</table>
<p><a href="${escapeHtml(lead.adminUrl)}" style="color:#8a5a3b">Open this lead in the admin panel</a></p>
</body></html>`

  const text = [
    `New enquiry from ${lead.name}`,
    ...filled.map(([label, value]) => `${label}: ${value}`),
    `Admin: ${lead.adminUrl}`,
  ].join('\n')

  return { subject: `New enquiry: ${lead.name} (${lead.phone})`, html, text }
}
