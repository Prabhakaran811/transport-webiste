// Both renditions must use the same edit. Leave unset until footage is available.
export const desktopVideo = process.env.NEXT_PUBLIC_CINEMA_VIDEO?.trim()
export const mobileVideo = process.env.NEXT_PUBLIC_CINEMA_VIDEO_MOBILE?.trim()

// Normalized positions in the master edit, ordered by the measured HTML chapters.
// Adjust these after the final film is cut. Keep the first and last at 0 and 1.
const cues = [
  0,     // Hero: approach
  1 / 7, // About: door opens, customer boards
  2 / 7, // Services: urban turns
  3 / 7, // Corporate: office arrival and exit
  4 / 7, // Weekend: mountain roads
  5 / 7, // Fleet: tracking shot
  6 / 7, // Booking: final approach
  1,     // Footer: parked
]

export function videoTime(chapter: number, duration: number) {
  const position = Math.max(0, Math.min(cues.length - 1, chapter))
  const i = Math.min(Math.floor(position), cues.length - 2)
  const fraction = cues[i] + (cues[i + 1] - cues[i]) * (position - i)
  // Avoid the empty sample after the last frame in some media decoders.
  return Math.min(duration * fraction, Math.max(0, duration - 0.001))
}
