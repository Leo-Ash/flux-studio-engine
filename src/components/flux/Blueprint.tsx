import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from './ui';

const layers = [
  { name: 'Typographic spine', label: '01 / Structure', title: 'A clear point of view.', copy: 'An intentional hierarchy. A considered rhythm. Every word and every space earns its place.', detail: 'BASELINE / 8 PX', dimension: 'CONTENT / 12 COLUMNS' },
  { name: 'Motion kinematics', label: '02 / Movement', title: 'Nothing moves by accident.', copy: 'A measured response to every interaction. Motion makes the experience clearer, never louder.', detail: 'EASING / 0.16, 1, 0.3, 1', dimension: 'TRANSITION / 400 MS' },
  { name: 'Performance', label: '03 / Delivery', title: 'Craft extends beneath the surface.', copy: 'Lean assets, accessible controls and edge delivery. Built to feel effortless on the devices your customers actually use.', detail: 'DELIVERY / GLOBAL EDGE', dimension: 'LAYOUT / ADAPTIVE' },
] as const;

export function Blueprint() {
  const [active, setActive] = useState(0);
  const layer = layers[active] ?? layers[0];
  return (
    <section id="blueprint" className="blueprint-section relative overflow-hidden px-6 py-20 md:py-28">
      <div className="relative mx-auto max-w-6xl">
        <div className="flex items-center justify-between border-b border-blueprint-line pb-5 font-mono text-[10px] text-blueprint-ink/70">
          <span>FLX — ENGINEERING STUDY / 001</span><span className="hidden sm:block">DESIGNED WITH INTENT. BUILT TO LAST.</span><Layers className="size-4" />
        </div>
        <Reveal><div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-xl text-4xl leading-tight text-blueprint-ink md:text-5xl">Good design isn't magic.<br /><span className="italic">It's a discipline.</span></h2>
          <p className="max-w-xs text-sm leading-relaxed text-blueprint-ink/70">From the first line to the final detail, a system built around your business.</p>
        </div></Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div className="blueprint-drawing relative aspect-[4/3] border border-blueprint-line" data-layer={active}>
            <span className="absolute left-4 top-3 font-mono text-[9px] text-blueprint-ink/60">FIG. 0{active + 1} / {layer.dimension}</span>
            <svg viewBox="0 0 600 430" className="h-full w-full text-blueprint-ink" role="img" aria-label={`${layer.name} website architecture drawing`}>
              <g fill="none" stroke="currentColor" strokeWidth="1">
                <path className="blueprint-guide" d="M52 85H548M75 65V375M525 65V375M52 355H548" strokeDasharray="3 5" />
                <path d="M97 104H502V333H97Z M97 128H502 M111 116H136 M438 116H488" />
                <path d="M111 151H320V163H111Z M111 174H284V186H111Z M111 205H282 M111 213H266 M111 221H242 M111 248H201V273H111Z" />
                <path className="blueprint-feature" d={active === 0 ? 'M350 149H487V291H350Z M365 166V278 M384 166V278 M403 166V278 M422 166V278 M441 166V278 M460 166V278 M479 166V278' : active === 1 ? 'M350 291V149 M350 291H487 M350 291C371 150 384 149 487 149' : 'M350 290V150 M350 290H487 M363 269H382V290H363Z M396 217H415V290H396Z M429 183H448V290H429Z M462 156H481V290H462Z'} />
                <path d="M111 311H488 M112 311V319 M231 311V319 M355 311V319 M487 311V319 M97 355H502 M97 350V360 M502 350V360" />
              </g>
              <g fill="currentColor" fontFamily="monospace" fontSize="9"><text x="113" y="300">FLUX / CUSTOM HOMEPAGE</text><text x="257" y="373">SCALE 1 : 1</text><text x="360" y="139">0{active + 1} — {active === 0 ? 'GRID' : active === 1 ? 'EASING' : 'DELIVERY'}</text></g>
            </svg>
            <span className="absolute bottom-3 left-4 font-mono text-[9px] text-blueprint-ink/60">{layer.detail}</span><span className="absolute bottom-3 right-4 text-telemetry">+</span>
          </div>
          <div className="flex flex-col justify-between">
            <div role="tablist" aria-label="Architecture layers" className="border-t border-blueprint-line">
              {layers.map((item, index) => <Button key={item.name} role="tab" id={`blueprint-tab-${index}`} aria-selected={active === index} aria-controls="blueprint-panel" variant="ghost" onClick={() => setActive(index)} onKeyDown={(event) => { if (event.key === 'ArrowDown' || event.key === 'ArrowRight' || event.key === 'ArrowUp' || event.key === 'ArrowLeft') { event.preventDefault(); const next = (index + (event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : 2)) % 3; setActive(next); document.getElementById(`blueprint-tab-${next}`)?.focus(); } }} className={`h-auto w-full justify-between rounded-none border-b border-blueprint-line px-0 py-5 text-blueprint-ink hover:bg-blueprint-ink/5 ${active === index ? 'opacity-100' : 'opacity-60'}`}><span className="flex items-center gap-4"><span className="font-mono text-xs">0{index + 1}</span>{item.name}</span><ArrowUpRight className="size-4" /></Button>)}
            </div>
            <div id="blueprint-panel" role="tabpanel" aria-labelledby={`blueprint-tab-${active}`} className="pt-10">
              <p className="font-mono text-[10px] uppercase text-blueprint-ink/60">{layer.label}</p><h3 className="mt-4 text-2xl text-blueprint-ink">{layer.title}</h3><p className="mt-4 max-w-sm text-sm leading-relaxed text-blueprint-ink/70">{layer.copy}</p>
            </div>
          </div>
        </div>
        <div className="mt-10 flex justify-between border-t border-blueprint-line pt-5 font-mono text-[9px] text-blueprint-ink/60"><span>SPEC_ID: FLX-2026</span><span>FORM FOLLOWS PURPOSE.</span></div>
      </div>
    </section>
  );
}