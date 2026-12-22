// The drawn project icons. Each one fits a 120 x 120 box and takes its colours from the tile.
// To use one, put its name in "art" in profile.json.
const o = (t, w = 4) => `stroke="${t.line}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const free = (t, w = 5) => `fill="none" stroke="${t.free}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

export const ART = {
  receipt: (t) => `
    <g class="bob"><path d="M22 8h60v98l-10-8-10 8-10-8-10 8-10-8-10 8z" fill="${t.b}" ${o(t)}/>
    <path d="M34 28h24M34 44h36M34 60h36" fill="none" ${o(t, 5)}/><path d="M34 78h16" fill="none" stroke="${t.a}" stroke-width="7" stroke-linecap="round"/></g>
    <g class="pop"><path d="M112 74a23 23 0 1 0-41 14l-4 14 14-4a23 23 0 0 0 31-24z" fill="${t.a}" ${o(t)}/>
    <path d="M80 75l7 7 13-14" fill="none" stroke="${t.b}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  tag: (t) => `
    <rect x="10" y="38" width="66" height="74" rx="15" fill="${t.a}" ${o(t)}/>
    <g fill="${t.b}" ${o(t, 3.5)}><rect x="22" y="51" width="17" height="17" rx="4"/><rect x="47" y="51" width="17" height="17" rx="4"/><rect x="22" y="77" width="17" height="17" rx="4"/></g>
    <path d="M48 79h5M60 79v6M48 92h12" fill="none" ${o(t, 5)}/>
    <g ${free(t, 6)}><path class="w1" d="M74 30a20 20 0 0 1 14 14"/><path class="w2" d="M78 15a36 36 0 0 1 25 25"/><path class="w3" d="M82 0a52 52 0 0 1 36 36"/></g>`,
  bag: (t) => `
    <path d="M40 46V32a20 20 0 0 1 40 0v14" fill="none" stroke="${t.b}" stroke-width="7" stroke-linecap="round"/>
    <path d="M18 44h84l8 60a9 9 0 0 1-9 9H19a9 9 0 0 1-9-9z" fill="${t.a}" ${o(t)}/>
    <path d="M16 56h88c-4 22-22 30-44 30s-40-8-44-30z" fill="${t.b}" ${o(t)}/>
    <path d="M27 63c5 11 18 16 33 16s28-5 33-16" fill="none" stroke="${t.line}" stroke-width="2.5" stroke-dasharray="4 5" stroke-linecap="round"/>
    <g class="pop"><rect x="50" y="77" width="20" height="18" rx="5" fill="${t.c}" ${o(t)}/></g>`,
  mosque: (t) => `
    <g class="bob"><path d="M96 6a15 15 0 1 0 13 23 12.500 12.500 0 0 1-13-23z" fill="${t.c}"/></g>
    <path d="M8 112V52l8-16 8 16v60z" fill="${t.b}" ${o(t)}/><path d="M96 112V62l8-14 8 14v50z" fill="${t.b}" ${o(t)}/>
    <path d="M28 70c0-22 24-26 32-46 8 20 32 24 32 46z" fill="${t.a}" ${o(t)}/>
    <path d="M24 70h72v42H24z" fill="${t.b}" ${o(t)}/>
    <path d="M50 112V94c0-7 6-9 10-14 4 5 10 7 10 14v18z" fill="${t.line}"/>
    <path d="M33 98v-8a4 4 0 0 1 8 0v8zM79 98v-8a4 4 0 0 1 8 0v8z" fill="${t.a}"/>`,
  layers: (t) => `
    <g ${o(t)}><path d="M60 58l50 25-50 27-50-27z" fill="${t.a}"/><path class="l2" d="M60 38l50 25-50 27-50-27z" fill="${t.c}"/><path class="l1" d="M60 18l50 25-50 27-50-27z" fill="${t.b}"/></g>
    <g class="l1"><path d="M60 29q1.500 12.500 20 14-18.500 1.500-20 14-1.500-12.500-20-14 18.500-1.500 20-14z" fill="${t.line}"/></g>`,
  branch: (t) => `
    <path d="M28 34v54M92 88V58a18 18 0 0 0-18-18H56" ${free(t, 7)}/><path d="M68 24L52 40l16 16" ${free(t, 7)}/>
    <circle cx="28" cy="22" r="14" fill="${t.b}" ${o(t)}/><circle cx="28" cy="98" r="14" fill="${t.c}" ${o(t)}/>
    <g class="pop"><circle cx="92" cy="98" r="14" fill="${t.a}" ${o(t)}/></g>`,
  window: (t) => `
    <rect x="8" y="18" width="104" height="86" rx="13" fill="${t.b}" ${o(t)}/><path d="M8 40h104" ${o(t)}/>
    <g fill="${t.line}"><circle cx="22" cy="29" r="3.500"/><circle cx="33" cy="29" r="3.500"/></g>
    <rect x="22" y="53" width="36" height="38" rx="6" fill="${t.a}" ${o(t, 3.5)}/><path d="M70 58h28M70 72h18" fill="none" ${o(t, 5)}/>
    <g class="pop"><rect x="69" y="80" width="30" height="12" rx="6" fill="${t.c}" ${o(t, 3)}/></g>`,
  phone: (t) => `
    <rect x="28" y="6" width="64" height="108" rx="15" fill="${t.b}" ${o(t)}/><path d="M52 18h16" fill="none" ${o(t, 4.5)}/>
    <rect x="40" y="31" width="40" height="32" rx="7" fill="${t.a}" ${o(t, 3.5)}/><path d="M42 76h36M42 88h20" fill="none" ${o(t, 5)}/>
    <g class="pop"><circle cx="92" cy="90" r="15" fill="${t.c}" ${o(t)}/></g>`,
  camera: (t) => `
    <path d="M42 32l7-14h22l7 14" fill="${t.c}" ${o(t)}/><rect x="8" y="32" width="104" height="72" rx="15" fill="${t.b}" ${o(t)}/>
    <circle cx="60" cy="68" r="25" fill="${t.a}" ${o(t)}/><g class="pop"><circle cx="60" cy="68" r="11" fill="${t.line}"/></g><circle cx="97" cy="46" r="4" fill="${t.line}"/>`,
  bot: (t) => `
    <path d="M60 30V14" ${free(t, 5)}/><g class="pop"><circle cx="60" cy="12" r="7" fill="${t.c}" ${o(t, 3.5)}/></g>
    <rect x="14" y="30" width="92" height="70" rx="22" fill="${t.b}" ${o(t)}/><rect x="27" y="45" width="66" height="34" rx="16" fill="${t.a}" ${o(t)}/>
    <circle cx="46" cy="62" r="5.500" fill="${t.line}"/><circle cx="74" cy="62" r="5.500" fill="${t.line}"/><path d="M50 89h20" fill="none" ${o(t, 4.5)}/>`,
};

Object.assign(ART, {
  bus: (t) => `
    <g class="drive"><rect x="8" y="20" width="104" height="74" rx="15" fill="${t.a}" ${o(t)}/><path d="M8 62h104" ${o(t)}/>
    <g fill="${t.b}" ${o(t, 3.5)}><rect x="19" y="32" width="24" height="20" rx="5"/><rect x="49" y="32" width="24" height="20" rx="5"/><rect x="79" y="32" width="22" height="20" rx="5"/></g>
    <path d="M22 77h34" ${o(t, 5)}/><circle cx="99" cy="77" r="5" fill="${t.c}" ${o(t, 3)}/></g>
    <circle cx="34" cy="96" r="12" fill="${t.b}" ${o(t)}/><circle cx="86" cy="96" r="12" fill="${t.b}" ${o(t)}/>`,
  compass: (t) => `
    <circle cx="60" cy="60" r="51" fill="${t.b}" ${o(t)}/>
    <g class="needle"><path d="M60 24q3 33 36 36-33 3-36 36-3-33-36-36 33-3 36-36z" fill="${t.c}" ${o(t)}/><circle cx="60" cy="60" r="6" fill="${t.line}"/></g>`,
  chart: (t) => `
    <rect x="8" y="12" width="104" height="94" rx="15" fill="${t.b}" ${o(t)}/>
    <g ${o(t)}><rect x="24" y="64" width="17" height="28" rx="4" fill="${t.a}"/><rect x="51" y="46" width="17" height="46" rx="4" fill="${t.c}"/><rect x="78" y="30" width="17" height="62" rx="4" fill="${t.a}"/></g>`,
  cart: (t) => `
    <path d="M6 16h16l16 62h58" ${free(t, 7)}/><path d="M28 34h84L98 72H38z" fill="${t.a}" ${o(t)}/><path d="M56 35l5 36M84 35l-5 36" ${o(t)}/>
    <circle cx="48" cy="98" r="10" fill="${t.b}" ${o(t)}/><circle cx="88" cy="98" r="10" fill="${t.b}" ${o(t)}/>`,
  book: (t) => `
    <path d="M60 28c-14-12-34-14-50-10v78c16-4 36-2 50 10 14-12 34-14 50-10V18c-16-4-36-2-50 10z" fill="${t.b}" ${o(t)}/><path d="M60 28v76" ${o(t)}/>
    <path d="M24 38c8-1 15 1 22 5M24 56c8-1 15 1 22 5" fill="none" ${o(t, 5)}/><path d="M80 17v34l8-8 8 8V16z" fill="${t.a}" ${o(t)}/>`,
  lock: (t) => `
    <path d="M36 54V38a24 24 0 0 1 48 0v16" ${free(t, 9)}/><rect x="18" y="52" width="84" height="58" rx="15" fill="${t.a}" ${o(t)}/>
    <g class="pop"><path d="M60 68a9 9 0 0 1 5 16l3 13H52l3-13a9 9 0 0 1 5-16z" fill="${t.b}" ${o(t, 3.5)}/></g>`,
  game: (t) => `
    <path d="M36 32h48c18 0 28 26 28 48 0 20-18 22-28 6l-4-6H40l-4 6C26 102 8 100 8 80c0-22 10-48 28-48z" fill="${t.b}" ${o(t)}/>
    <path d="M36 48v20M26 58h20" ${o(t, 7)}/><circle cx="78" cy="64" r="6" fill="${t.a}" ${o(t, 3)}/><circle cx="91" cy="51" r="6" fill="${t.c}" ${o(t, 3)}/>`,
});

export const ART_CSS = [
  '.drive{animation:drive 1.1s ease-in-out infinite}@keyframes drive{50%{transform:translateY(-2.5px)}}',
  '.needle{transform-origin:60px 60px;animation:needle 6s ease-in-out infinite}@keyframes needle{0%,100%{transform:rotate(-14deg)}40%{transform:rotate(20deg)}70%{transform:rotate(4deg)}}',
  '.bob{animation:bob 4s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-4px)}}',
  '.pop{transform-box:fill-box;transform-origin:center;animation:pop 4s ease-in-out infinite}@keyframes pop{0%,70%,100%{transform:none}80%{transform:scale(1.16)}90%{transform:scale(.96)}}',
  '.w1,.w2,.w3{animation:wave 2.4s ease-out infinite}.w2{animation-delay:.25s}.w3{animation-delay:.5s}@keyframes wave{0%,60%,100%{opacity:1}25%{opacity:.15}}',
  '.l1{animation:l1 4s ease-in-out infinite}.l2{animation:l2 4s ease-in-out infinite}@keyframes l1{50%{transform:translateY(-8px)}}@keyframes l2{50%{transform:translateY(-4px)}}',
];

/** Hero picture when photo.jpg exists: your photo inside the same window. 270 x 240. */
export function heroPhoto(C, photo) {
  const s = `stroke="${C.ink}" stroke-linejoin="round" stroke-linecap="round"`;
  const css = ['.gx{transform-box:fill-box;transform-origin:center;animation:gx 5s ease-in-out infinite}@keyframes gx{0%,60%,100%{transform:none}75%{transform:rotate(45deg) scale(1.2)}}',
    '.gc{animation:gc 7s ease-in-out infinite}@keyframes gc{0%,100%{transform:none}35%{transform:translate(-16px,-26px)}65%{transform:translate(10px,-12px)}}'];
  const svg = `<clipPath id="ph"><path d="M4 42h250v164a18 18 0 0 1-18 18H22a18 18 0 0 1-18-18z"/></clipPath><g transform="rotate(4 135 117)">
    <rect x="13" y="16" width="250" height="218" rx="18" fill="${C.ink}"/><rect x="4" y="6" width="250" height="218" rx="18" fill="${C.cream}"/>
    <image href="${photo}" x="4" y="42" width="250" height="182" preserveAspectRatio="xMidYMin slice" clip-path="url(#ph)"/>
    <path d="M4 42V24A18 18 0 0 1 22 6h214a18 18 0 0 1 18 18v18z" fill="${C.ink}"/><rect x="4" y="6" width="250" height="218" rx="18" fill="none" ${s} stroke-width="5"/>
    <circle cx="25" cy="25" r="5.500" fill="${C.orange}"/><circle cx="43" cy="25" r="5.500" fill="${C.lime}"/><circle cx="61" cy="25" r="5.500" fill="${C.cream}"/>
    <g class="gx"><path d="M12 176q2.500 22 26 24-23.500 2-26 24-2.500-22-26-24 23.500-2 26-24z" fill="${C.lime}" ${s} stroke-width="4"/></g>
    <g class="gc"><path d="M222 186l12 40 10-16 18-5z" fill="${C.white}" ${s} stroke-width="4.500"/></g></g>`;
  return { css, svg };
}

/** Hero picture without a photo: a page being designed, then clicked. 270 x 220. */
export function heroArt(C) {
  const s = `stroke="${C.ink}" stroke-linejoin="round" stroke-linecap="round"`;
  const css = [
    '.g{transform-box:fill-box;animation:9s cubic-bezier(.2,.8,.2,1) infinite both}',
    '.gi{transform-origin:0 0;animation-name:gi}@keyframes gi{0%,4%{transform:scale(0)}13%,94%{transform:none}99%,100%{transform:scale(0)}}',
    '.gs{animation-name:gs}@keyframes gs{0%,3%{opacity:0}4%,20%{opacity:1}22%,100%{opacity:0}}',
    '.gl{transform-origin:0 50%;animation-name:gl}@keyframes gl{0%,22%{transform:scaleX(0)}32%,94%{transform:none}99%,100%{transform:scaleX(0)}}',
    '.gb{transform-origin:center;animation-name:gb}@keyframes gb{0%,38%{transform:scale(0)}45%,61%{transform:none}63%{transform:scale(.86)}67%,94%{transform:none}99%,100%{transform:scale(0)}}',
    '.gc{animation-name:gc}@keyframes gc{0%,3%{transform:translate(-138px,-62px)}13%,22%{transform:translate(-36px,16px)}32%,45%{transform:translate(12px,-34px)}58%,88%{transform:none}100%{transform:translate(-138px,-62px)}}',
    '.gx{transform-origin:center;animation-name:gx}@keyframes gx{0%,62%{transform:scale(0) rotate(-60deg)}72%,94%{transform:none}99%,100%{transform:scale(0)}}',
  ];
  const svg = `<g transform="rotate(4 135 110)">
    <rect x="12" y="20" width="250" height="184" rx="18" fill="${C.ink}"/>
    <rect x="4" y="10" width="250" height="184" rx="18" fill="${C.cream}" ${s} stroke-width="5"/>
    <path d="M4 44V28a18 18 0 0 1 18-18h214a18 18 0 0 1 18 18v16z" fill="${C.ink}"/>
    <circle cx="25" cy="28" r="5.500" fill="${C.orange}"/><circle cx="43" cy="28" r="5.500" fill="${C.lime}"/><circle cx="61" cy="28" r="5.500" fill="${C.cream}"/>
    <g class="g gi"><rect x="24" y="62" width="100" height="92" rx="10" fill="${C.cobalt}"/><circle cx="96" cy="88" r="13" fill="${C.orange}"/>
      <path d="M24 144v-14l27-28 25 26 14-13 34 31a10 10 0 0 1-10 8H34a10 10 0 0 1-10-10z" fill="${C.lime}"/></g>
    <g class="g gs" fill="none" stroke="${C.orange}" stroke-width="2.500" opacity="0"><path d="M19 57h110v102H19z"/><g fill="${C.white}"><path d="M15 53h8v8h-8zM125 53h8v8h-8zM15 155h8v8h-8zM125 155h8v8h-8z"/></g></g>
    <g ${s} stroke-width="9"><path class="g gl" d="M146 72h84"/><path class="g gl" style="animation-delay:.15s" d="M146 92h58"/></g>
    <g ${s} stroke-width="5" opacity=".35"><path class="g gl" style="animation-delay:.3s" d="M144 112h84"/><path class="g gl" style="animation-delay:.4s" d="M144 124h70"/></g>
    <g class="g gb"><rect x="143" y="140" width="84" height="30" rx="15" fill="${C.lime}" ${s} stroke-width="4"/><path d="M168 155h30m-9-7l9 7-9 7" fill="none" ${s} stroke-width="4"/></g>
    <g class="g gx"><path d="M244 104q1.700 14 18 16-16.300 2-18 16-1.700-14-18-16 16.300-2 18-16z" fill="${C.orange}" stroke="${C.ink}" stroke-width="3"/></g>
    <g class="g gc"><path d="M202 158l10 34 8-13 15-4z" fill="${C.white}" ${s} stroke-width="4"/></g></g>`;
  return { css, svg };
}
