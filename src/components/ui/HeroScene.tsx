import { CSSProperties, ReactNode } from 'react';
import LogoIcon from './LogoIcon';
import styles from './HeroScene.module.css';

const vars = (values: Record<string, string | number>) => values as CSSProperties;

const pink = 'text-[#e58bf5]';
const blue = 'text-[#8aa0ff]';
const red = 'text-[#ff7f8f]';
const green = 'text-[#3ddc84]';

// chars and at (start time) pace the typing; the dashboard appears once line 3 is written
const code: { chars: number; at: string; content: ReactNode }[] = [
  { chars: 31, at: '0.4s', content: <><span className={pink}>export</span> <span className={blue}>default</span> <span className={red}>function</span> <span className={green}>App</span>{'() {'}</> },
  { chars: 10, at: '1.25s', content: <>{'  '}<span className={pink}>return</span>{' ('}</> },
  { chars: 17, at: '1.5s', content: <>{'    '}<span className={green}>{'<Dashboard'}</span>{' />'}</> },
  { chars: 4, at: '2.1s', content: '  );' },
  { chars: 1, at: '2.3s', content: '}' },
];

const sideIcons = [
  'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  'M4 20v-6h4v6zM10 20V9h4v11zM16 20V4h4v16z',
  'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 9l8 4.5L20 9',
  'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM3 20c0-3.5 2.5-6 6-6s6 2.5 6 6M16 4.5a3.5 3.5 0 010 6M17.5 14.5c2.2.8 3.5 2.9 3.5 5.5',
  'M12 3l7.8 4.500v9L12 21l-7.8-4.500v-9zM12 15a3 3 0 100-6 3 3 0 000 6z',
];

const bars = [18, 31, 38, 59, 38, 54, 45, 72, 66, 55, 77, 100];

function Icon({ d, width = 2 }: { d: string; width?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

/** Hero illustration: a few lines of code, and the product they turn into. */
export default function HeroScene() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.stage}>
        <div className={styles.editor}>
          <div className={styles.titlebar}>
            <span className="bg-[#ff5f57]" />
            <span className="bg-[#fdc72e]" />
            <span className="bg-[#28b84c]" />
          </div>
          <div className={styles.tabs}>
            <Icon d="M8 6l-6 6 6 6M16 6l6 6-6 6" />
            <div className={styles.tab}>app.tsx <Icon d="M4 4l16 16M20 4L4 20" width={3} /></div>
          </div>
          <div className={styles.code}>
            {code.map(({ chars, at, content }, i) => (
              <div key={i} className={styles.line}>
                <span className={styles.number}>{i + 1}</span>
                <span className={styles.typed} style={vars({ '--chars': chars, '--at': at })}>{content}</span>
                {i === code.length - 1 && <span className={styles.caret} />}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.board}>
          <div className={styles.side}>
            <LogoIcon className={styles.logo} />
            {sideIcons.map((d) => <span key={d}><Icon d={d} /></span>)}
          </div>
          <div className={styles.main}>
            <div className={styles.head}>
              Dashboard
              <span className={styles.bell}><Icon d="M6 17V11a6 6 0 0112 0v6l2 1H4zM10 21h4" /></span>
              <span className={styles.avatar}>
                <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="9" r="4.5" /><path d="M3 24c0-5.5 4-8 9-8s9 2.5 9 8z" /></svg>
              </span>
            </div>
            <div className={styles.stats}>
              {[
                { value: '2,847', label: 'Users', delta: '+12.4%' },
                { value: '€48.2k', label: 'Revenue', delta: '+18.7%' },
                { value: '99.9%', label: 'Uptime' },
              ].map(({ value, label, delta }, i) => (
                <div key={label} className={styles.card} style={vars({ '--i': i })}>
                  <div className={styles.value}>{value}</div>
                  <div className={styles.label}>{label}</div>
                  {delta
                    ? <div className={styles.delta}><Icon d="M12 21V4M5 11l7-7 7 7" width={3} />{delta}</div>
                    : <div className={styles.up} />}
                </div>
              ))}
            </div>
            <div className={styles.chart}>
              {bars.map((height, i) => <span key={i} style={vars({ '--h': height, '--i': i })} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The blue wave behind the scene, stretched over the right of the hero. */
export function HeroWave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1156 553"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[38rem] w-full lg:h-full"
    >
      <defs>
        <linearGradient id="wave-base" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#dce7ff" stopOpacity="0" />
          <stop offset="0.18" stopColor="#c3d5fd" />
          <stop offset="1" stopColor="#a4bffd" />
        </linearGradient>
        <radialGradient id="wave-deep" gradientUnits="userSpaceOnUse" cx="1130" cy="320" r="330">
          <stop offset="0" stopColor="#4a7bff" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#5a88ff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#7aa0ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wave-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.68" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
      </defs>
      <path d="M540 553C690 330 900 220 1156 98V553Z" fill="url(#wave-base)" />
      <path d="M540 553C690 330 900 220 1156 98V553Z" fill="url(#wave-deep)" />
      <rect width="1156" height="553" fill="url(#wave-fade)" />
    </svg>
  );
}
