/* zombies/classic.js — 默认丧尸样式：Quaternius "Animated Zombie"（CC-BY 3.0）
   开局选定后才由 index.html 动态注入（经典脚本，不用 fetch/import）。
   注册到 window.__ZOMBIE_MODULES__[id]：data 喂 preloadZombie / makeZombie。
   clips = 敌人类型 → GLB 里的动画名（缺项引擎按 Walk/Run/Crawl 兜底）。 */
(function () {
  "use strict";
  var Z = (window.__ZOMBIE_MODULES__ = window.__ZOMBIE_MODULES__ || {});
  Z["classic"] = {
    id: "classic",
    version: 1,
    data: {
      id: "classic",
      model: "./vendor/zombie.glb",
      targetH: 2.6,
      clips: { walker: "Walk", runner: "Run", crawler: "Crawl", brute: "Walk", conductor: "Walk" },
      author: "Quaternius",
      license: "CC-BY 3.0",
      source: "https://quaternius.com/"
    }
  };
})();
