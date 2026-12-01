class ApiFout extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

function cleanError(message) {
  let cleaned = message.replace(/^.*?validation failed:\s*/i, '')
  cleaned = cleaned.replace(/^(\w+):\s*/gm, '')
  return cleaned
}

async function request(method, path, body) {
  const options = { method }
  if (body) {
    options.headers = { 'Content-Type': 'application/json' }
    options.body = JSON.stringify(body)
  }

  const response = await fetch(`/api/v1${path}`, options)
  let data = {}
  try {
    data = await response.json()
  } catch {}

  if (!response.ok) {
    const message = data.message ? cleanError(data.message) : 'Er ging iets mis met de server'
    throw new ApiFout(message, response.status)
  }

  return data.data
}

export const api = {
  voyager: () => request('GET', '/voyager'),
  onderdelen: () => request('GET', '/onderdelen').then(d => d.onderdelen),
  berichten: () => request('GET', '/berichten').then(d => d.berichten),
  verstuur: (naam, tekst) => request('POST', '/berichten', { naam, tekst }),
  trekIn: (id) => request('DELETE', `/berichten/${id}`)
}

export { ApiFout }

