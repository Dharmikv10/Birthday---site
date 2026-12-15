import { useCallback, useEffect, useRef, useState } from 'react';
import { asset } from './asset';

// Owns a single <audio> element for the whole site.
// Playback only starts from a user gesture (never autoplay).
export function useMusic(src) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(Boolean(src));
  const [time, setTime] = useState({ current: 0, duration: 0 });

  useEffect(() => {
    if (!src) {
      setAvailable(false);
      return undefined;
    }
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.loop = true;
    audio.src = asset(src);
    ref.current = audio;
    setAvailable(true);

    const onTime = () =>
      setTime({ current: audio.currentTime, duration: Number.isFinite(audio.duration) ? audio.duration : 0 });
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onError = () => {
      setAvailable(false);
      setPlaying(false);
    };
    const onReady = () => setAvailable(true);

    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onTime);
    audio.addEventListener('loadedmetadata', onReady);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onTime);
      audio.removeEventListener('loadedmetadata', onReady);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('error', onError);
      audio.removeAttribute('src');
      audio.load();
      ref.current = null;
    };
  }, [src]);

  const play = useCallback(() => {
    const a = ref.current;
    if (a) a.play().catch(() => {});
  }, []);

  const toggle = useCallback(() => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  }, []);

  const seek = useCallback((ratio) => {
    const a = ref.current;
    if (a && Number.isFinite(a.duration)) a.currentTime = ratio * a.duration;
  }, []);

  return { playing, available, time, play, toggle, seek };
}
