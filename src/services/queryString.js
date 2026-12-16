// Builds a query string, dropping empty values so the server never receives
// "undefined", "null" or a blank parameter. Returns '' when nothing is left.
export function toQueryString(params) {
  const entries = Object.entries(params).filter(
    ([, value]) => value !== undefined && value !== null && value !== '',
  )
  return new URLSearchParams(entries).toString()
}
