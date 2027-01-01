import { reportIncident } from './lib/incidents'

export function onRequestError() {
  reportIncident('server_error')
}
