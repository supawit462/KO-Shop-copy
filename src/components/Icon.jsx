const P = {
  arrow: 'M6 18L18 6M8 6h10v10', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7', back: 'M20 12H4M10 6l-6 6 6 6', up: 'M12 20V4M6 10l6-6 6 6', down: 'M12 4v16M6 14l6 6 6-6',
  close: 'M5 5l14 14M19 5L5 19', menu: 'M4 7h16M4 12h16M4 17h16', pause: 'M8 5v14M16 5v14', play: 'M7 4l13 8-13 8z', expand: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  zoom: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500L20 20M10.500 7.500v6M7.500 10.500h6',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5',
  moon: 'M19 15A8.500 8.500 0 0 1 9 5a8.500 8.500 0 1 0 10 10zM17 3v5M14.500 5.500h5',
  phone: 'M6 3h3l2 5-2.500 2a12 12 0 0 0 5.500 5.500l2-2.500 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2zM15 3a6 6 0 0 1 6 6M15 6.500a2.500 2.500 0 0 1 2.500 2.500',
  pin: 'M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 7.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z', nav: 'M21 3L3 10l8 3 3 8z',
  line: 'M12 4c5 0 9 3 9 7 0 3-3 6-9 9.500v-3C7 17.500 3 15 3 11s4-7 9-7zM7.500 9v4h1.500M11 9v4M13 13V9l2.500 4V9', qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 20h2M18 18h2v2h-2z',
  shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4',
};
export default function Icon({ n, s = 1.4 }) {
  if (n === 'facebook') return <svg className="icon" style={{ width: `${s}rem`, height: `${s}rem` }} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.500 22v-9h3l.5-3.500h-3.500V7.300c0-1 .3-1.700 1.800-1.700H17V2.400C16.700 2.300 15.600 2.200 14.300 2.200c-2.600 0-4.400 1.600-4.400 4.600v2.700H7V13h2.900v9z" /></svg>;
  return <svg className="icon" style={{ width: `${s}rem`, height: `${s}rem` }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>;
}
export const Person = () => <svg className="icon person" viewBox="0 0 12 24" aria-hidden="true"><circle cx="6" cy="4" r="3" /><path d="M3 8h6l1 7H8.500L8 23H4l-.5-8H2z" /></svg>;
