/**
 * 顶部导航溢出修复 —— 浏览器侧实现（诊断过程见 ../README.md）
 *
 * 主题给 `.nav` 写死了 `height: 2.8125rem`（45px）+ `.hasjs .nav { position: fixed }`，
 * 所以只要菜单项折行，折出来的第 2、3 行就会画在正文上面。
 * 这里在 ≥601px 时把导航改成 sticky + 高度自适应：折行时它回到文档流按内容长高，
 * 正文被自然顶下去；不折行时（宽窗口）高度仍是 45px，外观与原来完全一致。
 *
 * ≤600px 走主题自带的抽屉式导航，一概不碰。
 *
 * 为什么在模块体里就执行：entry.js 是 <body> 里的第一个脚本，_hydroLoad() 在 DOMContentLoaded
 * 里被调用 —— 此刻样式注入完，页面还没开始绘制，不会出现「先压住再跳开」的闪烁。
 */
import { addPage } from '@hydrooj/ui-default';

const STYLE_ID = 'navfix-style';

const CSS = `
@media only screen and (min-width: 601px) {
  /* 折行就长高，并且依旧吸顶；不折行时高度就是 45px，与改前一致 */
  .hasjs .nav {
    position: sticky;
    top: 0;
    height: auto;
  }
  /* .nav--shadow 是一条写死 45px 高、position: fixed 的装饰阴影条。
     导航变成多行后它会横在第 2 行中间，所以关掉它，
     把同样的阴影挪到 .nav 自己身上（这样阴影高度会跟着导航走） */
  .nav--shadow { display: none; }
  .hasjs .nav { box-shadow: 0 0 6px #0000004d; }
  /* .main 原本的 55px 上内边距是给 position: fixed 的导航让位的；
     现在导航自己在文档流里占了位置，留 10px 间距即可（合计仍是 55px） */
  .main { padding-top: .625rem; }
}

/* 601~1000px：主题给每个菜单项的左右内边距是 1.25rem（共 40px），这一段里菜单本来就挤。
   收窄到 .625rem 能让同一行多放 1~2 项、少折一行 —— 直接反映为导航少占 45px 高度。
   （1000px 是 ui-default 的 desktop 断点：再宽一点 .row 就是 980px，现有菜单一行放得下，不必收窄。） */
@media only screen and (min-width: 601px) and (max-width: 1000px) {
  .nav__item { padding-left: .625rem; padding-right: .625rem; }
}
/* ≤600px 不写任何规则：那里用的是 .nav.slideout-menu 抽屉 + .header--mobile */
`;

function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);
}

export function applyNavFix() {
    injectStyle();
}

// 立刻执行（样式先于首帧生效）
applyNavFix();

// 兜底：万一以后 entry.js 的加载顺序变了（幂等，重复调用无副作用）
addPage(() => {
    applyNavFix();
});
