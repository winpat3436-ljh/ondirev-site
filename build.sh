#!/bin/sh
# 빌드: src/footer_source.html -> dist/main.js, dist/main.css (실제 코드)
#       dist/footer.js = 아주 작은 로더 (아임웹이 부르는 주소는 그대로)
#       dist/footer.css = main.css 와 같은 내용 (첫 화면 깜빡임 방지용)
set -e
cd "$(dirname "$0")"
B=${BUILD_DIST:-/tmp/claude-0/-home-claude/07494ea6-6213-55ee-a7e3-8c3741738a35/scratchpad/min}
T=$(mktemp -d)
(cd "$B" && node build_dist.js "$OLDPWD/src/footer_source.html" "$T")
# 각 블록 앞에 진단용 표시(평소에는 아무 일도 안 함)
awk '{print ";window.__odL&&__odL(" NR ")" $0} END{print ";window.__odL&&__odL(0);"}' "$T/footer.js" > dist/main.js
cp "$T/footer.css" dist/main.css
cp "$T/footer.css" dist/footer.css
cat > dist/footer.js <<'JS'
/* ONDIREV 로더 (Header Code 상단의 조기 예약 __odV·__odPre를 그대로 이어 씀): 3분마다 새 주소로 불러와서, 수정하면 몇 분 안에 반영됨 (?od_fresh=1 을 붙이면 그 브라우저는 항상 최신) */
/* 홈 크리스마스 메인 비주얼(12/21): 12/26 0시(한국 시간)부터 연말 프로모션 원래 사진·문구로 자동 복귀. 12/31 이후는 기존 프로모션 종료 처리(data-odp)가 맡음 */
(function(){ try{
  var now = Date.now(), FROM = Date.UTC(2026, 11, 25, 15, 0, 0), TO = Date.UTC(2026, 11, 31, 15, 0, 0);
  if(now < FROM || now >= TO) return;
  function swap(){ var els = document.querySelectorAll("[data-odx]"); for(var i = 0; i < els.length; i++){ els[i].innerHTML = els[i].getAttribute("data-odx"); els[i].removeAttribute("data-odx"); } return els.length; }
  var n = 0, iv = setInterval(function(){ swap(); if(++n > 100) clearInterval(iv); }, 100);
  try{ new MutationObserver(function(){ if(document.querySelector("[data-odx]")) swap(); }).observe(document.documentElement, { childList:true, subtree:true }); }catch(e){}
}catch(e){} })();
/* 상세 리뷰 본문 접기(12/20): 3줄 넘는 리뷰에만 "더보기/접기" 버튼을 붙임. 화면에 보이는 리뷰만 확인하고, 목록이 바뀌면 다시 확인 */
(function(){ try{
  if(location.pathname.indexOf("shop_view") < 0) return;
  function mk(li){
    var btn = document.createElement("button"); btn.type = "button"; btn.className = "odrv-more"; btn.textContent = "더보기"; btn.__li = li;
    btn.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); var o = li.classList.toggle("odrv-open"); btn.textContent = o ? "접기" : "더보기"; });
    return btn;
  }
  function scan(){
    var lis = document.querySelectorAll("#first_review li.list_review_inner");
    for(var i = 0; i < lis.length; i++){
      if(window.innerWidth < 768 || document.documentElement.classList.contains("odrl")) return;
      var li = lis[i]; if(li.offsetParent === null) continue;
      var b = li.querySelector("._review_body"); if(!b || !b.clientHeight) continue;
      if(!li.__odrv){
        li.__odrv = 1;
        /* 목록을 복사해 새로 만든 경우 예전 버튼·상태가 따라오므로 지우고 다시 판단 */
        var old = li.querySelectorAll(".odrv-more"); for(var k = 0; k < old.length; k++) old[k].parentNode.removeChild(old[k]);
        li.classList.remove("odrv-open", "odrv-short"); b.classList.remove("odrv-cut");
      }
      if(li.classList.contains("odrv-open")) continue;
      /* 화면 폭이 바뀌면 줄 수도 바뀌므로 매번 다시 판단 */
      var btn = li.querySelector(".odrv-more"), long = b.scrollHeight > b.clientHeight + 4;
      if(li.classList.contains("odrv-short")){ li.classList.remove("odrv-short"); long = b.scrollHeight > b.clientHeight + 4; }
      if(long){ b.classList.add("odrv-cut"); if(!btn) b.parentNode.insertBefore(mk(li), b.nextSibling); }
      else { li.classList.add("odrv-short"); b.classList.remove("odrv-cut"); if(btn) btn.parentNode.removeChild(btn); }
    }
  }
  var t = 0; function later(){ if(t) return; t = setTimeout(function(){ t = 0; scan(); }, 120); }
  var mo = new MutationObserver(later); mo.observe(document.documentElement, { childList:true, subtree:true });
  setInterval(scan, 1500);
}catch(e){} })();
/* 상단 띠 배너 검은 배경·흰 글씨: 스타일 파일보다 먼저 넣어서 페이지 넘길 때 하늘색이 잠깐 보이는 깜빡임을 막음 (12/19) */
(function(){ try{
  if(document.getElementById("odbar-early")) return;
  var s = document.createElement("style"); s.id = "odbar-early";
  s.textContent = "#s202610235b97cdec9f211 ._section_bg_color,#s202610236f270a3aeaf6d ._section_bg_color{background-color:#000!important;background-image:none!important}#s202610235b97cdec9f211,#s202610236f270a3aeaf6d{background-color:#000!important}#text_w202610233f65fa5960d73 a,#text_w202610233f65fa5960d73 span,#text_w202610233f65fa5960d73 strong,#text_w202610230d3005bc03305 a,#text_w202610230d3005bc03305 span,#text_w202610230d3005bc03305 strong{color:#fff!important;-webkit-text-fill-color:#fff!important;text-decoration:none!important}#text_w202610233f65fa5960d73 strong,#text_w202610230d3005bc03305 strong{font-weight:800!important}";
  (document.head || document.documentElement).appendChild(s);
}catch(e){} })();
/* 상세페이지 모바일 리뷰 3개: main.js가 늦게 붙어 5개 → 3개로 바뀌어 보이던 깜빡임을 막으려고, 같은 조건이면 처음부터 3개만 보이게 미리 숨김 (12/19) */
(function(){ try{
  if(location.pathname.indexOf("shop_view") < 0 || !/[?&]idx=1(&|#|$)/.test(location.search) || window.innerWidth > 767) return;
  var q = /[?&]odtest=([a-z0-9]+)/i.exec(location.search), t2 = null;
  try{ t2 = sessionStorage.getItem("od_t2"); }catch(e){}
  if(q ? q[1] !== "1" && q[1] !== "" && (q[1] === "0" || q[1] === "pdp2") : t2 === "1") return;
  document.documentElement.classList.add("odrl");
  var s = document.createElement("style"); s.id = "odrl-early";
  s.textContent = "html.odrl #first_review ._review_wrap>ul.list_review_wrap:not(.odrf-list)>li:nth-of-type(n+4){display:none!important}";
  (document.head || document.documentElement).appendChild(s);
}catch(e){} })();
/* 상세 상단 새 시안 테스트: ?odtest=pdpnew 로 들어오면 그 창에서만 보임(다른 odtest 값이면 꺼짐). 실제 손님 화면에는 안 보임 (12/19) */
(function(){ try{
  if(location.pathname.indexOf("shop_view") < 0 || !/[?&]idx=1(&|#|$)/.test(location.search)) return;
  var q = /[?&]odtest=([a-z0-9]+)/i.exec(location.search), on = false;
  try{ if(q) sessionStorage.setItem("od_pn", q[1] === "0" ? "0" : "1"); on = sessionStorage.getItem("od_pn") !== "0"; }catch(e){ on = !(q && q[1] === "0"); }
  if(!on) return;
  /* 기존 상세 이미지가 새 구간보다 먼저 보이지 않게, 새 구간이 붙을 때까지 잠깐 가려 둠 (최대 3초) */
  try{ var h = document.documentElement; h.classList.add("odpn-wait"); var w = document.createElement("style"); w.textContent = "html.odpn-wait #pdp-d{visibility:hidden}"; (document.head || h).appendChild(w); setTimeout(function(){ h.classList.remove("odpn-wait"); }, 3000); }catch(e){}
  var s = document.createElement("script"); s.async = true;
  s.src = "https://winpat3436-ljh.github.io/ondirev-site/dist/pdpnew.js?v=" + Math.floor(Date.now() / 60000);
  (document.head || document.documentElement).appendChild(s);
}catch(e){} })();
/* 모바일 상세 버튼 정리 + 시험 수치 카드: 12/22 대표 요청으로 모든 모바일 손님에게 적용. ?odtest=0 으로 들어온 창에서만 꺼짐(옛 화면 확인용) */
(function(){ try{
  if(location.pathname.indexOf("shop_view") < 0 || !/[?&]idx=1(&|#|$)/.test(location.search)) return;
  var q = /[?&]odtest=([a-z0-9]+)/i.exec(location.search), on = true, pc = window.innerWidth > 767;
  try{ if(q) sessionStorage.setItem("od_bt", q[1] === "0" ? "0" : (q[1] === "btn" ? "1" : (sessionStorage.getItem("od_bt") || "m"))); var sv = sessionStorage.getItem("od_bt"); on = sv !== "0"; }catch(e){ on = !(q && q[1] === "0"); }
  if(!on) return;
  /* PC: 12/22 대표 요청으로 모든 PC 손님에게 적용(?odtest=0 이면 그 창만 꺼짐). 깜빡임 방지용 스타일을 먼저 넣고, 임상 카드는 새로 그려질 때까지 잠깐 가려 둠(최대 3초) */
  if(pc){ var hp = document.documentElement; hp.classList.add("odbt-p");
    try{ var pw = document.createElement("style"); pw.id = "odbt-early-pc"; pw.textContent = "@media (min-width:768px){html.odbt-p .odn-pc a.k{display:none!important}html.odbt-p .odpx-tg{display:none!important}html.odbt-p #pdp-sum{display:none!important}html.odbt-p .odinf .odinf-g{display:none!important}html.odbt-p .odinf .odinf-n{margin-top:0!important}html.odbt-p header.odpx-on{padding-bottom:0!important}html.odbt-p .odinf{margin-top:10px!important}html.odbt-p #prod_selected_options .order_quantity_area{display:none!important}html.odbt-p .buy_btns.pc a.btn.buy{background:#1B3A5C!important;border-color:#1B3A5C!important;color:#fff!important;-webkit-text-fill-color:#fff!important}html.odbt-p ul.odtab>li:nth-child(3){display:none!important}html.odbt-p ul.odtab>li{flex:1 1 50%!important;max-width:none!important}html.odbt-p #first_review .odrl-w,html.odbt-p #first_review a.m-special-btn{display:none!important}html.odbt-p #first_review .review_top{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;border:0!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;pointer-events:none!important}html.odbt-p #first_qna,html.odbt-p ._sns_link,html.odbt-p #pdp-d .odbt-hide,html.odbt-p #pdp-d a[href='/directioncheck'],html.odbt-p #pdp-d section:has(> a[href='/directioncheck']:only-child){display:none!important}html.odbt-p .odev-pc.odbt-clon .od-it,html.odbt-p .odev-pc.odbt-clon .od-st3{display:none!important}html.odbt-p .odev-pc.odbt-clon .od-top .od-eyb{font-size:13px!important;font-weight:700!important;letter-spacing:.12em!important;color:#1B3A5C!important;-webkit-text-fill-color:#1B3A5C!important}html.odbt-p .odev-pc.odbt-clon .od-top .od-badge{font-size:13px!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}html.odbt-p .odev-pc.odbt-clon .od-hd{margin:14px 0 16px!important;font-size:22px!important;font-weight:800!important;line-height:1.3!important;color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important;border:0!important;padding:0!important}html.odbt-p .odbt-cl .r{display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:16px;align-items:center;padding:16px 4px;border-top:1px solid #DCE6F0}html.odbt-p .odbt-cl svg{width:40px;height:40px;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}html.odbt-p .odbt-cl .r:nth-child(1) svg{stroke:#4B86B4}html.odbt-p .odbt-cl .r:nth-child(2) svg{stroke:#1B3A5C}html.odbt-p .odbt-cl .r:nth-child(3) svg{stroke:#7DB33A}html.odbt-p .odbt-cl .r span{font-size:16px;font-weight:700;line-height:1.35;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A}html.odbt-p .odbt-cl .r span small{display:block;font-size:13px;font-weight:500;color:#3E4C5C;-webkit-text-fill-color:#3E4C5C;margin-top:2px}html.odbt-p .odbt-cl .r b{font-size:30px;font-weight:800;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C;letter-spacing:-.035em;white-space:nowrap}html.odbt-p .odbt-cl .r b small{font-size:16px}html.odbt-p .odev-pc.odbt-clon .od-fn{font-size:13px!important;line-height:1.55!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important;border-top:1px solid #DCE6F0!important;padding-top:14px!important;margin-top:4px!important}html.odbt-p .odbt-pcard{display:block;margin:14px 0 4px;background:#fff;border:1px solid #DCE6F0;border-radius:18px;padding:16px 12px 14px}html.odbt-p .odbt-pc .g span{font-size:12.5px!important}html.odbt-p .odbt-pc .g b{font-size:16px!important}html.odbt-p .odbt-pc svg{width:32px!important;height:32px!important}html.odbt-p .odbt-pc .h{display:block!important;text-align:center;font-size:13.5px;font-weight:700;line-height:1.4;color:#4B86B4;-webkit-text-fill-color:#4B86B4;white-space:nowrap}html.odbt-p .odbt-pc .h small{display:block;font-size:10.5px;font-weight:500;color:#8A97A8;-webkit-text-fill-color:#8A97A8;margin-top:1px}html.odbt-p .odbt-pc .g{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:12px;text-align:center}html.odbt-p .odbt-pc .g>div{display:flex!important;flex-direction:column!important;align-items:center!important;gap:4px!important;min-width:0!important;border:0!important;padding:0!important;margin:0!important;background:none!important}html.odbt-p .odbt-pc .g>div::before,html.odbt-p .odbt-pc .g>div::after{content:none!important;display:none!important}html.odbt-p .odbt-pc svg{width:30px;height:30px;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}html.odbt-p .odbt-pc .g>div:nth-child(1) svg{stroke:#4B86B4}html.odbt-p .odbt-pc .g>div:nth-child(2) svg{stroke:#1B3A5C}html.odbt-p .odbt-pc .g>div:nth-child(3) svg{stroke:#7DB33A}html.odbt-p .odbt-pc .g span{font-size:clamp(10.5px,3.1vw,11.5px);font-weight:700;line-height:1.3;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A;white-space:nowrap;letter-spacing:-.03em}html.odbt-p .odbt-pc .g b{font-size:clamp(13.5px,3.9vw,15px);font-weight:700;line-height:1.1;color:#111;-webkit-text-fill-color:#111;letter-spacing:-.02em;margin-top:2px;white-space:nowrap}html.odbt-p .odbt-k{display:flex;align-items:center;justify-content:center;gap:6px;height:44px;margin:8px 0 0;border-radius:12px;background:#FEE500;color:#191919!important;-webkit-text-fill-color:#191919;font-size:14px;font-weight:700;text-decoration:none!important;font-family:inherit}html.odbt-p .odbt-k svg{width:16px;height:16px;flex:none}html.odbt-p .odbt-t{display:flex;flex-direction:column;gap:6px;margin:12px 2px 0;font-size:13px;line-height:1.4;color:#3E4C5C;-webkit-text-fill-color:#3E4C5C}html.odbt-p .odbt-t div{display:flex;align-items:center;gap:7px}html.odbt-p .odbt-t i{font-style:normal;font-weight:800;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C}html.odbt-p .odbt-t a{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C;text-decoration:underline!important;text-underline-offset:3px}}@media (min-width:768px){html.odbt-p:not(.odbt-late) .odev-pc:not(.odbt-clon) .od-st3,html.odbt-p:not(.odbt-late) .odev-pc:not(.odbt-clon) .od-it{visibility:hidden}}"; (document.head || hp).appendChild(pw); setTimeout(function(){ hp.classList.add("odbt-late"); }, 3000); }catch(e){}
    var ps = document.createElement("script"); ps.async = true; ps.src = "https://winpat3436-ljh.github.io/ondirev-site/dist/btntest.js?v=" + Math.floor(Date.now() / 60000); (document.head || hp).appendChild(ps); return; }
  /* 깜빡임 방지: btntest.js 스타일 전체를 여기서 먼저 넣음(파일이 늦게 와도 옛 화면이 안 보이게). 시험 카드는 새로 그려질 때까지 잠깐 가려 둠(최대 3초) */
  var h = document.documentElement; h.classList.add("odbt");
  try{ var w = document.createElement("style"); w.id = "odbt-early";
    w.textContent = "@media (max-width:767px){html.odbt:not(.odbt-noqa) .od-mbuy:not(.odqa-on){display:none!important}}@media (max-width:767px){html.odbt .odlk-wrap .odlk-share,html.odbt .odpx .odt2-pc .kk,html.odbt .odt2-set .go,html.odbt .odt2-tr,html.odbt .od-mbtns .od-m-wish,html.odbt ul.odtab>li:nth-child(3),html.odbt #first_review .odrl-w,html.odbt #first_review a.m-special-btn,html.odbt #first_qna,html.odbt ._sns_link,html.odbt #pdp-d a[href='/directioncheck'],html.odbt #pdp-d section:has(> a[href='/directioncheck']:only-child){display:none!important}html.odbt #first_review .review_top{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;border:0!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;pointer-events:none!important}html.odbt a.odm-strip:not(.odbt-pc-on){visibility:hidden}html.odbt.odbt-late a.odm-strip{visibility:visible}}@media (max-width:767px){html.odbt .odlk-wrap .odlk-share{display:none!important}html.odbt a.odm-strip{pointer-events:none!important}html.odbt a.odm-strip .h span{display:none!important}html.odbt a.odm-strip.odbt-pc-on{display:block!important;background:#fff!important;border:1px solid #DCE6F0!important;border-radius:18px!important;padding:16px 12px 14px!important;box-shadow:none!important}html.odbt a.odm-strip.odbt-pc-on>*:not(.odbt-pc){display:none!important}html.odbt .odbt-pc .h{display:block!important;text-align:center;font-size:13.5px;font-weight:700;line-height:1.4;color:#4B86B4;-webkit-text-fill-color:#4B86B4;white-space:nowrap}html.odbt .odbt-pc .h small{display:block;font-size:10.5px;font-weight:500;color:#8A97A8;-webkit-text-fill-color:#8A97A8;margin-top:1px}html.odbt .odbt-pc .g{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:12px;text-align:center}html.odbt .odbt-pc .g>div{display:flex!important;flex-direction:column!important;align-items:center!important;gap:4px!important;min-width:0!important;border:0!important;padding:0!important;margin:0!important;background:none!important}html.odbt .odbt-pc .g>div::before,html.odbt .odbt-pc .g>div::after{content:none!important;display:none!important}html.odbt .odbt-pc svg{width:30px;height:30px;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}html.odbt .odbt-pc .g>div:nth-child(1) svg{stroke:#4B86B4}html.odbt .odbt-pc .g>div:nth-child(2) svg{stroke:#1B3A5C}html.odbt .odbt-pc .g>div:nth-child(3) svg{stroke:#7DB33A}html.odbt .odbt-pc .g span{font-size:clamp(10.5px,3.1vw,11.5px);font-weight:700;line-height:1.3;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A;white-space:nowrap;letter-spacing:-.03em}html.odbt .odbt-pc .g b{font-size:clamp(13.5px,3.9vw,15px);font-weight:700;line-height:1.1;color:#111;-webkit-text-fill-color:#111;letter-spacing:-.02em;margin-top:2px;white-space:nowrap}html.odbt .odpx .odt2-pc .kk{display:none!important}html.odbt .odt2-set .go{display:none!important}html.odbt .odt2-tr{display:none!important}html.odbt .od-mbtns .od-m-wish{display:none!important}html.odbt .od-mbtns{grid-template-columns:1.6fr 1fr!important}html.odbt ul.odtab>li:nth-child(3){display:none!important}html.odbt ul.odtab>li{flex:1 1 50%!important;max-width:none!important}html.odbt #first_review .odrl-w,html.odbt #first_review a.m-special-btn{display:none!important}html.odbt #first_review .review_top{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;border:0!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;pointer-events:none!important}html.odbt #pdp-d .odbt-hide,html.odbt #pdp-d a[href='/directioncheck'],html.odbt #pdp-d section:has(> a[href='/directioncheck']:only-child){display:none!important}html.odbt #first_qna,html.odbt ._sns_link{display:none!important}html.odbt .od-buybar{transform:translateY(110%)!important;transition:transform .2s!important}html.odbt.odbt-past .od-buybar{transform:none!important}html.odbt.odbt-past #od-kakao{bottom:calc(84px + env(safe-area-inset-bottom))!important}html.odbt .odbt-k{display:flex;align-items:center;justify-content:center;gap:6px;height:44px;margin:8px 0 0;border-radius:12px;background:#FEE500;color:#191919!important;-webkit-text-fill-color:#191919;font-size:14px;font-weight:700;text-decoration:none!important;font-family:inherit}html.odbt .odbt-k svg{width:16px;height:16px;flex:none}html.odbt .odbt-t{display:flex;flex-direction:column;gap:6px;margin:12px 2px 0;font-size:13px;line-height:1.4;color:#3E4C5C;-webkit-text-fill-color:#3E4C5C}html.odbt .odbt-t div{display:flex;align-items:center;gap:7px}html.odbt .odbt-t i{font-style:normal;font-weight:800;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C}html.odbt .odbt-t a{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C;text-decoration:underline!important;text-underline-offset:3px}html.odbt .odbt-more{display:flex;align-items:center;justify-content:center;width:100%;height:46px;margin:14px 0 6px;border:1px solid #C9D5E2;border-radius:12px;background:#fff;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C;font-size:14px;font-weight:700;font-family:inherit}}";
    (document.head || h).appendChild(w); setTimeout(function(){ h.classList.add("odbt-late"); }, 3000); setTimeout(function(){ if(document.querySelector(".od-mbuy") && !document.querySelector(".od-mbuy.odqa-on")) h.classList.add("odbt-noqa"); }, 6000); }catch(e){}
  var s = document.createElement("script"); s.async = true;
  s.src = "https://winpat3436-ljh.github.io/ondirev-site/dist/btntest.js?v=" + Math.floor(Date.now() / 60000);
  (document.head || document.documentElement).appendChild(s);
}catch(e){} })();
/* 하단 푸터: 공정거래위원회 사업자정보확인 링크 (톡체크아웃·PG 심사 필수 항목). 사업자등록번호 바로 뒤에 붙임 */
(function(){ try{
  var U = "https://www.ftc.go.kr/bizCommPop.do?wrkr_no=4982402235";
  function add(){
    var p = document.getElementById("footer-company-info-line"); if(!p) return false;
    var nat = document.querySelectorAll('#doz_footer a[href*="bizCommPop"]');
    for(var k = 0; k < nat.length; k++){ if(!nat[k].closest("[data-od-biz]")){ var o = p.querySelector("[data-od-biz]"); if(o) o.parentNode.removeChild(o); return true; } }
    if(p.querySelector("[data-od-biz]")) return true;
    var it = p.querySelectorAll(".footer-company-info__item"), t = null;
    for(var i = 0; i < it.length; i++){ if(it[i].textContent.indexOf("사업자등록번호") > -1){ t = it[i]; break; } }
    var s = document.createElement("span"); s.className = "footer-company-info__item"; s.setAttribute("data-od-biz", "1");
    var a = document.createElement("a"); a.href = U; a.target = "_blank"; a.rel = "noopener"; a.textContent = "사업자정보확인";
    a.style.cssText = "color:inherit;text-decoration:underline;text-underline-offset:2px";
    s.appendChild(a);
    if(t && t.nextSibling) p.insertBefore(s, t.nextSibling); else p.appendChild(s);
    return true;
  }
  if(!add()){ var n = 0, iv = setInterval(function(){ if(add() || ++n > 60) clearInterval(iv); }, 250); }
  document.addEventListener("DOMContentLoaded", add); window.addEventListener("load", add);
}catch(e){} })();
(function(){
  var b = "https://winpat3436-ljh.github.io/ondirev-site/", d = b + "dist/", v = Math.floor(Date.now() / 180000), P = location.pathname, S = location.search, off = false;
  try{ var q = /[?&]od_fresh=([01])/.exec(S); if(q) localStorage.setItem("od_fresh", q[1]); if(localStorage.getItem("od_fresh") === "1") v = Date.now(); if(window.__odV) v = window.__odV; off = localStorage.getItem("od_v2") === "0" || /[?&]od_v2=0/.test(S); }catch(e){}
  /* 0) 리뷰 본문 사진(펼치기 전엔 안 보이는 원본 크기 사진)이 처음부터 수십 장 받아지지 않게: 화면에 보일 때만 받기 */
  try{ (function(){
    var RE = /prod_review\w*_html\.cm/, PH = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
    function rw(t){ if(typeof t !== "string" || t.indexOf("<img") < 0) return t; return t.replace(/<img\b[^>]*>/gi, function(tag){ var m = /\ssrc=(["'])([^"']*)\1/i.exec(tag); if(!m) return tag; var u = m[2]; if(u.indexOf("/upload/") < 0) return tag; var w = /[?&]w=(\d+)/.exec(u); if(w && +w[1] < 500) return tag; var o = tag.replace(m[0], " src=" + m[1] + PH + m[1] + " data-od-lz=" + m[1] + u + m[1]); return o.replace(/\ssrcset=(["'])([^"']*)\1/i, function(s, q, v){ return " data-od-lzs=" + q + v + q; }); }); }
    var X = XMLHttpRequest.prototype, op = X.open, dt = Object.getOwnPropertyDescriptor(X, "responseText"), dr = Object.getOwnPropertyDescriptor(X, "response");
    if(dt && dt.get) X.open = function(m, u){ try{ if(RE.test(String(u))){ var x = this; Object.defineProperty(x, "responseText", { configurable:true, get:function(){ return rw(dt.get.call(x)); } }); if(dr && dr.get) Object.defineProperty(x, "response", { configurable:true, get:function(){ var v = dr.get.call(x); return typeof v === "string" ? rw(v) : v; } }); } }catch(e){} return op.apply(this, arguments); };
    var F = window.fetch; if(F && window.Response) window.fetch = function(i){ var p = F.apply(this, arguments), u = ""; try{ u = typeof i === "string" ? i : (i && i.url) || ""; }catch(e){} if(!RE.test(u)) return p; return p.then(function(r){ if(!r || !r.ok) return r; return r.clone().text().then(function(t){ return new Response(rw(t), { status:r.status, statusText:r.statusText, headers:r.headers }); }, function(){ return r; }); }); };
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function(es){ es.forEach(function(e){ if(!e.isIntersecting) return; var im = e.target, s = im.getAttribute("data-od-lz"), ss = im.getAttribute("data-od-lzs"); if(ss){ im.srcset = ss; im.removeAttribute("data-od-lzs"); } if(s){ im.src = s; im.removeAttribute("data-od-lz"); } io.unobserve(im); }); }, { rootMargin:"800px 0px" }) : null;
    var tq = 0; function scan(){ tq = 0; [].forEach.call(document.querySelectorAll("img[data-od-lz]:not([data-od-lzo])"), function(im){ im.setAttribute("data-od-lzo", "1"); if(io) io.observe(im); else { var ss = im.getAttribute("data-od-lzs"); if(ss){ im.srcset = ss; im.removeAttribute("data-od-lzs"); } im.src = im.getAttribute("data-od-lz"); im.removeAttribute("data-od-lz"); } }); }
    new MutationObserver(function(){ if(!tq) tq = setTimeout(scan, 60); }).observe(document.documentElement, { childList:true, subtree:true });
  })(); }catch(e){}
  /* 1) 이 페이지에 필요한 새 디자인 묶음과 첫 화면 사진을 본 코드보다 먼저, 동시에 받기 시작 */
  var pre = window.__odPre = window.__odPre || {};
  function get(n){ if(pre[n]) return; try{ pre[n] = fetch(d + "v2/" + n + "?v=" + v).then(function(r){ return r.ok ? r.text() : null; }).catch(function(){ return null; }); }catch(e){} }
  function img(u, m){ try{ var k = document.createElement("link"); k.rel = "preload"; k.as = "image"; k.href = b + u; if(m) k.media = m; document.head.appendChild(k); }catch(e){} }
  if(!off){
    if(/[?&]idx=1(&|#|$)/.test(S)){ get("pdp_in.html"); img("img/pdp/main_splash.jpg"); }
    else if(/[?&](mode|idx)=/.test(S)){}
    else if(/^\/(home\/?)?$/.test(P)){ get("home.html"); img("img/home/hero_m.webp", "(max-width:991px)"); img("img/home/hero_pc.webp", "(min-width:992px)"); }
    else if(/^\/(service|notice|faq|one-on-one)\/?$/.test(P)) get("svc.html");
    else if(/^\/(direction|directions|products|prdouct|IN)\/?$/.test(P)) get("pages.html");
  }
  /* 2) 스타일: 먼저 불러 둔 footer.css 바로 뒤에 최신본을 넣고, 다 불러오면 같은 내용인 예전 것은 꺼서 규칙이 두 벌로 계산되지 않게 함 */
  var old = document.querySelector('link[rel="stylesheet"][href*="ondirev-site/dist/footer.css"]');
  /* Header Code 상단에서 이미 main.css를 바로 적용해 뒀으면(#od-main-css) 그것을 그대로 쓰고 다시 넣지 않음 → 같은 스타일을 두 번 계산하지 않음 (12/19) */
  var hl = document.getElementById("od-main-css");
  if(hl){
    var offOld = function(){ try{ if(old) old.disabled = true; }catch(e){} };
    if(hl.sheet) offOld(); else hl.addEventListener("load", offOld);
  } else {
  var l = document.createElement("link"); l.rel = "stylesheet"; l.href = d + "main.css?v=" + v;
  l.onload = function(){ try{ if(old && l.sheet) old.disabled = true; }catch(e){} };
  if(old && old.parentNode) old.parentNode.insertBefore(l, old.nextSibling); else document.head.appendChild(l);
  }
  /* 3) 본 코드 */
  var s = document.createElement("script"); s.src = d + "main.js?v=" + v; s.async = false; document.body.appendChild(s);
})();

/* Microsoft Clarity (방문 행동 분석·녹화). 페이지 로딩이 끝난 뒤에 불러와 첫 화면 속도에 영향 없음.
   관리자 화면·편집 화면에서는 안 켜짐. 대표 기기 제외: 한 번 ?od_internal=1 로 들어가면 그 브라우저는 기록 안 함 (?od_internal=0 으로 해제) */
(function(){try{
  var L=location,P=L.pathname,S=L.search;
  if(/^\/admin/.test(P)||/[?&]mode=/.test(S)||window.self!==window.top)return;
  var m=S.match(/[?&]od_internal=([01])/);
  if(m){try{m[1]==='1'?localStorage.setItem('od_internal','1'):localStorage.removeItem('od_internal')}catch(e){}}
  try{if(localStorage.getItem('od_internal')==='1')return}catch(e){}
  if(window.__odClarity)return;window.__odClarity=1;
  var go=function(){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","zvvkzhxt9d")};
  if(document.readyState==='complete')setTimeout(go,0);else window.addEventListener('load',function(){setTimeout(go,0)},{once:true});
}catch(e){}})();
JS
rm -rf "$T"
echo built
