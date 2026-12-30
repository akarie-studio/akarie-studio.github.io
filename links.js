// サイト全体のリンク。空文字 '' のあいだは「準備中」と表示されます。
// 公開したら URL を入れるだけで、全ページのボタンが切り替わります。
// 魔王の App Store と Google Play のボタンは、ここではなく maou/ とトップの HTML に直接書いてあります。
window.AKARIE_LINKS = {
  demo: 'https://akarie-studio.github.io/maou/play/',  // 体験版（6ステージ）
  steam: ''      // 魔王が起きるまで Steam
};
document.querySelectorAll('[data-link]').forEach(function (a) {
  var url = window.AKARIE_LINKS[a.dataset.link];
  if (url && a.dataset.link === 'demo') url += '?lang=' + document.documentElement.lang;  // 開いたページと同じ言葉で始める
  if (url) { a.href = url; a.textContent = a.dataset.label; a.classList.remove('soon'); }
});
