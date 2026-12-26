// JD 도우미 서비스 사이트 공통: 메뉴 · 맨 아래 줄 · 펭귄 그림 · 스크롤 등장.
// 화면은 <script src="…/site.js" data-page="helper"></script> 를 body 맨 앞에 둔다. 펭귄은 <span class="peng" data-peng="tie"></span> 자리에 그려 넣는다.
(() => {
  const me = document.currentScript;
  const BASE = new URL(".", me.src).href;
  const PAGE = me.dataset.page || "";
  const NAME = "JD 도우미";
  const MENU = [["titles", "공고명 알려줘!", "helper/#titles"], ["ai", "JD 고쳐줘!", "helper/#ai"],
                ["kr", "한국은 이렇게 뽑아요", "helper/#kr"], ["us", "미국은 이렇게 뽑아요", "helper/#us"], ["data", "자료 받기", "data/"], ["contact", "문의하기", "contact/"]];
  document.documentElement.classList.add("js");
  window.SITE_COUNTRY = "KR";

  /* ── 펭귄 (부품을 골라 붙인다) ── */
  const P = {
    feet: '<ellipse cx="145" cy="298" rx="20" ry="8" fill="#F2A33A"/><ellipse cx="195" cy="298" rx="20" ry="8" fill="#F2A33A"/>',
    body: '<ellipse cx="170" cy="200" rx="80" ry="98" fill="#1E2430"/><ellipse cx="170" cy="152" rx="52" ry="36" fill="#F7F5F0"/>',
    belly: '<ellipse cx="170" cy="222" rx="54" ry="72" fill="#F7F5F0"/>',
    flipL: '<ellipse cx="94" cy="222" rx="13" ry="38" transform="rotate(14 94 222)" fill="#1E2430" stroke="#465066" stroke-width="2"/>',
    flipR: '<ellipse cx="246" cy="222" rx="13" ry="38" transform="rotate(-14 246 222)" fill="#1E2430" stroke="#465066" stroke-width="2"/>',
    waveR: '<g class="wave"><ellipse cx="240" cy="182" rx="13" ry="38" transform="rotate(40 240 182)" fill="#1E2430" stroke="#465066" stroke-width="2"/></g>',
    face: '<path d="M161 166H179L170 175Z" fill="#F2A33A" stroke="#C97F1E" stroke-width="1.5" stroke-linejoin="round"/><g class="eyes"><circle cx="150" cy="150" r="4" fill="#1E2430"/><circle cx="190" cy="150" r="4" fill="#1E2430"/></g><ellipse cx="134" cy="166" rx="7" ry="4" fill="#F4B6A6"/><ellipse cx="206" cy="166" rx="7" ry="4" fill="#F4B6A6"/>',
    glasses: '<circle cx="150" cy="150" r="14" fill="none" stroke="#1E2430" stroke-width="3"/><circle cx="190" cy="150" r="14" fill="none" stroke="#1E2430" stroke-width="3"/><path d="M164 150H176" stroke="#1E2430" stroke-width="3" fill="none"/>',
    tie: '<path d="M148 190L168 198L157 210Z" fill="#FFFFFF" stroke="#1E2430" stroke-width="2" stroke-linejoin="round"/><path d="M192 190L172 198L183 210Z" fill="#FFFFFF" stroke="#1E2430" stroke-width="2" stroke-linejoin="round"/><path d="M163 197H177L174 207H166Z" fill="#1F4E9C"/><path d="M166 207H174L179 244L170 254L161 244Z" fill="#1F4E9C"/>',
    resume: '<g><rect x="66" y="238" width="28" height="36" rx="2" fill="#FFFFFF" stroke="#1E2430" stroke-width="2"/><path d="M71 247H82M71 254H89M71 260H89M71 266H85" stroke="#8FA3C4" stroke-width="2" fill="none"/></g>',
    hoodie: '<path d="M96 215C104 190 136 184 170 184C204 184 236 190 244 215C252 250 240 290 170 292C100 290 88 250 96 215Z" fill="#E2703A" stroke="#3A2A1E" stroke-width="2"/><path d="M152 185L170 232L188 185Z" fill="#F7F5F0" stroke="#3A2A1E" stroke-width="2" stroke-linejoin="round"/><path d="M170 232V290" stroke="#3A2A1E" stroke-width="2" fill="none"/><circle cx="170" cy="248" r="3" fill="#3A2A1E"/><ellipse cx="92" cy="226" rx="14" ry="36" transform="rotate(14 92 226)" fill="#E2703A" stroke="#3A2A1E" stroke-width="2"/><ellipse cx="248" cy="226" rx="14" ry="36" transform="rotate(-14 248 226)" fill="#E2703A" stroke="#3A2A1E" stroke-width="2"/>',
    mug: '<path d="M267 246a7 7 0 010 14" fill="none" stroke="#3A2A1E" stroke-width="3"/><rect x="242" y="238" width="26" height="28" rx="5" fill="#FFFFFF" stroke="#3A2A1E" stroke-width="2"/><path class="steam" d="M250 230q4-6 0-12M260 230q4-6 0-12" fill="none" stroke="#8A5A3C" stroke-width="2" stroke-linecap="round"/>',
    tuft: '<path d="M166 105C160 88 172 80 184 86C177 89 175 96 178 105Z" fill="#1E2430"/>',
    scarf: '<path d="M118 184C140 196 200 196 222 184L226 198C200 212 140 212 114 198Z" fill="#2F9E8F" stroke="#16695E" stroke-width="2" stroke-linejoin="round"/><path d="M196 204L206 240L190 244L184 208Z" fill="#2F9E8F" stroke="#16695E" stroke-width="2" stroke-linejoin="round"/>',
    check: '<g><rect x="244" y="230" width="34" height="42" rx="4" fill="#FFFFFF" stroke="#1E2430" stroke-width="2"/><path d="M250 244l4 4 7-8M250 259l4 4 7-8" fill="none" stroke="#2F9E8F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M266 246h7M266 261h7" stroke="#8FA3C4" stroke-width="2"/></g>',
  };
  const KIND = {
    tie: ["feet", "body", "belly", "flipL", "waveR", "face", "glasses", "tie", "resume"],        // 채용 담당자: 안경 · 넥타이 · 이력서, 손 흔듦
    mug: ["feet", "body", "hoodie", "mug", "face", "tuft"],                                      // 읽을거리: 후드티 · 김 나는 머그
    check: ["feet", "body", "belly", "flipL", "flipR", "scarf", "face", "glasses", "check"],     // 점검표 든 펭귄
    plain: ["feet", "body", "belly", "flipL", "waveR", "face", "scarf"],                         // 목도리 하고 손 흔듦
  };
  const penguin = kind => `<svg viewBox="50 78 240 232" aria-hidden="true">${(KIND[kind] || KIND.plain).map(k => P[k]).join("")}</svg>`;
  // ai: AI 비교 중간 서버(workers/jd-compare) 주소. 비어 있으면 AI 비교 탭은 "준비 중"으로 보인다
  window.JDSite = {penguin, ai: "https://jd-compare.jd-compare.workers.dev", ts: "0x4AAAAAAGsRMwXQZ1_pJaEv"};
  // 방문 수 세기: 어느 화면을 열었는지만 알린다 (쿠키 없음 · 넣은 글 없음). 실패해도 화면은 그대로
  try { fetch(window.JDSite.ai + "/hit", {method: "POST", headers: {"content-type": "application/json"}, body: JSON.stringify({p: PAGE || "home", r: (() => { try { const h = document.referrer && new URL(document.referrer).hostname; return h && h !== location.hostname ? h : ""; } catch { return ""; } })()}), keepalive: true}).catch(() => {}); } catch {}

  /* ── 메뉴 ── */
  const now = () => PAGE === "helper" ? (document.documentElement.dataset.tab || location.hash.slice(1).split("/")[0] || "titles") : PAGE;
  const style = document.createElement("style");
  style.textContent = `
.sitenav { background: var(--cream); border-bottom: 2px solid var(--ink); position: sticky; top: 0; z-index: 50; }
.sitenav .sn-in { max-width: 1180px; margin: 0 auto; padding: 10px 20px; display: flex; align-items: center; gap: 8px 18px; flex-wrap: wrap; }
.sitenav .sn-brand { display: inline-flex; align-items: center; gap: 8px; font: 400 21px/1 var(--round); color: var(--ink); text-decoration: none; white-space: nowrap; }
.sitenav .sn-brand span { width: 34px; height: 34px; border-radius: 50%; background: var(--peach); border: 2px solid var(--ink); overflow: hidden; display: block; }
.sitenav .sn-brand svg { width: 46px; margin: 1px 0 0 -8px; display: block; }
.sitenav .sn-brand:hover span { background: var(--orange); }
.sitenav .sn-menu { display: flex; gap: 4px; overflow-x: auto; max-width: 100%; scrollbar-width: none; margin-left: auto; }
.sitenav .sn-menu a { padding: 6px 13px; border-radius: 99px; color: var(--ink2); text-decoration: none; white-space: nowrap; font-weight: 700; font-size: 14.5px; border: 2px solid transparent; }
.sitenav .sn-menu a:hover { color: var(--ink); background: var(--paper); border-color: var(--ink); }
.sitenav .sn-menu a[aria-current] { background: var(--ink); color: #fff; }
@media (max-width: 720px) { .sitenav { position: static; } .sitenav .sn-menu { margin-left: 0; width: 100%; } }`;
  document.head.appendChild(style);
  const nav = document.createElement("nav");
  nav.className = "sitenav";
  nav.setAttribute("aria-label", "사이트 메뉴");
  nav.innerHTML = `<div class="sn-in"><a class="sn-brand" href="${BASE}"><span>${penguin("tie")}</span></a><span class="sn-menu"></span></div>`;
  nav.querySelector(".sn-brand").append(NAME);
  const menu = nav.querySelector(".sn-menu");
  for (const [id, name, to] of MENU) {
    const a = document.createElement("a");
    a.href = BASE + to; a.textContent = name; a.dataset.id = id;
    menu.appendChild(a);
  }
  me.parentNode.insertBefore(nav, me);
  const mark = () => { const n = now(); for (const a of menu.children) a.dataset.id === n ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); };
  mark();
  addEventListener("hashchange", mark);
  addEventListener("jd-tab", mark);   // 도우미 화면이 바뀌면 메뉴 표시도 따라간다

  /* ── 화면이 다 읽힌 뒤: 펭귄 · 맨 아래 줄 · 스크롤 등장 ── */
  const ready = () => {
    document.querySelectorAll("[data-peng]").forEach(el => { el.innerHTML = penguin(el.dataset.peng); });
    const foot = document.createElement("footer");
    foot.className = "sitefoot";
    foot.innerHTML = `<div><b></b><a href="${BASE}posts/kr-vs-us/">읽을거리</a><a href="${BASE}about/">세는 법 · 출처</a><a href="${BASE}about/#terms">이용 안내</a><a href="${BASE}contact/">문의하기</a><span>회사 자체 채용 사이트의 공개 공고를 세어 만든 참고 자료입니다. 본 사이트는 비영리 목적으로 운영됩니다.</span></div>`;
    foot.querySelector("b").textContent = NAME;
    document.body.appendChild(foot);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); e.target.dispatchEvent(new CustomEvent("seen")); } }), {threshold: .12});
    document.querySelectorAll(".rv").forEach(el => io.observe(el));
  };
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", ready) : ready();
})();
