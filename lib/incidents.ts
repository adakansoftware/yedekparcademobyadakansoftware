import 'server-only'

type Incident = 'server_error' | 'contact_capacity' | 'mail_limit' | 'mail_failure' | 'mail_configuration'
const lastReport = new Map<Incident, number>()

// Do not include request URLs, provider responses or customer data.
export function reportIncident(event: Incident) {
  const now = Date.now()
  const previous = lastReport.get(event)
  if (previous !== undefined && now - previous < 60_000) return
  lastReport.set(event, now)
  console.error(JSON.stringify({ service: 'adakan', event }))
}
