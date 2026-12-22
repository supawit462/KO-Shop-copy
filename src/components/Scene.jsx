// Line drawings of the six steps, redrawn from the recording (118 x 106). Movement is in styles.css under "scenes".
const TEE = 'M9 0L0 6l4 7 4-2v14h18V11l4 2 4-7-9-6c-2 5-14 5-16 0z';
const S = {
  brief: <>
    <path className="fill" d="M38 17h33a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H57l-5 5-1-5H38a4 4 0 0 1-4-4V21a4 4 0 0 1 4-4z" /><path d={TEE} transform="translate(39 20) scale(.52 .58)" /><path className="talk" d="M61 23h9M61 28h9M61 33h6" />
    {[[24, 41, 6.500], [84, 41, 6.500], [54, 47, 5.500]].map(([x, y, r]) => <g key={x}><path className="fill" d={`M${x - r * 1.6} 62v-${r}q0-${r * .9} ${r} -${r * .9}h${r * 1.2}q${r} 0 ${r} ${r * .9}v${r}z`} /><circle className="fill" cx={x} cy={y} r={r} /></g>)}
    <path className="talk" d="M33 58l12-6-3-1M75 58l-12-3 3-2M22 55l6 4" /><path className="fill" d="M14 61h82l10 9v3H4v-3zM4 70h102" /><path className="fill" d="M43 68l4-4 7 1 7-1 4 4-11 1z" />
  </>,
  draw: <>
    <rect className="fill" x="15" y="18" width="80" height="59" rx="5" /><rect x="22" y="25" width="65" height="45" rx="2" opacity=".35" />
    <path className="trace" pathLength="1" d="M45 30l-10 2-8 6 6 10 7-4v21h30V44l7 4 6-10-8-6-10-2q-10 8-20 0" /><g className="pen"><path className="fill" d="M0 0l3-9 16-15 7 7L10-2zM3-9l7 7M16-21l7 7" /></g>
  </>,
  print: <>
    <g className="paper"><path className="white" d="M21 46h67l1 25H20z" /><path className="ink" d="M29 53l9-3 9 3 1 6-5 4H33l-5-4zM59 53l9-3 9 3 1 6-5 4H63l-5-4z" /></g>
    <path className="fill" d="M12 20h86l3 9v15a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V29zM8 29h93M16 24h72" /><path className="slot" d="M14 33h80v11H14z" /><path d="M17 39h74" /><rect className="head-p" x="48" y="33" width="12" height="12" rx="2" /><circle cx="93" cy="24" r="1" />
  </>,
  sew: <>
    <path className="fill" d="M26 27h60a8 8 0 0 1 8 8v26H76V39H45v11H36V39H26zM76 39h18" /><path d="M36 39V25q8-9 20-8M54 25v-7h9v7M81 43h8v5h-8z" /><circle className="spin" cx="96" cy="34" r="6" strokeDasharray="5 2" /><circle cx="96" cy="34" r="3.500" />
    <path className="needle" d="M39 50v11M36 52h6" /><path className="fill" d="M12 62h88v7q0 4-4 4H16q-4 0-4-4z" /><path className="fill" d="M7 57c10 3 20 0 32 1s20-6 32-4 20 5 32 2v9c-12 2-22-2-34 0s-20 3-32 1-20 2-30 0z" /><path className="cloth" d="M7 61c10 3 20 0 32 1s20-6 32-4 20 5 32 2" strokeDasharray="6 4" />
  </>,
  pack: <>
    <path className="fill" d="M20 45V28l38-8v23z" /><path className="slot" d="M20 45l38-2 31 10-37 10z" /><path className="blue shirt" d="M34 35l30-9 14 6-30 11z" /><path className="talk" d="M50 30l5 4 9-6" /><path className="fill" d="M20 45l32 18v13L20 59zM52 63l37-10v13L52 76z" />
    <g className="ok"><circle cx="96" cy="26" r="7" /><path d="M92 26l3 3 5-6" /></g>
  </>,
  ship: <>
    <g className="truck"><path className="fill" d="M25 28h45a3 3 0 0 1 3 3v29H22V31a3 3 0 0 1 3-3zM73 36h13l10 13v11H73zM22 52h51" /><path d="M77 40h8l7 9H77zM92 55h4" /><path className="fill" d={TEE} transform="translate(34 35) scale(.72 .62)" /><circle className="fill" cx="36" cy="61" r="6" /><circle className="fill" cx="85" cy="61" r="6" /><circle cx="36" cy="61" r="2.500" /><circle cx="85" cy="61" r="2.500" /></g>
    <path className="road" d="M0 73h110" strokeDasharray="10 6" /><path className="road" d="M4 37h12M6 52h10" />
  </>,
};
export default function Scene({ n }) { return <svg className={`scene sc-${n}`} viewBox="0 0 118 106" aria-hidden="true">{S[n]}</svg>; }
