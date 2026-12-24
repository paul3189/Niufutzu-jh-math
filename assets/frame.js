/* 觀念整理卡線上頁（2026-12-24 新版；國中、高中共用同一份，兩邊內容要一致）
 * 資料：data/ncard-<id>.js（產生器寫好的版面，不要手改）。網址：frame.html＝目錄；?id=<卡>&v=std 標準版、&v=blank 填空版（沒寫 v＝填空版，和舊頁相同；# 開頭的舊寫法也認得）。
 * 線上只看、下載 PDF、列印，不作答。 */
(function () {
  var A = document.getElementById('frApp'), L = (window.NCARDS || []).slice().sort(function (a, b) { return a.no - b.no; });
  function par(n) { return new URLSearchParams(location.search).get(n) || new URLSearchParams(location.hash.replace(/^#/, '')).get(n); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function math(el) { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '$', right: '$', display: false }], throwOnError: false }); }
  function nn(c) { return (c.no < 10 ? '0' : '') + c.no; }
  function pdf(c, v) { return 'assets/frame-pdf/' + nn(c) + '-' + c.id + '-' + v + '.pdf?v=' + (window.NCARD_VER || ''); }
  function url(c, v) { return 'frame.html?id=' + encodeURIComponent(c.id) + '&v=' + v; }
  function sty(c) { return c.sty === '丙' ? 'bing' : 'yi'; }
  function index() {
    A.innerHTML = '<div class="nf"><div class="nf-head"><div><h1><span>觀念整理卡</span></h1><p>一個主題一張。先寫填空版，再打開標準版對答案。</p></div><img src="assets/mascot/web/cow_teach.png" alt="牛夫子"></div><div class="nf-list">' +
      L.map(function (c) {
        return '<div class="nf-it ' + sty(c) + '"><a href="' + url(c, 'std') + '" tabindex="-1" aria-hidden="true"><img loading="lazy" src="assets/frame-thumb/' + nn(c) + '-' + esc(c.id) + '.png" alt=""></a><b>' + nn(c) + '　' + esc(c.n) + '</b><small>' + esc(c.grade) + '・' + (c.pages > 1 ? '正反兩面' : '一面') + '</small>' +
          '<span class="nf-two"><a class="nf-b on" href="' + url(c, 'blank') + '">填空版</a><a class="nf-b" href="' + url(c, 'std') + '">標準版</a></span></div>';
      }).join('') + '</div></div>';
  }
  function tool(k) {
    var p = k.split('/'), n = p.slice(2).join('/');
    return '<a href="branch.html#d=' + encodeURIComponent(p[0]) + '&t=' + encodeURIComponent(p[1]) + '&x=' + encodeURIComponent(n) + '">' + esc(n) + '</a>';
  }
  function card(c) {
    var v = par('v') === 'std' ? 'std' : 'blank', o = v === 'std' ? 'blank' : 'std', b = sty(c);
    document.title = c.n + '｜觀念整理卡';
    A.innerHTML = '<div class="nf-bar"><a class="bk" href="frame.html">← 全部整理卡</a><span class="sp"></span>' +
      '<a class="nf-b ' + b + (v === 'blank' ? ' on" aria-current="page' : '') + '" href="' + url(c, 'blank') + '">填空版</a><a class="nf-b ' + b + (v === 'std' ? ' on" aria-current="page' : '') + '" href="' + url(c, 'std') + '">標準版</a>' +
      '<a class="nf-b ' + b + '" href="' + pdf(c, v) + '" download="' + esc('觀念整理卡_' + c.n + (v === 'std' ? '_標準版' : '_填空版')) + '.pdf">下載 PDF</a><button type="button" class="nf-b ' + b + '" id="nfPrint">列印</button></div>' +
      '<div class="nf-pages">' + c[v].join('') + '</div>' +
      (v === 'std' && c.tools && c.tools.length ? '<div class="nf-tools">想看詳細說明：' + c.tools.map(tool).join('') + '</div>' : '');
    document.getElementById('nfPrint').onclick = function () { window.print(); };
    math(A.querySelector('.nf-pages'));
  }
  // frame.html#05 這種寫法（# 後面是卡號，講義的整理卡連結在用）開那一張卡
  function go() { var id = par('id'), m = /^#0*(\d+)$/.exec(location.hash), c = L.filter(function (x) { return id ? x.id === id : !!m && x.no === +m[1]; })[0]; if (c) card(c); else index(); A.setAttribute('data-ready', '1'); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('hashchange', go);
})();
