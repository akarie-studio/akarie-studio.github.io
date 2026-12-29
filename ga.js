// 体験版を開いた数、始めた数、クリアしたステージを Google アナリティクスで数える。
// ID が空のとき、本物のページでないとき、ヨーロッパの時間帯の端末、「数えない」を選んだ端末では、何も読みこまず何も送らない。
(function () {
  var ID = 'G-G4NCTE2KCS';  // 測定 ID（G-…）
  try {
    var off = (location.search.match(/[?&]count=(on|off)\b/) || [])[1];
    if (off === 'off') localStorage.setItem('akarie-nocount', '1');
    if (off === 'on') localStorage.removeItem('akarie-nocount');
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (!ID || location.hostname !== 'akarie-studio.github.io' || window.top !== window ||
      localStorage.getItem('akarie-nocount') ||
      /^(Europe|Arctic)\/|^Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik)|^Asia\/(Nicosia|Famagusta)/.test(tz)) return;

    window.dataLayer = window.dataLayer || [];
    var gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);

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
