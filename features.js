/* 書き順の機能は常にオン。ここでは、書き順の表示ライブラリを読みこみ、
   公開版では「書き順データをぜんぶ保存する」ボタンだけをかくす。 */
(function () {
  'use strict';
  window.KFeat = { stroke: true };
  var SHOW_SAVE_ALL = false;   /* 「書き順データをぜんぶ保存する」ボタンを出すか（公開版では隠す） */
  var root = document.documentElement;
  if (!SHOW_SAVE_ALL) root.classList.add('no-saveall');
  root.classList.add('stroke-on');
  /* 同期で読みこみ、あとのスクリプトより先に使えるようにする */
  document.write('<script src="https://cdn.jsdelivr.net/npm/hanzi-writer@3.5.0/dist/hanzi-writer.min.js"><\/script>');
})();
