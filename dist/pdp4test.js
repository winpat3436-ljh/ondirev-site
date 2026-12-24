/* 12/24 상세페이지 최종 제안안 테스트: 주소에 ?odtest=pdp4 가 있을 때만 동작. 평소 화면에는 영향 없음 */
(function(){ try{
  if(!/[?&]odtest=pdp4/.test(location.search)) return;
  var H = document.documentElement, B = "https://winpat3436-ljh.github.io/ondirev-site/img/pdp/";
  var HERO = B + "hero45.jpg", CARD = B + "test_card.jpg", BB = B + "rv_ba_b2.jpg", BA = B + "rv_ba_a2.jpg";
  H.classList.add("odt4");
  try{ [HERO, CARD].forEach(function(u){ var i = new Image(); i.src = u; }); }catch(e){}
  var C = "";
  /* A. 대표 이미지: 4:5, 사진 위 글자 상자 정리, 인증 표시 하나, 핵심 한 줄은 사진 아래 띠 */
  C += "html.odt4 body.shop_view #prod_image_list img.odt4-hero{content:url('" + HERO + "')!important}";
  C += "html.odt4 body.shop_view #prod_image_list img.odt4-card{content:url('" + CARD + "')!important}";
  C += "@media (max-width:767px){html.odt4 #prod_image_list .item img{aspect-ratio:4/5!important;height:auto!important;object-fit:cover!important;width:100%!important}html.odt4 #prod_image_list .item{height:auto!important}}";
  C += "html.odt4 #prod_image_list .odpb,html.odt4 #prod_image_list .odbt-pb{display:none!important}";
  C += ".odt4-seal{position:absolute;right:12px;top:12px;z-index:3;background:rgba(255,255,255,.9);border-radius:10px;padding:6px 10px;text-align:right;pointer-events:none}";
  C += ".odt4-seal b{display:block;font-size:11.5px;line-height:1.3;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C}.odt4-seal small{display:block;font-size:9.5px;color:#5B6B7E;-webkit-text-fill-color:#5B6B7E}";
  C += ".odt4-band{display:block;background:#1B3A5C;padding:11px 14px;border-radius:12px;margin:10px 0 0}.odt4-band b,.odt4-band span{display:block}.odt4-band span{margin-top:2px}";
  C += ".odt4-band b{font-size:14.5px;color:#fff;-webkit-text-fill-color:#fff}.odt4-band span{font-size:12px;color:#D6E1EC;-webkit-text-fill-color:#D6E1EC}";
  /* B·C. 가격 바로 아래 수량·구매: 가격 아래에 있던 '1회 사용 효과' 칸은 숨김 (확인 전 수치 포함) */
  C += "html.odt4 .odpx .odt2-ev{display:none!important}";
  /* D. 결제 예상 금액 · 반품 안내 */
  C += ".odt4-est{margin:4px 0 0;text-align:right;font-size:11.5px;color:#4B86B4;-webkit-text-fill-color:#4B86B4}.odt4-est b{color:#1E2A3A;-webkit-text-fill-color:#1E2A3A;font-weight:700}";
  C += ".odt4-ret{display:flex;justify-content:center;gap:12px;margin:8px 0 0;font-size:11.5px;color:#5B6B7E;-webkit-text-fill-color:#5B6B7E;flex-wrap:wrap}.odt4-ret span:before{content:'\\2713  ';color:#4B86B4;-webkit-text-fill-color:#4B86B4}";
  /* E·F·G 섹션 */
  C += ".odt4-sec{margin:22px -16px 0;padding:18px 16px 4px;border-top:8px solid #F2F5F9;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A}";
  C += ".odt4-sec .eb{font-style:italic;font-size:11px;color:#4B86B4;-webkit-text-fill-color:#4B86B4;letter-spacing:.06em;font-weight:600}.odt4-sec h3{margin:2px 0 12px;font-size:18px;font-weight:700;line-height:1.35}";
  C += ".odt4-proof{background:linear-gradient(160deg,#F3F7FB,#E6EEF6);border-radius:14px;padding:14px}.odt4-proof>b{font-size:14px}.odt4-proof ul{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}";
  C += ".odt4-proof li{background:#fff;border-radius:10px;padding:9px 12px;font-size:12.5px;line-height:1.5}.odt4-proof em{display:block;font-style:normal;font-weight:700;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C;font-size:13px}.odt4-proof small{color:#8A97A6;-webkit-text-fill-color:#8A97A6}";
  C += ".odt4-ba{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px}.odt4-ba figure{margin:0;position:relative}.odt4-ba img{width:100%;display:block;border-radius:10px;aspect-ratio:1;object-fit:cover}";
  C += ".odt4-ba figcaption{position:absolute;left:8px;bottom:8px;background:rgba(30,42,58,.7);color:#fff;-webkit-text-fill-color:#fff;font-size:11px;padding:2px 8px;border-radius:99px}.odt4-cap{font-size:11px;color:#8A97A6;-webkit-text-fill-color:#8A97A6;margin:6px 0 0}";
  C += ".odt4-fit{list-style:none;margin:0;padding:0;display:grid;gap:6px}.odt4-fit li{font-size:13.5px;padding:10px 12px;background:#F6F8FB;border-radius:10px}.odt4-fit li:before{content:'\\2713  ';color:#4B86B4;-webkit-text-fill-color:#4B86B4;font-weight:700}";
  C += ".odt4-use{display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap}.odt4-use .l{font-size:11.5px;font-weight:700;color:#4B86B4;-webkit-text-fill-color:#4B86B4}.odt4-use ol{display:flex;margin:0;padding:0;list-style:none;flex-wrap:wrap}";
  C += ".odt4-use li{font-size:12.5px;font-weight:600;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C;background:#fff;border:1px solid #DCE6F0;border-radius:99px;padding:3px 9px;position:relative;white-space:nowrap}.odt4-use li+li{margin-left:16px}.odt4-use li+li:before{content:'\\2192';position:absolute;left:-13px;top:3px;font-size:10px;color:#8A97A6;-webkit-text-fill-color:#8A97A6}";
  C += ".odt4-tex{font-size:13px;line-height:1.65;color:#3E4C5C;-webkit-text-fill-color:#3E4C5C;margin:12px 0 0}";
  C += ".odt4-faq details{border-bottom:1px solid #E9EFF5;padding:11px 0}.odt4-faq summary{font-size:13.5px;font-weight:600;cursor:pointer;list-style:none}.odt4-faq summary::-webkit-details-marker{display:none}.odt4-faq summary:after{content:'+';float:right;color:#8A97A6}.odt4-faq details[open] summary:after{content:'\\2212'}";
  C += ".odt4-faq p{font-size:12.5px;color:#5B6B7E;-webkit-text-fill-color:#5B6B7E;line-height:1.6;margin:6px 0 0}";
  C += ".odt4-tag{position:fixed;left:8px;top:8px;z-index:2147483646;background:#1B3A5C;color:#fff;-webkit-text-fill-color:#fff;font-size:10px;padding:3px 8px;border-radius:99px;pointer-events:none;opacity:.85}";
  var st = document.createElement("style"); st.id = "odt4-css"; st.textContent = C; (document.head || H).appendChild(st);

  function num(t){ var m = String(t || "").replace(/[^\d]/g, ""); return m ? parseInt(m, 10) : 0; }
  function won(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "원"; }
  function run(){
    /* A. 사진: 1장 = 깨끗한 4:5 대표, 2장 = 시험 카드 */
    var gi = [].slice.call(document.querySelectorAll('#prod_image_list .item img[data-odmi="1"]'));
    if(gi[0] && !gi[0].classList.contains("odt4-hero")){ gi[0].classList.add("odt4-hero"); gi[0].src = HERO; }
    if(gi[1] && !gi[1].classList.contains("odt4-card")){ gi[1].classList.add("odt4-card"); gi[1].src = CARD; }
    var gl = document.querySelector("#prod_image_list"), hd = gl && (gl.querySelector(".holder") || gl);
    if(hd && !hd.querySelector(".odt4-seal")){ if(getComputedStyle(hd).position === "static") hd.style.position = "relative"; var se = document.createElement("div"); se.className = "odt4-seal"; se.innerHTML = "<b>인체적용시험</b><small>한국피부과학연구원</small>"; hd.appendChild(se); }
    if(gl && !document.querySelector(".odt4-band")){ var bd = document.createElement("div"); bd.className = "odt4-band"; bd.innerHTML = "<b>엑토인 + 히알루론산 8종</b><span>세안 후 당기는 피부 속까지 채우는 수분</span>"; gl.parentNode.insertBefore(bd, gl.nextSibling); }
    /* B. 가격 카드를 별점 바로 아래로 (CSS 순서) */
    /* D. 결제 예상 금액 · 반품 */
    var mb = document.querySelector(".od-mbuy"), tot = mb && mb.querySelector(".od-mtotal"), bt = mb && mb.querySelector(".od-mbtns");
    if(tot){
      var e = mb.querySelector(".odt4-est");
      if(!e){ e = document.createElement("p"); e.className = "odt4-est"; tot.parentNode.insertBefore(e, tot.nextSibling); }
      var s = tot.querySelector("strong"), sm = tot.querySelector("small");
      var price = num(s && s.textContent), m = /(\d+)\s*개/.exec((sm && sm.textContent) || ""), n = m ? parseInt(m[1], 10) : 1;
      var free = n >= 2 || price >= 30000;
      var T = price ? ('결제 예상 금액 <b>' + won(price + (free ? 0 : 2500)) + '</b> · ' + (free ? '무료배송' : '배송비 2,500원 포함 · 1개 더 담으면 무료배송')) : '';
      if(e.getAttribute("data-t") !== T){ e.setAttribute("data-t", T); e.innerHTML = T; }
    }
    if(bt && !mb.querySelector(".odt4-ret")){ var r = document.createElement("div"); r.className = "odt4-ret"; r.innerHTML = '<span>교환·반품 7일</span><span>불량 무상</span><span>자정 전 주문 익일 발송</span>'; bt.parentNode.insertBefore(r, bt.nextSibling); }
    /* E·F·G: 구매 영역 바로 다음 */
    if(mb && !document.querySelector(".odt4-secs")){
      var w = document.createElement("div"); w.className = "odt4-secs";
      w.innerHTML = ''
      + '<section class="odt4-sec"><div class="eb">Why IN</div><h3>왜 사는지, 근거부터</h3>'
      + '<div class="odt4-proof"><b>한국피부과학연구원 인체적용시험</b><ul><li><em>속보습 · 수분 증발량</em>1회 사용 직후 개선 확인 <small>성인 22명</small></li><li><em>무자극</em>첩포시험 피부반응도 0.00 <small>성인 32명</small></li></ul></div>'
      + '<div class="odt4-ba"><figure><img src="' + BB + '" alt="사용 전" loading="lazy"><figcaption>사용 전</figcaption></figure><figure><img src="' + BA + '" alt="사용 후" loading="lazy"><figcaption>사용 후</figcaption></figure></div>'
      + '<p class="odt4-cap">실제 구매 고객 사진 · 무보정 · 개인차가 있을 수 있습니다</p></section>'
      + '<section class="odt4-sec"><div class="eb">For you</div><h3>이런 피부에 맞아요</h3>'
      + '<ul class="odt4-fit"><li>겉은 번들거리는데 속은 당기는 수부지</li><li>세안 후 바로 당기는 건성</li><li>여러 겹 발라도 속이 비는 속건조</li></ul>'
      + '<div class="odt4-use"><span class="l">사용 순서</span><ol><li>세안 직후</li><li>토너 다음</li><li>크림 전</li></ol></div>'
      + '<p class="odt4-tex">워터리 제형이라 끈적임 없이 빠르게 스며들고, 레이어링해도 밀리지 않아요. 건조가 심하면 크림으로 한 번 덮어주세요.</p></section>'
      + '<section class="odt4-sec odt4-faq"><div class="eb">FAQ</div><h3>구매 전에 많이 묻는 것</h3>'
      + '<details open><summary>민감한 피부도 써도 되나요?</summary><p>성인 32명 첩포시험에서 피부반응도 0.00(무자극) 판정을 받았어요. 다만 개인차가 있어 처음엔 소량으로 써보세요.</p></details>'
      + '<details><summary>한 병으로 얼마나 쓰나요?</summary><p>(확인 후 입력 예정)</p></details>'
      + '<details><summary>맞지 않으면 교환·반품 되나요?</summary><p>수령 후 7일 이내 교환·반품이 가능하고, 불량은 무상으로 처리해요.</p></details></section>';
      mb.parentNode.insertBefore(w, mb.nextSibling);
    }
    if(!document.querySelector(".odt4-tag") && document.body){ var g2 = document.createElement("div"); g2.className = "odt4-tag"; g2.textContent = "최종안 테스트"; document.body.appendChild(g2); }
  }
  /* B. 가격 카드 순서 (CSS) */
  st.textContent += "html.odt4 .odpx{display:flex!important;flex-direction:column}html.odt4 .odpx>*{order:20;min-width:0}html.odt4 .odpx>.odpx-eb{order:1}html.odt4 .odpx>.odpx-tt{order:2}html.odt4 .odpx>.odpx-sub{order:3}html.odt4 .odpx>.odpx-rt{order:4}html.odt4 .odpx>.odt2-pc{order:5;margin-top:14px}";
  var k = 0, iv = setInterval(function(){ run(); if(++k > 120) clearInterval(iv); }, 500);
  if(document.readyState !== "loading") run(); else document.addEventListener("DOMContentLoaded", run);
}catch(e){} })();
