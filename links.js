// サイト全体のリンク。空文字 '' のあいだは「準備中」と表示されます。
// 公開したら URL を入れるだけで、全ページのボタンが切り替わります。
// 魔王のストア3つは、出し先が決まっていないためページから枠を外してあります（2026-12-27）。決まったら maou/ の「つづきについて」に枠を戻します。
window.AKARIE_LINKS = {
  demo: 'https://akarie-studio.github.io/maou/play/',  // 体験版（6ステージ）
  appstore: '',  // 魔王が起きるまで App Store
  gplay: '',     // 魔王が起きるまで Google Play
  steam: ''      // 魔王が起きるまで Steam
};
document.querySelectorAll('[data-link]').forEach(function (a) {
  var url = window.AKARIE_LINKS[a.dataset.link];
  // 英語のページからは、体験版を英語で開く
  if (url && a.dataset.link === 'demo' && document.documentElement.lang === 'en') url += '?lang=en';
  if (url) { a.href = url; a.textContent = a.dataset.label; a.classList.remove('soon'); }
});
