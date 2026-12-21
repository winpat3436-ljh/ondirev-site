/* 모바일 상세 버튼 정리 테스트 (12/22). ?odtest=btn 로 들어온 창에서만 켜짐, ?odtest=0 이면 꺼짐.
   원래 요소는 지우지 않고 숨기기만 함. 새로 넣는 건 od-bt 접두사. 767px 이하 + 상품 idx=1 에서만 동작 */
(function(){ try{
  if(window.__odbt) return; window.__odbt = 1;
  var H = document.documentElement;
  H.classList.add("odbt");
  var css = ""
  + "@media (max-width:767px){"
  /* 헤더: 검색, 사람 아이콘(로그인) */
  + "html.odbt #w2026082163cf823955f2c,html.odbt #w20260820cf9761e7fe878,html.odbt #w202610217ef5b1910e48f{display:none!important}"
  /* 위쪽 찜·공유 */
  + "html.odbt .odlk-wrap{display:none!important}"
  /* 시험 카드: 카드는 두고 '자세히' 링크만 */
  + "html.odbt a.odm-strip{pointer-events:none!important}html.odbt a.odm-strip .h span{display:none!important}"
  /* 시험 수치 카드 가독성 (12/22): 항목명 → 큰 숫자 → 방향 한 줄, 칸마다 흰 카드 */
  + "html.odbt a.odm-strip{padding:16px 14px 14px!important}"
  + "html.odbt a.odm-strip .h b{font-size:13.5px!important;font-weight:700!important;color:#1B3A5C!important;-webkit-text-fill-color:#1B3A5C!important;letter-spacing:-.01em!important}"
  + "html.odbt a.odm-strip .g{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important;margin:12px 0 0!important}"
  + "html.odbt a.odm-strip .g>div{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:4px!important;padding:12px 10px 11px!important;margin:0!important;background:#fff!important;border:1px solid #DCE6F0!important;border-radius:12px!important;border-left:1px solid #DCE6F0!important;min-width:0!important}"
  + "html.odbt a.odm-strip .g>div::before{content:none!important;display:none!important}"
  + "html.odbt a.odm-strip .g em{order:1!important;font-style:normal!important;font-size:12.5px!important;font-weight:600!important;line-height:1.3!important;color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important;white-space:nowrap!important}"
  + "html.odbt a.odm-strip .g strong{order:2!important;display:flex!important;align-items:baseline!important;font-size:clamp(18px,5.6vw,23px)!important;font-weight:800!important;line-height:1.1!important;letter-spacing:-.035em!important;color:#1B3A5C!important;-webkit-text-fill-color:#1B3A5C!important;white-space:nowrap!important}"
  + "html.odbt a.odm-strip .g strong small{font-size:.62em!important;font-weight:700!important;margin-left:1px!important;color:#1B3A5C!important;-webkit-text-fill-color:#1B3A5C!important}"
  + "html.odbt a.odm-strip .g>div::after{order:3;font-size:11.5px;font-weight:600;line-height:1.3;color:#4B86B4;-webkit-text-fill-color:#4B86B4;white-space:nowrap}"
  + "html.odbt a.odm-strip .g>div:nth-child(1)::after{content:'↑ 높아짐'}html.odbt a.odm-strip .g>div:nth-child(2)::after{content:'↓ 줄어듦'}html.odbt a.odm-strip .g>div:nth-child(3)::after{content:'무자극 판정'}"
  + "html.odbt a.odm-strip .f{display:block!important;margin-top:10px!important;font-size:11.5px!important;line-height:1.45!important;color:#4A5767!important;-webkit-text-fill-color:#4A5767!important}"
  /* 가격 카드 안 노란 버튼, 세트 보기, 무료배송·교환 타일 */
  + "html.odbt .odpx .odt2-pc .kk{display:none!important}"
  + "html.odbt .odt2-set .go{display:none!important}"
  + "html.odbt .odt2-tr{display:none!important}"
  /* 구매 버튼 줄의 찜 */
  + "html.odbt .od-mbtns .od-m-wish{display:none!important}html.odbt .od-mbtns{grid-template-columns:1.6fr 1fr!important}"
  /* Q&A 탭 */
  + "html.odbt ul.odtab>li:nth-child(3){display:none!important}html.odbt ul.odtab>li{flex:1 1 50%!important;max-width:none!important}"
  /* 리뷰: 1,000P 버튼, 포토·평점 필터, 페이지 버튼, 리뷰 작성 */
  + "html.odbt #first_review .odrl-w,html.odbt #first_review .odv2-pager,html.odbt #first_review a.m-special-btn{display:none!important}"
  /* 포토·평점 필터: 탭 위치 계산이 '포토 리뷰만 보기' 글자를 기준으로 하므로 display:none 대신 화면에서만 숨김 */
  + "html.odbt #first_review .review_top{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;border:0!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;pointer-events:none!important}"
  /* 상세 속 방향 찾기 링크 */
  + "html.odbt #pdp-d .odbt-hide{display:none!important}"
  /* 아래쪽 상품문의·1:1 문의, SNS */
  + "html.odbt #first_qna,html.odbt ._sns_link{display:none!important}"
  /* 하단 고정바: 장바구니 빼고 구매하기만 */
  + "html.odbt .od-buybar .od-cart{display:none!important}"
  /* 고정바가 보일 땐 채팅 버튼을 바 위로 */
  + "html.odbt.odbt-bar #od-kakao{bottom:calc(84px + env(safe-area-inset-bottom))!important}"
  /* 새로 넣는 것 */
  + "html.odbt .odbt-k{display:flex;align-items:center;justify-content:center;gap:6px;height:44px;margin:8px 0 0;border-radius:12px;background:#FEE500;color:#191919!important;-webkit-text-fill-color:#191919;font-size:14px;font-weight:700;text-decoration:none!important;font-family:inherit}"
  + "html.odbt .odbt-k svg{width:16px;height:16px;flex:none}"
  + "html.odbt .odbt-t{display:flex;flex-direction:column;gap:6px;margin:12px 2px 0;font-size:13px;line-height:1.4;color:#3E4C5C;-webkit-text-fill-color:#3E4C5C}"
  + "html.odbt .odbt-t div{display:flex;align-items:center;gap:7px}html.odbt .odbt-t i{font-style:normal;font-weight:800;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C}"
  + "html.odbt .odbt-t a{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C;text-decoration:underline!important;text-underline-offset:3px}"
  + "html.odbt .odbt-more{display:flex;align-items:center;justify-content:center;width:100%;height:46px;margin:14px 0 6px;border:1px solid #C9D5E2;border-radius:12px;background:#fff;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C;font-size:14px;font-weight:700;font-family:inherit}"
  + "}";
  var st = document.createElement("style"); st.id = "odbt-css"; st.textContent = css;
  (document.head || H).appendChild(st);

  function mobile(){ return window.innerWidth <= 767; }

  /* 구매하기 아래: 카카오 1초 구매 + 배송·교환 두 줄 */
  function addBuyExtras(){
    var btns = document.querySelector(".od-mbtns");
    if(!btns || document.querySelector(".odbt-k")) return;
    var src = document.querySelector(".odpx .odt2-pc .kk");
    if(src){
      var k = document.createElement("a"); k.className = "odbt-k"; k.href = src.getAttribute("href");
      k.innerHTML = '<svg viewBox="0 0 18 18" fill="#191919" aria-hidden="true"><path d="M9 2.5c-4.1 0-7.5 2.6-7.5 5.8 0 2.1 1.4 3.9 3.5 4.9l-.8 2.9c-.1.3.2.5.4.3l3.4-2.3c.3 0 .7.1 1 .1 4.1 0 7.5-2.6 7.5-5.8S13.1 2.5 9 2.5z"></path></svg><span>카카오로 1초 구매</span>';
      btns.parentNode.insertBefore(k, btns.nextSibling);
    }
    var t = document.createElement("div"); t.className = "odbt-t";
    t.innerHTML = '<div><i>✓</i><span>2개부터 무료배송</span></div><div><i>✓</i><a href="#" data-odbt="ex">교환·반품 안내</a></div>';
    t.querySelector("[data-odbt=ex]").addEventListener("click", function(e){
      e.preventDefault();
      var o = document.querySelector('.odt2-tr a[data-k="ex"]'); if(o) o.click();
    });
    var after = document.querySelector(".odbt-k") || btns;
    after.parentNode.insertBefore(t, after.nextSibling);
  }

  /* 구매하기 버튼에 금액 */
  function buyLabel(){
    var b = document.querySelector(".od-mbtns .od-m-buy"), p = document.querySelector(".od-mtotal strong");
    if(!b || !p) return;
    var want = "구매하기 · " + p.textContent.trim();
    if(b.textContent !== want) b.textContent = want;
  }

  /* 리뷰 페이지 버튼 → '다음 리뷰 보기' 하나 */
  function reviewMore(){
    var pg = document.querySelector("#first_review .odv2-pager");
    if(!pg) return;
    var mb = document.querySelector("#first_review .odbt-more");
    var cur = pg.querySelector("button.on"), nx = null;
    if(cur){ var n = +cur.getAttribute("data-odpg") + 1; nx = pg.querySelector('button[data-odpg="' + n + '"]'); }
    if(!mb){
      mb = document.createElement("button"); mb.type = "button"; mb.className = "odbt-more"; mb.textContent = "다음 리뷰 보기";
      mb.addEventListener("click", function(){
        var p = document.querySelector("#first_review .odv2-pager"), c = p && p.querySelector("button.on");
        if(!c) return;
        var nb = p.querySelector('button[data-odpg="' + (+c.getAttribute("data-odpg") + 1) + '"]') || p.querySelector('button[aria-label*="다음"]');
        if(nb){ nb.click(); var top = document.getElementById("first_review"); if(top) setTimeout(function(){ top.scrollIntoView({block:"start"}); window.scrollBy(0, -70); }, 250); }
      });
      pg.parentNode.insertBefore(mb, pg.nextSibling);
    }
    var d = (nx || pg.querySelector('button[aria-label*="다음"]:not([disabled])')) ? "" : "none";
    if(mb.style.display !== d) mb.style.display = d;
  }

  /* 상세: 방향 찾기 링크 숨김 (마지막 NEXT는 이미 아래 구매 카드로 이어져서 그대로 둠) */
  function detail(){
    var dc = document.querySelector('#pdp-d a[href="/directioncheck"]');
    if(dc){ var sec = dc.parentElement; (sec && sec.tagName === "SECTION" && sec.children.length === 1 ? sec : dc).classList.add("odbt-hide"); }
  }

  function bar(){
    var b = document.querySelector(".od-buybar");
    H.classList.toggle("odbt-bar", !!(b && b.classList.contains("is-on")));
  }

  function run(){
    if(!mobile()) return;
    try{ addBuyExtras(); }catch(e){}
    try{ buyLabel(); }catch(e){}
    try{ reviewMore(); }catch(e){}
    try{ detail(); }catch(e){}
    try{ bar(); }catch(e){}
  }
  run();
  var iv = setInterval(run, 300);
  setTimeout(function(){ clearInterval(iv); setInterval(run, 1000); }, 20000);
}catch(e){} })();
