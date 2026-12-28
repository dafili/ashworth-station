/* maps/catalog.js — 选图屏目录（只读这一份：id / name / size / blurb）
   index.html 在 module 脚本之前同步加载它（经典 script，不用 fetch/import）。
   地图本体（data + build）按需从 maps/<id>.js 拉取，注册到 window.__MAP_MODULES__。 */
window.__MAP_CATALOG__ = [
  {"id":"ashworth-station","name":"Ashworth Station","size":"28 × 83 m","blurb":"封闭站台：两轨床夹站台，柱阵切视线，两端漏斗收成 6 米口，纵深拉满的地铁巷战。"},
  {"id":"shipment","name":"Shipment","size":"46 × 46 m","blurb":"集装箱货场：钢柜纵横切出十字通道，箱体与油桶当掩体，四面来怪，别被逼进死角。"},
  {"id":"backyard","name":"Backyard","size":"32 × 35 m","blurb":"联排后院：三面木栅栏只留三门，烧烤架与野餐桌当掩体，房后墙是唯一的靠山——黄昏里的贴身围猎。"},
  {"id":"supermarket","name":"Supermarket","size":"32 × 28 m","blurb":"北环超市：七排货架切出迷宫，收银台与购物车挡路，冷柜蓝光里从仓库卷带门压上来——夜班清场。"},
  {"id":"rooftop","name":"Rooftop","size":"30 × 26 m","blurb":"站前天台：空调机组阵切视线，水箱与机房是仅有的靠山，三面女儿墙外就是夜色里的城市——天台守夜战。"},
  {"id":"gas-station","name":"Gas Station","size":"36 × 30 m","blurb":"雨夜加油站：加油棚四柱与两台加油机是中心掩体，东侧便利店、西后角卧罐区、两台废车与油桶堆切出外圈，湿沥青反着棚灯——雨里守棚战。"},
  {"id":"clinic","name":"Ashworth Clinic","size":"34 × 34 m","blurb":"废弃诊所：左侧车道停着救护车，暖黄壁灯的小房间、积水反光的主走廊、圆无影灯手术室和整面文件柜的病房围着一口黑洞楼梯井——冷绿雾里抢灯守点。"},
  {"id":"frozen-warehouse","name":"Frozen Warehouse","size":"42 × 36 m","blurb":"冰封物流仓库：高位货架排成十字主通道，托盘垛与冷柜岛当掩体，顶部冷白灯架照出冰面反光——三面来怪的寒夜清场。"},
  {"id":"unfinished","name":"Ashworth Unfinished","size":"36 × 34 m","blurb":"废弃烂尾楼：裸露立柱、脚手架与积水楼板围着电梯井黑洞，冷光里有临时工棚和未完工的钢筋丛林。"}
];
