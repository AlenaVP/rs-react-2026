export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

// Each call to fetch gets the next response, in order.
export function mockFetch(...responses: Response[]) {
  const spy = vi.spyOn(globalThis, 'fetch');
  for (const response of responses) {
    spy.mockResolvedValueOnce(response);
  }
  return spy;
}

// Every call to fetch gets a fresh response with this body (a Response body can be read only once).
export function mockFetchAlways(body: unknown, status = 200) {
  return vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation(() => Promise.resolve(jsonResponse(body, status)));
}
