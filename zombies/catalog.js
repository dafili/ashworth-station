/* zombies/catalog.js — 启动台「丧尸样式」目录（只读这一份：id / name / nameEn / blurb）
   index.html 在 module 脚本之前同步加载它（经典 script，不用 fetch/import）。
   样式本体按需从 zombies/<id>.js 拉取，注册到 window.__ZOMBIE_MODULES__。 */
window.__ZOMBIE_CATALOG__ = [
  {"id":"classic","name":"经典尸群","nameEn":"Classic horde","blurb":"默认低模尸群，沿用原版 Animated Zombie（Quaternius，CC-BY 3.0）。"}
];
