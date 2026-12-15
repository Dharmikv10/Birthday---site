import { motion } from 'framer-motion';

const PETAL_ANGLES = [0, 72, 144, 216, 288];

export function Flower({ size = 120, petal = '#e6b0b6', center = '#d4b072', className, style }) {
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="-50 -50 100 100" aria-hidden="true">
      {PETAL_ANGLES.map((a) => (
        <ellipse key={a} cx="0" cy="-23" rx="13" ry="23" fill={petal} opacity="0.82" transform={`rotate(${a})`} />
      ))}
      {PETAL_ANGLES.map((a) => (
        <path
          key={`v${a}`}
          d="M0 -8 L0 -38"
          stroke="#fff"
          strokeOpacity="0.35"
          strokeWidth="0.8"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="9" fill={center} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx="0" cy="-5" r="1.3" fill="#8a6a35" opacity="0.7" transform={`rotate(${a})`} />
      ))}
    </svg>
  );
}

export function Star4({ size = 16, color = '#d4b072', className, style }) {
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="-12 -12 24 24" aria-hidden="true">
      <path d="M0 -11 C1 -3 3 -1 11 0 C3 1 1 3 0 11 C-1 3 -3 1 -11 0 C-3 -1 -1 -3 0 -11Z" fill={color} />
    </svg>
  );
}

export function HeartIcon({ size = 20, color = 'currentColor', className, style }) {
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 28C4 19 4 9 10 7c3-1 5 1 6 3 1-2 3-4 6-3 6 2 6 12-6 21z" fill={color} />
    </svg>
  );
}

// Delicate pressed flower sprig used on the letter
export function PressedFlower({ className, style }) {
  const bloom = (x, y, s, rot, petal) => (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {PETAL_ANGLES.map((a) => (
        <ellipse key={a} cx="0" cy="-15" rx="8" ry="15" fill={petal} transform={`rotate(${a})`} />
      ))}
      <circle r="5.5" fill="#c9a45c" />
    </g>
  );
  return (
    <svg className={className} style={style} viewBox="0 0 170 270" aria-hidden="true">
      <g style={{ mixBlendMode: 'multiply' }} opacity="0.85">
        <path d="M86 262 C80 205, 96 150, 88 84" fill="none" stroke="#8d9a70" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M84 190 C58 178, 44 158, 40 138 C64 142, 80 160, 84 190Z" fill="#a3ae86" />
        <path d="M88 150 C112 142, 128 124, 132 104 C108 108, 92 126, 88 150Z" fill="#a3ae86" />
        <path d="M86 225 C108 220, 122 206, 128 190 C106 192, 90 206, 86 225Z" fill="#b2bb96" />
        <path d="M86 120 C70 110, 52 108, 44 92" fill="none" stroke="#8d9a70" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M90 100 C104 90, 120 82, 128 66" fill="none" stroke="#8d9a70" strokeWidth="1.6" strokeLinecap="round" />
        {bloom(88, 66, 1, 8, '#dba5ab')}
        {bloom(44, 88, 0.62, -20, '#e6bcc0')}
        {bloom(128, 62, 0.58, 25, '#e6bcc0')}
        <circle cx="62" cy="104" r="2.6" fill="#c9a45c" />
        <circle cx="112" cy="124" r="2.2" fill="#c9a45c" />
      </g>
    </svg>
  );
}

// Thin ornamental divider
export function Divider({ className }) {
  return (
    <svg className={className} width="180" height="24" viewBox="0 0 180 24" aria-hidden="true">
      <path d="M4 12 H70" stroke="#c9a45c" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      <path d="M110 12 H176" stroke="#c9a45c" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      <path
        d="M90 4 C92 9 96 11 101 12 C96 13 92 15 90 20 C88 15 84 13 79 12 C84 11 88 9 90 4Z"
        fill="#c9a45c"
        opacity="0.85"
      />
      <circle cx="74" cy="12" r="1.6" fill="#c9a45c" opacity="0.7" />
      <circle cx="106" cy="12" r="1.6" fill="#c9a45c" opacity="0.7" />
    </svg>
  );
}

// Glowing heart with little flowers and stars for the finale
export function FinaleArt({ active = true }) {
  const heart =
    'M150 218 C62 152 40 92 90 64 C120 48 143 63 150 84 C157 63 180 48 210 64 C260 92 238 152 150 218Z';
  return (
    <svg className="finale-art" viewBox="0 0 300 270" aria-hidden="true">
      <defs>
        <filter id="finaleGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <radialGradient id="heartFill" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#f2cf8d" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#c98b94" stopOpacity="0.12" />
        </radialGradient>
      </defs>
      <motion.path
        d={heart}
        fill="none"
        stroke="#e8c887"
        strokeWidth="5"
        filter="url(#finaleGlow)"
        opacity="0.55"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.6, ease: 'easeInOut' }}
      />
      <motion.path
        d={heart}
        fill="url(#heartFill)"
        stroke="#f0d9a2"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0, fillOpacity: 0 }}
        whileInView={{ pathLength: 1, fillOpacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.6, ease: 'easeInOut', fillOpacity: { delay: 1.6, duration: 1.4 } }}
      />
      <g className={active ? 'finale-art__sway' : ''}>
        <g transform="translate(58 196) rotate(-18)">
          <foreignObject x="-26" y="-26" width="52" height="52">
            <Flower size={52} petal="#e9b9be" />
          </foreignObject>
        </g>
        <g transform="translate(248 188) rotate(14)">
          <foreignObject x="-20" y="-20" width="40" height="40">
            <Flower size={40} petal="#f1d6a0" center="#c98b94" />
          </foreignObject>
        </g>
        <g transform="translate(150 246) rotate(6)">
          <foreignObject x="-16" y="-16" width="32" height="32">
            <Flower size={32} petal="#e9b9be" />
          </foreignObject>
        </g>
      </g>
      {[
        [40, 40, 10, 0],
        [260, 52, 14, 0.8],
        [222, 22, 8, 1.6],
        [78, 18, 7, 2.2],
        [20, 130, 6, 1.2],
        [284, 130, 7, 0.4],
      ].map(([x, y, s, d]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
          <g className="twinkle" style={{ animationDelay: `${d}s` }}>
            <path
              d={`M0 ${-s} C${s * 0.1} ${-s * 0.3} ${s * 0.3} ${-s * 0.1} ${s} 0 C${s * 0.3} ${s * 0.1} ${s * 0.1} ${s * 0.3} 0 ${s} C${-s * 0.1} ${s * 0.3} ${-s * 0.3} ${s * 0.1} ${-s} 0 C${-s * 0.3} ${-s * 0.1} ${-s * 0.1} ${-s * 0.3} 0 ${-s}Z`}
              fill="#f2d9a4"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
