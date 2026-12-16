(function(){var R=document.documentElement;R.classList.add('odrl');var css=''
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
      + 'html.odrl #first_review ul.list_review_wrap>li:not(.odrl-op){position:relative;padding:14px 84px 14px 0!important;min-height:100px;cursor:pointer}'
      + 'html.odrl #first_review ul.list_review_wrap>li.odrl-np:not(.odrl-op){padding-right:0!important;min-height:0}'
      + 'html.odrl #first_review li:not(.odrl-op) .txt_wrap>.tw-flex{display:inline-flex!important;vertical-align:middle}'
      + 'html.odrl #first_review li:not(.odrl-op) .use_summary{display:inline-block!important;vertical-align:middle;margin:0 0 0 6px!important;font-size:11px!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .use_summary .review_tools{display:none!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .odrv-view{margin:6px 0 5px!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .odrv-view .it:not(.skin){display:none!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .odrv-view .it.skin>b,html.odrl #first_review li:not(.odrl-op) .odrv-view .it.skin::before{display:none!important}'
      + 'html.odrl #first_review ._review_top{margin-top:10px!important}'
      + 'html.odrl #first_review li:not(.odrl-op) .odrv-view .sk i:nth-child(n+4){display:none!important}'
      + 'html.odrl #first_review li:not(.odrl-op) ._review_body{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important;max-height:3.3em;font-size:13px!important;line-height:1.62!important}'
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
      + 'html.odrl:not(.odrl-pg) #first_review .paging-block{display:none!important}'
      + 'html.odrl #first_review .odrl-all{display:flex;align-items:center;justify-content:center;width:100%;height:46px;margin:16px 0 4px;border:1.4px solid #1B3A5C;background:#fff;border-radius:12px;font-size:13.5px;font-weight:700;color:#1B3A5C}'
      + 'html.odrl.odrl-pg #first_review .odrl-all{display:none}'
;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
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

list5();setInterval(list5,700);})();