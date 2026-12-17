/* Fundamental Coffee Supply Co. | Roast chapter only
   Embed <fundamental-roast id="roast" product-href="#product"></fundamental-roast>
   and include this classic script once. Keep images, fonts and vendor next to it. */
(() => {
  "use strict";
  if (customElements.get("fundamental-roast")) return;
  const base = new URL(".", document.currentScript.src).href;
  const fontCSS = `@font-face {
  font-family: FndRoastAmiri;
  src: url("ASSET_BASE../fonts/amiri-arabic-400-normal.woff2");
  font-display: swap;
}
@font-face {
  font-family: FndRoastAmiri;
  src: url("ASSET_BASE../fonts/amiri-arabic-700-normal.woff2");
  font-weight: 700;
  font-display: swap;
}
@font-face {
  font-family: FndRoastInter;
  src: url("ASSET_BASE../fonts/inter-latin-wght-normal.woff2");
  font-weight: 100 900;
  font-display: swap;
}
@font-face {
  font-family: FndRoastNoto;
  src: url("ASSET_BASE../fonts/noto-sans-arabic-arabic-wght-normal.woff2");
  font-weight: 100 900;
  font-display: swap;
}
@font-face {
  font-family: FndRoastCormorant;
  src: url("ASSET_BASE../fonts/cormorant-garamond-latin-500-normal.woff2");
  font-weight: 500;
  font-display: swap;
}
@font-face {
  font-family: FndRoastCormorant;
  src: url("ASSET_BASE../fonts/cormorant-garamond-latin-500-italic.woff2");
  font-weight: 500;
  font-style: italic;
  font-display: swap;
}
`;
  const template = `<style>:host{display:block;width:100%;min-width:0;isolation:isolate;text-align:start;letter-spacing:normal;text-transform:none;}
.scope {
  --ink: #0f1a22;
  --slate: #15232c;
  --blue: #526f85;
  --sand: #c6a77b;
  --cream: #f5f3ee;
  --paper: #ece6da;
  --rule: #15232c35;
  --edge: 5.6vw;
  --head: clamp(76px, 10.8vh, 102px);
  --display: FndRoastAmiri, Georgia, serif;
}
.scope[lang="en"] {
  --display: FndRoastCormorant, Georgia, serif;
}
* {
  box-sizing: border-box;
}

.scope {
  margin: 0;
  font:
    400 16px/1.8 FndRoastInter,
    FndRoastNoto,
    Arial,
    sans-serif;
  background: var(--cream);
  color: var(--ink);
  
}
#roast::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  z-index: 40;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' width='180' height='180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23fff' filter='url(%23n)' d='M0 0h180v180H0z'/%3E%3C/svg%3E");
}
img {
  display: block;
  width: 100%;
}
svg {
  width: 1.25em;
  height: 1.25em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.45;
  stroke-linecap: round;
  stroke-linejoin: round;
  flex: none;
}
.symbols {
  position: absolute;
  width: 0;
  height: 0;
}
a,
button {
  cursor: pointer;
  color: inherit;
  text-decoration: none;
  transition:
    color 0.3s,
    background 0.3s,
    border-color 0.3s,
    transform 0.3s;
}
button,
select,
input {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  padding: 0;
}
:focus-visible {
  outline: 3px solid #899fb2;
  outline-offset: 4px;
}
button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 0.6em;
}
[hidden] {
  display: none !important;
}
h1,
h2,
h3,
p,
figure,
dl,
dd {
  margin: 0;
}
h1,
h2,
h3 {
  font: 400 clamp(48px, 5vw, 100px)/1.24 var(--display);
}
[lang="en"] :is(h1, h2, h3) {
  font-weight: 500;
  line-height: 1.02;
  letter-spacing: -0.04em;
}
h3,
[lang="en"] h3 {
  font-size: clamp(25px, 2.25vw, 50px);
  line-height: 1.25;
}
h3[dir="ltr"] {
  font-family: FndRoastCormorant, Georgia, serif;
  font-weight: 500;
}
[lang="ar"] em {
  font-style: normal;
}
p {
  line-height: 2;
  font-size: clamp(15px, 1.15vw, 21px);
  color: var(--slate);
  text-wrap: pretty;
}
[lang="en"] p {
  line-height: 1.65;
}
p + p,
h2 + p {
  margin-top: 1em;
}
.night {
  background: var(--ink);
  color: var(--cream);
  --rule: #f5f3ee40;
}
.night p {
  color: #f5f3eede;
}
.pad {
  padding: 9vw var(--edge);
}
.micro,
.eyebrow {
  font:
    500 clamp(10px, 0.78vw, 15px)/1.5 FndRoastInter,
    FndRoastNoto,
    sans-serif;
  letter-spacing: 0.19em;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 16px;
}
.eyebrow {
  color: var(--blue);
  margin-bottom: 2.1vw;
  letter-spacing: 0.24em;
  justify-content: flex-start;
  font-weight: 600;
}
[lang="ar"] .eyebrow {
  flex-direction: row-reverse;
}
.eyebrow:before {
  content: "";
  width: 4em;
  height: 1px;
  background: currentColor;
}

.cta,
.textLink {
  font-weight: 600;
  font-size: clamp(14px, 1.1vw, 22px);
}
.cta {
  padding: 1em 1.7em;
  border-radius: 100px;
  gap: 1.6em;
  line-height: 1.75;
  color: var(--ink);
  background: var(--sand);
}
.cta svg,
.textLink svg {
  width: 1.4em;
  height: 1.4em;
}
[lang="en"] .cta svg {
  transform: rotate(180deg);
}
.cta:hover {
  transform: translateY(-3px);
  background: var(--paper);
}

[lang="ar"] .roastCopy h2 {
  text-align: right;
}

#roast {
  overflow: hidden;
  background: #e9e0cf;
  position: relative;
  scroll-margin-top: calc(var(--head) * -0.76);
}
.track article {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  padding: var(--head) 8vw 6vw;
  gap: 8vw;
  background: #e9e0cf;
  min-height: 100svh;
}
.track article:nth-child(2) {
  background: #dacbb3;
}
.track article:last-child {
  background: #141f25;
  color: var(--cream);
}
.track article:last-child :is(p, .eyebrow) {
  color: var(--cream);
}
.track article:last-child strong {
  color: var(--sand);
}
.roastCopy h2 {
  font-family: FndRoastCormorant, Georgia, serif;
  font-size: 7.9vw;
  letter-spacing: -0.05em;
  line-height: 0.96;
  font-weight: 500;
  margin-bottom: 4vh;
}
.roastCopy h2 em {
  display: block;
}
[lang="en"] .roastCopy h2 em {
  font-style: italic;
}
.roastCopy strong {
  font-size: clamp(17px, 1.6vw, 40px);
  font-weight: 500;
}
.roastCopy p {
  margin: 1em 0;
  max-width: 30em;
}
.beanArt {
  display: grid;
  place-items: center;
}
.beanArt img {
  width: auto;
  height: min(54vh, 38vw);
  filter: drop-shadow(10px 40px 25px #28110550);
  transform: rotate(21deg);
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 1em;
  border: 1px solid var(--sand);
  padding: 0.8em 1.1em;
  color: var(--sand);
  font-size: clamp(12px, 1vw, 20px);
}
.badge > bdi {
  white-space: nowrap;
  font-weight: 600;
}
.meter {
  display: none;
  position: absolute;
  bottom: 5vh;
  left: 8%;
  right: 8%;
  color: white;
  mix-blend-mode: difference;
}
.meter div {
  flex: 1;
  background: #fff4;
  height: 2px;
}
.meter i {
  display: block;
  width: 30%;
  height: 100%;
  background: white;
}
.meter output {
  min-width: 7em;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
#roast.pinned {
  height: 100vh;
}
.pinned .track {
  display: flex;
  width: 300%;
  height: 100%;
}
.pinned article {
  width: 33.333333%;
  height: 100%;
  min-height: 0;
}
.pinned .meter {
  display: flex;
}
@media (min-width: 768px) and (max-height: 680px) {
  .pinned .roastCopy h2 {
    font-size: 12vh;
    margin-bottom: 2vh;
  }
  .pinned .eyebrow {
    margin-bottom: 2vh;
  }
  .pinned p {
    margin: 0.6em 0;
    line-height: 1.4;
  }
  .pinned article {
    padding-block: 9vh 6vh;
  }
}

@media (max-width: 1100px) {
  .scope {
    --edge: 4vw;
  }

  .cta {
    padding: 0.96em 1.2em;
    gap: 0.8em;
  }
  .cta,
  .textLink {
    font-size: 14px;
  }

}
@media (max-width: 940px) {

  .roastCopy h2 {
    font-size: 9vw;
  }
}

@media (max-width: 767px) {
  .scope {
    --edge: 6vw;
    --head: 70px;
  }

  .cta,
  .textLink {
    font-size: clamp(12px, 3.3vw, 16px);
  }

  .track article {
    grid-template-columns: minmax(0, 1fr);
  }

  h2,
  .grindText h2 {
    font-size: clamp(40px, 10vw, 64px);
  }
  .eyebrow {
    margin-bottom: 24px;
    font-size: 10px;
  }

  .track article {
    min-height: auto;
    padding: 70px 8vw;
    gap: 52px;
  }
  .beanArt img {
    height: min(63vw, 35svh);
  }
  .roastCopy h2,
  .roastCopy h2 em {
    display: inline;
    font-size: 13vw;
  }
  .roastCopy strong {
    display: block;
    margin-top: 20px;
  }
  .roastCopy p {
    margin-bottom: 0;
  }
  .badge {
    margin-top: 22px;
  }

  .micro {
    font-size: 9px;
  }

}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
  }

}
@media (min-width: 768px) and (max-height: 419px) {
  .track article {
    min-height: 600px;
  }
}

/* One continuous stage in front of the moving backdrop */
.cinema,
.filmControls {
  display: none;
}
#roast.pinned {
  isolation: isolate;
  height: 100svh;
  background: #101b22;
  color: #f5f3ee;
}
.pinned .cinema,
.air,
.actors,
#chaff,
.titleShot {
  display: block;
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.air {
  inset: -5%;
  background:
    linear-gradient(0deg, #08121b, transparent 26%, transparent 80%, #0f1a22aa),
    url("ASSET_BASEimages/air.jpg") 34% 48% / cover;
  will-change: transform;
}
.actors {
  isolation: isolate;
}
.actor {
  position: absolute;
  left: 0;
  top: 0;
  will-change: transform, opacity;
  translate: -50% -50%;
}
.actor img {
  height: 100%;
  width: auto;
  animation: alive 5s ease-in-out infinite alternate;
}
.actor:nth-child(2) img {
  animation-delay: -3s;
}
.actor:nth-child(3) img {
  animation-delay: -1.5s;
}
@keyframes alive {
  from {
    translate: 0 -1.4%;
    rotate: -4deg;
  }
  to {
    translate: 0 1.8%;
    rotate: 4deg;
  }
}
#chaff {
  width: 100%;
  height: 100%;
}
.titleShot {
  text-align: center;
  display: grid;
  align-content: end;
  justify-items: center;
  bottom: 12%;
}
.titleShot h2 {
  font-size: min(6.8vw, 10vh);
  margin-top: 12px;
  color: var(--cream);
}
.titleShot span {
  color: var(--sand);
}
.pinned .track {
  position: absolute;
  inset: 0;
  pointer-events: none;
  will-change: transform;
}
.pinned .track article {
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 8vh 7vw 2vh;
  width: calc(100% / 3);
  flex: none;
}
.pinned .track .beanArt {
  display: none;
}
.pinned .roastCopy {
  width: 48%;
  will-change: transform, opacity;
}
.pinned .roastCopy p {
  color: #f5f3eed9;
  font-size: clamp(15px, 1.3vw, 24px);
}
.pinned .roastCopy .eyebrow,
.pinned .roastCopy strong {
  color: var(--sand);
}
.pinned .roastCopy h2 {
  font-size: min(9.6vw, 16vh);
  line-height: 0.86;
  letter-spacing: -0.055em;
}
.pinned .roastCopy h2 em {
  font-style: italic;
  font-size: 0.86em;
  color: var(--paper);
}
.pinned .badge {
  background: var(--sand);
  color: var(--ink);
  border: none;
}
.pinned .meter {
  z-index: 4;
  color: var(--paper);
  mix-blend-mode: normal;
  bottom: 5%;
  left: 6%;
  right: 6%;
  font-variant-numeric: tabular-nums;
}
.pinned .meter i {
  background: var(--sand);
}
.pinned .filmControls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: absolute;
  top: calc(var(--head) + 2.6vh);
  left: 6%;
  right: 6%;
  z-index: 5;
}
.filmControls button {
  color: var(--cream);
  font-size: 13px;
  font-weight: 500;
  padding: 9px 14px;
}
#playFilm {
  border: 1px solid #f5f3ee66;
  background: #101b2233;
  backdrop-filter: blur(12px);
  border-radius: 40px;
  min-width: 120px;
}
#playFilm svg {
  width: 13px;
  color: var(--sand);
}
#playFilm:hover {
  background: var(--slate);
}
.chapters {
  display: flex;
  gap: 5px;
}
.chapters button {
  letter-spacing: 0.14em;
  border-bottom: 1px solid #f5f3ee44;
}
.chapters button:hover,
.chapters button.current {
  border-color: var(--sand);
  color: var(--sand);
}
@media (max-width: 767px) {
  .pinned .track {
    width: 100%;
    height: 300%;
    flex-direction: column;
  }
  .pinned .track article {
    width: 100%;
    height: calc(100% / 3);
    padding: 0 7vw;
    align-items: start;
  }
  .pinned .roastCopy {
    width: 100%;
    position: relative;
    top: 57%;
    text-align: center;
  }
  .pinned .roastCopy .eyebrow {
    justify-content: center;
    font-size: 9px;
    margin-bottom: 2.5svh;
  }
  .pinned .roastCopy .eyebrow:before {
    display: none;
  }
  .pinned .roastCopy h2 {
    font-size: min(13.5vw, 8svh);
  }
  .pinned .roastCopy strong {
    margin-top: 2.2svh;
    font-size: 16px;
  }
  .pinned .roastCopy p {
    font-size: 14px;
    margin: 1svh auto;
    line-height: 1.8;
  }
  .pinned .roastCopy .badge {
    font-size: 11px;
    margin-top: 1svh;
    padding: 0.7em;
  }
  .pinned .filmControls {
    top: calc(var(--head) + 1vh);
  }
  .filmControls button {
    font-size: 12px;
    padding: 7px 11px;
  }
  .titleShot {
    bottom: 22%;
  }
  .titleShot h2 {
    font-size: 12vw;
  }
  .pinned .meter {
    bottom: 3%;
  }
  .air {
    background-position: 20% 50%;
  }
}
@media (max-height: 700px) {
  .pinned .filmControls {
    top: calc(var(--head) * 0.93);
  }
  .pinned .eyebrow {
    display: none;
  }
  .pinned .roastCopy p {
    line-height: 1.5;
    margin-block: 0.5em;
  }
  .pinned .badge {
    margin-top: 0;
  }
}
@media (max-height: 520px) and (min-width: 768px) {
  .pinned .roastCopy h2,
  .pinned .roastCopy h2 em {
    display: inline;
    font-size: 10vh;
  }
  .pinned .roastCopy strong {
    display: block;
  }
  .pinned .roastCopy {
    margin-top: 6vh;
  }
}

#enableFilm {
  display: flex;
  margin: 90px auto 0;
  background: var(--ink);
  color: var(--cream);
  border-radius: 50px;
  padding: 12px 24px;
}
@media (max-height: 419px) {
  #enableFilm {
    display: none;
  }
}
@media (min-width: 768px) and (max-width: 1000px) {
  .pinned .roastCopy h2 {
    font-size: 8.5vw;
  }
}
@media (max-width: 767px) {
  .cinema:after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(transparent 40%, #101b2244 65%, #0f1a2288);
    z-index: -1;
  }
}

@media (max-height: 560px) and (max-width: 767px) {
  .pinned .roastCopy {
    top: 55%;
  }
  .pinned .roastCopy p {
    font-size: 12px;
    line-height: 1.4;
  }
  .pinned .roastCopy strong {
    margin-top: 5px;
    font-size: 13px;
  }
  .pinned .roastCopy .badge {
    padding: 4px;
  }
  .pinned .filmControls {
    top: 56px;
  }
  .pinned .meter {
    bottom: 2%;
  }
}

.scope {
  --midnight: #091823;
  --gold: #d9b584;
}

.cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--gold);
}

.twins {
  position: absolute;
  z-index: 3;
  width: min(44vw, 85vh);
  aspect-ratio: 1.17;
  top: 53%;
  left: 26%;
  translate: -50% -50%;
  perspective: 1200px;
  transform-style: preserve-3d;
}
.twins:before {
  content: "";
  position: absolute;
  bottom: -6%;
  width: 108%;
  left: -4%;
  height: 13%;
  background: radial-gradient(ellipse, #020608bb, transparent 67%);
  filter: blur(5px);
}
.twins .unit,
.twins .depth,
.twins img {
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  transform-style: preserve-3d;
}
.twins .unit {
  inset: auto;
  bottom: 1%;
  height: 96%;
  width: 54%;
  transform-origin: 50% 85%;
}
.pinned .twins,
.pinned .twins .unit {
  will-change: transform, translate, rotate, scale;
}
.twins .unit.pouch {
  left: 42%;
  transform: translateZ(20px) rotateZ(7deg) rotateY(-9deg);
}
.twins .unit.blonde {
  left: 6%;
  bottom: 5%;
  height: 90%;
  transform: translateZ(-25px) rotateZ(-9deg) rotateY(10deg);
}
.twins .depth {
  transform: rotateX(var(--xRot, 0deg)) rotateY(var(--yRot, 0deg));
  transition: transform 0.7s ease-out;
}
.twins .unit img {
  height: 100%;
  width: 100%;
  object-fit: contain;
  object-position: center;
  mask-image: none;
  filter: drop-shadow(-10px 16px 18px #0007);
  animation: rock 7s ease-in-out alternate infinite;
  transform: none;
}
.twins .blonde img {
  animation-delay: -6.3s;
  filter: drop-shadow(-5px 12px 14px #09162355);
}
@keyframes rock {
  0%,
  100% {
    transform: translate3d(-3%, -1%, 6px) rotate(-2deg) rotateY(-4deg);
  }
  50% {
    transform: translate3d(3%, 2%, 20px) rotate(2deg) rotateY(5deg);
  }
}

.finale {
  position: relative;
  text-align: center;
  padding: 6vw 0 10vw;
  background: var(--midnight);
  color: var(--paper);
  direction: ltr;
}
.finale .twins {
  position: relative;
  left: auto;
  top: auto;
  translate: none;
  width: min(70vw, 520px);
  margin: 0 auto 48px;
}
.closing .eyebrow {
  justify-content: center;
  color: var(--gold);
}
.closing em {
  display: block;
  font: 400 clamp(52px, 5vw, 100px)/1.24 var(--display);
  color: var(--gold);
}
.closing .cta {
  margin-top: 2.5em;
}
[lang="ar"] .closing {
  direction: rtl;
}
[lang="en"] .closing em {
  font-style: italic;
}
.pinned .finale {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7vh 7vw 0;
  background: none;
  pointer-events: none;
  opacity: 0;
}
.pinned .finale .twins {
  margin: 0;
  width: min(43vw, 69vh);
}
.pinned .closing {
  width: 47%;
  text-align: start;
}
.pinned .closing .eyebrow {
  justify-content: flex-start;
  font-size: clamp(9px, 0.76vw, 15px);
}
.pinned .closing h2 {
  font-size: min(4.68vw, 8.6vh);
}
.pinned .closing em {
  font-size: min(6.9vw, 11vh);
}
.pinned .finale[aria-hidden="false"] .cta {
  pointer-events: auto;
}
.pinned .finale[aria-hidden="true"] .twins {
  pointer-events: none;
}
.pinned .track {
  z-index: 2;
}
.pinned .air {
  background-image:
    linear-gradient(0deg, #091823 0%, transparent 24%, transparent 78%, #091823bc),
    linear-gradient(90deg, transparent 34%, #09182333 54%, #091823dd 99%), url("ASSET_BASEimages/air.jpg");
}
.pinned .meter {
  bottom: 4vh;
}

@media (min-width: 768px) and (max-width: 1000px) {

  .closing .eyebrow {
    letter-spacing: 0.12em;
  }
}

@media (max-width: 767px) {

  .pinned .finale {
    flex-direction: column;
    justify-content: center;
    gap: 4svh;
    padding: 7svh 4vw 0;
  }
  .pinned .finale .twins {
    width: min(74vw, 41svh);
  }
  .pinned .closing {
    width: 100%;
    text-align: center;
  }
  .pinned .closing .eyebrow {
    justify-content: center;
    letter-spacing: 0.1em;
    margin-bottom: 14px;
  }
  .pinned .closing .eyebrow:before {
    display: none;
  }
  .pinned .closing h2 {
    font-size: min(8vw, 5svh);
  }
  .pinned .closing em {
    font-size: min(11vw, 7svh);
  }
  .closing .cta {
    margin-top: 1.8svh;
    font-size: 14px;
  }
  .pinned .air {
    background-image:
      linear-gradient(0deg, #091823 0%, #091823a3 40%, transparent 70%, #091823aa), url("ASSET_BASEimages/air.jpg");
  }

}
@media (max-height: 600px) {
  .pinned .closing .eyebrow {
    display: none;
  }
  .pinned .finale {
    gap: 2.5vh;
  }
}

#wave {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 4;
  pointer-events: none;
}
#roast:not(.pinned) #wave {
  display: none;
}
.pinned .air {
  background:
    linear-gradient(0deg, #08121b 0%, transparent 22%, transparent 78%, #0f1a22aa),
    url("ASSET_BASEimages/air.jpg") 34% 48% / cover no-repeat;
}
.pinned .finale {
  overflow: hidden;
}

@media (max-width: 767px) {

  .pinned .air {
    background:
      linear-gradient(0deg, #08121b, rgba(9, 16, 22, 0.48) 36%, transparent 68%, #0f1a22bb),
      url("ASSET_BASEimages/air.jpg") 23% center / cover;
  }
}

@media (max-width: 860px), (pointer: coarse) {
  #roast::after { display: none !important; }
  .beanArt img { filter: none !important; }
  .twins:before { filter: none !important; }
  .twins .unit img { filter: none !important; }
  .twins .depth { transition: none !important; }
  #roast:not(.pinned) { scroll-margin-top: 72px; }
  #roast:not(.pinned) .track article {
    grid-template-columns: minmax(0, 1fr);
    min-height: auto;
    padding: 48px 6vw;
    gap: 24px;
    text-align: center;
  }
  #roast:not(.pinned) .beanArt img {
    height: min(56vw, 240px);
    transform: rotate(12deg);
  }
  #roast:not(.pinned) .roastCopy {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  #roast:not(.pinned) .roastCopy h2,
  #roast:not(.pinned) .roastCopy h2 em {
    display: inline;
    font-size: clamp(34px, 11vw, 52px);
    line-height: 1.05;
  }
  #roast:not(.pinned) .roastCopy strong {
    display: block;
    margin-top: 10px;
    font-size: 18px;
  }
  #roast:not(.pinned) .roastCopy p {
    margin: 10px auto 0;
    font-size: 15px;
    max-width: 34ch;
  }
  #roast:not(.pinned) .badge {
    margin-top: 16px;
    font-size: 12px;
  }
  #roast:not(.pinned) .finale {
    padding: 54px 6vw 60px;
    background: radial-gradient(ellipse 80% 50% at 50% 30%, #152b3b 0%, #091823 70%);
    min-height: auto;
  }
  #roast:not(.pinned) .finale .twins {
    width: min(76vw, 310px);
    margin: 0 auto 22px;
  }
  #roast:not(.pinned) .closing h2 {
    font-size: clamp(28px, 8.6vw, 42px);
    line-height: 1.25;
  }
  #roast:not(.pinned) .closing .cta {
    margin-top: 20px;
    min-height: 48px;
    padding: 0 26px;
  }
}

/* ROAST_DESK_PERF */

#roast::after { display: none !important; }
.actor img { filter: drop-shadow(0 16px 20px rgba(0,0,0,0.42)); will-change: transform; }
.filmControls button, .chapters button { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
</style><div class="scope"><section id="roast" dir="ltr">
        <button hidden id="enableFilm" data-en="Enable and play the roast scene">
          فعّل الحركة وشغّل مشهد التحميص
        </button>
        <div class="cinema" aria-hidden="true">
          <div class="air"></div>
          <div class="actors"></div>
          <canvas id="chaff"></canvas>
          <div class="titleShot">
            <span class="micro">Fundamental Coffee Supply Co.</span>
            <h2 data-en="The roast journey" dir="auto">رحلة التحميص</h2>
          </div>
        </div>
        <div class="filmControls">
          <button id="playFilm">
            <svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 3 21 12 6 21Z" /></svg
            ><span data-en="Play scene">شغّل المشهد</span>
          </button>
          <div class="chapters">
            <button data-time=".19">01</button><button data-time=".39">02</button
            ><button data-time=".62">03</button>
          </div>
        </div>
        <div class="track" dir="ltr">
          <article>
            <div class="beanArt"><img loading="lazy" decoding="async" src="ASSET_BASEimages/bean_blonde.webp" alt="Blonde" /></div>
            <div class="roastCopy" dir="rtl">
              <div class="eyebrow" dir="ltr">04 / Roast craft &nbsp; · &nbsp; 01 / 03</div>
              <h2 dir="ltr">Blonde <em>Roast</em></h2>
              <strong data-en="9 MIN">9 دقايق تحميص</strong>
              <p data-en="Light gold, with a delicate floral aroma and a bright citrus finish.">
                لون دهبي فاتح، ريحة زهور خفيفة، وفي الآخر لمسة حمضيات منعشة.
              </p>
            </div>
          </article>
          <article>
            <div class="beanArt"><img loading="lazy" decoding="async" src="ASSET_BASEimages/bean_medium.webp" alt="Medium" /></div>
            <div class="roastCopy" dir="rtl">
              <div class="eyebrow" dir="ltr">04 / Roast craft &nbsp; · &nbsp; 02 / 03</div>
              <h2 dir="ltr">Medium <em>Roast</em></h2>
              <strong data-en="16 MIN">16 دقيقة تحميص</strong>
              <p data-en="Caramel sweetness, balanced by the warmth of toasted nuts.">
                حلاوة الكراميل متوازنة مع طعم المكسرات المحمّصة.
              </p>
            </div>
          </article>
          <article>
            <div class="beanArt"><img loading="lazy" decoding="async" src="ASSET_BASEimages/bean_dark.webp" alt="Dark" /></div>
            <div class="roastCopy" dir="rtl">
              <div class="eyebrow" dir="ltr">04 / Roast craft &nbsp; · &nbsp; 03 / 03</div>
              <h2 dir="ltr">Dark <em>Roast</em></h2>
              <strong data-en="30 MIN">30 دقيقة تحميص</strong>
              <p data-en="Bold, smoky intensity and a thick crema.">طعم قوي ومدخّن، مع طبقة كريما تقيلة.</p>
              <div class="badge">
                <span data-en="Fundamental’s Coffee Master sweet spot"
                  >اختيار الـ <bdi>Coffee Master</bdi> في <bdi>Fundamental</bdi></span
                >
                <bdi>Medium-Dark</bdi>
              </div>
            </div>
          </article>
        </div>
        <div class="finale" aria-hidden="false">
          <div class="twins lastPair" aria-label="Egyptian Espresso & Blonde Roast" dir="ltr">
            <div class="unit blonde">
              <div class="depth">
                <img src="ASSET_BASEimages/blonde.webp" alt="Blonde Roast" loading="lazy" decoding="async" />
              </div>
            </div>
            <div class="unit pouch">
              <div class="depth">
                <img src="ASSET_BASEimages/pouch.webp" alt="Egyptian Espresso" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
          <div class="closing">
            <div class="eyebrow" dir="ltr">Egyptian Espresso &nbsp; / &nbsp; Blonde Roast</div>
            <h2 dir="auto" data-en="The roast journey,">جمعنالك رحلة التحميص</h2>
            <em dir="auto" data-en="in two bags.">في كيسين.</em
            ><a class="cta" href="#product"
              ><span data-en="Pick your roast">اختار تحميصتك</span><svg viewBox="0 0 24 24"><path d="M22 12H2m8-8-8 8 8 8"/></svg
            ></a>
          </div>
        </div>
        <canvas id="wave" aria-hidden="true"></canvas>
        <div class="meter micro" aria-hidden="true">
          <span>Roast time</span>
          <div><i></i></div>
          <output>09 MIN</output>
        </div>
      </section></div>`;
  const faceStyles = document.createElement("style");
  faceStyles.textContent = fontCSS.replaceAll("ASSET_BASE", () => base);
  document.head.append(faceStyles);
  let loading;
  function dependency(file) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.onload = resolve;
      script.onerror = () =>
        reject(new Error("Missing Fundamental dependency: " + file));
      script.src = new URL("../js/" + file + ".min.js", base);
      document.head.append(script);
    });
  }
  async function engine() {
    if (!window.gsap) await dependency("gsap");
    if (!window.ScrollTrigger) await dependency("ScrollTrigger");
    window.gsap.registerPlugin(window.ScrollTrigger);
  }
  class FundamentalRoast extends HTMLElement {
    connectedCallback() {
      if (this.job) return;
      const job = (this.job = new AbortController());
      const { signal } = job;
      const shadow = this.shadowRoot || this.attachShadow({ mode: "open" });
      shadow.innerHTML = template.replaceAll("ASSET_BASE", () => base);
      const $ = (s) => shadow.querySelector(s),
        all = (s) => Array.from(shadow.querySelectorAll(s));
      let journey, media;
      const language = () =>
        (this.lang || document.documentElement.lang || "ar")
          .toLowerCase()
          .startsWith("en")
          ? "en"
          : "ar";
      const tr = (ar, en) => (language() === "ar" ? ar : en);
      const texts = all("[data-en]").map((el) => [
        el,
        el.innerHTML,
        el.dataset.en,
      ]);
      const cta = $(".closing .cta");
      function sync() {
        const lang = language();
        const progress = journey?.isActive ? journey.progress : null;
        $(".scope").lang = lang;
        $(".scope").dir = tr("rtl", "ltr");
        for (const el of all(".roastCopy")) el.dir = tr("rtl", "ltr");
        texts.forEach(([el, ar, en]) => {
          el.innerHTML = tr(ar, en);
        });
        cta.setAttribute(
          "href",
          shadow.host.getAttribute("product-href") || "#product",
        );
        if (media)
          document.fonts.ready.then(() => {
            if (signal.aborted) return;
            window.ScrollTrigger.refresh();
            if (progress !== null && journey) {
              window.scrollTo({
                top: journey.start + progress * (journey.end - journey.start),
                behavior: "instant",
              });
              journey.update();
              journey.animation.totalProgress(progress);
            }
          });
      }
      const observer = new MutationObserver(sync);
      observer.observe(this, {
        attributes: true,
        attributeFilter: ["lang", "product-href"],
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"],
      });
      sync();
      signal.addEventListener(
        "abort",
        () => {
          observer.disconnect();
          media?.revert();
        },
        { once: true },
      );
      cta.onclick = (e) => {
        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        const href = cta.getAttribute("href");
        if (
          !this.dispatchEvent(
            new CustomEvent("roast:choose", {
              bubbles: true,
              cancelable: true,
              detail: { href },
            }),
          )
        ) {
          e.preventDefault();
          return;
        }
        const section =
          href.startsWith("#") && document.getElementById(href.slice(1));
        if (section) {
          e.preventDefault();
          if (reduced || isMobile) {
            const top = Math.max(0, Math.round(section.getBoundingClientRect().top + (window.scrollY || 0) - 76));
            window.scrollTo(0, top);
            document.documentElement.scrollTop = top;
            document.body.scrollTop = top;
          } else {
            const curY = window.scrollY || document.documentElement.scrollTop || 0;
            const top = Math.max(0, Math.round(section.getBoundingClientRect().top + curY - 24));
            if (window.gsap) {
              const sc = { y: curY };
              window.gsap.to(sc, { y: top, duration: 0.7, ease: "power3.out", onUpdate: () => window.scrollTo(0, sc.y) });
            } else window.scrollTo(0, top);
          }
        }
      };
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isMobile = matchMedia("(max-width: 860px), (pointer: coarse)").matches;
      if (!reduced && !isMobile) {
        const target = $(".lastPair");
        target.onpointermove = (e) => {
          const rect = target.getBoundingClientRect();
          target.style.setProperty(
            "--xRot",
            (0.5 - (e.clientY - rect.top) / rect.height) * 16 + "deg",
          );
          target.style.setProperty(
            "--yRot",
            ((e.clientX - rect.left) / rect.width - 0.5) * 25 + "deg",
          );
        };
        target.onpointerleave = () => {
          target.style.setProperty("--xRot", "0deg");
          target.style.setProperty("--yRot", "0deg");
        };
      }
      const enable = $("#enableFilm");
      async function start(manual = false) {
        enable.hidden = true;
        try {
          await Promise.all([
            (loading ||= engine()),
            ...all("img").map((im) => im.decode().catch(() => {})),
          ]);
          await document.fonts.ready;
          if (signal.aborted) return;
          media = window.gsap.matchMedia();
          initFilm(window.gsap, window.ScrollTrigger, media);
          window.ScrollTrigger.refresh();
          if (manual && journey) {
            window.scrollTo(0, journey.start);
            $("#playFilm").click();
          }
        } catch (error) {
          console.error("Fundamental Roast", error);
          $("#roast").classList.remove("pinned");
        }
      }
      if (reduced) {
        enable.hidden = false;
        enable.onclick = () => start(true);
      } else if (!isMobile) {
        start();
      }

      // All shots share a single scroll playhead. The three photographic bean
      // layers have their own curved flight paths and independently timed focus.
      function initFilm(gsap, ScrollTrigger, media) {
        const stage = $("#roast");
        const actors = $(".actors");
        const copies = all(".roastCopy");
        const play = $("#playFilm");
        const chapters = all(".chapters button");
        const meter = $(".meter i"),
          clock = $(".meter output");
        const canvas = $("#chaff"),
          ctx = canvas.getContext("2d");
        const track = $(".track"),
          title = $(".titleShot"),
          air = $(".air");
        const clamp = (n) => Math.max(0, Math.min(1, n));
        const smooth = (a, b, t) => {
          const x = clamp((t - a) / (b - a));
          return x * x * (3 - 2 * x);
        };
        const between = (a, b, x) => a + (b - a) * x;
        const actorsList = all(".beanArt img").map((img) => {
          const el = document.createElement("div");
          el.className = "actor";
          const clone = img.cloneNode();
          clone.loading = "eager";
          el.append(clone);
          actors.append(el);
          return el;
        });
        const lights = ["#E9E0CF", "#DACBB3", "#141F25"];
        const labels = ["Blonde", "Medium", "Dark"];
        let particles = [];
        let seed = 1201;
        function random() {
          seed = (seed * 16807) % 2147483647;
          return seed / 2147483647;
        }
        for (let i = 0; i < 24; i++)
          particles.push({
            x: random(),
            y: random(),
            size: random() ** 3 * 3 + 0.4,
            speed: 0.1 + random() * 0.8,
            phase: random() * 6.28,
          });
        // The collision (raw .73 to .962) gets 2.6x more scroll and the closing
        // shot 1.9x. Everything before it keeps its original distance and pace.
        const HIT_IN = 0.73,
          HIT_OUT = 0.962,
          SLOW = 2.6,
          TAIL = 1.9;
        const LENGTH =
          HIT_IN + (HIT_OUT - HIT_IN) * SLOW + (1 - HIT_OUT) * TAIL;
        const FILM = 20 * LENGTH;
        const toRaw = (q) => {
          const d = q * LENGTH;
          if (d <= HIT_IN) return d;
          const hit = (d - HIT_IN) / SLOW;
          if (HIT_IN + hit <= HIT_OUT) return HIT_IN + hit;
          return Math.min(
            1,
            HIT_OUT + (d - HIT_IN - (HIT_OUT - HIT_IN) * SLOW) / TAIL,
          );
        };
        let lastDust = 0;
        let nowPlaying = false,
          shown = 0,
          w = 0,
          h = 0,
          vertical = false;
        function resize() {
          w = stage.clientWidth;
          h = stage.clientHeight;
          vertical = w < 768;
          canvas.width = w;
          canvas.height = h;
        }
        function dust(seconds, p) {
          ctx.clearRect(0, 0, w, h);
          const breeze = seconds * 0.008;
          ctx.fillStyle = "#ffc477";
          for (const a of particles) {
            const u = a.phase + breeze * 14;
            const x =
              ((a.x +
                a.speed * (p * 1.1 + breeze * 1.6) +
                0.025 * Math.cos(u) +
                1) %
                1) *
              w;
            const y =
              ((a.y +
                100 -
                (breeze + p * 0.34) * a.speed +
                0.024 * Math.sin(u)) %
                1) *
              h;
            const r = a.size * Math.min(w / 850, 1.5);
            ctx.globalAlpha =
              (0.48 + 0.36 * Math.sin(u * 2)) *
              (1 - 0.9 * smooth(0.41, 0.85, x / w));
            ctx.beginPath();
            ctx.ellipse(x, y, r * 0.48, r * 1.5, u, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }

        const finale = $(".finale"),
          closing = $(".closing"),
          pair = $(".lastPair"),
          controls = $(".filmControls");
        const impact = collisionScene(stage, pair, $("#wave"));
        function render(playhead, entry = 1, seconds = 0) {
          shown = playhead;
          const raw = toRaw(playhead);
          const p = clamp(raw / 0.675);
          const gather = smooth(0.641, 0.719, raw);
          const shoot = smooth(0.694, 0.751, raw);
          const message = smooth(0.922, 0.974, raw);
          const converge = Math.sin(gather * Math.PI);
          const hit = Math.exp(-(((raw - 0.851) * 62) ** 2));
          const leave = smooth(0.638, 0.679, raw);
          track.style.opacity = 1 - leave;
          controls.style.opacity = 1 - 0.12 * message;
          finale.style.opacity = shoot;
          finale.inert = message < 0.7;
          finale.setAttribute("aria-hidden", message < 0.7);
          closing.style.opacity = message;
          closing.style.transform = "translateY(" + (1 - message) * 40 + "px)";
          impact((raw - 0.73) / 0.232);
          if (!w || !h) return;
          const close = smooth(0.035, 0.22, p);
          const flow1 = smooth(0.325, 0.515, p);
          const flow2 = smooth(0.615, 0.805, p);
          const slide = flow1 + flow2;
          const beat = Math.sin(slide * Math.PI) ** 2;
          const focusX = vertical ? 0.5 : 0.264;
          const focusY = vertical ? 0.368 : 0.51;
          const maxH = vertical
            ? Math.min(h * 0.33, w * 0.69)
            : Math.min(h * 0.575, w * 0.395);
          const introH = vertical
            ? Math.min(h * 0.22, w * 0.32)
            : Math.min(h * 0.385, w * 0.24);
          const motion = vertical
            ? "0," + (-slide * 100) / 3 + "%"
            : (-slide * 100) / 3 + "%,0";
          track.style.transform = "translate3d(" + motion + ",0)";
          const color = gsap.utils.interpolate(lights[0], lights[1], flow1);
          stage.style.backgroundColor = gsap.utils.interpolate(
            color,
            lights[2],
            flow2,
          );
          air.style.opacity = 0.97 + 0.03 * flow2;
          air.style.transform =
            "scale(" +
            (1.04 + 0.08 * p + 0.2 * beat + hit * 0.25 - shoot * 0.1) +
            ") translate3d(" +
            (p * 3 - 2) +
            "%, " +
            (1 - close * 2) +
            "%,0)";
          /* filter skipped for 60fps compositing */
          title.style.opacity = entry * (1 - smooth(0.02, 0.13, p));
          title.style.transform = "translateY(" + p * 130 + "px)";
          const minutes = 9 * close + 7 * flow1 + 14 * flow2;
          clock.textContent =
            String(Math.round(minutes)).padStart(2, "0") + " MIN";
          meter.style.width = (100 * minutes) / 30 + "%";
          for (let i = 0; i < 3; i++) {
            // Stagger the entrance and let the leading bean pull the others
            // across the frame. A bean passing the camera defocuses as it exits.
            const come = smooth(0.02 + i * 0.17, 0.65 + i * 0.17, entry);
            const next = [flow1, flow2, 0][i];
            const incoming = [close, flow1, flow2][i];
            const focus = incoming * (1 - next);
            const ensembleX = 0.5 + (0.24 - i * 0.24) * (vertical ? 1.17 : 1);
            const ensembleY = [0.455, 0.405, 0.47][i];
            const before = vertical ? -0.25 : -0.125;
            const after = vertical ? 1.65 : 1.47;
            const lead = i === 0 ? close : smooth(0.02, 0.21, p);
            let x =
              between(
                ensembleX,
                between(before, focusX, i === 0 ? 1 : incoming),
                lead,
              ) +
              (after - focusX) * Math.pow(next, 1.48) -
              (1 - come) * 1.17;
            let y =
              between(ensembleY, focusY, lead) +
              0.115 * (1 - come) -
              Math.sin(next * Math.PI) * 0.13 +
              Math.sin(incoming * Math.PI) * 0.065 +
              0.018 * Math.sin(18 * p + i);
            if (gather > 0) {
              x =
                between(i == 2 ? x : i === 0 ? 0.88 : 0.09, 0.5, gather) +
                converge * (i - 1) * 0.075;
              y =
                between(i == 2 ? y : i === 0 ? 0.62 : 0.3, 0.5, gather) +
                converge * (i === 1 ? 0.09 : -0.06);
            }
            let scaleH = between(
              introH * (1 - i * 0.115),
              maxH * (0.42 + 0.58 * incoming),
              lead,
            );
            let approach =
              1 +
              0.055 * Math.sin(p * 21 + i * 2) +
              1.55 * Math.sin(next * 2.2) ** 2 * next;
            if (gather > 0) {
              scaleH = between(
                i === 2 ? maxH : maxH * 0.48,
                maxH * 0.18,
                gather,
              );
              approach = (1 - shoot) * (i === 2 ? 1 : converge + 0.22);
            }
            const angle =
              gather * (i + 1) * 75 +
              [32, -22, 33][i] -
              (1 - come) * 167 +
              (i === 0 ? -57 : 48) * lead +
              (i === 0 ? 0 : -115 * (1 - incoming)) +
              118 * next +
              p * 35;
            const blur =
              gather > 0
                ? converge * 2
                : (1 - come) * 6 + lead * (1 - incoming) * 6 + 14 * next * next;
            const el = actorsList[i];
            const height = maxH;
            el.style.height = height + "px";
            el.style.transform =
              "translate3d(" +
              x * w +
              "px," +
              y * h +
              "px,0) rotate(" +
              angle +
              "deg) scale(" +
              (scaleH * approach) / height +
              ")";
            el.style.zIndex = String(3 - i);
            el.style.opacity =
              gather > 0
                ? (i === 2 ? 1 : smooth(0, 0.25, gather)) * (1 - shoot)
                : come *
                  (1 - smooth(0.73, 0.98, next)) *
                  (1 - lead * (1 - incoming) * 0.7);
            /* static CSS shadow only — avoids per-frame GPU filter thrashing */
            const opacity =
              smooth(0.12, 0.2, p) *
              (1 - smooth(0.028, 0.37, Math.abs(slide - i)));
            copies[i].style.opacity = opacity;
            copies[i].style.transform =
              "translate3d(0," + (1 - opacity) * 38 + "px,0)";
            chapters[i].classList.toggle("current", opacity > 0.5);
          }
          const badge = $(".badge");
          const end = smooth(0.815, 0.93, p);
          badge.style.opacity = end;
          badge.style.transform = "translateY(" + (1 - end) * 24 + "px)";
          if (seconds - lastDust > 0.05) { lastDust = seconds; dust(seconds, p); }
        }
        function setPlay(active) {
          nowPlaying = active;
          play.querySelector("span").textContent = active
            ? tr("إيقاف مؤقت", "Pause")
            : tr("شغّل المشهد", "Play scene");
          play
            .querySelector("path")
            .setAttribute(
              "d",
              active ? "M5 3h5v18H5zM14 3h5v18h-5z" : "M6 3 21 12 6 21Z",
            );
        }
        function stop() {
          if (nowPlaying) setPlay(false);
        }
        ["wheel", "touchstart", "keydown"].forEach((type) =>
          window.addEventListener(type, stop, { passive: true, signal }),
        );
        document.addEventListener(
          "visibilitychange",
          () => {
            if (document.hidden) stop();
          },
          { signal },
        );
        document.addEventListener(
          "click",
          (e) => {
            if (!e.composedPath().includes(play)) stop();
          },
          { capture: true, signal },
        );
        function seek(p) {
          if (!journey) return;
          window.scrollTo({
            top: Math.round(journey.start + (journey.end - journey.start) * p),
            behavior: "instant",
          });
          ScrollTrigger.update();
          journey.getTween()?.progress(1);
        }
        chapters.forEach((btn, i) => {
          btn.setAttribute("aria-label", labels[i] + " Roast");
          btn.onclick = () => {
            if (journey)
              scrollTo({
                top:
                  journey.start +
                  ((journey.end - journey.start) * Number(btn.dataset.time)) /
                    LENGTH,
                behavior: "smooth",
              });
          };
        });
        media.add("(min-height: 420px)", () => {
          stage.classList.add("pinned");
          const progress = { p: 0, entry: 0 };
          resize();
          gsap.to(progress, {
            entry: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top 78%",
              end: "top top",
              scrub: 0.65,
            },
          });
          const flight = gsap.to(progress, {
            p: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () =>
                "+=" +
                Math.round(
                  Math.max(innerWidth * 1.85, innerHeight * 2.2) * LENGTH,
                ),
              scrub: 0.55,
              pin: true,
              anticipatePin: 1,
              onRefresh: () => {
                resize();
                render(progress.p, progress.entry);
              },
            },
          });
          journey = flight.scrollTrigger;
          let start = 0,
            visible = false,
            last = -1,
            entry = -1,
            leadIn = 0;
          const watch = new IntersectionObserver((entries) => {
            visible = entries[0].isIntersecting;
            if (!visible) stop();
          });
          watch.observe(stage);
          play.onclick = () => {
            if (nowPlaying) return stop();
            const from = shown > 0.93 || shown < 0.02 ? 0 : shown;
            leadIn = from === 0 ? 1.6 : 0;
            setPlay(true);
            start = performance.now() - from * FILM * 1000;
            seek(from);
          };
          const tick = (seconds) => {
            if (!visible) return;
            if (nowPlaying) {
              const elapsed = (performance.now() - start) / 1000;
              const t = clamp((elapsed - leadIn) / (FILM - leadIn));
              seek(t);
              if (elapsed < leadIn) {
                render(0, smooth(0, 1.2, elapsed), seconds);
                last = -1;
                return;
              }
              if (t >= 1) setPlay(false);
            }
            if (
              last !== progress.p ||
              entry !== progress.entry ||
              w !== stage.clientWidth ||
              h !== stage.clientHeight
            ) {
              last = progress.p;
              entry = progress.entry;
              render(last, entry, seconds);
            } else if (seconds - lastDust > 0.05) { lastDust = seconds; dust(seconds, last); }
          };
          gsap.ticker.add(tick);
          render(0, 0);
          return () => {
            stop();
            watch.disconnect();
            gsap.ticker.remove(tick);
            journey = null;
            stage.classList.remove("pinned");
            finale.inert = false;
            finale.setAttribute("aria-hidden", "false");
            for (const el of [
              finale,
              pair,
              closing,
              controls,
              ...all(".lastPair .unit"),
            ])
              el.removeAttribute("style");
            for (const el of [stage, track, ...copies, $(".badge")])
              el.removeAttribute("style");
          };
        });
      }

      // Use real layout dimensions for the impact point, including portrait screens.
      function collisionScene(box, pair, canvas) {
        const ctx = canvas.getContext("2d");
        const bags = [...pair.querySelectorAll(".unit")];
        const macros = all(".beanArt img");
        const clamp = (t) => Math.max(0, Math.min(1, t));
        const ease = (t) => t * t * (3 - 2 * t);
        const pieces = Array.from({ length: 650 }, (_, i) => {
          const a = i * 2.39996323;
          const seed = Math.abs(Math.sin(i * 12.9898 + 7.321) * 43758.5453) % 1;
          return {
            dx: Math.cos(a),
            dy: Math.sin(a),
            a,
            v: 0.2 + seed * 0.8,
            r: 0.28 + (2.18 * ((i * 17) % 61)) / 60,
            spin: Math.cos(i) * 7,
            bean: i % 23 === 0 ? macros[i % 3] : null,
          };
        });
        let W, H, X, Y, P, D;
        function measure() {
          W = canvas.width = box.clientWidth;
          H = canvas.height = box.clientHeight;
          X = W * 0.5 - pair.offsetLeft - pair.offsetWidth * 0.5;
          Y = H * 0.51 - pair.offsetTop - pair.offsetHeight * 0.5;
          P = pair.offsetWidth;
          D = Math.max(W, H);
        }
        measure();
        function burst(t, heat) {
          ctx.clearRect(0, 0, W, H);
          const cx = W * 0.5,
            cy = H * 0.51;
          if (t <= 0 && heat > 0.004) {
            // The air between the bags warms up before they touch.
            const warm = ctx.createRadialGradient(cx, cy, 0, cx, cy, D * 0.34);
            warm.addColorStop(0, "rgba(255,196,112," + 0.42 * heat + ")");
            warm.addColorStop(0.45, "rgba(236,132,48," + 0.17 * heat + ")");
            warm.addColorStop(1, "rgba(236,132,48,0)");
            ctx.fillStyle = warm;
            ctx.fillRect(0, 0, W, H);
          }
          if (t <= 0 || t >= 1) return;
          const attack = ease(clamp(t / 0.07));
          const travel = 1 - Math.pow(1 - t, 2.1);
          const light = attack * Math.exp(-Math.max(0, t - 0.05) * 7.5);
          const radius = (0.06 + 0.65 * travel) * D;
          const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
          glow.addColorStop(
            0,
            "rgba(255,245,210," + Math.min(1, light * 2.8) + ")",
          );
          glow.addColorStop(0.38, "rgba(255,170,70," + light + ")");
          glow.addColorStop(1, "rgba(255,122,36,0)");
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, W, H);
          ctx.save();
          ctx.translate(cx, cy);
          ctx.globalCompositeOperation = "lighter";
          ctx.fillStyle = glow;
          ctx.save();
          ctx.scale(1, 0.095);
          const flare = ctx.createRadialGradient(0, 0, 1, 0, 0, 0.55 * D);
          flare.addColorStop(
            0,
            "rgba(255,241,207," + Math.min(1, light * 3) + ")",
          );
          flare.addColorStop(1, "rgba(244,148,51,0)");
          ctx.fillStyle = flare;
          ctx.fillRect(-D, -D, D * 2, D * 2);
          ctx.restore();
          const ring = ease(clamp(t / 0.6));
          ctx.strokeStyle = "#ffe3b0";
          for (const [lag, width] of [
            [1, 3],
            [0.8, 1.2],
          ]) {
            ctx.globalAlpha = attack * (1 - ring) * 0.6 * lag;
            ctx.lineWidth = width + 10 * (1 - ring) * lag;
            ctx.beginPath();
            ctx.ellipse(
              0,
              0,
              D * (0.05 + 0.5 * ring) * lag,
              D * (0.04 + 0.36 * ring) * lag,
              0,
              0,
              Math.PI * 2,
            );
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          const m = Math.min(1.6, W / 1000 + 0.3);
          for (const part of pieces) {
            const { a, dx, dy, v, r, bean } = part;
            const dist = travel * D * (0.28 + 0.76 * v);
            const px = dx * dist,
              py = dy * dist * 0.86 + t * t * H * 0.42;
            if (Math.abs(px) > cx + 110 || Math.abs(py) > cy + 110) continue;
            ctx.globalAlpha = attack * (1 - ease(clamp((t - 0.42) / 0.56)));
            if (bean && bean.complete && bean.naturalWidth) {
              const size = (13 + v * 46) * m * (0.45 + travel);
              ctx.save();
              ctx.translate(px, py);
              ctx.rotate(a + part.spin * travel);
              ctx.drawImage(bean, -size * 0.35, -size * 0.5, size * 0.7, size);
              ctx.restore();
            } else {
              ctx.globalAlpha *= 0.35 + part.v * 0.62;
              ctx.fillStyle =
                v > 0.55 ? "#d48e49" : r > 1.3 ? "#804124" : "#ffdfa8";
              ctx.beginPath();
              ctx.ellipse(
                px,
                py,
                m * r * (1 + 3 * light),
                m * r * 0.55,
                a + t * part.spin,
                0,
                Math.PI * 2,
              );
              ctx.fill();
            }
          }
          ctx.restore();
        }
        return function (time) {
          if (
            W !== box.clientWidth ||
            H !== box.clientHeight ||
            P !== pair.offsetWidth
          )
            measure();
          // Every phase meets the next at matching speed, so nothing snaps:
          // wind up, glide in, press together, spring apart, settle.
          const u = clamp(time);
          const MEET = 0.48,
            PRESS = 0.08;
          const run = clamp(u / MEET);
          const windup = 0.085 * Math.sin(Math.PI * clamp(run / 0.62)) ** 2;
          const inward = run ** 2.6;
          const q = clamp((u - MEET) / PRESS);
          const press = 1 - (1 - q) ** 2;
          const t = clamp((u - MEET - PRESS) / (1 - MEET - PRESS));
          // Damped spring that leaves the press at rest and ends at rest.
          const W0 = 11.5,
            K = 2.1;
          const spring =
            Math.exp(-K * t) *
            (Math.cos(W0 * t) + (K / W0) * Math.sin(W0 * t)) *
            (1 - ease(t));
          const settle = ease(clamp((t - 0.2) / 0.76));
          const shift = 1 - settle;
          const small = W < 768;
          const spread = (small ? 0.76 : 0.95) + 0.1 * ease(run) + 0.04 * press;
          pair.style.transform =
            "translate3d(" +
            X * shift +
            "px," +
            Y * shift +
            "px,0) scale(" +
            (spread * shift + settle) +
            ")";
          const gap = (W * (small ? 0.293 : 0.327)) / spread - P * 0.185;
          // Edges meet at "touch", crush in by "crush", then spring well apart
          // before easing into the overlapped closing pose.
          const touch = P * 0.088;
          const crush = P * 0.046;
          const rest = touch * (1 - ease(clamp((t - 0.24) / 0.62)));
          const offset =
            u < MEET
              ? gap * (1 + windup) * (1 - inward) + touch * inward
              : q < 1
                ? touch - crush * press
                : rest - crush * spring * (1 + 3 * ease(clamp(t / 0.28)));
          const lean =
            u < MEET
              ? 8 + 55 * windup - 12 * inward
              : q < 1
                ? -4 - 4 * press
                : -8 * spring * (1 + 0.5 * ease(clamp(t / 0.28)));
          const squash = q < 1 ? press : spring;
          bags.forEach((bag, i) => {
            const sign = i ? 1 : -1;
            const drift = (1 - inward) * P * 0.04 - squash * P * 0.018 * (u > MEET);
            bag.style.translate =
              sign * offset + "px " + (i ? 1 : -1) * drift + "px";
            bag.style.rotate = sign * lean + "deg";
            bag.style.scale =
              u > MEET
                ? 1 - 0.1 * squash + " " + (1 + 0.045 * squash)
                : "1 1";
          });
          burst(clamp((u - MEET - 0.03) / (0.97 - MEET)), run ** 5);
        };
      }
    }
    disconnectedCallback() {
      this.job?.abort();
      this.job = null;
    }
  }
  customElements.define("fundamental-roast", FundamentalRoast);
})();
