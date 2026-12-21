/* zombies/ash-crawler.js — 地铁安保尸群（metro security horde）
   开局选定后才由 index.html 动态注入（经典脚本，不用 fetch/import）。
   注册到 window.__ZOMBIE_MODULES__[id]：data 喂 preloadZombie / makeZombie。
   clips = 敌人类型 → GLB 里的动画名（缺项引擎按 Walk/Run/Crawl 兜底）。
   模型以 CC-BY 3.0 的 Quaternius "Animated Zombie" 骨架为底，躯干/服装/动画全部重做。 */
(function () {
  "use strict";
  var Z = (window.__ZOMBIE_MODULES__ = window.__ZOMBIE_MODULES__ || {});
  Z["ash-crawler"] = {
    id: "ash-crawler",
    version: 1,
    data: {
      id: "ash-crawler",
      model: "./zombies/ash-crawler/model.glb",
      targetH: 2.6,
      clips: { walker: "Walk", runner: "Run", crawler: "Crawl", brute: "Bite", conductor: "Walk" },
      author: "nuwax (skeleton: Quaternius)",
      license: "CC-BY 3.0",
      source: "https://quaternius.com/"
    }
  };
})();
