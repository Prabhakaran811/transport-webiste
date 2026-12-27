'use client'

import { useEffect, useRef } from 'react'
import type { SceneTimeline } from './timeline'
import { desktopVideo, mobileVideo, videoTime } from './cinemaManifest'

export default function Cinema({ progress, onUnavailable }: { progress: SceneTimeline, onUnavailable: () => void }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current!
    const compact = matchMedia('(max-width: 799px)')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let pending = 0
    let requested = -1

    // A seek in progress owns the decoder. The seeked event picks up the
    // latest scroll position, discarding intermediate targets during fast jumps.
    function sync() {
      pending = 0
      if (reduced.matches || video.error || video.seeking ||
          video.readyState < 1 || !Number.isFinite(video.duration)) return

      const target = videoTime(progress.current, video.duration)
      if (target !== requested && Math.abs(video.currentTime - target) > 0.008) {
        requested = target
        video.currentTime = target
      }
    }

    function schedule() {
      if (!pending) pending = requestAnimationFrame(sync)
    }

    function selectSource() {
      const source = reduced.matches ? undefined :
        compact.matches ? mobileVideo || desktopVideo : desktopVideo || mobileVideo
      video.poster = compact.matches ? '/cinema/m0.webp' : '/cab.webp'
      if (source === (video.getAttribute('src') || undefined)) return
      video.pause()
      requested = -1
      video.hidden = false
      if (source) video.src = source
      else video.removeAttribute('src')
      video.load()
    }

    function showFallback() {
      onUnavailable()
    }

    function pause() {
      video.pause()
    }

    video.muted = true
    video.addEventListener('play', pause)
    video.addEventListener('error', showFallback)
    video.addEventListener('loadedmetadata', schedule)
    video.addEventListener('loadeddata', schedule)
    video.addEventListener('seeked', schedule)
    compact.addEventListener('change', selectSource)
    reduced.addEventListener('change', selectSource)
    selectSource()
    const unsubscribe = progress.subscribe(schedule)

    return () => {
      unsubscribe()
      cancelAnimationFrame(pending)
      compact.removeEventListener('change', selectSource)
      reduced.removeEventListener('change', selectSource)
      video.removeEventListener('play', pause)
      video.removeEventListener('error', showFallback)
      video.removeEventListener('loadedmetadata', schedule)
      video.removeEventListener('loadeddata', schedule)
      video.removeEventListener('seeked', schedule)
      video.pause()
    }
  }, [progress, onUnavailable])

  return <video ref={ref} className="cinema" muted playsInline preload="auto"
    disablePictureInPicture tabIndex={-1} />
}
