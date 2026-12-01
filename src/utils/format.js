const LICHTSNELHEID = 299792.458

function fmtKm(n) {
  return new Intl.NumberFormat('nl-BE').format(Math.round(n))
}

function fmtDuur(s) {
  const uren = Math.floor(s / 3600)
  const minuten = Math.floor((s % 3600) / 60)
  const seconden = Math.floor(s % 60)
  return `${uren} u ${String(minuten).padStart(2, '0')} min ${String(seconden).padStart(2, '0')} s`
}

function fmtKlok(s) {
  const uren = Math.floor(s / 3600)
  const minuten = Math.floor((s % 3600) / 60)
  const seconden = Math.floor(s % 60)
  return `${String(uren).padStart(2, '0')}:${String(minuten).padStart(2, '0')}:${String(seconden).padStart(2, '0')}`
}

function fmtDatum(t) {
  return new Date(t).toLocaleString('nl-BE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

export { LICHTSNELHEID, fmtKm, fmtDuur, fmtKlok, fmtDatum }

