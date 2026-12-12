import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { asset } from '../content';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// posisi label: [geser x, geser y, rata]
const LABEL = { r: [1.6, 0.8, 'start'], l: [-1.6, 0.8, 'end'], b: [0, 2.8, 'middle'] };

export default function RouteMap({ viewBox, places, route, trigger, label }) {
  const svg = useRef(null);
  const first = useRef(viewBox);
  // ukuran titik dan huruf mengikuti lebar bingkai agar tetap terbaca
  const unit = viewBox[2] / 100;
  const d = places.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.to(svg.current, { attr: { viewBox: viewBox.join(' ') }, duration: reduce ? 0 : 0.8, ease: 'power1.inOut' });
  }, { dependencies: [viewBox.join(' ')] });

  useGSAP(() => {
    if (!route) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        svg.current.querySelector('.rute-topeng'),
        { strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: { trigger: trigger.current, start: 'top 75%', end: 'bottom bottom', scrub: true },
        },
      );
    });
  }, { dependencies: [route, d], revertOnUpdate: true });

  return (
    <svg ref={svg} className="peta" viewBox={first.current.join(' ')} role="img" aria-label={label}>
      <image href={asset('peta-daratan.svg')} x="0" y="0" width="1520" height="640" />
      {route && (
        <>
          <mask id="topeng-rute" maskUnits="userSpaceOnUse" x="0" y="0" width="1520" height="640">
            <path className="rute-topeng" d={d} pathLength="1000" fill="none" stroke="#fff" strokeWidth={unit * 2} strokeDasharray="1000" />
          </mask>
          <path className="rute" d={d} fill="none" mask="url(#topeng-rute)" strokeWidth={unit * 0.8} strokeDasharray={`0 ${unit * 1.8}`} />
        </>
      )}
      {places.map((p, i) => {
        const [dx, dy, anchor] = LABEL[p.side];
        return (
          <g key={p.name} transform={`translate(${p.x} ${p.y})`}>
            <circle r={unit * (route ? 2.2 : 1.2)} />
            {route && <text className="nomor" y={unit} textAnchor="middle" fontSize={unit * 2.8}>{i + 1}</text>}
            <text x={dx * unit * 1.8} y={dy * unit * 1.6} textAnchor={anchor} fontSize={unit * 4}>{p.name}</text>
          </g>
        );
      })}
    </svg>
  );
}
