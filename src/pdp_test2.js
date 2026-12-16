/* 상세페이지 모바일 개선 (12/16 적용): 가격 구간(측정 결과 위로·회원가 카드·세트 혜택·안내 칸)은 모든 모바일 방문자에게 적용.
   리뷰 구간은 목록형(시안 5)으로 모든 모바일 방문자에게 적용(12/16). 예전 압축 테스트는 ?odtest=pdp2. ?odtest=0 이면 원래 화면. */
(function(){
  try{
    if(location.pathname.indexOf("shop_view") < 0 || !/[?&]idx=1(&|#|$)/.test(location.search)) return;
    var q = /[?&]odtest=([a-z0-9]+)/i.exec(location.search);
    try{ if(q) sessionStorage.setItem("od_t2", q[1] === "pdp2" ? "1" : "0"); }catch(e){}
    var on = q ? q[1] === "pdp2" : (function(){ try{ return sessionStorage.getItem("od_t2") === "1"; }catch(e){ return false; } })();
    var off = !!(q && q[1] === "0");
    if(window.innerWidth > 767) return;
    var R = document.documentElement;
    if(!off) R.classList.add("odp2");
    if(on) R.classList.add("odt2");
    if(!off && !on) R.classList.add("odrl");
    if(off && !on) return;
    var css = ''
      + '.odp2 .odt2-set{margin:10px 0 0;border:1.5px solid #4B86B4;border-radius:12px;background:#fff;padding:11px 12px 11px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px}'
      + '.odp2 .odt2-set .a{font-size:13px;font-weight:700;color:#1B3A5C;line-height:1.35}'
      + '.odp2 .odt2-set .a span{display:block;font-size:11px;font-weight:500;color:#5E7189;margin-top:2px}'
      + '.odp2 .odt2-set .go{flex:none;font-size:11.5px;font-weight:700;color:#fff;background:#1B3A5C;border:0;padding:8px 12px;border-radius:999px}'
      + '.odp2 .odt2-tr{display:flex;gap:6px;margin:10px 0 4px}'
      + '.odp2 .odt2-tr a,.odp2 .odt2-tr div{flex:1;background:#F4F7FB;border-radius:9px;padding:8px 4px;text-align:center;font-size:11px;font-weight:600;line-height:1.35;color:#1E2A3A;text-decoration:none}'
      + '.odp2 .odt2-tr small{display:block;font-size:9.5px;font-weight:400;color:#8A97A8}'
      + '.odp2 .odinf{height:0!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;opacity:0!important}'
      + '.odp2 .odt2-ev{margin:12px 0 0}'
      + '.odp2 .odt2-hide{display:none!important}'
      + 'html.odp2 body .odt2-z,html.odp2 body header.odpx-on .odts.odt2-z,html.odp2 body header.odpx-on .odn-pc.odt2-z{height:0!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;opacity:0!important}'
      + '.odp2 .odt2-pc{margin:12px 0 0;border:1px solid #D6E1EC;border-radius:16px;overflow:hidden;background:#F4F8FC}'
      + '.odp2 .odt2-pc .m{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 16px 12px}'
      + '.odp2 .odt2-pc .k{font-size:14px;font-weight:700;color:#1B3A5C;line-height:1.3}'
      + '.odp2 .odt2-pc .k small{display:block;font-size:11.5px;font-weight:500;color:#5E7189;margin-top:3px}'
      + '.odp2 .odt2-pc .pr{text-align:right;line-height:1.1}'
      + '.odp2 .odt2-pc .pr em{font-style:normal;font-size:16px;font-weight:800;color:#D93A3A;margin-right:6px}'
      + '.odp2 .odt2-pc .pr b{font-size:27px;font-weight:800;color:#1E2A3A;font-variant-numeric:tabular-nums}'
      + '.odp2 .odt2-pc .pr b small{font-size:15px;font-weight:700;margin-left:1px}'
      + '.odp2 .odt2-pc .pr s{display:block;font-size:12px;font-weight:500;color:#8A97A8;margin-top:4px}'
      + '.odp2 .odt2-pc .ft{padding:0 16px 14px}'
      + '.odp2 .odt2-pc .kk{display:flex;align-items:center;justify-content:center;gap:8px;height:48px;border-radius:12px;background:#FEE500;color:#191919!important;-webkit-text-fill-color:#191919;font-size:14.5px;font-weight:700;text-decoration:none}'
      + '.odp2 .odt2-pc .tm{display:flex;justify-content:space-between;align-items:center;padding:11px 16px;background:#fff;border-top:1px solid #E9EFF5;font-size:12px;font-weight:600;color:#5E7189}'
      + '.odp2 .odt2-pc .tm b{font-size:13px;font-weight:800;color:#1B3A5C;font-variant-numeric:tabular-nums}'
      + '.odt2 #first_review .odrs-rows,.odt2 #first_review .odrs-cta,.odt2 #first_review .odrs-en{display:none!important}'
      + '.odt2 #first_review .odrs{padding:0!important;margin:0 0 4px!important;border:0!important}'
      + '.odt2 #first_review .odrs-top{background:#F4F7FB;border-radius:12px;padding:14px 14px 12px!important;margin:0!important}'
      + '.odt2 .odt2-top98{font-size:12px;color:#5E7189;text-align:center;margin-top:4px}'
      + '.odt2 .odt2-top98 b{color:#1B3A5C}'
      + '.odt2 .odt2-chips{display:flex;gap:6px;align-items:center;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:12px 0 0;font-size:11.5px;font-weight:600;color:#5E7189;white-space:nowrap}'
      + '.odt2 .odt2-chips::-webkit-scrollbar{display:none}'
      + '.odt2 .odt2-chips button{flex:none}'
      + '.odt2 .odt2-chips button{border:1px solid #D6E1EC;background:#fff;border-radius:999px;padding:6px 11px;font-size:12px;color:#1E2A3A}'
      + '.odt2 .odt2-chips button.on{background:#1B3A5C;border-color:#1B3A5C;color:#fff}'
      + '.odt2 #first_review .odrf{display:none!important}'
      + '.odt2 .odt2-ph{margin:14px 0 4px}'
      + '.odt2 .odt2-ph .h{font-size:12.5px;font-weight:700;color:#1E2A3A}'
      + '.odt2 .odt2-ph .row{display:flex;gap:6px;margin-top:8px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}'
      + '.odt2 .odt2-ph .row::-webkit-scrollbar{display:none}'
      + '.odt2 .odt2-ph .row i{flex:none;width:76px;height:76px;border-radius:8px;background:#E9EFF5 center/cover no-repeat}'
      + '.odt2 #first_review ._review_body.odt2-cl{display:-webkit-box!important;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden!important;max-height:5.1em}'
      + '.odt2 #first_review ._review_body .dummy{display:none!important}'
      + '.odt2 .odt2-more{display:inline-block;margin-top:4px;font-size:12px;font-weight:600;color:#4B86B4;background:none;border:0;padding:0}'
      + '.odt2 #first_review .thumb_img_wrap{margin-top:10px!important}'
      + '.odt2 #first_review .thumb_img_wrap .thumb-wrap{width:56px!important;height:56px!important;margin-right:5px!important}'
      + '.odt2 #first_review .thumb_img_wrap .board_thumb{width:56px!important;height:56px!important;border-radius:6px!important;background-size:cover!important}'
      + '.odt2 #first_review .review_over_text_content{font-size:12px!important;line-height:56px!important}'
      + '.odt2 #first_review .paging-block{display:none!important}'
      + '.odt2.odt2-pg #first_review .paging-block{display:block!important}'
      + '.odt2 .odt2-all{display:block;width:100%;margin:16px 0 0;border:1px solid #1B3A5C;background:#fff;border-radius:999px;padding:12px;font-size:13px;font-weight:700;color:#1B3A5C}'
      + '.odt2 .odt2-wr{text-align:center;font-size:11px;color:#8A97A8;margin:10px 0 6px}'
      + '.odt2 .odt2-wr u{color:#5E7189}'
      + 'html.odrl #first_review .odrs{padding:0 0 14px!important;margin:0 0 4px!important;border:0!important;border-bottom:1px solid #EDF1F5!important;background:none!important;box-shadow:none!important}'
      + 'html.odrl #first_review .odrs-en,html.odrl #first_review .odrs-rows,html.odrl #first_review .odrs-note,html.odrl #first_review .odrs-cta{display:none!important}'
      + 'html.odrl #first_review .odrs-top{display:grid!important;grid-template-columns:auto 1fr auto;grid-template-rows:auto auto;column-gap:12px;row-gap:3px;align-items:center;text-align:left!important;padding:2px 0 0!important;margin:0!important;background:none!important}'
      + 'html.odrl #first_review .odrs-avg{grid-column:1;grid-row:1/3;margin:0!important;display:flex;align-items:baseline;justify-content:flex-start}'
      + 'html.odrl #first_review .odrs-avg strong{font-size:34px!important;line-height:1!important;letter-spacing:-1px}'
      + 'html.odrl #first_review .odrs-avg small{display:none!important}'
      + 'html.odrl #first_review .odrs-bigstars{grid-column:2;grid-row:1;margin:0!important;display:flex;justify-content:flex-start;gap:1px}'
      + 'html.odrl #first_review .odrs-bigstars svg{width:13px!important;height:13px!important;margin:0!important}'
      + 'html.odrl #first_review .odrs-cnt{grid-column:2;grid-row:2;margin:0!important;font-size:12px!important;color:#5E7189!important;text-align:left!important;white-space:nowrap}'
      + 'html.odrl #first_review .odrs-cnt b{color:#1B3A5C!important}'
      + 'html.odrl #first_review .odrl-w{grid-column:3;grid-row:1/3;border:1px solid #CFDCEA;background:#fff;border-radius:999px;padding:7px 11px;font-size:11px;font-weight:600;color:#4B86B4;white-space:nowrap}'
      + 'html.odrl #first_review ul.list_review_wrap>li:not(.odrl-op){position:relative;padding:14px 84px 14px 0!important;min-height:124px;cursor:pointer}'
      + 'html.odrl #first_review ul.list_review_wrap>li.odrl-np:not(.odrl-op){padding-right:0!important;min-height:0}'
      + 'html.odrl #first_review li:not(.odrl-op) .txt_wrap>.tw-flex{display:inline-flex!important;vertical-align:middle}'
      + 'html.odrl #first_review li:not(.odrl-op) .use_summary{display:inline-block!important;vertical-align:middle;margin:0 0 0 6px!important;font-size:11px!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .use_summary .review_tools{display:none!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .odrv-view{margin:6px 0 5px!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .odrv-view .it:not(.skin){display:none!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .odrv-view .it.skin>b,html.odrl #first_review li:not(.odrl-op) .odrv-view .it.skin::before{display:none!important}'
      + 'html.odrl #first_review ._review_top{margin-top:10px!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .odrv-view .sk i:nth-child(n+4){display:none!important}'
      + 'html.odrl #first_review ul.list_review_wrap>li:not(.odrl-op) ._review_body._review_body{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important;max-height:3.3em!important;height:auto!important;font-size:13px!important;line-height:1.62!important}'
      + 'html.odrl #first_review li:not(.odrl-op) ._review_body .dummy{display:none!important}'
      + 'html.odrl #first_review li:not(.odrl-op) [class*="_block_review_command"],html.odrl #first_review li:not(.odrl-op) .od-cmt-btn,html.odrl #first_review li:not(.odrl-op) .thumb_detail_img_wrap{display:none!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .thumb_img_wrap{position:absolute!important;right:0;top:14px;margin:0!important;display:block!important;width:72px;height:72px}'
      + 'html.odrl #first_review li:not(.odrl-op) .thumb_img_wrap .thumb-wrap{display:none!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .thumb_img_wrap .thumb-wrap:first-child{display:block!important;position:relative;width:72px!important;height:72px!important;margin:0!important;float:none!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .thumb_img_wrap .thumb-wrap:first-child .board_thumb{width:72px!important;height:72px!important;border-radius:10px!important;background-size:cover!important;background-position:center!important}'
      + 'html.odrl #first_review .odrl-n{display:none}'
      + 'html.odrl #first_review li:not(.odrl-op) .odrl-n{display:block;position:absolute;right:4px;bottom:4px;background:rgba(30,42,58,.72);color:#fff;font-size:10px;font-weight:600;line-height:1.4;border-radius:5px;padding:1px 5px;pointer-events:none}'
      + 'html.odrl #first_review .odrl-cl{display:none}'
      + 'html.odrl #first_review li.odrl-op .odrl-cl{display:block;margin:10px 0 0;border:0;background:none;padding:0;font-size:12px;font-weight:600;color:#4B86B4}'
      + 'html.odrl:not(.odrl-pg) #first_review ._review_wrap:not(.odrf-on)>nav.paging-block{display:none!important}'
      + 'html.odrl #first_review .odrl-all{display:flex;align-items:center;justify-content:center;width:100%;height:46px;margin:16px 0 4px;border:1.4px solid #1B3A5C;background:#fff;border-radius:12px;font-size:13.5px;font-weight:700;color:#1B3A5C}'
      + 'html.odrl.odrl-pg #first_review .odrl-all,html.odrl #first_review ._review_wrap.odrf-on .odrl-all{display:none}'
      + '.odt2 .odt2-badge{position:fixed;left:10px;top:64px;z-index:99999;background:#1E2A3A;color:#fff;font-size:10px;padding:5px 8px;border-radius:999px;opacity:.85;pointer-events:none}';
    var st = document.createElement("style"); st.id = "odt2-css"; st.textContent = css; (document.head || R).appendChild(st);
    function tmv(){ var v = document.querySelector(".odt2-tmv"), ts = document.querySelector("header.odpx-on .odts"); if(!v || !ts) return; var u = ts.querySelectorAll(".odts-u b"), t = u.length >= 4 ? u[0].textContent + "일 " + u[1].textContent + ":" + u[2].textContent + ":" + u[3].textContent : (ts.querySelector(".odts-c") || ts).textContent.replace(/\s+/g, " ").trim(); if(v.textContent !== t) v.textContent = t; }
    setInterval(tmv, 1000);
    function won(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
    function each(s, f){ [].forEach.call(document.querySelectorAll(s), f); }
    function findText(re, root){ var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT), n; while((n = w.nextNode())){ if(re.test(n.nodeValue) && n.parentElement && n.parentElement.offsetParent !== null) return n.parentElement; } return null; }
    function goTo(el){ if(!el) return; var y = el.getBoundingClientRect().top + window.pageYOffset - 90; window.scrollTo({ top: Math.max(0, y), behavior: "smooth" }); }
    function price(){
      var px = document.querySelector("header.odpx-on .odpx"); if(!px) return;
      var pc = px.querySelector(".odn-pc"), ts = px.querySelector(".odts");
      var strip = px.parentNode && px.parentNode.querySelector(":scope > .odpx-ev a.odm-strip");
      var cl = px.querySelector(".odt2-ev");
      if(pc && strip && pc.parentNode === px){
        var v = strip.closest(".odv2") || strip;
        if(!cl || cl.__src !== v){
          var nc = document.createElement("div"); nc.className = "odt2-ev"; nc.__src = v; nc.innerHTML = v.outerHTML;
          [].forEach.call(nc.querySelectorAll("[data-count]"), function(c){ var t = parseFloat(c.getAttribute("data-count")); if(isNaN(t)) return; var d = (c.getAttribute("data-count").split(".")[1] || "").length; c.textContent = (c.getAttribute("data-pre") || "") + (c.getAttribute("data-fmt") === "int" ? Math.round(t).toLocaleString("en-US") : t.toFixed(d)); });
          nc.addEventListener("click", function(e){ e.preventDefault(); strip.click(); });
          if(cl && cl.parentNode) cl.parentNode.replaceChild(nc, cl); cl = nc;
        }
        v.classList.add("odt2-hide");
      }
      var card = px.querySelector(".odt2-pc");
      if(pc){
        var off = pc.querySelector(".off"), pr = pc.querySelector(".p strong"), was = pc.querySelector(".p s"), cs = pc.querySelectorAll(".c span"), kk = pc.querySelector("a.k");
        var pct = off ? (off.getAttribute("data-p") || (off.textContent || "").replace(/\s*OFF/i, "")) : "", until = cs.length ? cs[cs.length - 1].textContent : "";
        var key = [pct, pr ? pr.textContent : "", was ? was.textContent : "", until, kk ? kk.getAttribute("href") + "|" + kk.textContent : ""].join("~");
        if(!card){ card = document.createElement("div"); card.className = "odt2-pc"; }
        if(card.__k !== key){
          card.__k = key;
          card.innerHTML = '<div class="m"><span class="k">카카오 회원가<small>연말 한정 · ' + until + '</small></span><span class="pr">' + (pct ? '<em>' + pct + '</em>' : '') + '<b>' + (pr ? pr.textContent : "") + '<small>원</small></b>' + (was ? '<s>' + was.textContent + '</s>' : '') + '</span></div>'
            + (kk ? '<div class="ft"><a class="kk" href="' + kk.getAttribute("href") + '">' + (kk.querySelector("svg") ? kk.querySelector("svg").outerHTML : "") + '<span>' + (kk.textContent || "").trim() + '</span></a></div>' : '')
            + '<div class="tm"><span>연말 타임세일 종료까지</span><b class="odt2-tmv"></b></div>';
          var ka = card.querySelector("a.kk"); if(ka) ka.addEventListener("click", function(e){ var o = document.querySelector("header.odpx-on .odn-pc a.k"); if(o){ e.preventDefault(); o.click(); } });
        }
        pc.classList.add("odt2-z"); if(ts) ts.classList.add("odt2-z");
        tmv();
      }
      if(!pc) return;
      var mb = document.querySelector(".od-mbuy"), t = mb ? (mb.textContent || "") : "";
      var m2 = /2\s*개[\s\S]{0,40}?개당\s*([\d,]+)\s*원/.exec(t), m3 = /3\s*개[\s\S]{0,40}?개당\s*([\d,]+)\s*원/.exec(t);
      var box = px.querySelector(".odt2-set");
      if(!box && m2){
        box = document.createElement("div"); box.className = "odt2-set";
        box.innerHTML = '<div class="a">2개 담으면 개당 ' + m2[1] + '원 · 무료배송' + (m3 ? '<span>3개는 개당 ' + m3[1] + '원</span>' : '') + '</div><button type="button" class="go">세트 보기 ↓</button>';
        box.querySelector(".go").addEventListener("click", function(){ goTo(document.querySelector(".od-mbuy")); });
      }
      var tr = px.querySelector(".odt2-tr");
      if(!tr){
        tr = document.createElement("div"); tr.className = "odt2-tr";
        var guest = typeof window.__odIsGuest === "function" ? window.__odIsGuest() : false;
        tr.innerHTML = '<div>무료배송<small>3만 원 이상</small></div><a href="#" data-k="ex">교환·반품<small>안내 보기 ›</small></a>';
        tr.addEventListener("click", function(e){ var a = e.target.closest("a"); if(!a) return; e.preventDefault();
          if(a.getAttribute("data-k") === "ex") goTo(findText(/배송\s*·\s*교환\s*·\s*반품|교환\s*\/?\s*반품/));
          else { var k = document.querySelector('.odn-pc a.k, a.k'); if(k) k.click(); else location.href = (window.__odLoginHref ? window.__odLoginHref() : "/login"); } });
      }
      if(pc && pc.parentNode === px){ var seq = [cl, card, box, tr].filter(function(x){ return !!x; }), ref = pc; for(var i = seq.length - 1; i >= 0; i--){ if(seq[i].nextElementSibling !== ref || seq[i].parentNode !== px) px.insertBefore(seq[i], ref); ref = seq[i]; } }
    }
    function reviews(){
      var fr = document.querySelector("#first_review"); if(!fr) return;
      var wrap = fr.querySelector("._review_wrap"); if(!wrap) return;
      var rs = wrap.querySelector(".odrs"), top = rs && rs.querySelector(".odrs-top");
      if(top && !top.querySelector(".odt2-top98")){
        var rows = rs.querySelectorAll(".odrs-row"), pc = rows[0] && rows[0].querySelector(".pc");
        var d = document.createElement("div"); d.className = "odt2-top98"; d.innerHTML = '매우 만족 <b>' + (pc ? pc.textContent : "") + '</b>'; top.appendChild(d);
      } else if(top){ var r0 = rs.querySelector(".odrs-row .pc"), b = top.querySelector(".odt2-top98 b"); if(r0 && b && b.textContent !== r0.textContent) b.textContent = r0.textContent; }
      var odrf = wrap.querySelector(".odrf"), chips = wrap.querySelector(".odt2-chips");
      if(odrf && !chips){
        chips = document.createElement("div"); chips.className = "odt2-chips";
        var h = '내 피부 <button type="button" class="on" data-s="">전체</button>';
        [].forEach.call(odrf.querySelectorAll("[data-odrf-s]"), function(bt){ var v = bt.getAttribute("data-odrf-s"); h += '<button type="button" data-s="' + v + '">' + v + '</button>'; });
        chips.innerHTML = h;
        chips.addEventListener("click", function(e){ var bt = e.target.closest("button"); if(!bt) return; var v = bt.getAttribute("data-s");
          [].forEach.call(chips.querySelectorAll("button"), function(x){ x.classList.toggle("on", x === bt); });
          [].forEach.call(odrf.querySelectorAll("[data-odrf-s]"), function(x){ var p = x.getAttribute("aria-pressed") === "true"; if((x.getAttribute("data-odrf-s") === v) !== p) x.click(); }); });
        var anchor = rs || odrf; anchor.parentNode.insertBefore(chips, anchor.nextSibling);
      }
      var list = wrap.querySelector("ul.odrf-list") || wrap.querySelector("ul.list_review_wrap");
      var ph = wrap.querySelector(".odt2-ph");
      var urls = [];
      if(list) [].forEach.call(list.querySelectorAll(".board_thumb"), function(t){ var m = /url\(["']?([^"')]+)["']?\)/.exec(t.style.background || t.style.backgroundImage || ""); if(m && urls.indexOf(m[1]) < 0) urls.push(m[1]); });
      if(list && urls.length && !ph){
        ph = document.createElement("div"); ph.className = "odt2-ph";
        ph.innerHTML = '<div class="h">포토 리뷰</div><div class="row">' + urls.slice(0, 9).map(function(u){ return '<i style="background-image:url(' + "'" + u + "'" + ')"></i>'; }).join("") + '</div>';
        ph.addEventListener("click", function(){ var a = findText(/포토\s*(리뷰|구매평)만\s*보기/, wrap); if(a) (a.closest("a") || a).click(); });
        (chips || rs).parentNode.insertBefore(ph, (chips || rs).nextSibling);
      }
      if(list) [].forEach.call(list.children, function(li){
        var body = li.querySelector("._review_body"); if(!body || body.getAttribute("data-odt2")) return;
        body.setAttribute("data-odt2", "1"); body.classList.add("odt2-cl");
        if(body.scrollHeight > body.clientHeight + 4){
          var mo = document.createElement("button"); mo.type = "button"; mo.className = "odt2-more"; mo.textContent = "더보기";
          mo.addEventListener("click", function(){ var c = body.classList.toggle("odt2-cl"); mo.textContent = c ? "더보기" : "접기"; });
          body.parentNode.insertBefore(mo, body.nextSibling);
        }
      });
      var pg = wrap.querySelector(".paging-block"), all = wrap.querySelector(".odt2-all");
      if(pg && !all){
        var cnt = "";
        all = document.createElement("button"); all.type = "button"; all.className = "odt2-all"; all.textContent = "리뷰 " + (cnt ? cnt + "개 " : "") + "전체 보기 ›";
        all.addEventListener("click", function(){ R.classList.add("odt2-pg"); all.style.display = "none"; goTo(list); });
        var wr = document.createElement("div"); wr.className = "odt2-wr"; wr.innerHTML = '사용해 보셨나요? <u>리뷰 쓰고 최대 1,000P 받기</u>';
        wr.addEventListener("click", function(){ var b = wrap.querySelector(".odrs-btn"); if(b) b.click(); });
        pg.parentNode.insertBefore(all, pg); pg.parentNode.insertBefore(wr, pg.nextSibling);
      }
      if(all){ var tb = /리뷰\s*\(?\s*(\d[\d,]*)/.exec((document.querySelector(".odtab") || document.body).textContent || ""), tx = "리뷰 " + (tb ? tb[1] + "개 " : "") + "전체 보기 ›"; if(all.textContent !== tx) all.textContent = tx; }
    }
    function list5(){
      var fr = document.querySelector("#first_review"); if(!fr) return;
      var wrap = fr.querySelector("._review_wrap"); if(!wrap) return;
      var rs = wrap.querySelector(".odrs"), top = rs && rs.querySelector(".odrs-top");
      if(top && !top.querySelector(".odrl-w")){
        var w = document.createElement("button"); w.type = "button"; w.className = "odrl-w"; w.textContent = "리뷰 쓰고 1,000P";
        w.addEventListener("click", function(e){ e.stopPropagation(); var b = rs.querySelector(".odrs-btn"); if(b) b.click(); });
        top.appendChild(w);
      }
      var cnt = rs && rs.querySelector(".odrs-cnt");
      if(cnt && !cnt.querySelector(".odrl-s")){
        var sx = document.createElement("span"); sx.className = "odrl-s"; cnt.appendChild(sx);
        var up = function(){ var r0 = rs.querySelector(".odrs-row .pc"), v = r0 ? (r0.textContent || "").trim() : "", h = v && v !== "0%" ? ' · 매우 만족 <b>' + v + '</b>' : ""; if(sx.__h !== h){ sx.__h = h; sx.innerHTML = h; } };
        up();
        try{ new MutationObserver(up).observe(rs.querySelector(".odrs-rows") || rs, { childList:true, characterData:true, subtree:true }); }catch(e){}
      }
      [].forEach.call(wrap.querySelectorAll("ul.list_review_wrap > li.list_review_inner"), function(li){
        var tw = li.querySelector(".thumb_img_wrap"), th = tw ? tw.querySelectorAll(".thumb-wrap") : [];
        var np = !th.length; if(li.classList.contains("odrl-np") !== np) li.classList.toggle("odrl-np", np);
        if(th.length && !th[0].querySelector(".odrl-n")){
          var ov = tw.querySelector(".review_over_text_content"), extra = ov ? parseInt((ov.textContent || "").replace(/[^\d]/g, ""), 10) || 0 : 0, tot = th.length + extra;
          if(tot > 1){ var n = document.createElement("span"); n.className = "odrl-n"; n.textContent = "+" + (tot - 1); th[0].appendChild(n); }
        }
        if(!li.querySelector(".odrl-cl")){
          var tx = li.querySelector(".txt_wrap") || li;
          var c = document.createElement("button"); c.type = "button"; c.className = "odrl-cl"; c.textContent = "접기 ▲"; tx.appendChild(c);
        }
      });
      if(!wrap.__odrl){
        wrap.__odrl = 1;
        wrap.addEventListener("click", function(e){
          var t = e.target; if(!t || !t.closest) return;
          var li = t.closest("ul.list_review_wrap > li.list_review_inner"); if(!li) return;
          if(t.closest(".odrl-cl")){ e.stopPropagation(); li.classList.remove("odrl-op"); var y = li.getBoundingClientRect().top; if(y < 60) window.scrollBy(0, y - 120); return; }
          if(li.classList.contains("odrl-op")) return;
          if(t.closest(".thumb_img_wrap, a, button, input, select, textarea")) return;
          li.classList.add("odrl-op");
        }, true);
      }
      var pg = wrap.querySelector(":scope > nav.paging-block"), all = wrap.querySelector(".odrl-all");
      if(pg && !all){
        all = document.createElement("button"); all.type = "button"; all.className = "odrl-all";
        all.addEventListener("click", function(){ R.classList.add("odrl-pg"); });
        pg.parentNode.insertBefore(all, pg);
      }
      if(all){ var tb = /리뷰\s*\(?\s*(\d[\d,]*)/.exec((document.querySelector(".odtab") || document.body).textContent || ""), txa = "리뷰 " + (tb ? tb[1] + "개 " : "") + "전체 보기 ›"; if(all.textContent !== txa) all.textContent = txa; }
    }
    var badge = document.createElement("div"); badge.className = "odt2-badge"; badge.textContent = "테스트 시안";
    function run(){ if(R.classList.contains("odp2")) try{ price(); }catch(e){} if(R.classList.contains("odrl")) try{ list5(); }catch(e){} if(!on) return; try{ reviews(); }catch(e){} if(!badge.parentNode && document.body) document.body.appendChild(badge); }
    var tm = 0; function kick(){ if(tm) return; tm = setTimeout(function(){ tm = 0; run(); }, 150); }
    if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
    try{ new MutationObserver(function(rs){ if(R.classList.contains("odp2")) try{ price(); }catch(e){} for(var i = 0; i < rs.length; i++){ var t = rs[i].target; if(t.nodeType !== 1 || !t.closest || !t.closest(".odt2-set,.odt2-tr,.odt2-chips,.odt2-ph,.odt2-all,.odt2-pc,.odts,.odrs-avg,.odrs-cnt,.odrs-top,.odrl-n,.odrl-cl,.odrl-all")){ kick(); return; } } }).observe(document.documentElement, { childList:true, subtree:true }); }catch(e){}
    var k = 0, iv = setInterval(function(){ run(); if(++k > 40) clearInterval(iv); }, 500);
  }catch(e){}
})();
