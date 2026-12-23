/* zombies/prisoner.js — 收容所囚犯尸群（Vinish Zombie Prisoner，CC-BY 4.0）
   开局选定后才由 index.html 动态注入（经典脚本，不用 fetch/import）。
   注册到 window.__ZOMBIE_MODULES__[id]：data 喂 preloadZombie / makeZombie。
   底模：vinish.dev "Zombie Prisoner"（CC BY 4.0）；Crawl 取自同作者 A4 动画库（CC BY 4.0）。 */
(function () {
  "use strict";
  var Z = (window.__ZOMBIE_MODULES__ = window.__ZOMBIE_MODULES__ || {});
  Z["prisoner"] = {
    id: "prisoner",
    version: 1,
    data: {
      id: "prisoner",
      model: "./zombies/prisoner/model.glb",
      targetH: 2.6,
      clips: { walker: "Walk", runner: "Run", crawler: "Crawl", brute: "Attack", conductor: "Scream" },
      author: "vinish.dev",
      license: "CC-BY-4.0",
      source: "https://vinish.dev/free-3d-models/zombies"
    }
  };
})();
