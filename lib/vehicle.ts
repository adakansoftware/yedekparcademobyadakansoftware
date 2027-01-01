export type Fit = {
  brand: string
  model: string
  engine?: string
} & ({ from: number; to: number } | { from?: never; to?: never })

// Keep the original, engine-specific model values in links and select options.
export function modelLabel(fit: Fit) {
  return fit.engine ? fit.model + ' ' + fit.engine : fit.model
}
