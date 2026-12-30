// 公式ページと体験版を開いた数、始めた数、クリアしたステージを Google アナリティクスで数える。
// ID が空のとき、本物のページでないとき、日本の時間帯でない端末、「数えない」を選んだ端末では、何も読みこまず何も送らない。
(function () {
  var ID = 'G-G4NCTE2KCS';  // 測定 ID（G-…）
  // 体験版が呼ぶ window.maouCount(名前, 値)。数えないときは何もしない。先に呼ばれた分は q にたまっている
  var early = (window.maouCount && window.maouCount.q) || [];
  window.maouCount = function () {};
  try {
    var off = (location.search.match(/[?&]count=(on|off)\b/) || [])[1];
    if (off === 'off') localStorage.setItem('akarie-nocount', '1');
    if (off === 'on') localStorage.removeItem('akarie-nocount');
    if (window.top !== window) return;
    var note = function () { return document.getElementById('splash'); };
    // 題名の画面に、何を送るかの説明へのリンクを出す（電気通信事業法の外部送信の決まり）
    if (note()) {
      var a = document.createElement('a'), label = function () {
        var en = document.documentElement.lang === 'en';
        a.textContent = en ? 'About analytics' : 'アクセス解析について';
        a.href = '/maou/privacy/' + (en ? 'en.html' : '') + '#web';
        // 言葉のボタンは縦長の画面で右上、横長で左上に出る。重ならないよう反対側に置く
        var left = [].some.call(document.querySelectorAll('button'), function (x) {
          var r = x.getBoundingClientRect();
          return /^\s*(English|日本語)\s*$/.test(x.textContent) && r.width && r.left < innerWidth / 2;
        }), gap = function (s) { return 'calc(8px + env(safe-area-inset-' + s + ',0px))'; };
        a.style.left = left ? 'auto' : gap('left'); a.style.right = left ? gap('right') : 'auto';
      };
      a.target = '_blank'; a.rel = 'noopener'; a.id = 'ga-note';
      a.style.cssText = 'position:fixed;z-index:10;top:calc(10px + env(safe-area-inset-top,0px));min-height:44px;display:flex;align-items:center;padding:0 8px;font-size:13px;color:#fff;text-decoration:underline;text-underline-offset:3px';
      ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click', 'keydown'].forEach(function (t) {
        a.addEventListener(t, function (e) { e.stopPropagation(); });
      });
      label(); document.body.appendChild(a);
      var h = setInterval(function () {
        var sp = note();
        if (!sp || sp.classList.contains('out')) { clearInterval(h); a.remove(); } else label();
      }, 200);
    }
    // 日本の時間帯の端末だけで数える（海外の同意の決まりにかからないように）
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (!ID || location.hostname !== 'akarie-studio.github.io' ||
      localStorage.getItem('akarie-nocount') || !/^(Asia\/Tokyo|Japan)$/.test(tz)) return;

    window.dataLayer = window.dataLayer || [];
    var gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);

    if (!/^\/maou\/play\//.test(location.pathname)) return;  // ここから下は体験版だけ
    if (document.referrer.indexOf(location.origin + '/') === 0 && document.referrer.indexOf('/maou/play/') < 0) gtag('event', 'from_site');

    // 一覧にない名前と値は捨てる
    var NAMES = 'tutorial_begin tutorial_complete tutorial_skip stage_start stage_end stage_quit daily_start daily_end revive_offer revive upgrade share_tap'.split(' ');
    var NUM = ['stage', 'won', 'tries', 'pct', 'left', 'level'], STR = ['place', 'kind'];
    window.maouCount = function (name, v) {
      try {
        if (NAMES.indexOf(name) < 0) return;
        var p = {};
        NUM.forEach(function (k) { if (v && (typeof v[k] === 'number' || typeof v[k] === 'boolean') && isFinite(v[k])) p[k] = +v[k]; });
        STR.forEach(function (k) { if (v && typeof v[k] === 'string' && /^[\w-]{1,20}$/.test(v[k])) p[k] = v[k]; });
        gtag('event', name, p);
      } catch (e) {}
    };
    early.forEach(function (a) { window.maouCount(a[0], a[1]); });

    // ゲームの中には触らず、題名の画面が消えたことと、端末の記録のステージ数だけを見る
    var opened = function () {
      try { return +((localStorage.getItem('maou-okiru-1') || '').match(/"open":(\d+)/) || [])[1] || 0; } catch (e) { return 0; }
    };
    var started = false, last = opened();
    setInterval(function () {
      if (!started) {
        var sp = document.getElementById('splash');
        if (!sp || sp.classList.contains('out')) { started = true; gtag('event', 'play_start'); }
      }
      var now = opened();
      while (last < now && last < 6) { last++; gtag('event', 'stage_' + last + '_clear'); }
      last = now;
    }, 1000);
  } catch (e) {}
})();
