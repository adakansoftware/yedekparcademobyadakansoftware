'use client'
export default function GlobalError() {
  return (
    <html lang="tr">
      <body
        style={{
          background: '#111214',
          color: '#f7f7f5',
          padding: '10%',
          fontFamily: 'sans-serif',
        }}
      >
        <h1>Adakan Yedek Parça</h1>
        <p>Sayfa yüklenemedi.</p>
        <button
          style={{ background: '#e32227', color: 'white', border: 0, padding: '16px' }}
          onClick={() => location.reload()}
        >
          Tekrar dene
        </button>
      </body>
    </html>
  )
}
