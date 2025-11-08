// Mock API utility to simulate backend calls
export async function mockApiCall<T>(endpoint: string, data: T, delay = 500): Promise<T> {
  // TODO: Replace this entire function with real axios calls when backend is ready
  console.log(`Mock API call to ${endpoint}`)

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, delay))

  // Simulate occasional errors (5% chance)
  if (Math.random() < 0.05) {
    throw new Error(`Mock API error for ${endpoint}`)
  }

  return data
}
