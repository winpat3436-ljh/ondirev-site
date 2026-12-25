/* 상세 버튼 정리 + 시험 카드 (12/22). 모바일·PC 모두 손님에게 적용, ?odtest=0 으로 들어온 창만 꺼짐.
   원래 요소는 지우지 않고 숨기기만 함. 새로 넣는 건 od-bt 접두사. 767px 이하 + 상품 idx=1 에서만 동작 */
(function(){ try{
  if(window.__odbt) return; window.__odbt = 1;
  var H = document.documentElement;
  H.classList.add("odbt");
  /* 모바일 색 조절 시안: ?odtest=color 로 들어온 창에서만 (12/22) */
  try{ var cq = /[?&]odtest=([a-z0-9]+)/i.exec(location.search); if(cq && cq[1] === "color") sessionStorage.setItem("od_c", "1"); if(cq && cq[1] === "0") sessionStorage.removeItem("od_c"); if(sessionStorage.getItem("od_c") === "1") H.classList.add("odbt-c"); }catch(e){}
  /* 12/22 대표 확정: 모바일은 색·가독성 조절을 모든 손님에게 적용 */
  H.classList.add("odbt-c");  /* 12/22: PC도 적용 */
  var css = ""
  + "@media (max-width:767px){"
  /* 위쪽 찜·공유 */
  + "html.odbt .odlk-wrap .odlk-share{display:none!important}"
  /* 예전 '세트 구성가·수량 −/+' 구매 영역: 새 수량 버튼(odqa)이 붙기 전에는 아예 안 보이게. 5초 안에 안 붙으면 예전 것이라도 보이게 */
  + "html.odbt:not(.odbt-noqa) .od-mbuy:not(.odqa-on){display:none!important}"
  /* 시험 카드: 카드는 두고 '자세히' 링크만 */
  + "html.odbt a.odm-strip{pointer-events:none!important}html.odbt a.odm-strip .h span{display:none!important}"
  /* 시험 수치 카드 (12/22 N안): 패키지 그림 3개 + 항목명 + 검은 숫자. 원래 내용은 숨기고 같은 숫자로 새로 그림 */
  + "html.odbt a.odm-strip.odbt-pc-on{display:block!important;background:#fff!important;border:1px solid #DCE6F0!important;border-radius:18px!important;padding:16px 12px 14px!important;box-shadow:none!important}"
  + "html.odbt a.odm-strip.odbt-pc-on>*:not(.odbt-pc){display:none!important}"
  + "html.odbt .odbt-pc .h{display:block!important;text-align:center;font-size:13.5px;font-weight:700;line-height:1.4;color:#4B86B4;-webkit-text-fill-color:#4B86B4;white-space:nowrap}"
  + "html.odbt .odbt-pc .h small{display:block;font-size:10.5px;font-weight:500;color:#8A97A8;-webkit-text-fill-color:#8A97A8;margin-top:1px}"
  + "html.odbt .odbt-pc .g{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:12px;text-align:center}"
  + "html.odbt .odbt-pc .g>div{display:flex!important;flex-direction:column!important;align-items:center!important;gap:4px!important;min-width:0!important;border:0!important;padding:0!important;margin:0!important;background:none!important}"
  + "html.odbt .odbt-pc .g>div::before,html.odbt .odbt-pc .g>div::after{content:none!important;display:none!important}"
  + "html.odbt .odbt-pc svg{width:30px;height:30px;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}"
  + "html.odbt .odbt-pc .g>div:nth-child(1) svg{stroke:#4B86B4}html.odbt .odbt-pc .g>div:nth-child(2) svg{stroke:#1B3A5C}html.odbt .odbt-pc .g>div:nth-child(3) svg{stroke:#7DB33A}"
  + "html.odbt .odbt-pc .g span{font-size:clamp(10.5px,3.1vw,11.5px);font-weight:700;line-height:1.3;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A;white-space:nowrap;letter-spacing:-.03em}"
  + "html.odbt .odbt-pc .g b{font-size:clamp(13.5px,3.9vw,15px);font-weight:700;line-height:1.1;color:#111;-webkit-text-fill-color:#111;letter-spacing:-.02em;margin-top:2px;white-space:nowrap}"
  /* 가격 카드 안 노란 버튼, 세트 보기, 무료배송·교환 타일 */
  + "html.odbt .odpx .odt2-pc .kk{display:none!important}"
  + "html.odbt .odt2-set .go{display:none!important}"
  + "html.odbt .odt2-tr{display:none!important}"
  /* 구매 버튼 줄의 찜 */
  + "html.odbt .od-mbtns .od-m-wish{display:none!important}html.odbt .od-mbtns{grid-template-columns:1.6fr 1fr!important}"
  /* Q&A 탭 */
  + "html.odbt ul.odtab>li:nth-child(3){display:none!important}html.odbt ul.odtab>li{flex:1 1 50%!important;max-width:none!important}"
  /* 리뷰: 1,000P 버튼, 포토·평점 필터, 페이지 버튼, 리뷰 작성 */
  + "html.odbt #first_review .odrl-w,html.odbt #first_review a.m-special-btn{display:none!important}"
  /* 포토·평점 필터: 탭 위치 계산이 '포토 리뷰만 보기' 글자를 기준으로 하므로 display:none 대신 화면에서만 숨김 */
  + "html.odbt #first_review .review_top{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;border:0!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;pointer-events:none!important}"
  /* 상세 속 방향 찾기 링크 */
  + "html.odbt #pdp-d .odbt-hide,html.odbt #pdp-d a[href='/directioncheck'],html.odbt #pdp-d section:has(> a[href='/directioncheck']:only-child){display:none!important}"
  /* 아래쪽 상품문의·1:1 문의, SNS */
  + "html.odbt #first_qna,html.odbt ._sns_link{display:none!important}"
  /* 하단 고정바: 장바구니·구매하기 둘 다 그대로 (12/22 대표 요청) */
  /* 고정바는 중간 구매하기 버튼을 지나간 뒤부터 계속 보임 */
  + "html.odbt .od-buybar{transform:translateY(110%)!important;transition:transform .2s!important}html.odbt.odbt-past .od-buybar{transform:none!important}"
  /* 고정바가 보일 땐 채팅 버튼을 바 위로 */
  + "html.odbt.odbt-past #od-kakao{bottom:calc(84px + env(safe-area-inset-bottom))!important}"
  /* 새로 넣는 것 */
  + "html.odbt .odbt-k{display:flex;align-items:center;justify-content:center;gap:6px;height:44px;margin:8px 0 0;border-radius:12px;background:#FEE500;color:#191919!important;-webkit-text-fill-color:#191919;font-size:14px;font-weight:700;text-decoration:none!important;font-family:inherit}"
  + "html.odbt .odbt-k svg{width:16px;height:16px;flex:none}"
  + "html.odbt .odbt-t{display:flex;flex-direction:column;gap:6px;margin:12px 2px 0;font-size:13px;line-height:1.4;color:#3E4C5C;-webkit-text-fill-color:#3E4C5C}"
  + "html.odbt .odbt-t div{display:flex;align-items:center;gap:7px}html.odbt .odbt-t i{font-style:normal;font-weight:800;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C}"
  + "html.odbt .odbt-t a{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C;text-decoration:underline!important;text-underline-offset:3px}"
  + "html.odbt .odbt-more{display:flex;align-items:center;justify-content:center;width:100%;height:46px;margin:14px 0 6px;border:1px solid #C9D5E2;border-radius:12px;background:#fff;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C;font-size:14px;font-weight:700;font-family:inherit}"
  /* ===== 모바일 색 조절 시안 (html.odbt-c): 남색은 구매하기 버튼에만, 나머지는 본문색·하늘색으로 ===== */
  + "html.odbt-c .odt2-set{display:none!important}html.odbt-c header.odpx-on{margin-bottom:4px!important}html.odbt-c .od-mbuy{margin-top:16px!important}"
  + "html.odbt-c #first_review .prod_review_guide{display:none!important}"
  + "html.odbt-c #first_review>.prod_detail_badge{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;border:0!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important}"
  + "html.odbt-c .odpx-tt{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .odpx .odt2-pc strong,html.odbt-c .odpx .odt2-pc .u,html.odbt-c .odpx .odt2-pc small{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .odqa-t b{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .odqa-t.on{box-shadow:0 2px 6px rgba(19,38,58,.08),inset 0 0 0 1.5px #4B86B4!important}"
  + "html.odbt-c .odqa-t em{background:#E3EEF8!important;color:#2F6E9E!important;-webkit-text-fill-color:#2F6E9E!important}"
  + "html.odbt-c .odqa-h small{color:#4B86B4!important;-webkit-text-fill-color:#4B86B4!important}"
  + "html.odbt-c .od-mtotal strong{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .od-mbtns .od-m-cart,html.odbt-c .od-buybar .od-cart{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important;border-color:#C9D5E2!important}"
  + "html.odbt-c .odbt-t i{color:#4B86B4!important;-webkit-text-fill-color:#4B86B4!important}"
  + "html.odbt-c #first_review i.t{background:#1B3A5C!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:#1B3A5C!important}"
  + "html.odbt-c .od-rvtag.m{background:#E3EEF8!important;color:#2F6E9E!important;-webkit-text-fill-color:#2F6E9E!important}"
  + "html.odbt-c #first_review .odv2-pager button.on{background:#4B86B4!important;border-color:#4B86B4!important}"
  + "html.odbt-c .odbt-pc .h{color:#4B86B4!important}"
  /* 가격 카드: 위아래 배경을 흰색 하나로, 작은 회색 글자를 키우고 진하게 */
  + "html.odbt-c .odpx .odt2-pc{background:#fff!important;border:1px solid #DCE6F0!important}"
  + "html.odbt-c .odpx .odt2-pc .tm{background:#F7FAFC!important;border-top:1px solid #E3EAF1!important}"
  + "html.odbt-c .odpx .odt2-pc span.k{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important;font-size:15px!important;font-weight:700!important}"
  + "html.odbt-c .odpx .odt2-pc span.k small{font-size:13px!important;font-weight:500!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .odpx .odt2-pc s{font-size:13px!important;color:#6B7A8C!important;-webkit-text-fill-color:#6B7A8C!important}"
  + "html.odbt-c .odpx .odt2-pc .tm span{font-size:13.5px!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .odpx .odt2-pc .odt2-tmv{font-size:15px!important;font-weight:700!important;color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important;font-variant-numeric:tabular-nums}"
  /* 공식몰 혜택 박스: 11px 회색 글자를 12.5px 진한 글자로, 아이콘은 하늘색 */
  + "html.odbt-c .ben{background:#fff!important;border:1px solid #DCE6F0!important}"
  + "html.odbt-c .ben .ben-h{font-size:12.5px!important;letter-spacing:.08em!important;color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .ben .ben-h span{font-size:13px!important;letter-spacing:0!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .ben .ben-g>div{background:#F7FAFC!important;box-shadow:none!important;border:1px solid #EEF2F6!important}"
  + "html.odbt-c .ben .ben-g i{background:#E3EEF8!important}html.odbt-c .ben .ben-g i svg *{stroke:#2F6E9E!important}"
  + "html.odbt-c .ben .ben-g b{font-size:14.5px!important;color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .ben .ben-g small{font-size:12px!important;letter-spacing:-.03em!important;white-space:nowrap!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  /* 리뷰 평점 박스 */
  + "html.odbt-c .rate small{font-size:12.5px!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .rate .sc b{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .rate .st{color:#4B86B4!important;-webkit-text-fill-color:#4B86B4!important}"
  + "html.odbt-c .rate .tx{font-size:13px!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  /* 그 밖의 작은 회색 글자 */
  + "html.odbt-c .odqa-t small{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .od-mtotal small{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .odpx-sub{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "}"
  /* 대표 이미지 위 수치 배지 (색 시안, 모바일·PC): 동그라미 2개 + 출처 → 그림·문구·수치 두 줄 */
  + "html.odbt-c body.shop_view img[src*='483b3bb47805f'],html.odbt-c body.shop_view img[src*='6dde54c599ba5'],html.odbt-c body.shop_view img[src*='img/pdp/main_splash.jpg']{content:url('https://winpat3436-ljh.github.io/ondirev-site/img/pdp/main_splash.jpg')!important}"
  + "html.odbt-c .odpb.odbt-pbon>.rw,html.odbt-c .odpb.odbt-pbon>.fn{display:none!important}"
  + "html.odbt-c .odpb.odbt-pbon{background:none!important;box-shadow:none!important;padding:0!important;border:0!important}"
  + "html.odbt-c .odbt-pb{display:grid;gap:3px;padding:6px 8px;border-radius:9px;background:rgba(255,255,255,.78);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);box-shadow:none;font-family:'Pretendard Variable',Pretendard,'Apple SD Gothic Neo',sans-serif}"
  + "html.odbt-c .odbt-pb .r{display:grid;grid-template-columns:14px auto;align-items:center;gap:4px;white-space:nowrap}"
  + "html.odbt-c .odbt-pb svg{width:14px;height:14px;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}"
  + "html.odbt-c .odbt-pb .r:nth-child(1) svg{stroke:#4B86B4}html.odbt-c .odbt-pb .r:nth-child(2) svg{stroke:#1B3A5C}"
  + "html.odbt-c .odbt-pb span{font-size:11px;font-weight:600;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A;letter-spacing:-.02em}"
  + "html.odbt-c .odbt-pb b{font-size:11.5px;font-weight:800;color:#111;-webkit-text-fill-color:#111;letter-spacing:-.02em;text-align:right;margin-left:2px}"
  + "@media (min-width:992px){html.odbt-c .odbt-pb{gap:5px;padding:9px 12px;border-radius:11px}html.odbt-c .odbt-pb .r{grid-template-columns:19px auto;gap:6px}html.odbt-c .odbt-pb svg{width:19px;height:19px}html.odbt-c .odbt-pb span{font-size:12.5px}html.odbt-c .odbt-pb b{font-size:15px}}"
  /* ===== PC 색·가독성 (12/22): 모바일과 같은 원칙, 남색은 구매하기에만 ===== */
  + "@media (min-width:768px){"
  + "html.odbt-c .odpx-tt{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .odpx-sub{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .odn-pc{background:#fff!important;border:1px solid #DCE6F0!important}"
  + "html.odbt-c .odn-pc .t{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .odn-pc .p,html.odbt-c .odn-pc .p b,html.odbt-c .odn-pc .p strong{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .odn-pc .p s,html.odbt-c .odn-pc s{color:#6B7A8C!important;-webkit-text-fill-color:#6B7A8C!important}"
  + "html.odbt-c .odn-pc .c{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .odn-pc p.s{font-size:13.5px!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .odinf .odinf-n{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .odqa-t b{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .odqa-t small{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .odqa-t.on{box-shadow:0 2px 6px rgba(19,38,58,.08),inset 0 0 0 1.5px #4B86B4!important}"
  + "html.odbt-c .odqa-t em{background:#E3EEF8!important;color:#2F6E9E!important;-webkit-text-fill-color:#2F6E9E!important}"
  + "html.odbt-c .odqa-h small{color:#4B86B4!important;-webkit-text-fill-color:#4B86B4!important}"
  + "html.odbt-c #prod_selected_options .opt_block.total .total_price,html.odbt-c #prod_selected_options .opt_block.total strong{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .buy_btns.pc a.btn.cart{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important;border-color:#C9D5E2!important}"
  + "html.odbt-c .odbt-t i{color:#4B86B4!important;-webkit-text-fill-color:#4B86B4!important}"
  + "html.odbt-c #first_review i.t{background:#1B3A5C!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:#1B3A5C!important}"
  + "html.odbt-c .od-rvtag{background:#E3EEF8!important;color:#2F6E9E!important;-webkit-text-fill-color:#2F6E9E!important}"
  + "html.odbt-c #first_review .odv2-pager button.on{background:#4B86B4!important;border-color:#4B86B4!important}"
  + "html.odbt-c .ben{background:#fff!important;border:1px solid #DCE6F0!important}"
  + "html.odbt-c .ben .ben-h{letter-spacing:.08em!important;color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .ben .ben-h span{letter-spacing:0!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .ben .ben-g>div{background:#F7FAFC!important;box-shadow:none!important;border:1px solid #EEF2F6!important}"
  + "html.odbt-c .ben .ben-g i{background:#E3EEF8!important}html.odbt-c .ben .ben-g i svg *{stroke:#2F6E9E!important}"
  + "html.odbt-c .ben .ben-g b{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .ben .ben-g small{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .rate small,html.odbt-c .rate .tx{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-c .rate .sc b{color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important}"
  + "html.odbt-c .rate .st{color:#4B86B4!important;-webkit-text-fill-color:#4B86B4!important}"
  + "}"
  /* ===== PC(768px 이상): html.odbt-p ===== */
  + "@media (min-width:768px){"
  + "html.odbt-p .odn-pc a.k{display:none!important}"
  + "html.odbt-p .odpx-tg{display:none!important}html.odbt-p #pdp-sum{display:none!important}"
  + "html.odbt-p .odinf .odinf-g{display:none!important}html.odbt-p .odinf .odinf-n{margin-top:0!important}html.odbt-p header.odpx-on{padding-bottom:0!important}html.odbt-p .odinf{margin-top:10px!important}"
  + "html.odbt-p #prod_selected_options .order_quantity_area{display:none!important}"
  + "html.odbt-p .buy_btns.pc a.btn.buy{background:#1B3A5C!important;border-color:#1B3A5C!important;color:#fff!important;-webkit-text-fill-color:#fff!important}"
  + "html.odbt-p ul.odtab>li:nth-child(3){display:none!important}html.odbt-p ul.odtab>li{flex:1 1 50%!important;max-width:none!important}"
  + "html.odbt-p #first_review .odrl-w,html.odbt-p #first_review a.m-special-btn{display:none!important}"
  + "html.odbt-p #first_review .review_top{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;border:0!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;pointer-events:none!important}"
  + "html.odbt-p #first_qna,html.odbt-p ._sns_link,html.odbt-p #pdp-d .odbt-hide,html.odbt-p #pdp-d a[href='/directioncheck'],html.odbt-p #pdp-d section:has(> a[href='/directioncheck']:only-child){display:none!important}"
  /* 왼쪽 CLINICAL RESULT 카드 (C안): 그림 + 항목명 + 전→후 + 큰 숫자, 한 줄씩 */
  + "html.odbt-p .odev-pc.odbt-clon .od-it,html.odbt-p .odev-pc.odbt-clon .od-st3{display:none!important}"
  + "html.odbt-p .odev-pc.odbt-clon .od-top .od-eyb{font-size:13px!important;font-weight:700!important;letter-spacing:.12em!important;color:#1B3A5C!important;-webkit-text-fill-color:#1B3A5C!important}"
  + "html.odbt-p .odev-pc.odbt-clon .od-top .od-badge{font-size:13px!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important}"
  + "html.odbt-p .odev-pc.odbt-clon .od-hd{margin:14px 0 16px!important;font-size:22px!important;font-weight:800!important;line-height:1.3!important;color:#1E2A3A!important;-webkit-text-fill-color:#1E2A3A!important;border:0!important;padding:0!important}"
  + "html.odbt-p .odbt-cl .r{display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:16px;align-items:center;padding:16px 4px;border-top:1px solid #DCE6F0}"
  + "html.odbt-p .odbt-cl svg{width:40px;height:40px;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}"
  + "html.odbt-p .odbt-cl .r:nth-child(1) svg{stroke:#4B86B4}html.odbt-p .odbt-cl .r:nth-child(2) svg{stroke:#1B3A5C}html.odbt-p .odbt-cl .r:nth-child(3) svg{stroke:#7DB33A}"
  + "html.odbt-p .odbt-cl .r span{font-size:16px;font-weight:700;line-height:1.35;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A}"
  + "html.odbt-p .odbt-cl .r span small{display:block;font-size:13px;font-weight:500;color:#3E4C5C;-webkit-text-fill-color:#3E4C5C;margin-top:2px}"
  + "html.odbt-p .odbt-cl .r b{font-size:30px;font-weight:800;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C;letter-spacing:-.035em;white-space:nowrap}"
  + "html.odbt-p .odbt-cl .r b small{font-size:16px}"
  + "html.odbt-p .odev-pc.odbt-clon .od-fn{font-size:13px!important;line-height:1.55!important;color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C!important;border-top:1px solid #DCE6F0!important;padding-top:14px!important;margin-top:4px!important}"
  + "html.odbt-p .odbt-pcard{display:block;margin:14px 0 4px;background:#fff;border:1px solid #DCE6F0;border-radius:18px;padding:16px 12px 14px}"
  + "html.odbt-p .odbt-pc .g span{font-size:12.5px!important}html.odbt-p .odbt-pc .g b{font-size:16px!important}html.odbt-p .odbt-pc svg{width:32px!important;height:32px!important}"
  + "html.odbt-p .odbt-pc .h{display:block!important;text-align:center;font-size:13.5px;font-weight:700;line-height:1.4;color:#4B86B4;-webkit-text-fill-color:#4B86B4;white-space:nowrap}"
  + "html.odbt-p .odbt-pc .h small{display:block;font-size:10.5px;font-weight:500;color:#8A97A8;-webkit-text-fill-color:#8A97A8;margin-top:1px}"
  + "html.odbt-p .odbt-pc .g{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:12px;text-align:center}"
  + "html.odbt-p .odbt-pc .g>div{display:flex!important;flex-direction:column!important;align-items:center!important;gap:4px!important;min-width:0!important;border:0!important;padding:0!important;margin:0!important;background:none!important}"
  + "html.odbt-p .odbt-pc .g>div::before,html.odbt-p .odbt-pc .g>div::after{content:none!important;display:none!important}"
  + "html.odbt-p .odbt-pc svg{width:30px;height:30px;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}"
  + "html.odbt-p .odbt-pc .g>div:nth-child(1) svg{stroke:#4B86B4}html.odbt-p .odbt-pc .g>div:nth-child(2) svg{stroke:#1B3A5C}html.odbt-p .odbt-pc .g>div:nth-child(3) svg{stroke:#7DB33A}"
  + "html.odbt-p .odbt-pc .g span{font-size:clamp(10.5px,3.1vw,11.5px);font-weight:700;line-height:1.3;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A;white-space:nowrap;letter-spacing:-.03em}"
  + "html.odbt-p .odbt-pc .g b{font-size:clamp(13.5px,3.9vw,15px);font-weight:700;line-height:1.1;color:#111;-webkit-text-fill-color:#111;letter-spacing:-.02em;margin-top:2px;white-space:nowrap}"
  + "html.odbt-p .odbt-k{display:flex;align-items:center;justify-content:center;gap:6px;height:44px;margin:8px 0 0;border-radius:12px;background:#FEE500;color:#191919!important;-webkit-text-fill-color:#191919;font-size:14px;font-weight:700;text-decoration:none!important;font-family:inherit}"
  + "html.odbt-p .odbt-k svg{width:16px;height:16px;flex:none}"
  + "html.odbt-p .odbt-t{display:flex;flex-direction:column;gap:6px;margin:12px 2px 0;font-size:13px;line-height:1.4;color:#3E4C5C;-webkit-text-fill-color:#3E4C5C}"
  + "html.odbt-p .odbt-t div{display:flex;align-items:center;gap:7px}html.odbt-p .odbt-t i{font-style:normal;font-weight:800;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C}"
  + "html.odbt-p .odbt-t a{color:#3E4C5C!important;-webkit-text-fill-color:#3E4C5C;text-decoration:underline!important;text-underline-offset:3px}"
  + "}"
  + "html.odbt .od-mbtns .od-m-buy[data-odl]{font-size:0!important}html.odbt .od-mbtns .od-m-buy[data-odl]::after{content:attr(data-odl);font-size:15px;line-height:24px;font-weight:600}"
  /* 12/23 카카오 로그인 + 간편구매(톡체크아웃) / 회원은 구매하기만 — 대표 승인 시안 */
  + "html.odbt .odbt-q{margin:14px 0 0}html.odbt .odbt-q .dv{display:flex;align-items:center;gap:8px;margin:0 0 16px;font-size:11.5px;line-height:1;color:#8A97A8;-webkit-text-fill-color:#8A97A8;letter-spacing:.02em;white-space:nowrap}html.odbt .odbt-q .dv:before,html.odbt .odbt-q .dv:after{content:'';flex:1 1 auto;height:1px;background:#E6ECF2}html.odbt .odbt-q .gr{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-items:start}html.odbt .odbt-q .kl.od-kakao-wrap{position:relative!important;overflow:visible!important}html.odbt .odbt-q .kl .od-kakao-tip{top:-12px!important;left:10px!important;right:auto!important;font-size:10.5px!important;font-weight:600!important;padding:4px 8px!important;letter-spacing:0!important;color:#fff!important;-webkit-text-fill-color:#fff!important}html.odbt .odbt-q.no-tc .gr{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}html.odbt .odbt-q.no-tc .tc .tb{display:none}html.odbt .odbt-q .tf{display:none}html.odbt .odbt-q .tc .s-p,html.odbt .odbt-q.no-tc .tc .s-l{display:none}html.odbt .odbt-q.no-tc .tc .s-p{display:block}html.odbt.odbt-tc .od-buybar .odbt-bt small{display:none}@media (max-width:374px){html.odbt .od-buybar .odbt-bt small{font-size:9.5px;letter-spacing:-.04em}}html.odbt .odbt-q.no-tc .tf{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:46px;border-radius:12px;border:1px solid #E9CF3A;background:#FFF7C7;color:#191919!important;-webkit-text-fill-color:#191919;font-size:14px;font-weight:700;font-family:inherit;white-space:nowrap;padding:0 6px;box-sizing:border-box;cursor:pointer}html.odbt .odbt-q.no-tc .tf svg{width:16px;height:16px;flex:none}html.odbt .odbt-q.no-tc .s{font-size:11px}html.odbt .odbt-q.no-tc .s i{display:block}html.odbt .odbt-q.no-tc .s i:before{content:none}html.odbt .odbt-q .kl{display:flex;align-items:center;justify-content:center;gap:6px;height:46px;border-radius:12px;background:#FEE500;color:#191919!important;-webkit-text-fill-color:#191919;font-size:14px;font-weight:700;text-decoration:none!important;font-family:inherit;white-space:nowrap}html.odbt .odbt-q .kl svg{width:16px;height:16px;flex:none}html.odbt .odbt-q .tb{display:flex;justify-content:center}html.odbt .odbt-q .tb ._kakao_talkpay_container{display:block!important;max-width:100%}html.odbt .odbt-q .s{margin:6px 0 0;font-size:11.5px;line-height:1.45;text-align:center;color:#5B6878;-webkit-text-fill-color:#5B6878;word-break:keep-all}html.odbt .odbt-q .s b{font-weight:600;color:#4B86B4;-webkit-text-fill-color:#4B86B4}html.odbt .odbt-q .s i{font-style:normal}html.odbt .odbt-q .s i:before{content:' · '}html.odbt .odbt-q.no-tc .s i:before{content:none!important}html.odbt .odbt-q:not(.no-tc) .gr{display:block;background:#F5F8FB;border:1px solid #E3EAF2;border-radius:16px;padding:14px 12px 12px;box-sizing:border-box}html.odbt .odbt-q:not(.no-tc) .kc,html.odbt .odbt-q:not(.no-tc) .tc{display:flex;flex-direction:column}html.odbt .odbt-q:not(.no-tc) .tc{margin:14px -12px 0;padding:12px 12px 0;border-top:1px solid #E3EAF2}html.odbt .odbt-q:not(.no-tc) .kc .s,html.odbt .odbt-q:not(.no-tc) .tc .s-l{order:-1;display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 2px 8px;text-align:left;font-size:13px;font-weight:700;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A}html.odbt .odbt-q:not(.no-tc) .kc .s i,html.odbt .odbt-q:not(.no-tc) .tc .s-l i{font-size:12px;text-align:right}html.odbt .odbt-q:not(.no-tc) .kc .s i:before,html.odbt .odbt-q:not(.no-tc) .tc .s-l i:before{content:none!important}html.odbt .odbt-q:not(.no-tc) .kc .kl{margin-top:14px}html.odbt .odbt-q:not(.no-tc) .tb{background:#fff;border-radius:12px;padding:6px 0 4px}html.odbt body.loggedin .odbt-q{display:none!important}html.odbt body.loggedin ._kakao_talkpay_container{display:none!important}html.odbt .odbt-mb{margin:10px 0 0;padding:10px 12px;border-radius:10px;background:#EEF4FA;font-size:12.5px;line-height:1.55;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A}html.odbt .odbt-mb .a{display:flex;align-items:center;gap:6px;font-weight:600}html.odbt .odbt-mb svg{width:15px;height:15px;flex:none;fill:none;stroke:#4B86B4;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}html.odbt .odbt-mb .b{padding-left:21px;color:#5B6878;-webkit-text-fill-color:#5B6878}html.odbt body:not(.loggedin) .odbt-mb{display:none!important}@media (max-width:767px){html.odbt body.loggedin .od-mbtns{grid-template-columns:minmax(0,1fr) minmax(0,.5fr)!important}html.odbt body.loggedin .od-mbtns .od-m-buy{grid-column:1/-1}html.odbt body.loggedin .od-mbtns .od-m-wish{display:flex!important}html.odbt .od-buybar .odbt-bp{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:8px 14px 0;font-size:12px;line-height:1.3;color:#5B6878;-webkit-text-fill-color:#5B6878}html.odbt .od-buybar .odbt-bp .l{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}html.odbt .od-buybar .odbt-bp .r{flex:none;font-size:15px;font-weight:700;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A}html.odbt .od-buybar .odbt-bp em{font-style:normal;font-size:12px;margin-right:4px;color:#D64545;-webkit-text-fill-color:#D64545}html.odbt .od-buybar.odbt-g .od-buybar-in,html.odbt .od-buybar.odbt-m .od-buybar-in{gap:6px;padding-top:8px}html.odbt .od-buybar.odbt-g button,html.odbt .od-buybar.odbt-m button,html.odbt .od-buybar .odbt-bk{border-radius:12px!important;height:48px!important}html.odbt .od-buybar.odbt-g .od-cart{display:none!important}html.odbt .od-buybar.odbt-g .od-buy{flex:1.3 1 0!important}html.odbt .od-buybar .odbt-bk,html.odbt .od-buybar .odbt-bt{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 4px;border:0;background:#FEE500!important;color:#191919!important;-webkit-text-fill-color:#191919;font-family:inherit;font-size:13px!important;font-weight:700!important;line-height:1.15;letter-spacing:-.02em!important;text-decoration:none!important;white-space:nowrap;box-sizing:border-box}html.odbt .od-buybar .odbt-bk small,html.odbt .od-buybar .odbt-bt small{display:block;margin-top:2px;font-size:10.5px;font-weight:500;color:#5a5200;-webkit-text-fill-color:#5a5200}html.odbt .od-buybar .odbt-bt .bi{display:flex;align-items:center;gap:4px}html.odbt .od-buybar .odbt-bt svg{width:14px;height:14px;flex:none}html.odbt .od-buybar.odbt-m .od-cart{flex:1 1 0!important}html.odbt .od-buybar.odbt-m .od-buy{flex:2 1 0!important}html.odbt .od-buybar .odbt-bw{flex:0 0 48px!important;display:flex;align-items:center;justify-content:center;padding:0;background:#fff;border:1px solid #C9D5E2;color:#1E2A3A}html.odbt .od-buybar .odbt-bw svg{width:20px;height:20px}html.odbt.odbt-past #od-kakao{bottom:calc(104px + env(safe-area-inset-bottom))!important}}@media (min-width:768px){html.odbt-p body.loggedin .buy_btns.pc{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,.5fr);gap:8px}html.odbt-p body.loggedin .buy_btns.pc>a{width:auto!important;margin:0!important;float:none!important}html.odbt-p body.loggedin .buy_btns.pc>a.btn.buy{grid-column:1/-1}html.odbt-p body:not(.loggedin) .buy_btns.pc{display:grid!important;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) minmax(0,.8fr);gap:8px}html.odbt-p body:not(.loggedin) .buy_btns.pc>a{width:auto!important;margin:0!important;float:none!important}}";
  var st = document.createElement("style"); st.id = "odbt-css"; st.textContent = css;
  (document.head || H).appendChild(st);

  /* 헤더 아이콘 되돌림(12/22): 휴대폰에 저장된 옛 footer.js가 아이콘을 숨기는 규칙을 남겨둔 경우 그 부분만 지움 */
  try{ var ew = document.getElementById("odbt-early"); if(ew){ var tx = ew.textContent.replace(/html\.odbt #w2026082163cf823955f2c,html\.odbt #w20260820cf9761e7fe878,html\.odbt #w202610217ef5b1910e48f,/g, ""); if(tx !== ew.textContent) ew.textContent = tx; } }catch(e){}

  function mobile(){ return window.innerWidth <= 767; }


  /* ===== 12/23 카카오 로그인 + 간편구매 (대표 승인 시안) =====
     로그인 여부는 아임웹이 처음부터 붙여 주는 body.loggedin 으로 판단 (깜빡임 없음)
     비회원: [카카오 로그인 | 간편구매(카카오 톡체크아웃 공식 버튼)] / 회원: 톡체크아웃 숨김 + 회원 혜택 안내
     톡체크아웃 버튼이 아직 안 나오면(카카오 쪽 노출 대기) 간편구매 줄은 숨김. 공식 버튼은 폭 285px 고정이라 두 칸이 아니라 위아래 두 줄로 둠(잘리면 카카오 심사에서 문제) */
  function member(){ return !!(document.body && document.body.classList.contains("loggedin")); }
  function loginHref(){
    var a = document.querySelector(".odpx .odt2-pc .kk") || document.querySelector(".odn-pc a.k");
    var h = a && a.getAttribute("href");
    if(h) return h;
    try{ return window.__odLoginHref ? window.__odLoginHref() : "/login"; }catch(e){ return "/login"; }
  }
  function tcBox(){ return document.getElementById(mobile() ? "create-kakao-checkout-button-mobile" : "create-kakao-checkout-button") || document.querySelector("._kakao_talkpay_container"); }
  function tcReady(c){
    /* 칸을 숨겨 둔 상태에서도 판단할 수 있게 크기 대신 '카카오가 버튼을 그려 넣었는지'로 봄 (노출 대기 중엔 비어 있음) */
    return !!(c && c.childElementCount > 0);
  }
  /* 12/23 점검용: 주소 끝에 ?oddbg=1 을 붙여 열면 톡체크아웃 버튼 상태를 화면 위에 표시 (평소에는 아무것도 안 함) */
  if(/[?&]oddbg=1/.test(location.search)){
    var dbgT0 = Date.now();
    setInterval(function(){
      var d = document.getElementById("od-dbg");
      if(!d){ d = document.createElement("div"); d.id = "od-dbg"; d.style.cssText = "position:fixed;left:6px;right:6px;bottom:90px;z-index:2147483647;background:rgba(0,0,0,.82);color:#fff;-webkit-text-fill-color:#fff;font:11px/1.45 monospace;padding:8px;border-radius:8px;white-space:pre-wrap;word-break:break-all;pointer-events:none"; document.body.appendChild(d); }
      var ids = ["create-kakao-checkout-button","create-kakao-checkout-button-mobile"].map(function(i){ var e = document.getElementById(i); return i.replace("create-kakao-checkout-button","cb") + ":" + (e ? (e.childElementCount + "/" + e.innerHTML.length + (e.closest(".odbt-q") ? "(in q)" : "")) : "없음"); }).join("  ");
      var res = []; try{ performance.getEntriesByType("resource").forEach(function(r){ if(/pay\.kakao|checkout\/pay\/sdk/.test(r.name)) res.push(r.name.replace(/^https:\/\//,"").slice(0,48) + " " + Math.round(r.duration) + "ms" + (r.responseStatus ? " s" + r.responseStatus : "")); }); }catch(e){}
      var q = document.querySelector(".odbt-q");
      d.textContent = "t=" + Math.round((Date.now() - dbgT0) / 1000) + "s  guest=" + (!document.body.classList.contains("loggedin")) + "  kakaoCheckout=" + (typeof window.kakaoCheckout) + "\n" + ids + "\nq=" + (q ? q.className : "없음") + "  tc=" + H.classList.contains("odbt-tc") + "\n" + (res.join("\n") || "카카오 요청 없음") + "\n" + location.pathname + location.search.slice(0, 60);
    }, 1000);
  }
  function quick(after){
    if(member() || !after || !after.parentNode) return null;
    var q = document.querySelector(".odbt-q");
    if(!q){
      q = document.createElement("div"); q.className = "odbt-q no-tc";
      q.innerHTML = '<div class="dv">빠르게 구매하기 · 회원·비회원 같은 가격</div><div class="gr">'
        + '<div class="kc"><a class="kl" href="#"><svg viewBox="0 0 18 18" fill="#191919" aria-hidden="true"><path d="M9 2.5c-4.1 0-7.5 2.6-7.5 5.8 0 2.1 1.4 3.9 3.5 4.9l-.8 2.9c-.1.3.2.5.4.3l3.4-2.3c.3 0 .7.1 1 .1 4.1 0 7.5-2.6 7.5-5.8S13.1 2.5 9 2.5z"></path></svg><span>카카오 1초 로그인</span></a><p class="s">회원 구매<i><b>적립금 1% · 주문내역 저장</b></i></p></div>'
        + '<div class="tc"><div class="tb"></div><button type="button" class="tf"><svg viewBox="0 0 18 18" fill="#191919" aria-hidden="true"><path d="M9 2.5c-4.1 0-7.5 2.6-7.5 5.8 0 2.1 1.4 3.9 3.5 4.9l-.8 2.9c-.1.3.2.5.4.3l3.4-2.3c.3 0 .7.1 1 .1 4.1 0 7.5-2.6 7.5-5.8S13.1 2.5 9 2.5z"></path></svg><span>간편구매</span></button><p class="s s-l">비회원 구매<i><b>가입 없이 바로 결제</b></i></p><p class="s s-p">톡체크아웃 준비 중<i><b>지금은 일반 결제로 진행돼요</b></i></p></div></div>';
      /* 12/23: 톡체크아웃 공식 버튼이 아직 안 나올 때(노출 대기)는 '간편구매' 버튼을 카카오 로그인 옆에 둠 → 누르면 공식 버튼이 생겼으면 그걸, 아니면 구매창을 엶 */
      q.querySelector('.tf').addEventListener('click', function(){ var c = tcBox(), x = c && (c.querySelector('.__checkout_btn_buy') || c.querySelector('button,a,[role=button]')); if(x){ x.click(); return; } if(window.__odOpenNative){ window.__odOpenNative('buy'); return; } var b = document.querySelector('.od-mbtns .od-m-buy') || document.querySelector('.buy_btns a.btn.buy'); if(b) b.click(); });
      after.parentNode.insertBefore(q, after.nextSibling);
    }
    var kl = q.querySelector(".kl"), h = loginHref();
    /* 12/23: '플친 쿠폰 지급' 말풍선(아임웹 Header Code가 붙임)은 카카오 로그인 버튼 위쪽 모서리에 붙임 — 위 구매하기·장바구니 버튼을 가리지 않게 */
    var tip = document.querySelector(".od-kakao-tip");
    if(tip && kl && tip.parentNode !== kl){ var op = tip.parentNode; if(op && op.classList) op.classList.remove("od-kakao-wrap"); kl.classList.add("od-kakao-wrap"); kl.appendChild(tip); }
    if(kl && kl.getAttribute("href") !== h) kl.setAttribute("href", h);
    /* 톡체크아웃 공식 버튼 칸: 아임웹이 만든 자리(id 그대로)를 간편구매 칸으로 옮겨 씀 */
    var c = tcBox(), tb = q.querySelector(".tb");
    if(c && tb && c.parentNode !== tb) tb.appendChild(c);
    var ok = tcReady(c);
    if(q.classList.contains("no-tc") === ok) q.classList.toggle("no-tc", !ok);
    if(H.classList.contains("odbt-tc") !== ok) H.classList.toggle("odbt-tc", ok);
    return q;
  }
  function memberBox(after){
    if(!member() || !after || !after.parentNode || document.querySelector(".odbt-mb")) return;
    var d = document.createElement("div"); d.className = "odbt-mb";
    d.innerHTML = '<div class="a"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.6L16 9.8"/></svg>회원으로 구매해요</div><div class="b">구매 적립금 1% · 포토 리뷰 작성 시 1,000원</div>';
    after.parentNode.insertBefore(d, after.nextSibling);
  }

  /* 12/23 버그 수정: 옵션 창을 닫아도 화면 밖 수량칸 때문에 '열림'으로 판단돼 아임웹 기본 하단바가 남던 문제 → 창이 화면 아래로 내려가 있으면 닫힘으로 처리 */
  function sheetGuard(){
    if(!window.__odNativeOpen || Date.now() - window.__odNativeOpen < 1500) return;
    var og = document.querySelector(".opt-group");
    if(!og) return;
    if(og.getBoundingClientRect().top >= window.innerHeight - 4) window.__odNativeOpen = 0;
  }
  /* 옵션 창을 닫은 직후 스크롤하지 않아도 바로 우리 하단바로 돌아오게: 창이 열렸던 동안만 0.4초마다 확인 */
  setInterval(function(){ if(!window.__odNativeOpen || !mobile()) return; sheetGuard(); if(!window.__odNativeOpen){ try{ window.dispatchEvent(new Event("scroll")); }catch(e){} } }, 400);
  /* 모바일 하단 고정바 */
  function barExtras(){
    var bb = document.querySelector(".od-buybar"), inn = bb && bb.querySelector(".od-buybar-in");
    if(!inn) return;
    var m = member(), buy = inn.querySelector(".od-buy"), cart = inn.querySelector(".od-cart");
    if(!buy) return;
    bb.classList.toggle("odbt-m", m); bb.classList.toggle("odbt-g", !m);
    var bp = bb.querySelector(".odbt-bp");
    if(!bp){ bp = document.createElement("div"); bp.className = "odbt-bp"; bp.innerHTML = '<span class="l"></span><span class="r"><em></em><span class="v"></span></span>'; bb.insertBefore(bp, inn); }
    var tot = document.querySelector(".od-mtotal strong"), sm = document.querySelector(".od-mtotal small");
    var n = sm && /(\d+)\s*개/.exec(sm.textContent || ""), on = document.querySelector(".odqa-t.on em");
    var pct = on ? (on.textContent || "").replace(/[^\d]/g, "") : "";
    var L = m ? "적립금 1% 적립 예정" : "[IN] 리플 엑토인 세럼 · " + (n ? n[1] : "1") + "개";
    var l = bp.querySelector(".l"), e = bp.querySelector("em"), v = bp.querySelector(".v");
    if(l.textContent !== L) l.textContent = L;
    var E = pct ? pct + "%" : ""; if(e.textContent !== E) e.textContent = E;
    var V = tot ? tot.textContent.trim() : ""; if(v.textContent !== V) v.textContent = V;
    var BL = m ? "바로 구매하기" : "구매하기"; if(buy.textContent !== BL) buy.textContent = BL;
    if(!m){
      if(!inn.querySelector(".odbt-bk")){
        var k = document.createElement("a"); k.className = "odbt-bk"; k.innerHTML = '카카오 로그인<small>적립금 1%</small>';
        var t = document.createElement("button"); t.type = "button"; t.className = "odbt-bt"; t.innerHTML = '<span class="bi">' + '<svg viewBox="0 0 18 18" fill="#191919" aria-hidden="true"><path d="M9 2.5c-4.1 0-7.5 2.6-7.5 5.8 0 2.1 1.4 3.9 3.5 4.9l-.8 2.9c-.1.3.2.5.4.3l3.4-2.3c.3 0 .7.1 1 .1 4.1 0 7.5-2.6 7.5-5.8S13.1 2.5 9 2.5z"></path></svg>간편구매</span><small>톡체크아웃 준비 중</small>';
        t.addEventListener("click", function(){ var c = tcBox(), x = c && (c.querySelector(".__checkout_btn_buy") || c.querySelector("button,a,[role=button]")); if(x){ x.click(); return; } var b = document.querySelector(".od-buybar .od-buy"); if(b) b.click(); });
        inn.insertBefore(t, inn.firstChild); inn.insertBefore(k, inn.firstChild);
      }
      var kb = inn.querySelector(".odbt-bk"), h = loginHref(); if(kb.getAttribute("href") !== h) kb.setAttribute("href", h);
    } else if(!inn.querySelector(".odbt-bw")){
      var w = document.createElement("button"); w.type = "button"; w.className = "odbt-bw"; w.setAttribute("aria-label", "찜하기");
      w.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"></path></svg>';
      w.addEventListener("click", function(){ var o = document.querySelector(".od-mbtns .od-m-wish"); if(o) o.click(); });
      inn.insertBefore(w, inn.firstChild);
    }
  }
  /* 구매하기 아래: 카카오 1초 구매 + 배송·교환 두 줄 */
  function addBuyExtras(){
    var btns = document.querySelector(".od-mbtns");
    if(!btns) return;
    /* 12/23: 카카오 1초 구매 버튼 → 카카오 로그인 + 간편구매 묶음(비회원) / 회원 혜택 안내(회원) */
    var qk = quick(btns); memberBox(btns);
    /* 배송·교환 두 줄: 페이지에 한 번만 (12/22 로그인 상태에서 반복으로 붙던 문제 수정) */
    if(!document.querySelector(".odbt-t")){
      var t = document.createElement("div"); t.className = "odbt-t";
      t.innerHTML = '<div><i>✓</i><span>2개부터 무료배송</span></div><div><i>✓</i><a href="#" data-odbt="ex">교환·반품 안내</a></div>';
      t.querySelector("[data-odbt=ex]").addEventListener("click", function(e){
        e.preventDefault();
        var o = document.querySelector('.odt2-tr a[data-k="ex"]'); if(o) o.click();
      });
      var after = document.querySelector(".odbt-q") || document.querySelector(".odbt-mb") || btns;
      after.parentNode.insertBefore(t, after.nextSibling);
    }
    /* 혹시 이미 여러 개 붙어 있으면 첫 번째만 남김 */
    var ts = document.querySelectorAll(".odbt-t"); for(var x = 1; x < ts.length; x++) ts[x].parentNode.removeChild(ts[x]);
  }

  /* 구매하기 버튼에 금액 */
  function buyLabel(){
    var b = document.querySelector(".od-mbtns .od-m-buy"), p = document.querySelector(".od-mtotal strong");
    if(!b || !p) return;
    var want = (member() ? "바로 구매하기 · " : "구매하기 · ") + p.textContent.trim();
    /* 12/23: 버튼 글자 자체는 "구매하기/바로구매"로 두고 금액이 붙은 문구는 화면에만 그림 → 아임웹 하단바 코드가 본문 구매 버튼을 바로 찾아서 하단바가 늦게(9초) 뜨던 문제 해결 */
    var core = member() ? "바로구매" : "구매하기";
    if(b.textContent !== core) b.textContent = core;
    if(b.getAttribute("data-odl") !== want){ b.setAttribute("data-odl", want); b.setAttribute("aria-label", want); }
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

  /* 시험 수치 카드 다시 그리기: 숫자는 원래 카드에서 읽어 와서 그대로 씀 */
  function proofCard(){
    var a = document.querySelector("a.odm-strip");
    if(!a || a.querySelector(".odbt-pc")) return;
    var ns = a.querySelectorAll(".g strong");
    if(ns.length < 3) return;
    function v(i){ return (ns[i].textContent || "").replace(/\s+/g, ""); }
    var I1 = '<svg viewBox="0 0 40 40"><path d="M15 6C15 6 6.5 16.5 6.5 22.5a8.5 8.5 0 0 0 17 0C23.5 16.5 15 6 15 6Z"/><path d="M10.5 23.5a4.5 4.5 0 0 0 3 4"/><path d="M29 18c0 0-5.5 6.2-5.5 9.8a5.5 5.5 0 0 0 11 0C34.5 24.2 29 18 29 18Z"/></svg>';
    var I2 = '<svg viewBox="0 0 40 40"><path d="M17 5C17 5 7.5 16.5 7.5 23.5a9.5 9.5 0 0 0 17.2 5.6"/><path d="M17 5c0 0 5.2 6.3 7.8 12"/><path d="M12 25.5a5 5 0 0 0 3.5 4"/><circle cx="28" cy="25" r="6.5"/><path d="M28 21.5V25l2.4 1.6"/></svg>';
    var I3 = '<svg viewBox="0 0 40 40"><path d="M7 31C9 17 20 9 34 9c-1 14-11 22.5-27 22Z"/><path d="M7 31C14 24 20 19 28 14"/></svg>';
    var d = document.createElement("div"); d.className = "odbt-pc";
    d.innerHTML = '<div class="h">1회 사용 효과</div>'
      + '<div class="g"><div>' + I1 + '<span>수분 보습</span><b>' + v(0) + '</b></div>'
      + '<div>' + I2 + '<span>수분 증발 감소</span><b>' + v(1) + '</b></div>'
      + '<div>' + I3 + '<span>피부 저자극</span><b>' + v(2) + '</b></div></div>';
    a.appendChild(d);
    a.classList.add("odbt-pc-on");
  }

  function bar(){
    /* 12/23: 중간 구매 영역(.od-mbtns)이 가끔 안 그려지는 경우에도 하단바가 뜨게 → 가격 카드 기준, 그것도 없으면 스크롤 700px 기준 */
    var m = document.querySelector(".od-mbtns") || document.querySelector(".od-mbuy") || document.querySelector(".odpx");
    var past = m ? m.getBoundingClientRect().bottom < 0 : (window.pageYOffset || document.documentElement.scrollTop || 0) > 700;
    if(H.classList.contains("odbt-past") !== past) H.classList.toggle("odbt-past", past);
  }
  window.addEventListener("scroll", function(){ if(mobile()) try{ sheetGuard(); bar(); }catch(e){} }, {passive:true});

  var T0 = Date.now();
  function qaGuard(){
    if(H.classList.contains("odbt-noqa")) return;
    if(Date.now() - T0 > 5000 && document.querySelector(".od-mbuy") && !document.querySelector(".od-mbuy.odqa-on")) H.classList.add("odbt-noqa");
  }

  /* ===== PC 시안 ===== */
  function pcNums(){
    /* 왼쪽 CLINICAL RESULT 카드의 최종값(data-count)을 씀. 숫자가 올라가는 애니메이션 중간값을 읽지 않게 */
    var t = null, all = document.querySelectorAll(".odv2");
    for(var i = 0; i < all.length; i++){ if(/CLINICAL RESULT/.test(all[i].textContent || "")){ t = all[i]; break; } }
    if(!t) return null;
    var c = t.querySelectorAll("span[data-count]"), z = null, nb = t.querySelectorAll("b.nb");
    for(var k = 0; k < nb.length; k++){ if(!nb[k].querySelector("span[data-count]")){ z = nb[k]; break; } }
    if(c.length < 2 || !z) return null;
    function f(e){ return (e.getAttribute("data-pre") || "") + e.getAttribute("data-count") + "%"; }
    return [f(c[0]), f(c[1]), (z.textContent || "").trim()];
  }
  function pcCard(){
    if(document.querySelector(".odbt-pcard")) return;
    var rt = document.querySelector(".odpx .odpx-rt"), n = pcNums();
    if(!rt || !n) return;
    var I1 = '<svg viewBox="0 0 40 40"><path d="M15 6C15 6 6.5 16.5 6.5 22.5a8.5 8.5 0 0 0 17 0C23.5 16.5 15 6 15 6Z"/><path d="M10.5 23.5a4.5 4.5 0 0 0 3 4"/><path d="M29 18c0 0-5.5 6.2-5.5 9.8a5.5 5.5 0 0 0 11 0C34.5 24.2 29 18 29 18Z"/></svg>';
    var I2 = '<svg viewBox="0 0 40 40"><path d="M17 5C17 5 7.5 16.5 7.5 23.5a9.5 9.5 0 0 0 17.2 5.6"/><path d="M17 5c0 0 5.2 6.3 7.8 12"/><path d="M12 25.5a5 5 0 0 0 3.5 4"/><circle cx="28" cy="25" r="6.5"/><path d="M28 21.5V25l2.4 1.6"/></svg>';
    var I3 = '<svg viewBox="0 0 40 40"><path d="M7 31C9 17 20 9 34 9c-1 14-11 22.5-27 22Z"/><path d="M7 31C14 24 20 19 28 14"/></svg>';
    var w = document.createElement("div"); w.className = "odbt-pcard";
    w.innerHTML = '<div class="odbt-pc"><div class="h">1회 사용 효과</div><div class="g">'
      + '<div>' + I1 + '<span>수분 보습</span><b>' + n[0] + '</b></div>'
      + '<div>' + I2 + '<span>수분 증발 감소</span><b>' + n[1] + '</b></div>'
      + '<div>' + I3 + '<span>피부 저자극</span><b>' + n[2] + '</b></div></div></div>';
    rt.parentNode.insertBefore(w, rt.nextSibling);
  }
  function pcBuy(){
    var btns = document.querySelector(".buy_btns.pc");
    if(!btns) return;
    quick(btns); memberBox(btns);
    if(!document.querySelector(".odbt-t")){
      var t = document.createElement("div"); t.className = "odbt-t";
      t.innerHTML = '<div><i>✓</i><span>2개부터 무료배송</span></div><div><i>✓</i><a href="#" data-odbt="ex">교환·반품 안내</a></div>';
      t.querySelector("[data-odbt=ex]").addEventListener("click", function(e){
        e.preventDefault();
        var o = document.querySelector('.odt2-tr a[data-k="ex"]'); if(o){ o.click(); return; }
        var sm = document.querySelectorAll("#pdp-s summary, summary");
        for(var i = 0; i < sm.length; i++){ if(/반품|교환/.test(sm[i].textContent || "")){ var dd = sm[i].parentElement; if(dd && dd.tagName === "DETAILS") dd.open = true; sm[i].scrollIntoView({block:"center"}); return; } }
      });
      var after = document.querySelector(".odbt-q") || document.querySelector(".odbt-mb") || btns;
      after.parentNode.insertBefore(t, after.nextSibling);
    }
    var ts = document.querySelectorAll(".odbt-t"); for(var x = 1; x < ts.length; x++) ts[x].parentNode.removeChild(ts[x]);
    var b = btns.querySelector("a.btn.buy"), p = document.querySelector("#prod_selected_options .opt_block.total strong") || document.querySelector("#prod_selected_options .opt_block.total .total_price");
    if(b && p && /\d/.test(p.textContent || "")){ var want = (member() ? "바로 구매하기 · " : "구매하기 · ") + p.textContent.trim(); if(b.textContent !== want) b.textContent = want; }
  }
  function pcClinical(){
    var c = document.querySelector(".odev-pc");
    if(!c || c.querySelector(".odbt-cl")) return;
    var hd = c.querySelector(".od-hd"), its = c.querySelectorAll(".od-st3 .it");
    if(!hd || its.length < 3) return;
    function cnt(it){ var e = it.querySelector("span[data-count]"); return e ? (e.getAttribute("data-pre") || "") + e.getAttribute("data-count") : null; }
    function vv(it){ var e = it.querySelectorAll(".ch span[data-v]"); return e.length >= 2 ? [e[0].getAttribute("data-v"), e[1].getAttribute("data-v")] : null; }
    var a = cnt(its[0]), b = cnt(its[1]), av = vv(its[0]), bv = vv(its[1]);
    var z = its[2].querySelector("b.nb"), zn = z ? (z.textContent || "").trim() : null;
    var zl = its[2].querySelector(".cl em"), zt = zl ? (zl.textContent || "").trim().replace("전문의", "피부과 전문의") : "";
    if(!a || !b || !av || !bv || !zn) return;
    var I1 = '<svg viewBox="0 0 40 40"><path d="M15 6C15 6 6.5 16.5 6.5 22.5a8.5 8.5 0 0 0 17 0C23.5 16.5 15 6 15 6Z"/><path d="M10.5 23.5a4.5 4.5 0 0 0 3 4"/><path d="M29 18c0 0-5.5 6.2-5.5 9.8a5.5 5.5 0 0 0 11 0C34.5 24.2 29 18 29 18Z"/></svg>';
    var I2 = '<svg viewBox="0 0 40 40"><path d="M17 5C17 5 7.5 16.5 7.5 23.5a9.5 9.5 0 0 0 17.2 5.6"/><path d="M17 5c0 0 5.2 6.3 7.8 12"/><path d="M12 25.5a5 5 0 0 0 3.5 4"/><circle cx="28" cy="25" r="6.5"/><path d="M28 21.5V25l2.4 1.6"/></svg>';
    var I3 = '<svg viewBox="0 0 40 40"><path d="M7 31C9 17 20 9 34 9c-1 14-11 22.5-27 22Z"/><path d="M7 31C14 24 20 19 28 14"/></svg>';
    var d = document.createElement("div"); d.className = "odbt-cl";
    d.innerHTML = '<div class="r">' + I1 + '<span>수분 보습<small>사용 전 ' + av[0] + ' → 직후 ' + av[1] + '</small></span><b>' + a + '<small>%</small></b></div>'
      + '<div class="r">' + I2 + '<span>수분 증발 감소<small>사용 전 ' + bv[0] + ' → 직후 ' + bv[1] + ' (수분 손실량)</small></span><b>' + b + '<small>%</small></b></div>'
      + '<div class="r">' + I3 + '<span>피부 저자극<small>' + zt + '</small></span><b>' + zn + '</b></div>';
    hd.parentNode.insertBefore(d, hd.nextSibling);
    c.classList.add("odbt-clon");
  }
  /* 대표 이미지 수치 배지 다시 그리기 (색 시안) */
  function heroBadge(){
    if(!H.classList.contains("odbt-c")) return;
    var bx = document.querySelector(".odpb.v6");
    if(!bx || bx.querySelector(".odbt-pb")) return;
    var bs = bx.querySelectorAll(".rw .sl b");
    if(bs.length < 2) return;
    function v(e){ return (e.textContent || "").replace(/[*\s]/g, "").replace(/%+$/, "") + "%"; }
    var I1 = '<svg viewBox="0 0 40 40"><path d="M15 6C15 6 6.5 16.5 6.5 22.5a8.5 8.5 0 0 0 17 0C23.5 16.5 15 6 15 6Z"/><path d="M29 18c0 0-5.5 6.2-5.5 9.8a5.5 5.5 0 0 0 11 0C34.5 24.2 29 18 29 18Z"/></svg>';
    var I2 = '<svg viewBox="0 0 40 40"><path d="M17 5C17 5 7.5 16.5 7.5 23.5a9.5 9.5 0 0 0 17.2 5.6"/><path d="M17 5c0 0 5.2 6.3 7.8 12"/><circle cx="28" cy="25" r="6.5"/><path d="M28 21.5V25l2.4 1.6"/></svg>';
    var d = document.createElement("span"); d.className = "odbt-pb";
    /* 12/22: 수치는 빼고 그림 + 문구만 */
    d.innerHTML = '<span class="r">' + I1 + '<span>수분 보습</span></span><span class="r">' + I2 + '<span>수분 증발 감소</span></span>';
    bx.appendChild(d); bx.classList.add("odbt-pbon");
  }
  function runPC(){
    if(mobile() || !H.classList.contains("odbt-p")) return;
    try{ pcClinical(); }catch(e){}
    /* 오른쪽 1회 사용 효과 카드는 PC에서 뺌(12/22, 왼쪽 임상 카드로 충분) */
    try{ pcBuy(); }catch(e){}
    try{ detail(); }catch(e){}
  }


  /* 12/22 고객 전후 사진 카드 (고객 동의 완료) — 모든 손님에게 표시 */
  var BA = false;
  try{ var bq = /[?&]odtest=([a-z0-9]+)/i.exec(location.search); if(bq && bq[1] === "ba") sessionStorage.setItem("od_ba", "1"); if(bq && bq[1] === "0") sessionStorage.removeItem("od_ba"); }catch(e){}
  BA = true;  /* 12/22 17:22 대표 승인: 모든 손님에게 표시 */
  function baCard(){
    if(!BA) return;
    var B = "https://winpat3436-ljh.github.io/ondirev-site/img/pdp/";
    if(!document.getElementById("odba-css")){
      var st = document.createElement("style"); st.id = "odba-css";
      st.textContent = ".odba{margin:4px 0 18px;padding:12px 12px 11px;background:#fff;border:1px solid #DCE6F0;border-radius:14px;font-family:'Pretendard Variable',Pretendard,sans-serif;box-sizing:border-box}"
        + ".odba .h{display:flex;align-items:baseline;gap:8px;margin:0 0 8px;line-height:1.35}"
        + ".odba .h i{font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.08em;color:#4B86B4;-webkit-text-fill-color:#4B86B4;white-space:nowrap}"
        + ".odba .h b{font-size:15px;font-weight:800;color:#1E2A3A;-webkit-text-fill-color:#1E2A3A;letter-spacing:-.03em}"
        + ".odba .g{display:grid;grid-template-columns:1fr 1fr;gap:5px}"
        + ".odba figure{margin:0;position:relative;border-radius:9px;overflow:hidden;background:#EEF3F8;aspect-ratio:1/1;cursor:zoom-in;-webkit-tap-highlight-color:transparent}"
        + ".odba img{display:block;width:100%;height:100%;object-fit:cover;max-width:none}"
        + ".odba figure span{position:absolute;left:7px;bottom:7px;font-size:11px;font-weight:700;line-height:1.4;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.92);color:#1E2A3A;-webkit-text-fill-color:#1E2A3A}"
        + ".odba figure.a span{background:#1B3A5C;color:#fff;-webkit-text-fill-color:#fff}"
        + ".odba figure svg{position:absolute;right:7px;bottom:7px;width:22px;height:22px;padding:4px;box-sizing:border-box;border-radius:50%;background:rgba(255,255,255,.88)}"
        + ".odba .f{font-size:11px;color:#3E4C5C;-webkit-text-fill-color:#3E4C5C;margin-top:8px;line-height:1.4}"
        + ".odba .odba-pc{display:none}"
        + ".odba-lb{position:fixed;inset:0;z-index:2147483000;background:rgba(14,24,38,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top,0px)) 16px max(16px,env(safe-area-inset-bottom,0px));box-sizing:border-box;font-family:'Pretendard Variable',Pretendard,sans-serif}"
        + ".odba-lb img{display:block;width:min(92vw,560px);height:auto;max-height:70vh;object-fit:contain;border-radius:10px;max-width:none}"
        + ".odba-lb .tb{display:flex;gap:8px;margin-top:14px}"
        + ".odba-lb .tb button{appearance:none;-webkit-appearance:none;border:1px solid rgba(255,255,255,.5);background:transparent;color:#fff;-webkit-text-fill-color:#fff;font:700 14px/1 'Pretendard Variable',Pretendard,sans-serif;padding:10px 18px;border-radius:999px}"
        + ".odba-lb .tb button.on{background:#fff;color:#1B3A5C;-webkit-text-fill-color:#1B3A5C;border-color:#fff}"
        + ".odba-lb .x{margin-top:14px;font-size:12px;color:rgba(255,255,255,.7);-webkit-text-fill-color:rgba(255,255,255,.7)}"
        + "@media (min-width:768px){.odba{display:flex;align-items:center;gap:28px;padding:20px 24px;margin:10px 0 24px}.odba .t{flex:1 1 auto;min-width:0}.odba .h{display:block;margin:0 0 8px}.odba .h i{display:block;font-size:12px;margin-bottom:6px}.odba .h b{font-size:22px}.odba .odba-pc{display:block;font-size:13px;margin-top:0}.odba .odba-m{display:none}.odba .g{flex:0 0 420px;gap:8px}}";
      (document.head || document.documentElement).appendChild(st);
      document.addEventListener("click", function(ev){
        var f = ev.target.closest && ev.target.closest(".odba figure");
        if(f){
          ev.preventDefault();
          var lb = document.createElement("div"); lb.className = "odba-lb";
          lb.innerHTML = '<img alt="고객 피부 사진" src=""><div class="tb"><button type="button" data-v="b">사용 전</button><button type="button" data-v="a">사용 후</button></div><div class="x">화면을 누르면 닫혀요</div>';
          var set = function(v){ lb.querySelector("img").src = B + (v === "a" ? "rv_ba_a2.jpg" : "rv_ba_b2.jpg"); [].forEach.call(lb.querySelectorAll("button"), function(b){ b.classList.toggle("on", b.getAttribute("data-v") === v); }); };
          set(f.classList.contains("a") ? "a" : "b");
          lb.addEventListener("click", function(e2){ var b = e2.target.closest && e2.target.closest("button[data-v]"); if(b){ set(b.getAttribute("data-v")); return; } lb.remove(); });
          document.body.appendChild(lb);
        }
      }, true);
    }
    var Z = '<svg viewBox="0 0 24 24" fill="none" stroke="#1B3A5C" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5"/></svg>';
    [].forEach.call(document.querySelectorAll("[id=first_review]"), function(fr){
      var rw = fr.querySelector(":scope > ._review_wrap");
      if(!rw || fr.querySelector(":scope > .odba")) return;
      var d = document.createElement("div"); d.className = "odba";
      d.innerHTML = '<div class="t"><div class="h"><i>REAL REVIEW</i><b>실제 사용 전 · 후</b></div><div class="f odba-pc">실제 구매 고객 사진 · 무보정 · 개인차가 있을 수 있습니다<br>사진을 누르면 크게 볼 수 있어요</div></div>'
        + '<div class="g"><figure><img src="' + B + 'rv_ba_b2.jpg" alt="사용 전 고객 피부 사진" loading="lazy" decoding="async"><span>사용 전</span>' + Z + '</figure>'
        + '<figure class="a"><img src="' + B + 'rv_ba_a2.jpg" alt="사용 후 고객 피부 사진" loading="lazy" decoding="async"><span>사용 후</span>' + Z + '</figure></div>'
        + '<div class="f odba-m">실제 구매 고객 사진 · 무보정 · 개인차가 있을 수 있습니다</div>';
      fr.insertBefore(d, rw);
    });
  }

  function run(){
    try{ heroBadge(); }catch(e){}
    runPC();
    /* 12/25 대표 요청: 실제 사용 전·후 리뷰 카드 내림 */
    if(!mobile()) return;
    try{ qaGuard(); }catch(e){}
    try{ addBuyExtras(); }catch(e){}
    try{ buyLabel(); }catch(e){}
    try{ detail(); }catch(e){}
    try{ proofCard(); }catch(e){}
    try{ sheetGuard(); }catch(e){}
    try{ barExtras(); }catch(e){}
    try{ bar(); }catch(e){}
  }
  run();
  var iv = setInterval(run, 300);
  /* 12/22 속도: 20초 뒤엔 1초마다, 2분 뒤엔 멈춤(그 뒤 화면 변화는 아래 MutationObserver가 맡음) — 저사양 폰에서 계속 도는 검사 줄임 */
  setTimeout(function(){ clearInterval(iv); var iv2 = setInterval(run, 1000); setTimeout(function(){ clearInterval(iv2); }, 100000); }, 20000);
  /* 새 요소가 붙는 순간 바로 처리: 다음 화면 그리기 전에 한 번만 실행 */
  try{
    var qd = false;
    new MutationObserver(function(){ if(qd) return; qd = true; (window.requestAnimationFrame || setTimeout)(function(){ qd = false; run(); }); })
      .observe(document.documentElement, {childList:true, subtree:true});
  }catch(e){}
}catch(e){} })();

/* 12/24 상세페이지 개선안 테스트 로더 (?odtest=pdp4 일 때만) */
(function(){ try{ if(!/[?&]odtest=pdp4/.test(location.search) || document.getElementById("odt4-js")) return; var s = document.createElement("script"); s.id = "odt4-js"; s.src = "https://winpat3436-ljh.github.io/ondirev-site/dist/pdp4test.js?v=" + Math.floor(Date.now() / 60000); (document.head || document.documentElement).appendChild(s); }catch(e){} })();
