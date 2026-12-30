/* 상세페이지 상단 새 시안 (테스트 전용, ?odtest=pdpnew). 상세정보 탭의 기존 상세 이미지(ONDIREV · IN) 바로 위에 넣는다.
   가격·할인율·수량별 가격·평점은 페이지에 이미 있는 값을 읽어서 쓴다(값이 바뀌면 따라 바뀜). 12/19 */
(function(){
  if(window.__odPN) return; window.__odPN = 1;
  var IMG = "https://winpat3436-ljh.github.io/ondirev-site/img/pdpnew/";
  var NV = "#1B3A5C";
  /* 히어로 배경 사진을 미리 받아 두고, 다 받은 뒤에 부드럽게 보이게 함 (사진이 반쯤 그려지는 모습이 안 보이게) */
  try{ var hi = new Image(); hi.onload = function(){ window.__odpnHL = 1; [].forEach.call(document.querySelectorAll(".odpn .hero"), function(h){ h.classList.add("ld"); }); }; hi.src = IMG + "hero_wave.webp"; }catch(e){ window.__odpnHL = 1; }
  var css = ''
  + '.odpn{max-width:780px;margin:0 auto;padding:22px 16px 8px;font-family:Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#1E2A3A;word-break:keep-all}'
  + '.odpn *{box-sizing:border-box}'
  + '.odpn .rv{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}'
  + '.odpn .rv.in{opacity:1;transform:none}'
  + '.odpn .d1{transition-delay:.08s}.odpn .d2{transition-delay:.16s}.odpn .d3{transition-delay:.24s}.odpn .d4{transition-delay:.32s}.odpn .d5{transition-delay:.4s}.odpn .d6{transition-delay:.48s}'
  /* 1. 공식몰 혜택 */
  + '.odpn .ben{background:#F4F7FB;border-radius:18px;padding:14px 12px 12px}'
  + '.odpn .ben-h{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;letter-spacing:.14em;color:' + NV + ';padding:0 4px 10px}'
  + '.odpn .ben-h span{letter-spacing:0;font-weight:600;color:#6B7E93}'
  + '.odpn .ben-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}'
  + '.odpn .ben-g>div{background:#fff;border-radius:14px;padding:14px 6px 12px;text-align:center;box-shadow:0 2px 8px rgba(27,58,92,.05)}'
  + '.odpn .ben-g i{display:grid;place-items:center;width:34px;height:34px;margin:0 auto 8px;border-radius:50%;background:#EAF1F8}'
  + '.odpn .ben-g b{display:block;font-size:13.5px;line-height:1.35;color:#1E2A3A}'
  + '.odpn .ben-g small{display:block;font-size:11px;color:#6B7E93;margin-top:4px;line-height:1.4}'
  /* 2. 연말 프로모션 */
  + '.odpn .pro{position:relative;margin-top:14px;border-radius:20px;overflow:hidden;background:linear-gradient(160deg,#1B3A5C 0%,#244B74 60%,#1B3A5C 100%);color:#fff;padding:20px 16px 14px}'
  + '.odpn .pro .rib{position:absolute;right:-12%;top:0;width:58%;height:300px;background:url(' + IMG + 'ribbon.webp) center top/cover no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 38%),linear-gradient(180deg,#000 70%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 0,#000 38%),linear-gradient(180deg,#000 70%,transparent 100%);mask-composite:intersect;pointer-events:none;transform-origin:70% 30%;animation:odpnRib 14s ease-in-out infinite alternate;will-change:transform;backface-visibility:hidden}'
  + '@keyframes odpnRib{from{transform:scale(1) translate3d(0,0,0)}to{transform:scale(1.07) translate3d(-4px,6px,0)}}'
  + '.odpn .pro>*:not(.rib):not(.sh){position:relative}'
  + '.odpn .pro .sh{position:absolute;inset:0;background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,.09) 45%,transparent 60%);transform:translateX(-100%);animation:odpnSh 4.5s ease-in-out infinite}'
  + '@keyframes odpnSh{0%{transform:translateX(-100%)}55%,100%{transform:translateX(100%)}}'
  + '.odpn .pro .eb{position:relative;font-family:Georgia,serif;font-style:italic;font-size:12px;opacity:.7;letter-spacing:.04em}'
  + '.odpn .pro h3{position:relative;font-size:22px;font-weight:800;margin:4px 0 2px}'
  + '.odpn .pro .until{position:relative;font-size:12.5px;opacity:.8}'
  + '.odpn .pro .pr{position:relative;display:flex;align-items:center;gap:8px;margin-top:14px}'
  + '.odpn .pro .pct{background:#E5484D;color:#fff;font-size:15px;font-weight:800;border-radius:8px;padding:4px 8px}'
  + '.odpn .pro .now{font-size:30px;font-weight:900;letter-spacing:-.02em}.odpn .pro .now small{font-size:16px;font-weight:700;margin-left:2px}'
  + '.odpn .pro .was{position:relative;font-size:13px;opacity:.55;text-decoration:line-through;margin-top:2px}'
  + '.odpn .tiers{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:16px}'
  + '.odpn .tiers button{position:relative;text-align:left;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.06);color:#fff;border-radius:12px;padding:10px 10px 9px;font:inherit;cursor:pointer;transition:transform .2s,background .2s}'
  + '.odpn .tiers button:active{transform:scale(.97)}'
  + '.odpn .tiers .q{display:block;font-size:11px;opacity:.75}'
  + '.odpn .tiers .p{display:block;font-size:17px;font-weight:800;margin-top:3px}'
  + '.odpn .tiers .e{display:block;font-size:11px;margin-top:3px;color:#FFB4B6;font-weight:700}'
  + '.odpn .tiers .best{background:#fff;color:' + NV + ';border-color:#fff;box-shadow:0 8px 20px rgba(0,0,0,.18)}'
  + '.odpn .tiers .best .q{opacity:.6}.odpn .tiers .best .e{color:#E5484D}'
  + '.odpn .tiers .best i{position:absolute;right:8px;top:-8px;background:#E5484D;color:#fff;font-style:normal;font-size:9.5px;font-weight:800;letter-spacing:.06em;border-radius:99px;padding:2px 7px;animation:odpnPop 2.4s ease-in-out infinite}'
  + '@keyframes odpnPop{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}'
  + '.odpn .pro .fn{position:relative;font-size:10.5px;opacity:.55;margin-top:10px}'
  /* 3. 평점 */
  + '.odpn .rate{display:flex;align-items:center;gap:14px;margin-top:14px;border:1px solid #E4EBF2;border-radius:18px;padding:14px 16px;background:#fff;cursor:pointer}'
  + '.odpn .rate .sc small{display:block;font-size:11px;color:#6B7E93}'
  + '.odpn .rate .sc b{display:block;font-size:34px;font-weight:900;color:' + NV + ';line-height:1.1;letter-spacing:-.02em}'
  + '.odpn .rate .st{color:#1B3A5C;font-size:12px;letter-spacing:1px}'
  + '.odpn .rate .tx{flex:1;min-width:0;background:#F4F7FB;border-radius:12px;padding:10px 12px;font-size:12.5px;color:#4A5D73;line-height:1.55}'
  + '.odpn .rate .tx b{color:#1E2A3A}.odpn .rate .tx u{text-decoration:none;color:#4B86B4;font-weight:700}'
  /* 4. 브랜드 + 6방향 */
  + '.odpn .brand{text-align:center;padding:46px 0 18px}'
  + '.odpn .brand .lg{font-size:30px;letter-spacing:.34em;font-weight:300;color:' + NV + ';margin-right:-.34em}'
  + '.odpn .brand h2{font-size:19px;font-weight:800;margin:10px 0 4px;color:#1E2A3A}'
  + '.odpn .brand p{font-family:Georgia,serif;font-style:italic;font-size:11.5px;letter-spacing:.14em;color:#6B7E93}'
  + '.odpn .dirs{display:grid;gap:8px}'
  + '.odpn .dirs>div{display:grid;grid-template-columns:40px minmax(0,1fr) auto;align-items:center;gap:10px;background:#F4F7FB;border-radius:14px;padding:12px 14px;min-height:56px}'
  + '.odpn .dirs svg{display:block;margin:0 auto;width:34px!important;height:34px!important;max-width:none!important;overflow:visible}'
  + '.odpn .dirs b{display:block;font-size:11.5px;letter-spacing:.08em;color:' + NV + '}'
  + '.odpn .dirs strong{display:block;font-size:15px;font-weight:800;color:#1E2A3A;margin-top:1px}'
  + '.odpn .dirs span{display:block;font-size:11.5px;color:#6B7E93;margin-top:2px}'
  + '.odpn .dirs em{font-style:normal;font-size:9.5px;letter-spacing:.12em;color:#9AA9B9;font-weight:700}'
  + '.odpn .dirs .on{position:relative;overflow:hidden;background:' + NV + ';color:#fff;grid-template-columns:40px minmax(0,1fr) 108px;padding:0 0 0 14px;min-height:92px}'
  + '.odpn .dirs .on b,.odpn .dirs .on strong{color:#fff}.odpn .dirs .on span{color:rgba(255,255,255,.75)}'
  + '.odpn .dirs .on b i{font-style:normal;font-size:9px;background:#fff;color:' + NV + ';border-radius:4px;padding:1px 5px;margin-left:6px;vertical-align:1px}'
  + '.odpn .dirs .on .ph{align-self:stretch;background:url(' + IMG + 'label.webp) center/cover;-webkit-mask-image:linear-gradient(90deg,transparent,#000 40%);mask-image:linear-gradient(90deg,transparent,#000 40%)}'
  + '.odpn .dirs .on svg line,.odpn .dirs .on svg path{stroke:#fff}'
  + '.odpn .dirs .on::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.12) 50%,transparent 65%);transform:translateX(-100%);animation:odpnSh 5s ease-in-out 1s infinite}'
  /* 4-1. 6방향 목록 애니메이션 D안 (12/22): 처음 한 번 방향대로 그려지고, IN만 3초마다 스며드는 움직임 반복. 빛 지나가는 효과는 뺌 */
  + '.odpn .dirs .on::after{display:none!important;animation:none!important}'
  /* 12/23: '적립금 지급' 글자는 화면에만 그림 — 아임웹 모바일 구매영역 코드가 '적립·배송' 글자가 있는 상자 뒤에 구매영역을 끼우는데, 이 혜택 상자를 그 자리로 잘못 골라 구매영역이 사라지던 문제 방지 */
  + '.odpn .ben-g small.odbn-t::after{content:attr(data-t)}'
  + '.odpn .dirs .d1{--i:0}.odpn .dirs .d2{--i:1}.odpn .dirs .d3{--i:2}.odpn .dirs .d4{--i:3}.odpn .dirs .d5{--i:4}.odpn .dirs .d6{--i:5}'
  + '.odpn .dirs .mv{transform-box:fill-box;transform-origin:center}'
  + '.odpn .dirs .rp{fill:none;stroke:#A8C8E8!important;stroke-width:1.4;opacity:0;transform-box:fill-box;transform-origin:center}'
  + '.ic-IN .mv{--m:odmIn}.ic-OUT .mv{--m:odmOut}.ic-ON .mv{--m:odmOn}.ic-UP .mv{--m:odmUp}.ic-DOWN .mv{--m:odmDown}'
  + '.odpn:not(.odd-done) .dirs .rv.in .sf{animation:oddDraw .5s ease-out both;animation-delay:calc(.35s + var(--i)*.08s)}'
  + '.odpn:not(.odd-done) .dirs .rv.in .dr{animation:oddDraw .6s ease-out both;animation-delay:calc(.6s + var(--i)*.08s)}'
  + '.odpn:not(.odd-done) .dirs .rv.in:not(.on) .mv{animation:var(--m) .9s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(.6s + var(--i)*.08s)}'
  + '.odpn:not(.odd-done) .dirs .rv.in .dsh{animation:odmOff .9s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(.6s + var(--i)*.08s)}'
  + '.odpn .dirs .on.in .mv{animation:odmSeep 3s ease-in-out 1.6s infinite}'
  + '.odpn:not(.odd-done) .dirs .on.in .mv{animation:odmIn .9s cubic-bezier(.2,.7,.2,1) .6s both,odmSeep 3s ease-in-out 2.2s infinite}'
  + '.odpn .dirs .on.in .rp1{animation:odmRing 3s ease-out 2.2s infinite}.odpn .dirs .on.in .rp2{animation:odmRing 3s ease-out 2.55s infinite}'
  + '@keyframes oddDraw{from{stroke-dasharray:1;stroke-dashoffset:1}to{stroke-dasharray:1;stroke-dashoffset:0}}'
  + '@keyframes odmIn{from{transform:translateY(-9px)}to{transform:none}}@keyframes odmOut{from{transform:translateY(9px)}to{transform:none}}'
  + '@keyframes odmOn{from{transform:translateY(-8px);opacity:.2}to{transform:none;opacity:1}}@keyframes odmUp{from{transform:translateY(9px)}to{transform:none}}'
  + '@keyframes odmDown{from{transform:translateY(-9px)}to{transform:none}}@keyframes odmOff{0%{opacity:0;transform:translateY(8px)}60%{opacity:1}100%{opacity:1;transform:none}}'
  + '@keyframes odmSeep{0%,100%{transform:none}35%,55%{transform:translateY(5px)}}'
  + '@keyframes odmRing{0%,30%{opacity:0;transform:scale(.4)}40%{opacity:.9}100%{opacity:0;transform:scale(2.1)}}'
  /* 12/22: 움직임이 5px 이하로 작아서 '동작 줄이기' 설정과 상관없이 재생 (대표 PC에서 안 보이던 문제) */
  /* 5. 제품 히어로 */
  + '.odpn .hero{position:relative;margin-top:46px;overflow:hidden;text-align:center;background:linear-gradient(90deg,#CBE9F4 0%,#BBE2F3 25%,#A0D9EC 50%,#83CAE6 75%,#6ABEE0 100%)}'
  + '.odpn .hero::before{content:"";position:absolute;left:0;right:0;bottom:0;height:0;padding-bottom:97.2%;background:url(' + IMG + 'hero_wave.webp) center bottom/100% auto no-repeat;opacity:0;transition:opacity .6s ease}'
  + '.odpn .hero.ld::before{opacity:1}'
  + '.odpn .hero .tx{position:relative;z-index:1;padding:34px 18px 0}'
  + '.odpn .hero .eb{font-size:10.5px;letter-spacing:.24em;color:' + NV + ';font-weight:600}'
  + '.odpn .hero h2{margin:10px 0 0;font-size:31px;font-weight:900;color:#1E2A3A;line-height:1.22;letter-spacing:-.03em}'
  + '.odpn .hero h2 span{display:inline-block;margin-top:8px;background:' + NV + ';color:#fff;padding:2px 14px 5px;clip-path:inset(0 100% 0 0);transition:clip-path .9s cubic-bezier(.6,0,.2,1) .45s}'
  + '.odpn .hero.in h2 span{clip-path:inset(0 0 0 0)}'
  + '.odpn .hero p{font-size:15.5px;color:#2D3E52;line-height:1.6;margin:18px 0 0}'
  + '.odpn .hero p b{color:' + NV + ';font-weight:800}.odpn .hero p b.s{color:#4B86B4}'
  + '.odpn .hero .key{font-size:19px;font-weight:800;color:' + NV + ';margin-top:10px}'
  + '.odpn .hero .ph{position:relative;z-index:1;height:0;padding-bottom:81.5%}'
  + '.odpn .hero .badge{position:absolute;left:69.6%;top:10.2%;width:24%;max-width:150px;aspect-ratio:1/1;border-radius:50%;border:1.5px solid rgba(255,255,255,.95);background:transparent!important;padding:0;min-width:0;line-height:normal;white-space:normal;vertical-align:baseline;font-weight:400;text-align:center;color:' + NV + ';display:flex;flex-direction:column;align-items:center;justify-content:center}'
  + '.odpn .hero .badge small{font-size:8.5px;letter-spacing:.3em;font-weight:700;margin-right:-.3em}'
  + '.odpn .hero .badge b{font-size:21px;font-weight:800;line-height:1.08;letter-spacing:-.01em}'
  + '.odpn .hero .badge em{font-style:normal;font-size:9.5px;font-weight:600;letter-spacing:.18em;margin-right:-.18em}'
  + '.odpn .hero .tag{position:absolute;top:70.5%;text-align:left;font-size:12.5px;font-weight:700;color:#1B3A5C;background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);padding:7px 11px 8px;border-radius:10px;box-shadow:0 6px 18px rgba(10,40,80,.16);line-height:1.25}'
  + '.odpn .hero .tag small{display:block;font-size:8.5px;letter-spacing:.2em;font-weight:700;color:#4B86B4;margin-bottom:3px}'
  + '.odpn .hero .t1{left:5.6%}.odpn .hero .t2{right:5.6%;text-align:right}'
  + '.odpn .hero .ft{position:absolute;left:5.6%;right:5.6%;bottom:5.5%;display:flex;justify-content:space-between;font-size:8.5px;letter-spacing:.22em;color:rgba(255,255,255,.88);font-weight:600}'
  /* 문구 애니메이션: 위에서부터 차례로 떠오름, 방향부터 박스는 왼쪽에서 채워짐, 배지는 살짝 커지며 나타남, 하단 표기는 양옆에서 들어옴 */
  + '.odpn .hero .eb,.odpn .hero h2,.odpn .hero p,.odpn .hero .key,.odpn .hero .badge,.odpn .hero .tag,.odpn .hero .ft{opacity:0;transform:translateY(20px);transition:opacity .8s ease,transform .9s cubic-bezier(.2,.7,.2,1)}'
  + '.odpn .hero .badge{transform:scale(.82)}.odpn .hero .t1{transform:translateX(-22px)}.odpn .hero .t2{transform:translateX(22px)}'
  + '.odpn .hero.in .eb,.odpn .hero.in h2,.odpn .hero.in p,.odpn .hero.in .key,.odpn .hero.in2 .badge,.odpn .hero.in2 .tag,.odpn .hero.in2 .ft{opacity:1;transform:none}'
  + '.odpn .hero.in h2{transition-delay:.12s}.odpn .hero.in p{transition-delay:.32s}.odpn .hero.in .key{transition-delay:.46s}.odpn .hero.in2 .badge{transition-delay:.1s}.odpn .hero.in2 .t1{transition-delay:.35s}.odpn .hero.in2 .t2{transition-delay:.5s}.odpn .hero.in2 .ft{transition-delay:.7s}'
  + '@media (prefers-reduced-motion:reduce){.odpn .hero *{transition:none!important}.odpn .hero h2 span{clip-path:none}}'
  + '@media (min-width:768px){'
  + '.odpn .hero{margin-top:70px;border-radius:24px}'
  + '.odpn .hero .tx{padding:72px 48px 0}'
  + '.odpn .hero .eb{font-size:13px;letter-spacing:.32em}'
  + '.odpn .hero h2{font-size:54px;margin-top:18px;line-height:1.18}.odpn .hero h2 span{margin-top:10px;padding:2px 22px 6px}'
  + '.odpn .hero p{font-size:24px;margin-top:28px;line-height:1.6}.odpn .hero .key{font-size:28px;margin-top:14px}'
  + '.odpn .hero .badge{border-width:2px}.odpn .hero .badge small{font-size:11px}.odpn .hero .badge b{font-size:34px}.odpn .hero .badge em{font-size:13px}'
  + '.odpn .hero .tag{font-size:20px;padding:12px 18px 13px;border-radius:14px}.odpn .hero .tag small{font-size:11.5px;margin-bottom:5px}'
  + '.odpn .hero .ft{font-size:11.5px}'
  + '}'
  + '@media (min-width:768px){'
  + '.odpn .brand{padding:80px 0 36px}.odpn .brand .lg{font-size:50px;letter-spacing:.3em}.odpn .brand h2{font-size:30px;margin:16px 0 8px}.odpn .brand p{font-size:15px}'
  + '.odpn .dirs{gap:12px}.odpn .dirs>div{grid-template-columns:72px minmax(0,1fr) auto;gap:24px;padding:26px 34px;min-height:120px;border-radius:18px}'
  + '.odpn .dirs svg{width:60px!important;height:60px!important}'
  + '.odpn .dirs b{font-size:19px;letter-spacing:.1em}.odpn .dirs strong{font-size:26px;margin-top:4px;letter-spacing:-.02em}.odpn .dirs span{font-size:15px;margin-top:6px}.odpn .dirs em{font-size:12px;letter-spacing:.16em}'
  + '.odpn .dirs .on{grid-template-columns:72px minmax(0,1fr) 250px;padding:0 0 0 34px;min-height:190px}'
  + '.odpn .dirs .on b i{font-size:12px;padding:3px 8px;vertical-align:3px}'
  + '.odpn .dirs .on .ph{background:url(' + IMG + 'label_pc.webp) center/cover}'
  + '}'
  + '';

  function won(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function num(s){ var m = /([\d,]+)\s*원/.exec(s || ""); return m ? parseInt(m[1].replace(/,/g, ""), 10) : 0; }
  function read(){
    var d = { now:19800, was:26800, pct:26, until:"12월 31일까지", tiers:[], rate:"", cnt:"" };
    var px = document.querySelector(".odpx") || document.body;
    var t = (px.innerText || "").replace(/\s+/g, " ");
    var m = /(\d{1,2})%\s*([\d,]+)\s*원/.exec(t); if(m){ d.pct = +m[1]; d.now = +m[2].replace(/,/g, ""); }
    var w = px.querySelector("s, del"); if(w && num(w.textContent)) d.was = num(w.textContent);
    var u = /(\d{1,2}월\s*\d{1,2}일까지)/.exec(t); if(u) d.until = u[1];
    var r = /([0-5]\.\d{1,2})\s*리뷰\s*([\d,]+)개/.exec(t); if(r){ d.rate = r[1]; d.cnt = r[2]; }
    [].forEach.call(document.querySelectorAll(".odqa .odqa-t"), function(b, i){
      var tx = (b.innerText || "").replace(/\s+/g, " "); var p = num(tx); var e = /−?(\d{1,2})%/.exec(tx);
      d.tiers.push({ i:i, q:(i + 1) + "개", p:p, e:e ? +e[1] : (i === 0 ? d.pct : 0) });
    });
    if(!d.tiers.length) d.tiers = [{i:0,q:"1개",p:d.now,e:d.pct}];
    return d;
  }
  var ICON = {
    truck:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="'+NV+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17.5" cy="17.5" r="1.6"/></svg>',
    cpn:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="'+NV+'" stroke-width="1.8" stroke-linejoin="round"><path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3z" transform="translate(0 2)"/><path d="M14 6v12" stroke-dasharray="2 2.4"/></svg>',
    sh:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="'+NV+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>'
  };
  function dirIcon(k){
    /* 12/22 D안: 표면선(sf)·방향선(dr)을 나눠 방향대로 한 번 그려지게, IN은 물결(rp)이 반복 */
    var s = 'stroke="'+NV+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"', L = ' pathLength="1"';
    var sf = function(y){ return '<path class="sf" d="M10 '+y+'h44" '+s+L+'/>'; };
    var g = {
      IN: sf(36)+'<g class="mv"><path class="dr" d="M32 18v36M26 48l6 6 6-6" '+s+L+'/></g><ellipse class="rp rp1" cx="32" cy="36" rx="9" ry="2.6"/><ellipse class="rp rp2" cx="32" cy="36" rx="9" ry="2.6"/>',
      OUT: sf(36)+'<g class="mv"><path class="dr" d="M32 54V20M26 26l6-6 6 6" '+s+L+'/></g>',
      ON: sf(40)+'<g class="mv"><path class="dr" d="M16 31h32" stroke="'+NV+'" stroke-width="5" stroke-linecap="round" fill="none"'+L+'/></g>',
      OFF: sf(44)+'<g class="mv"><path class="dsh" d="M16 26h32" '+s+' stroke-dasharray="5 5"/></g>',
      UP:'<g class="mv"><path class="dr" d="M10 42c10 0 14-14 22-14s12 14 22 14" '+s+L+'/></g>',
      DOWN:'<g class="mv"><path class="dr" d="M10 26c10 0 14 14 22 14s12-14 22-14" '+s+L+'/></g>'
    }[k];
    return '<svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true" class="ic ic-'+k+'">' + g + '</svg>';
  }
  /* 연말 할인 마지막 날 띠배너: 2026-12-31 하루만 보이고 2027-01-01 0시(한국)에 자동으로 사라짐. 가격은 구매칸의 1개 가격을 그대로 읽음 */
  var LD0 = Date.UTC(2026,11,30,15,0,0), LD1 = Date.UTC(2026,11,31,15,0,0);
  function lastDay(d){
    var n = Date.now(); if(n < LD0 || n >= LD1) return "";
    var t = (d.tiers && d.tiers[0]) || { p:d.now, e:d.pct }, c = function(x){ return "color:" + x + ";-webkit-text-fill-color:" + x + ";"; };
    if(!lastDay.t) lastDay.t = setTimeout(function(){ [].forEach.call(document.querySelectorAll(".odld"), function(e){ e.parentNode.removeChild(e); }); }, LD1 - n);
    return '<div class="odld" style="display:flex;align-items:center;gap:12px;margin:0 0 14px;padding:19px 16px 19px 18px;border:1px solid #D6E3EF;border-radius:18px;background:#EEF4FA;letter-spacing:-.03em">'
    + '<div style="flex:1 1 auto;min-width:0"><strong style="display:block;font-size:18px;line-height:24px;font-weight:800;' + c("#1B3A5C") + '">연말 할인 오늘까지</strong>'
    + '<span style="display:block;margin-top:2px;font-size:13px;line-height:19px;' + c("#3E5166") + '">' + (t && t.p && t.e ? '<b style="font-weight:800;' + c("#D93A3A") + '">' + t.e + '%</b> ' + won(t.p) + '원 · ' : '') + '밤 11시 59분 종료</span></div>'
    + '<div style="flex:0 0 auto;padding:9px 15px;border-radius:13px;background:#1B3A5C;text-align:center;font-size:11px;line-height:15px;font-weight:500;white-space:nowrap;' + c("#FFFFFF") + '">오늘 마감<b style="display:block;margin-top:1px;font-size:18px;line-height:22px;font-weight:800;letter-spacing:.01em;' + c("#FFFFFF") + '">12.31</b></div></div>';
  }
  function html(d){
    var tiers = d.tiers.slice(0, 3).map(function(x, i){
      var last = i === Math.min(d.tiers.length, 3) - 1 && d.tiers.length > 1;
      var unit = i === 0 ? won(x.p) + "원" : "개당 " + won(x.p) + "원";
      return '<button type="button" data-t="' + x.i + '" class="' + (last ? "best" : "") + '">' + (last ? "<i>BEST</i>" : "") + '<span class="q">' + x.q + ' 구매</span><span class="p">' + (x.e ? x.e + "%" : "") + '</span><span class="e">' + unit + '</span></button>';
    }).join("");
    var D = [["IN","채우는 방향","세안 직후 당김, 속건조 고민"],["OUT","비우는 방향","각질이 쌓여 결이 거친 고민"],["ON","덮어 지키는 방향","쉽게 예민해지는 피부 고민"],["OFF","걷어내는 방향","메이크업·노폐물이 남는 고민"],["UP","끌어올리는 방향","탄력이 아쉬운 고민"],["DOWN","가라앉히는 방향","열감이 오르는 고민"]];
    var dirs = D.map(function(x, i){
      if(i === 0) return '<div class="on rv d1"><div>' + dirIcon(x[0]) + '</div><div><b>[' + x[0] + ']<i>NOW</i></b><strong>' + x[1] + '</strong><span>' + x[2] + '</span></div><div class="ph"></div></div>';
      return '<div class="rv d' + (i + 1) + '"><div>' + dirIcon(x[0]) + '</div><div><b>[' + x[0] + ']</b><strong>' + x[1] + '</strong><span>' + x[2] + '</span></div><em>COMING SOON</em></div>';
    }).join("");
    return lastDay(d)
    + '<div class="ben rv"><div class="ben-h">ONDIREV OFFICIAL<span>공식몰 혜택</span></div><div class="ben-g">'
    +   '<div><i>' + ICON.truck + '</i><b>2개부터<br>무료배송</b><small>2개 이상 구매 시</small></div>'
    +   '<div><i>' + ICON.cpn + '</i><b>2,000원<br>할인쿠폰</b><small>카카오 채널 추가</small></div>'
    +   '<div><i>' + ICON.sh + '</i><b>공식몰<br>정품</b><small class="odbn-t" data-t="적립금 지급" aria-label="적립금 지급"></small></div>'
    + '</div></div>'
    /* 연말 프로모션 카드는 12/20 대표 요청으로 뺌 */
    + (d.rate ? '<div class="rate rv d2" data-go="review"><div class="sc"><small>리뷰 평점</small><b>' + d.rate + '</b><div class="st">★★★★★</div></div><div class="tx">리뷰 <b>' + d.cnt + '개</b>의 평균 평점이에요.<br><u>리뷰 보러 가기 ›</u></div></div>' : '')
    + '<div class="brand rv"><div class="lg">ONDIREV</div><h2>피부 하루를, 방향으로.</h2><p>Focus on the Right Direction</p></div>'
    + '<div class="dirs">' + dirs + '</div>'
    + '<div class="hero rv' + (window.__odpnHL ? ' ld' : '') + '"><div class="tx"><div class="eb">[IN] RIPPLE ECTOINE SERUM</div><h2>세안 직후 당김<br><span>방향부터</span></h2>'
    +   '<p><b class="s">속건조</b> 고민엔, 채우는 <b>방향 [IN]</b><br>세안 직후 빠져나가기 쉬운 수분을 안으로</p></div>'
    +   '<div class="ph" role="img" aria-label="온디레브 IN 리플 엑토인 세럼 50ml"><div class="badge"><small>ECTOIN</small><b>10,000</b><em>ppm</em></div>'
    +     '<div class="tag t1"><small>DIRECTION</small>채우는 방향 [IN]</div><div class="tag t2"><small>TEXTURE</small>50ml 워터 세럼</div>'
    +     '<div class="ft"><span>SKIN SURFACE</span><span>DIRECTION · IN</span></div></div></div>';
  }
  function countUp(el){
    var to = +el.getAttribute("data-cnt"), from = Math.round(to * 1.35), t0 = 0;
    if(!to) return;
    function f(ts){ if(!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 900), e = 1 - Math.pow(1 - k, 3); el.textContent = won(Math.round((from + (to - from) * e) / 100) * 100); if(k < 1) requestAnimationFrame(f); else el.textContent = won(to); }
    requestAnimationFrame(f);
  }
  var tries = 0;
  function ready(){ return document.querySelectorAll(".odqa .odqa-t").length > 1 && /\d%\s*[\d,]+\s*원/.test(((document.querySelector(".odpx") || {}).innerText || "").replace(/\s+/g, " ")); }
  function refresh(box){ if(box.querySelector(".dirs .rv.in")) box.classList.add("odd-done"); var seen = [].map.call(box.querySelectorAll(".rv"), function(x){ return x.classList.contains("in"); }); box.innerHTML = html(read()); [].forEach.call(box.querySelectorAll(".rv"), function(x, i){ if(seen[i]) x.classList.add("in"); else if(box.__io) box.__io.observe(x); }); if(box.__ph) box.__ph(); }
  function mount(){
    var anchor = document.querySelector("#pdp-d > .o3in"); if(!anchor) return false;
    /* 가격·수량 칸이 아직 안 그려졌으면 최대 6초까지 기다렸다가 읽는다 (먼저 그리면 1개 가격만 보임) */
    if(document.querySelector(".odpn")) return true;
    var st = document.createElement("style"); st.id = "odpn-css"; st.textContent = css; document.head.appendChild(st);
    var box = document.createElement("section"); box.className = "odpn"; box.setAttribute("aria-label", "공식몰 혜택과 IN 세럼 소개");
    box.innerHTML = html(read()); anchor.parentNode.insertBefore(box, anchor);
    try{ document.documentElement.classList.remove("odpn-wait"); }catch(e){}
    /* 가격·수량 칸이 나중에 그려지면 그 값으로 한 번 다시 그림 (먼저 보여주고 값만 맞춤) */
    if(!ready()){ var k = 0, iv2 = setInterval(function(){ if(ready() || ++k > 120){ clearInterval(iv2); if(ready()) refresh(box); } }, 100); }
    box.addEventListener("click", function(e){
      var b = e.target.closest("[data-t]"); if(b){ var tabs = document.querySelectorAll(".odqa .odqa-t"), t = tabs[+b.getAttribute("data-t")]; if(t){ t.click(); var buy = document.querySelector(".odqa") ; if(buy) buy.scrollIntoView({ behavior:"smooth", block:"center" }); } return; }
      if(e.target.closest("[data-go=review]")){ var rv = document.getElementById("first_review") || document.querySelector("#prod_detail_review"); if(rv) rv.scrollIntoView({ behavior:"smooth", block:"start" }); }
    });
    var els = box.querySelectorAll(".rv");
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function(es){ es.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add("in"); var c = x.target.querySelector("[data-cnt]"); if(c && !c.__d){ c.__d = 1; countUp(c); } io.unobserve(x.target); } }); }, { rootMargin:"0px 0px -12% 0px" }) : null;
    [].forEach.call(els, function(el){ if(io) io.observe(el); else el.classList.add("in"); });
    box.__io = io;
    /* 사진 아래쪽 문구(배지·DIRECTION·TEXTURE)는 사진이 화면에 실제로 들어올 때 따로 나타나게 함 */
    box.__ph = function(){ var h = box.querySelector(".hero"), ph = h && h.querySelector(".ph"); if(!ph) return; if(box.__in2){ h.classList.add("in2"); return; }
      if(!("IntersectionObserver" in window)){ h.classList.add("in2"); return; }
      var o = new IntersectionObserver(function(es){ es.forEach(function(x){ if(x.isIntersecting){ box.__in2 = 1; h.classList.add("in2"); o.disconnect(); } }); }, { threshold:0.35 }); o.observe(ph); };
    box.__ph();
    return true;
  }
  /* 상세 내용은 스크롤해야 늦게 불러와지므로, 나타날 때까지 최대 10분 기다린다 */
  if(!mount()){
    /* 상세 내용이 들어오는 바로 그 순간(화면에 그리기 전)에 붙도록 DOM 변화를 지켜봄 + 예비로 주기 확인 */
    var mo = null, n = 0, iv;
    var done = function(){ if(mo) mo.disconnect(); clearInterval(iv); };
    try{ mo = new MutationObserver(function(){ if(document.querySelector("#pdp-d > .o3in") && mount()) done(); }); mo.observe(document.documentElement, { childList:true, subtree:true }); }catch(e){}
    iv = setInterval(function(){ if(mount()) done(); else if(++n > 3000) done(); }, 200);
  }
})();
