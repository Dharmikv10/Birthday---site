import { Music2, Pause, Play } from 'lucide-react';

const fmt = (s) => {
  if (!Number.isFinite(s) || s <= 0) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
};

export default function MusicPlayer({ music, player }) {
  const { playing, available, time, toggle, seek } = player;
  const pct = time.duration ? (time.current / time.duration) * 100 : 0;

  return (
    <aside className={`player${playing ? ' is-playing' : ''}${available ? '' : ' is-empty'}`} aria-label="Music player">
      <div className="player__disc" aria-hidden="true">
        <div className="player__vinyl">
          <span className="player__label">
            <Music2 size={10} strokeWidth={2} />
          </span>
        </div>
      </div>

      <div className="player__info">
        <p className="player__title">{available ? music.title : 'Add your song'}</p>
        <p className="player__artist">{available ? music.artist : 'public/music/song.mp3'}</p>
      </div>

      <div className="player__bars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} style={{ animationDelay: `${i * 0.17}s` }} />
        ))}
      </div>

      <button
        type="button"
        className="player__btn"
        onClick={toggle}
        disabled={!available}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? <Pause size={16} fill="currentColor" strokeWidth={0} /> : <Play size={16} fill="currentColor" strokeWidth={0} />}
      </button>

      <div className="player__progress">
        <span className="player__time">{fmt(time.current)}</span>
        <input
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={pct}
          disabled={!available}
          onChange={(e) => seek(Number(e.target.value) / 100)}
          aria-label="Seek"
          style={{ '--pct': `${pct}%` }}
        />
        <span className="player__time">{fmt(time.duration)}</span>
      </div>
    </aside>
  );
}
