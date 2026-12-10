import { useEffect, useRef } from 'react';
import { advanceMotion, clamp, constrainMotion, restingMotion, stringPath } from './hanging-motion.js';

const keepsakes = [
  { id: 'advocacy', anchor: .15, label: 'advocacy print', seed: 7 },
  { id: 'portrait', anchor: .51, label: 'Ali’s portrait', seed: -5 },
  { id: 'paburrito', anchor: .88, label: 'PaBurrito print', seed: 8 },
  { id: 'note', anchor: .08, label: 'yellow note', seed: -7 },
];
const asset = name => `/assets/${name}.webp`;

function Clip({ id }) {
  const item = keepsakes.find(item => item.id === id);
  return <button className="string-clip" type="button" aria-label={`Tug ${item.label}`} aria-describedby="hanging-help">
    <svg viewBox="0 0 24 32" fill="none" aria-hidden="true"><path d="M8 20V7a4 4 0 0 1 8 0v13M10 18V8a2 2 0 0 1 4 0v10" /><path className="clip-grip" d="M5 18h14l-1 10H6L5 18Z" /><path d="M9 23h6" /></svg>
  </button>;
}

export default function HangingScrapbook() {
  const stage = useRef(null);
  const controls = useRef(null);

  useEffect(() => {
    const root = stage.current;
    const svg = root.querySelector('.hanging-strings');
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const items = keepsakes.map(config => ({
      ...config, anchorRatio: config.anchor, node: root.querySelector(`[data-keepsake="${config.id}"]`),
      line: root.querySelector(`[data-string="${config.id}"]`),
      pin: root.querySelector(`[data-pin="${config.id}"]`), motion: restingMotion(),
    }));
    let frame = 0, previousTime = 0, visible = false, active = null, suppressed = null;

    const draw = item => {
      const { motion: s, home, anchor } = item;
      if (!home) return;
      item.node.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) rotate(${s.angle.toFixed(2)}deg)`;
      item.line.setAttribute('d', stringPath(anchor, { x: home.x + s.x, y: home.y + s.y - 12 }));
    };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; previousTime = 0; };
    const reset = () => { items.forEach(item => { Object.assign(item.motion, restingMotion()); draw(item); }); };
    const tick = time => {
      frame = 0;
      const elapsed = previousTime ? (time - previousTime) / 1000 : 1 / 60;
      previousTime = time;
      let moving = false;
      for (const item of items) {
        if (active?.item !== item || !active.moved) {
          if (preference.matches) Object.assign(item.motion, restingMotion());
          else moving = advanceMotion(item.motion, elapsed) || moving;
          constrainMotion(item.motion, item.bounds);
        }
        draw(item);
      }
      if (moving && visible && !document.hidden) frame = requestAnimationFrame(tick);
      else previousTime = 0;
    };
    const schedule = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const finish = (cancelled = false) => {
      if (!active) return;
      const drag = active;
      active = null;
      drag.item.node.classList.remove('is-dragging');
      root.classList.remove('is-dragging');
      if (drag.item.node.hasPointerCapture(drag.pointerId)) drag.item.node.releasePointerCapture(drag.pointerId);
      if (drag.moved) {
        suppressed = { id: drag.item.id, until: performance.now() + 450 };
        if (cancelled || performance.now() - drag.lastTime > 100) drag.item.motion.vx = drag.item.motion.vy = 0;
        if (preference.matches) { Object.assign(drag.item.motion, restingMotion()); draw(drag.item); }
        else schedule();
      }
    };
    const measure = () => {
      finish(true);
      stop();
      const box = root.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${root.clientWidth} ${root.clientHeight}`);
      root.querySelector('.hanging-cord').setAttribute('d', `M 8 16 Q ${root.clientWidth / 2} 42 ${root.clientWidth - 8} 16`);
      items.forEach(item => {
        Object.assign(item.motion, restingMotion());
        item.node.style.transform = '';
        const bounds = item.node.getBoundingClientRect();
        item.home = { x: item.node.offsetLeft + item.node.offsetWidth / 2, y: item.node.offsetTop };
        item.anchor = { x: root.clientWidth * item.anchorRatio, y: 16 + 52 * item.anchorRatio * (1 - item.anchorRatio) };
        // Keep a print within the composition while still allowing a satisfying tug.
        item.bounds = {
          minX: Math.max(-100, Math.min(0, box.left + 8 - bounds.left)),
          maxX: Math.min(100, Math.max(0, box.right - 8 - bounds.right)),
          minY: Math.max(-60, Math.min(0, box.top + 36 - bounds.top)),
          maxY: Math.min(70, Math.max(0, box.bottom - 20 - bounds.bottom)),
        };
        item.pin.setAttribute('cx', item.anchor.x);
        item.pin.setAttribute('cy', item.anchor.y);
        draw(item);
      });
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(root);
    items.forEach(item => resize.observe(item.node));
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) {
        if (!preference.matches) items.forEach(item => { item.motion.angle = item.seed; item.motion.vx = item.seed * 2; });
        schedule();
      } else { finish(true); stop(); reset(); }
    }, { threshold: 0 });
    observer.observe(root);
    const onVisibility = () => { if (document.hidden) { finish(true); stop(); reset(); } };
    const onPreference = () => { finish(true); stop(); reset(); };
    const onWindowBlur = () => finish(true);
    document.addEventListener('visibilitychange', onVisibility);
    preference.addEventListener('change', onPreference);
    window.addEventListener('blur', onWindowBlur);

    controls.current = {
      down(event) {
        if (!event.isPrimary || event.button !== 0 || active) return;
        const node = event.target.closest('[data-keepsake]');
        const item = items.find(item => item.node === node);
        if (!item || (event.pointerType !== 'mouse' && !event.target.closest('.string-clip'))) return;
        // Capture only after a real drag, so a normal artwork click remains a link.
        active = { item, pointerId: event.pointerId, x: event.clientX, y: event.clientY,
          startX: item.motion.x, startY: item.motion.y, lastTime: performance.now(), moved: false };
      },
      move(event) {
        if (!active || event.pointerId !== active.pointerId) return;
        const dx = event.clientX - active.x, dy = event.clientY - active.y;
        if (!active.moved && Math.hypot(dx, dy) < 5) return;
        if (!active.moved) {
          active.moved = true;
          active.item.node.setPointerCapture(event.pointerId);
          active.item.node.classList.add('is-dragging');
          root.classList.add('is-dragging');
        }
        event.preventDefault();
        const item = active.item, s = item.motion, now = performance.now();
        const elapsed = Math.max(.008, (now - active.lastTime) / 1000);
        const x = clamp(active.startX + dx, item.bounds.minX, item.bounds.maxX);
        const y = clamp(active.startY + dy, item.bounds.minY, item.bounds.maxY);
        s.vx = clamp((x - s.x) / elapsed, -350, 350);
        s.vy = clamp((y - s.y) / elapsed, -250, 250);
        s.x = x; s.y = y; s.angle = preference.matches ? 0 : clamp(-dx * .12, -12, 12);
        active.lastTime = now;
        schedule();
      },
      up(event) { if (event.pointerId === active?.pointerId) finish(event.type !== 'pointerup'); },
      click(event) {
        if (event.detail && suppressed?.until > performance.now() && event.target.closest('[data-keepsake]')?.dataset.keepsake === suppressed.id) {
          event.preventDefault(); event.stopPropagation();
        }
      },
      key(event) {
        if (!event.target.closest('.string-clip') || event.altKey || event.ctrlKey || event.metaKey) return;
        const item = items.find(item => item.id === event.target.closest('[data-keepsake]').dataset.keepsake);
        const offsets = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] };
        if (event.key === 'Escape' || event.key === 'Home') {
          event.preventDefault(); finish(true); stop(); reset(); return;
        }
        const offset = offsets[event.key];
        if (!offset) return;
        event.preventDefault();
        item.motion.x += offset[0]; item.motion.y += offset[1];
        constrainMotion(item.motion, item.bounds);
        draw(item);
        if (!preference.matches) schedule();
      },
    };
    return () => {
      finish(true); stop(); resize.disconnect(); observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      preference.removeEventListener('change', onPreference);
      window.removeEventListener('blur', onWindowBlur);
      controls.current = null;
    };
  }, []);

  return <div ref={stage} className="hanging-stage"
    onPointerDown={event => controls.current?.down(event)} onPointerMove={event => controls.current?.move(event)}
    onPointerUp={event => controls.current?.up(event)} onPointerCancel={event => controls.current?.up(event)}
    onLostPointerCapture={event => controls.current?.up(event)} onClickCapture={event => controls.current?.click(event)}
    onKeyDown={event => controls.current?.key(event)} onDragStart={event => event.preventDefault()}>
    <svg className="hanging-strings" fill="none" aria-hidden="true"><path className="hanging-cord" />{keepsakes.map(item => <g key={item.id}><path data-string={item.id} /><circle data-pin={item.id} r="2.6" /></g>)}</svg>
    <div className="hanging-item print-one" data-keepsake="advocacy"><Clip id="advocacy" /><a className="art-print" href="#project/advocacy" aria-label="Explore Ali’s advocacy designs"><img src={asset('human-rights')} alt="" width="380" height="380" draggable="false" /><span>stories with purpose</span></a></div>
    <figure className="hanging-item portrait-print" data-keepsake="portrait"><Clip id="portrait" /><div className="portrait-ground"><img src={asset('ali-portrait')} alt="Ali Domingo in her UP graduation attire" width="1033" height="1549" fetchPriority="high" draggable="false" /></div><figcaption>hi, that’s me!</figcaption></figure>
    <div className="hanging-item print-two" data-keepsake="paburrito"><Clip id="paburrito" /><a className="art-print" href="#project/paburrito" aria-label="Explore the PaBurrito project"><img src={asset('paburrito-launch')} alt="" width="648" height="810" draggable="false" /><span>ideas, made real.</span></a></div>
    <div className="hanging-item scrapbook-note" data-keepsake="note"><Clip id="note" /><span>A little strategy.<br />A lot of heart.</span><svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m12 2 2.7 6.6L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-3.4Z" /></svg></div>
    <p className="hanging-help" id="hanging-help">Drag a clip. Let it swing.<span className="hanging-sr-only"> Use the arrow keys on a focused clip to tug it. Press Escape to reset the keepsakes. On touch screens, drag the clips to keep page scrolling available.</span></p>
  </div>;
}
