(() => {
  const $ = id => document.getElementById(id);
  const canvas = $('sky'), ctx = canvas.getContext('2d');
  const shelf = $('shelf'), essay = $('essay');
  const route = $('open').hash;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = Math.PI * 2;
  let seed = 4809;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const normal = () => (random() + random() + random() + random() - 2) * 1.74;
  const mix = (a, b, t) => a + (b - a) * t;
  const unit = x => Math.min(1, Math.max(0, x));
  const ease = x => x * x * (3 - 2 * x);
  function passage() {
    const target = $(location.hash.slice(1));
    return target?.matches('#reading, #reading [tabindex="-1"]') ? target : null;
  }
  const isStory = () => location.hash === route || Boolean(passage());
  let reading = isStory(), progress = Number(reading);
  let width, height, startX, startY, radius, mobile, frame, last, angle = 0;
  let shelfY = 0, fromShelf = false;
  const title = document.title;
  history.scrollRestoration = 'manual';

  // The ink, star clusters and gas all follow the same two winding arms.
  function point(r, spread, offset = 0) {
    const arm = random() < .5 ? 0 : Math.PI;
    const a = arm + 3.12 * Math.log(.135 + r) + .23 +
      .095 * Math.sin(16 * r + arm) + normal() * spread + offset;
    return { x: r * Math.cos(a), y: r * Math.sin(a) };
  }

  const stars = Array.from({length: 6900}, () => {
    const r = .012 + random() ** 1.53 * .95;
    return {
      ...point(r, .09 + .037 / (r + .05) + (random() < .22 ? .45 : 0)),
      z: normal() * (.009 + .017 * r),
      size: .38 + random() ** 3 * 1.1,
      brightness: (.23 + random() * .77) * unit((1 - r) * 4),
      tint: random(), phase: random() * tau
    };
  });
  const background = Array.from({length: 2600}, () => ({
    x: random(), y: random(), size: .2 + random() ** 7 * 1.18,
    opacity: random() * .75, phase: random() * tau
  }));
  const beacons = [[-.86,-.48,6],[.84,.19,5],[-.58,.58,4],[.22,-.78,3],[.52,.6,4],[-.17,-.42,3],[.73,-.42,5]];

  // Paint diffuse gas and small unresolved stars once, then orbit this layer
  // behind the individually projected stars. All textures are made in memory.
  function surface(n) {
    const c = document.createElement('canvas');
    c.width = c.height = n;
    return c.getContext('2d');
  }
  function glow(rgb) {
    const g = surface(80);
    const light = g.createRadialGradient(40,40,0,40,40,40);
    for (const [r, alpha] of [[0,1],[.17,.76],[.46,.3],[.76,.06],[1,0]])
      light.addColorStop(r, 'rgba(' + rgb + ',' + alpha + ')');
    g.fillStyle = light;
    g.fillRect(0,0,80,80);
    return g.canvas;
  }
  const lights = ['75,113,255','167,170,255','124,65,193','250,161,151','255,210,153','255,250,221','7,6,22'].map(glow);
  let dust;
  function cloud() {
    const n = 1750, half = n / 2;
    const c = surface(n);

    c.translate(half,half);
    function dab(p, scale, tint, alpha) {
      const radius = half * scale;
      c.globalAlpha = alpha;
      c.drawImage(lights[tint],p.x*half-radius,p.y*half-radius,radius*2,radius*2);
    }
    c.globalCompositeOperation = 'lighter';
    const origin = {x:0,y:0};
    dab(origin,1,0,.21);
    dab(origin,.65,2,.22);
    for (let i = 0; i < 5600; i++) {
      const r = .04 + random() * .9;
      const p = point(r,.17 + .04 / r);
      dab(p,.032+random()*.105,random()<.4 ? 2 : 0,.017*(1-r)*unit(r*4));
    }
    for (let i = 0; i < 1400; i++) {
      const r = .065 + random() * .86;
      const p = point(r,.091 + .017 / r, i%4 === 0 ? .55 : 0);
      const tint = random()<.12 ? 3 : random()<.44 ? 1 : 0;
      for (let j = 0; j < 19; j++) {
        const offset = .012 + random() * .034;
        const pos = {x:p.x+normal()*offset,y:p.y+normal()*offset};
        dab(pos,.004+random()**2*.034,tint,.098*(1-r)*unit(r*4));
      }
    }
    c.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 5400; i++) {
      const r = .075 + random()*.66;
      dab(point(r,.06, -.28),.004+random()*.042,6,.16*(1-r));
    }
    c.globalCompositeOperation = 'lighter';
    for (let i=0; i<83000; i++) {
      const r = random() ** 1.1 * .99;
      const p = point(r,random()<.3 ? .64 : .145+.018/(r+.04));
      c.fillStyle = i%5 === 0 ? '#ffcf9e' : '#bad7ff';
      c.globalAlpha = (.06+random()**3*.65)*unit((.97-r)*3);
      const size = .5 + random() ** 5 * 1.65;
      c.fillRect(p.x*half,p.y*half,size,size);
    }
    // Soften the hot, overlapping arms near the core.
    c.globalCompositeOperation = 'destination-out';
    dab(origin,.32,6,.77);
    c.globalCompositeOperation = 'lighter';
    dab(origin,.39,3,.34);
    dab(origin,.235,4,.56);
    dab(origin,.15,4,.76);
    dab(origin,.082,5,.93);
    dab(origin,.05,5,1);
    return c.canvas;
  }

  function measure() {
    canvas.hidden = !reading && $('open').hidden;
    width = innerWidth;
    height = innerHeight;
    mobile = width <= 760;
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const box = $('orbit').getBoundingClientRect();
    startX = box.x + box.width / 2;
    startY = box.y + box.height / 2 + (reading ? -shelfY : 0);
    radius = Math.min(box.width*.51,box.height*.56);
  }

  function sparkle(x,y,s,day) {
    ctx.save();
    ctx.translate(x,y);
    if (!day) ctx.drawImage(lights[1],-2*s,-2*s,4*s,4*s);
    ctx.beginPath();
    ctx.moveTo(0,-s*1.25);
    ctx.quadraticCurveTo(.08*s,-.08*s,s,0);
    ctx.quadraticCurveTo(.08*s,.08*s,0,s*1.25);
    ctx.quadraticCurveTo(-.08*s,.08*s,-s,0);
    ctx.quadraticCurveTo(-.08*s,-.08*s,0,-s*1.25);
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    const t = ease(progress);
    const night = ease(unit(t*1.9));
    const depth = reading ? unit(scrollY / (height*.85)) : 0;
    const cx = mix(startX,width*(mobile ? .54 : .725),t);
    const cy = mix(startY,height*(mobile ? .645 : .475),t) - depth*height*.13;
    const size = mix(radius,mobile ? Math.min(width*.86,height*.463) : Math.min(width*.47,height*.85),t);
    const spin = t * (angle + .72);
    const lean = -.34 - t*.12;
    const flatten = .74 - t*.17;
    const cos = Math.cos(spin), sin = Math.sin(spin);
    $('paper').style.opacity = 1-night;
    canvas.style.opacity = 1 - .86 * ease(depth);
    ctx.clearRect(0,0,width,height);
    if (night) {
      ctx.globalAlpha = night;
      ctx.fillStyle = '#040713';
      ctx.fillRect(0,0,width,height);
      ctx.fillStyle = '#cfdeff';
      for (const p of background) {
        ctx.globalAlpha = night*p.opacity*(.77+.23*Math.sin(angle*92+p.phase));
        ctx.fillRect(width*p.x,height*p.y,p.size,p.size);
      }
    }
    ctx.save();
    ctx.translate(cx,cy);
    ctx.rotate(lean);
    if (t > .3) {
      dust ||= cloud();
      ctx.save();
      ctx.scale(1,flatten);
      ctx.rotate(spin);
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = ease(unit((t-.3)*1.6));
      ctx.drawImage(dust,-size,-size,size*2,size*2);
      ctx.restore();
    }

    const bright = night > .5;
    const ink = '#12438b';
    const scale = Math.min(1,radius/176);
    ctx.globalCompositeOperation = bright ? 'lighter' : 'source-over';
    for (const p of stars) {
      const X = p.x*cos-p.y*sin, Y = p.x*sin+p.y*cos;
      const x = X*size, y = (Y*flatten+p.z)*size;
      const s = p.size*mix(scale,1+Y*.23,t);
      ctx.globalAlpha = p.brightness*(bright ? .8+.19*Math.sin(angle*84+p.phase) : .96);
      ctx.fillStyle = !bright ? ink : p.tint<.15 ? '#ffdaac' : p.tint<.62 ? '#acd4ff' : '#fffbff';
      if (bright && p.size>1.38) ctx.drawImage(lights[p.tint<.15 ? 4:0],x-5*s,y-5*s,s*10,s*10);
      ctx.fillRect(x,y,s*1.33,s*1.33);
    }
    ctx.restore();
    ctx.fillStyle = bright ? '#ffffff' : ink;
    ctx.globalAlpha = .95;
    for (const [x,y,r] of beacons) {
      const a = angle*t;
      sparkle(cx+(x*Math.cos(a)-y*Math.sin(a))*size,cy+(x*Math.sin(a)+y*Math.cos(a))*size,r*scale*(1+t*.48),!bright);
    }
    if (bright) {
      const shade = mobile ? ctx.createLinearGradient(0,0,0,height) : ctx.createLinearGradient(0,0,width,0);
      shade.addColorStop(0,'rgba(3,6,17,.8)');
      shade.addColorStop(mobile ? .36 : .28,'rgba(3,6,17,.56)');
      shade.addColorStop(mobile ? .55 : .6,'rgba(3,6,17,0)');
      ctx.fillStyle = shade;
      ctx.fillRect(0,0,width,height);
    }
  }

  function tick(now) {
    frame = 0;
    const dt = last ? Math.min(60,now-last) : 0;
    last = now;
    if (reading) angle += dt*.000019;
    progress = unit(progress + (reading ? 1 : -1)*dt/1450);
    draw();
    if (progress !== Number(reading) || (reading && scrollY < height*1.5))
      frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    frame = last = 0;
    if (reduced.matches || document.hidden) progress = Number(reading);
    draw();
    if (!document.hidden && !reduced.matches && (reading || progress)) frame = requestAnimationFrame(tick);
  }

  const paths = [...essay.querySelectorAll('.fork button')];
  function selectPath(selected) {
    for (const button of paths) {
      const open = button === selected;
      button.setAttribute('aria-expanded', String(open));
      $(button.getAttribute('aria-controls')).hidden = !open;
    }
  }
  for (const button of paths) {
    button.addEventListener('click', () => {
      const opening = button.getAttribute('aria-expanded') === 'false';
      selectPath(opening ? button : null);
      if (opening) {
        // On short screens, keep both choices below the fixed navigation.
        const room = button.getBoundingClientRect().top - essay.querySelector('.bar').offsetHeight;
        const overflow = $('forecast').getBoundingClientRect().bottom + 24 - innerHeight;
        const top = Math.min(room, overflow);
        if (top > 0) window.scrollBy({top,behavior:reduced.matches ? 'instant' : 'smooth'});
      }
    });
  }

  function setPage(initial = false) {
    const next = isStory();
    const section = passage();
    if (!initial && next === reading) {
      if (section) section.scrollIntoView();
      else if (next && location.hash === route) window.scrollTo(0,0);
      return;
    }
    if (!initial && next) shelfY = scrollY;
    if (next) {
      angle = 0;
      selectPath(null);
      essay.querySelectorAll('details').forEach(note => { note.open = false; });
    } else {
      angle %= tau;
      if (angle > Math.PI) angle -= tau;
    }
    reading = next;
    document.body.classList.toggle('night',reading);
    shelf.inert = reading;
    essay.hidden = !reading;
    document.title = reading ? 'My Role in a World of AI — Yuan (Zack) Xu' : title;
    document.querySelector('meta[name=theme-color]').content = reading ? '#040713' : '#f6f4ed';
    if (section) section.scrollIntoView();
    else window.scrollTo(0,reading ? 0 : shelfY);
    measure();
    if (!initial) {
      const target = reading ? section || essay.querySelector('h1') : $('open');
      target.focus({preventScroll:true});
      if (!reduced.matches && !document.hidden) {
        const text = reading ? essay : shelf;
        text.animate([{opacity:0},{opacity:0,offset:.36},{opacity:1}],{duration:1250});
      }
    }
    update();
  }

  reduced.addEventListener('change',update);
  $('open').addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    fromShelf = true;
    history.pushState(null,'',route);
    setPage();
  });
  essay.querySelectorAll('.back').forEach(link => link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    if (fromShelf) history.back();
    else { history.replaceState(null,'',location.pathname); setPage(); }
  }));
  essay.querySelector('.begin').onclick = e => {
    e.preventDefault();
    $('reading').focus({preventScroll:true});
    $('reading').scrollIntoView({behavior:reduced.matches ? 'instant' : 'smooth'});
  };
  window.addEventListener('popstate',()=>setPage());
  window.addEventListener('hashchange',()=>setPage());
  window.addEventListener('resize',()=>{measure();update();});
  shelf.addEventListener('collectionchange',()=>{measure();update();});
  document.addEventListener('visibilitychange',update);
  window.addEventListener('scroll',()=>{
    if (!frame) { if (!reading) measure(); update(); }
  },{passive:true});
  setPage(true);
  document.fonts.ready.then(()=>{
    // A different font can reflow several paragraphs above a shared passage.
    passage()?.scrollIntoView();
    measure();
    update();
  });
})();
