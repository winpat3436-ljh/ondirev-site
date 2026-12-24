/* 12/24 상세페이지 개선안 테스트: 주소에 ?odtest=pdp4 가 있을 때만 동작. 평소 화면에는 영향 없음 */
(function(){ try{
  if(!/[?&]odtest=pdp4/.test(location.search)) return;
  var H = document.documentElement, CARD = "https://winpat3436-ljh.github.io/ondirev-site/img/pdp/test_card.jpg";
  H.classList.add("odt4");
  try{ var pl = new Image(); pl.src = CARD; }catch(e){}
  var st = document.createElement("style"); st.id = "odt4-css";
  st.textContent = ""
  + "html.odt4 body.shop_view #prod_image_list img.odt4-card{content:url('" + CARD + "')!important}"
  + ".odt4-use{display:flex;align-items:center;gap:8px;margin:12px 0 0;background:#F6F8FB;border-radius:12px;padding:9px 12px;flex-wrap:wrap}"
  + ".odt4-use .l{font-size:11.5px;font-weight:700;color:#4B86B4;-webkit-text-fill-color:#4B86B4;white-space:nowrap}"
  + ".odt4-use ol{display:flex;align-items:center;gap:0;margin:0;padding:0;list-style:none;flex-wrap:wrap}"
  + ".odt4-use li{font-size:12.5px;font-weight:600;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C;background:#fff;border:1px solid #DCE6F0;border-radius:99px;padding:3px 9px;white-space:nowrap}"
  + ".odt4-use li+li{margin-left:16px;position:relative}.odt4-use li+li:before{content:'\\2192';position:absolute;left:-13px;top:3px;font-size:10px;color:#8A97A6;-webkit-text-fill-color:#8A97A6}"
  + ".odt4-ext{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin:12px 0 0}"
  + ".odt4-ext a{display:block;border:1px solid #E3EAF2;border-radius:12px;padding:10px 12px;text-decoration:none!important;background:#fff}"
  + ".odt4-ext b{display:block;font-size:13px;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C}"
  + ".odt4-ext small{display:block;font-size:11px;line-height:1.4;color:#6B7A8C;-webkit-text-fill-color:#6B7A8C;margin-top:2px}"
  + ".odt4-proof{display:flex;gap:7px;align-items:center;margin:12px 0 0;padding:9px 12px;border-radius:10px;background:#F2F6FA;font-size:11.5px;line-height:1.4;color:#3E4C5C;-webkit-text-fill-color:#3E4C5C}"
  + ".odt4-proof b{color:#1B3A5C;-webkit-text-fill-color:#1B3A5C}.odt4-proof svg{flex:none}"
  + ".odt4-est{margin:4px 0 0;text-align:right;font-size:11.5px;color:#6B7A8C;-webkit-text-fill-color:#6B7A8C}.odt4-est b{color:#1E2A3A;-webkit-text-fill-color:#1E2A3A;font-weight:700}"
  + ".odt4-ret{display:flex;justify-content:center;gap:14px;margin:8px 0 0;font-size:11.5px;color:#5B6B7E;-webkit-text-fill-color:#5B6B7E}"
  + ".odt4-ret span:before{content:'\\2713  ';color:#4B86B4;-webkit-text-fill-color:#4B86B4}"
  + ".odt4-tag{position:fixed;left:8px;top:8px;z-index:2147483646;background:#1B3A5C;color:#fff;-webkit-text-fill-color:#fff;font-size:10px;padding:3px 8px;border-radius:99px;pointer-events:none;opacity:.85}";
  (document.head || H).appendChild(st);

  function num(t){ var m = String(t || "").replace(/[^\d]/g, ""); return m ? parseInt(m, 10) : 0; }
  function won(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "원"; }
  function goTo(sel){ return function(e){ var t = document.querySelector(sel); if(t){ e.preventDefault(); t.scrollIntoView({behavior:"smooth", block:"center"}); } }; }

  function run(){
    /* 1. 사진 2번째 장 → 인체적용시험 카드 */
    var gi = [].slice.call(document.querySelectorAll('#prod_image_list .item img[data-odmi="1"]'));
    if(gi.length > 1 && !gi[1].classList.contains("odt4-card")){ gi[1].classList.add("odt4-card"); gi[1].src = CARD; }
    /* 2. 사용 순서 태그 (부제 아래) */
    var sub = document.querySelector(".odpx .odpx-sub");
    if(sub && !document.querySelector(".odt4-use")){
      var u = document.createElement("div"); u.className = "odt4-use";
      u.innerHTML = '<span class="l">사용 순서</span><ol><li>세안 직후</li><li>토너 다음</li><li>크림 전</li></ol>';
      sub.parentNode.insertBefore(u, sub.nextSibling);
    }
    /* 4. 외부 근거 카드 (별점 아래) */
    var rt = document.querySelector(".odpx .odpx-rt");
    if(rt && !document.querySelector(".odt4-ext")){
      var x = document.createElement("div"); x.className = "odt4-ext";
      x.innerHTML = '<a href="#" class="t"><b>시험기관 확인</b><small>한국피부과학연구원 인체적용시험 완료</small></a><a href="#" class="b"><b>실제 사용 전·후</b><small>구매 고객 사진 · 무보정</small></a>';
      x.querySelector(".t").addEventListener("click", function(e){ e.preventDefault(); var g = document.querySelector("#prod_image_list"); if(g) g.scrollIntoView({behavior:"smooth", block:"start"}); });
      x.querySelector(".b").addEventListener("click", function(e){ e.preventDefault(); var t = document.querySelector(".odbt-ba, [class*='odba'], #first_review"); if(t) t.scrollIntoView({behavior:"smooth", block:"center"}); });
      rt.parentNode.insertBefore(x, rt.nextSibling);
    }
    /* 1. 구매 영역 시험 한 줄 + 3. 결제 예상 금액 · 반품 안내 */
    var mb = document.querySelector(".od-mbuy"), qa = mb && mb.querySelector(".odqa"), tot = mb && mb.querySelector(".od-mtotal"), bt = mb && mb.querySelector(".od-mbtns");
    if(qa && !mb.querySelector(".odt4-proof")){
      var p = document.createElement("div"); p.className = "odt4-proof";
      p.innerHTML = '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="#1B3A5C" stroke-width="1.6" aria-hidden="true"><path d="M10 2l6 2.5v5c0 4-2.7 6.7-6 8.5-3.3-1.8-6-4.5-6-8.5v-5z"/><path d="M7 10l2 2 4-4"/></svg><span><b>인체적용시험 완료</b> · 피부자극 0.00 무자극 · 한국피부과학연구원</span>';
      qa.parentNode.insertBefore(p, qa.nextSibling);
    }
    if(tot){
      var e = mb.querySelector(".odt4-est");
      if(!e){ e = document.createElement("p"); e.className = "odt4-est"; tot.parentNode.insertBefore(e, tot.nextSibling); }
      var s = tot.querySelector("strong"), sm = tot.querySelector("small");
      var price = num(s && s.textContent), m = /(\d+)\s*개/.exec((sm && sm.textContent) || ""), n = m ? parseInt(m[1], 10) : 1;
      var free = n >= 2 || price >= 30000, ship = free ? 0 : 2500;
      var T = price ? ('결제 예상 금액 <b>' + won(price + ship) + '</b> · ' + (free ? '무료배송' : '배송비 2,500원 포함 · 1개 더 담으면 무료배송')) : '';
      if(e.getAttribute("data-t") !== T){ e.setAttribute("data-t", T); e.innerHTML = T; }
    }
    if(bt && !mb.querySelector(".odt4-ret")){
      var r = document.createElement("div"); r.className = "odt4-ret";
      r.innerHTML = '<span>교환·반품 7일 · 불량 무상</span><span>자정 전 주문 익일 발송</span>';
      var after = mb.querySelector(".odbt-q") || bt;
      bt.parentNode.insertBefore(r, bt.nextSibling);
    }
    /* 12/24 가격은 위로: 별점 바로 아래 가격 카드 → 외부 근거 카드 → 사용 순서 순서로 정렬 */
    var rt2 = document.querySelector(".odpx .odpx-rt"), pc = document.querySelector(".odt2-pc"), ex2 = document.querySelector(".odt4-ext"), us2 = document.querySelector(".odt4-use");
    if(rt2 && pc && pc.parentNode === rt2.parentNode && rt2.nextElementSibling !== pc) rt2.parentNode.insertBefore(pc, rt2.nextSibling);
    if(pc && ex2 && pc.parentNode === ex2.parentNode && pc.nextElementSibling !== ex2) pc.parentNode.insertBefore(ex2, pc.nextSibling);
    if(ex2 && us2 && us2.parentNode === ex2.parentNode && ex2.nextElementSibling !== us2) ex2.parentNode.insertBefore(us2, ex2.nextSibling);
    if(!document.querySelector(".odt4-tag") && document.body){ var g2 = document.createElement("div"); g2.className = "odt4-tag"; g2.textContent = "개선안 테스트"; document.body.appendChild(g2); }
  }
  var k = 0, iv = setInterval(function(){ run(); if(++k > 120) clearInterval(iv); }, 500);
  if(document.readyState !== "loading") run(); else document.addEventListener("DOMContentLoaded", run);
}catch(e){} })();
