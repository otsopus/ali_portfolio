import { useEffect, useRef } from 'react';
import { advanceMotion, clamp, constrainMotion, createHangingLayout, moveTether, pendulumPose, restingMotion, stringPath } from './hanging-motion.js';

const keepsakes = [
  { id: 'advocacy', label: 'advocacy print', tilt: -5, seed: .025 },
  { id: 'portrait', label: 'Ali’s portrait', tilt: 2, seed: -.025 },
  { id: 'paburrito', label: 'PaBurrito print', tilt: 5, seed: -.025 },
  { id: 'note', label: 'yellow note', tilt: -2, seed: .015 },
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
      ...config, node: root.querySelector(`[data-keepsake="${config.id}"]`),
      line: root.querySelector(`[data-string="${config.id}"]`),
      pin: root.querySelector(`[data-pin="${config.id}"]`), motion: restingMotion(),
    }));
    let frame = 0, previousTime = 0, visible = false, active = null, suppressed = null;

    const draw = item => {
      if (!item.tether) return;
      const pose = pendulumPose(item.motion, item.tether);
      const dx = pose.x - item.tether.anchor.x;
      const dy = pose.y - item.tether.anchor.y - item.restLength;
      item.node.style.transform = 'translate3d(' + dx.toFixed(2) + 'px, ' + dy.toFixed(2) + 'px, 0) rotate(' + (item.baseTilt + pose.rotation).toFixed(2) + 'deg)';
      item.line.setAttribute('d', stringPath(item.tether.anchor, pose));
    };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; previousTime = 0; };
    const settle = () => { items.forEach(item => { Object.assign(item.motion, restingMotion()); draw(item); }); };
    const reset = () => { items.forEach(item => { item.tether.length = item.restLength; }); settle(); };
    const tick = time => {
      frame = 0;
      const elapsed = previousTime ? (time - previousTime) / 1000 : 1 / 60;
      previousTime = time;
      let moving = false;
      for (const item of items) {
        if (active?.item !== item || !active.moved) {
          if (preference.matches) Object.assign(item.motion, restingMotion());
          else moving = advanceMotion(item.motion, elapsed, item.tether.length) || moving;
          constrainMotion(item.motion, item.tether);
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
        if (cancelled || performance.now() - drag.lastTime > 100) drag.item.motion.omega = 0;
        if (preference.matches) { Object.assign(drag.item.motion, restingMotion()); draw(drag.item); }
        else schedule();
      }
    };
    let measuredSizes = '';
    const measure = () => {
      const width = root.clientWidth;
      const compact = getComputedStyle(root).getPropertyValue('--hanging-compact').trim() === '1';
      const sizes = items.map(item => ({ id: item.id, width: item.node.offsetWidth, height: item.node.offsetHeight }));
      const signature = JSON.stringify({ width, compact, sizes });
      // Our own height updates must not erase a user's adjusted strings.
      if (signature === measuredSizes) return;
      measuredSizes = signature;
      finish(true); stop();
      const layout = createHangingLayout(width, sizes, compact);
      root.parentElement.style.height = layout.height + 'px';
      svg.setAttribute('viewBox', '0 0 ' + width + ' ' + layout.height);
      root.querySelector('.hanging-cord').setAttribute('d', 'M 8 16 Q ' + width / 2 + ' 42 ' + (width - 8) + ' 16');
      items.forEach(item => {
        item.tether = layout.tethers.find(tether => tether.id === item.id);
        item.restLength = item.tether.length;
        item.baseTilt = compact ? item.tilt * .6 : item.tilt;
        Object.assign(item.motion, restingMotion());
        item.node.style.left = (item.tether.anchor.x - item.tether.width / 2) + 'px';
        item.node.style.top = item.tether.top + 'px';
        item.pin.setAttribute('cx', item.tether.anchor.x);
        item.pin.setAttribute('cy', item.tether.anchor.y);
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
        if (!preference.matches) items.forEach(item => { item.motion.theta = item.seed; constrainMotion(item.motion, item.tether); });
        schedule();
      } else { finish(true); stop(); settle(); }
    }, { threshold: 0 });
    observer.observe(root);
    const onVisibility = () => { if (document.hidden) { finish(true); stop(); settle(); } };
    const onPreference = () => { finish(true); stop(); settle(); };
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
          start: pendulumPose(item.motion, item.tether), lastTime: performance.now(), moved: false };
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
        const oldAngle = s.theta;
        moveTether(s, item.tether, { x: active.start.x + dx, y: active.start.y + dy }, root.clientHeight);
        s.omega = clamp((s.theta - oldAngle) / elapsed, -1.2, 1.2);
        s.tilt = preference.matches ? 0 : clamp(s.theta * 180 / Math.PI * .65, -10, 10);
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
        const pose = pendulumPose(item.motion, item.tether);
        moveTether(item.motion, item.tether, { x: pose.x + offset[0], y: pose.y + offset[1] }, root.clientHeight);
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
    <p className="hanging-help" id="hanging-help">Drag a clip. Find its swing.<span className="hanging-sr-only"> Drag up or down to change the string length. Use the arrow keys on a focused clip to move it. Press Escape to reset the keepsakes. On touch screens, drag the clips to keep page scrolling available.</span></p>
  </div>;
}
