/* zombies/catalog.js — 启动台「丧尸样式」目录（只读这一份：id / name / nameEn / blurb）
   index.html 在 module 脚本之前同步加载它（经典 script，不用 fetch/import）。
   样式本体按需从 zombies/<id>.js 拉取，注册到 window.__ZOMBIE_MODULES__。 */
window.__ZOMBIE_CATALOG__ = [
  {"id":"classic","name":"经典尸群","nameEn":"Classic horde","blurb":"默认低模尸群，沿用原版 Animated Zombie（Quaternius，CC-BY 3.0）。"},
  {"id":"ash-crawler","name":"地铁安保尸群","nameEn":"Metro security horde","blurb":"荧光背心、藏蓝制服、红色警帽的地铁安保尸群；趴地爬行也穿着这身。"},
  {"id":"trench-undead","name":"战壕尸兵","nameEn":"Trench undead","blurb":"穿烂军装、戴钢盔的原创战壕尸兵：泛黄发光眼、前伸双臂蹒跚、胸口撕裂露骨。"},
  {"id":"patient","name":"病区护士尸群","nameEn":"Ward nurse horde","blurb":"血污蓝绿护士服的女尸群，蹒跚、奔扑、趴地爬行齐备；CC BY 4.0（vinish.dev）。"},
  {"id":"prisoner","name":"收容所囚犯尸群","nameEn":"Detention prisoner horde","blurb":"橙色破囚服、胸口撕裂的男尸群，蹒跚、奔扑、趴地爬行齐备；CC BY 4.0（vinish.dev）。"}
];
