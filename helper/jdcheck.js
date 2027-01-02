/* JD 점검 계산. 붙여 넣은 글은 이 파일 안에서만 본다 — 어디로도 보내지 않는다 (fetch · XHR 없음).
   규칙은 jdcheck.json (helper_data.py 가 jd_compare.py 의 27칸을 그대로 옮김). node 에서도 같은 파일로 시험한다 (tests/jdcheck_js.py). */
(function (root) {
  const BUL = /^\s*(?:[-•·*▪◦]|\d+[.)])\s+/gmu;
  const BEN = { kr: /복리\s*후생|복지|혜택|지원\s*제도/u, en: /benefits|perks|we offer/iu };

  function compile(feats) {
    return feats.map(f => ({ ...f, krx: f.kr ? new RegExp(f.kr, "iu") : null, enx: f.en ? new RegExp(f.en, "iu") : null }));
  }
  // 한글이 글자의 10% 넘으면 한국 공고로 본다
  function isKorean(body) {
    const h = (body.match(/[가-힣]/g) || []).length;
    return h > body.replace(/\s/g, "").length * 0.1;
  }
  function benList(body, kr) {
    const m = (kr ? BEN.kr : BEN.en).exec(body);
    if (!m) return false;
    const part = body.slice(m.index + m[0].length, m.index + m[0].length + 1500);
    return (part.match(BUL) || []).length >= 5;
  }
  function check(feats, body, kr) {
    body = body.slice(0, 20000);
    const out = {};
    for (const f of feats) {
      if (f.k === "benefit_list") { out[f.k] = benList(body, kr); continue; }
      const r = kr ? f.krx : f.enx;
      let hit = !!(r && r.test(body));
      if (kr && !hit && f.enx && f.both) hit = f.enx.test(body);   // 한국 공고에도 영어 칸이 섞임
      out[f.k] = hit;
    }
    return { hits: out, len: body.length, bullets: (body.match(BUL) || []).length };
  }
  root.JDCheck = { compile, isKorean, check };
})(typeof module !== "undefined" ? module.exports : window);
