# 顶部导航溢出修复

> navfix 0.1.0 · HydroOJ 插件

新版自研插件：修顶部导航的溢出。菜单项一行放不下会折行，而主题给 `.nav` 写死了 45px 高 + `position: fixed`，折出来的第 2、3 行就直接压在正文上。根因是 ui-default 的 `navigation.page.js` 判断「是不是移动端/放不下」用的是 `$(document).width()`（不含滚动条），与 CSS 媒体查询（含滚动条）恒差 8~17px，夹缝里 JS 判定移动端（把菜单项全留在导航、隐藏「更多」、永不折叠）而 CSS 仍按桌面渲染。修法是把 `.nav` 在 ≥601px 改成 `sticky` + `height: auto`：折行就长高把正文顶下去，不折行仍是 45px（外观不变），并且依然吸顶。

## 演示视频

> [观看中文配音介绍视频](https://github.com/robinchen12/hydro-addon-navfix/releases/tag/video)（1280×720，约 1 分钟）

## 功能

- 修顶部导航的溢出
- 菜单项一行放不下会折行，而主题给 `.nav` 写死了 45px 高 + `position: fixed`，折出来的第 2、3 行就直接压在正文上
- 根因是 ui-default 的 `navigation.page.js` 判断「是不是移动端/放不下」用的是 `$(document).width()`（不含滚动条），与 CSS 媒体查询（含滚动条）恒差 8~17px，夹缝里 JS 判定移动端（把菜单项全留在导航、隐藏「更多」、永不折叠）而 CSS 仍按桌面渲染
- 修法是把 `.nav` 在 ≥601px 改成 `sticky` + `height: auto`：折行就长高把正文顶下去，不折行仍是 45px（外观不变），并且依然吸顶

## 路由

无独立页面（只注入一段全局 CSS，钩 `frontend/navfix.page.ts`）

## 安装

```bash
# 1. 放进 Hydro 的 addons 目录
git clone https://github.com/robinchen12/hydro-addon-navfix.git /root/.hydro/addons/navfix

# 2. 登记到 /root/.hydro/addon.json 的 addons 数组
#    形如 "/root/.hydro/addons/navfix"

# 3. 重启
pm2 restart hydrooj
```

## 配置

安装后在「控制面板 → 系统设置」中搜索 `navfix` 对应的配置项。部分插件需要先安装同站点的其他插件（如宠物/课程依赖硬币系统），请按「功能」一节说明准备。

## 兼容

- HydroOJ 5.x Community
- Node.js 18+

## License

MIT，详见 [LICENSE](./LICENSE)
