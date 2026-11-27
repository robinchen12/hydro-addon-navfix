/**
 * 顶部导航溢出修复（navfix）
 *
 * 现象：菜单项一行放不下时会折行，而主题给 `.nav` 写死了 `height: 2.8125rem`（45px）
 * 加 `.hasjs .nav { position: fixed }`，折出来的第 2、3 行就直接画在了正文上。
 *
 * 根因是「谁来判断放不下」这件事上，JS 和 CSS 用了两把不同的尺子：
 *
 *   · ui-default 的 `components/navigation/navigation.page.js` 里有 `handleNavbar()`，
 *     它本该在折行时把末尾的菜单项搬进「更多」下拉，判断依据是
 *     `$('#menu').children('div').height() > 70`；
 *     但它「是不是移动端布局」用的是 `$(document).width() <= 600`
 *     （`breakpoints.json` 的 `mobile: 600`）。
 *   · 而 CSS 媒体查询用的宽度是**含滚动条**的那一侧。
 *
 * jQuery 的 `$(document).width()` 取的是 `documentElement.clientWidth`，**不含滚动条**，
 * 所以窗口一宽一窄总差约 8~17px。落在中间时两边打架：
 * JS 判定「移动端」→ 把菜单项全留在导航里、隐藏「更多」、永不折叠；
 * CSS 判定「桌面」→ 仍然渲染横条。折行的横条 + 写死的 45px = 盖住正文。
 *
 * 本机复现（浏览器 603px 宽）：
 *   window.innerWidth = 603、documentElement.clientWidth = 595、$(document).width() = 595
 *   matchMedia('(max-width: 600px)') = false   ← CSS 认为还是桌面
 *   $('#menu') 的 clientHeight / scrollHeight = 45 / 135   ← 45px 的盒子装着 3 行内容
 *
 * 解法：不去动 ui-default 的代码，也不去猜它那套「更多」折叠，
 * 只把导航在 ≥601px 时改成 `position: sticky` + `height: auto`：
 *   · 折行时它回到文档流按内容长高，正文被自然顶下去，不再重叠；
 *   · 不折行时（宽窗口）高度仍是 45px，外观与改前完全一致；
 *   · sticky 保证它依旧吸顶，滚动时不会消失。
 * 这样无论 JS 那把尺子怎么量，视觉上都不会再压住正文。
 *
 * ≤600px 走主题自带的抽屉式导航（`.nav.slideout-menu` + `.header--mobile`），一概不碰。
 *
 * 代码为什么在 frontend/ 而不是这里：要在浏览器里注入样式，
 * 由 ui-default 的 builder 把 `frontend/*.page.[jt]sx?` 打进 entry.js（见 README、第 53 节第四节）。
 * index.ts 只是让 addon 能被加载，留一条日志。
 */
import { Logger } from 'hydrooj';

const logger = new Logger('navfix');

export async function apply() {
    logger.info('navfix addon initialized');
}
