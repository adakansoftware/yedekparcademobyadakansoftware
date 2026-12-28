'use client'
import { btnWhite } from '@/lib/styles'
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="bg-carbon py-24 text-industrial">
      <div className="wrap">
        <h1 className="font-display text-4xl font-bold uppercase">Sayfa yüklenemedi</h1>
        <button type="button" className={btnWhite + ' mt-8'} onClick={reset}>
          Tekrar dene
        </button>
      </div>
    </section>
  )
}
