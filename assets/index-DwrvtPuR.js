(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Gh=`<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" style="position:absolute">
<symbol id="bakery-loaf" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(-20 16 16)"><rect x="3" y="9" width="26" height="17" rx="7" fill="#f6a743" stroke="#663521"/><path d="M4 18Q9 24 28 18Q29 27 18 26H10Q4 26 4 18" fill="#c98149" stroke="none" stroke-width="1.65"/><path d="M10 10L8 15M17 10L15 15M24 10L22 15" fill="none" stroke="#fff3cf" stroke-width="2.6"/></g></g></symbol>
<symbol id="bakery-stock" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M3 10L16 4L29 10V24L16 30L3 24Z" fill="#c98149" stroke="#663521" stroke-width="1.65"/><path d="M3 10L16 16L29 10L16 4Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><path d="M3 10V24L16 30V16Z" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><path d="M9 7L22 13V19L25 17V12L13 6Z" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/><path d="M6 15L11 17" fill="none" stroke="#fffaf0" stroke-width="1.7"/></g></symbol>
<symbol id="bakery-build" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(39 16 16)"><rect x="12" y="8" width="8" height="22" rx="3" fill="#f6a743" stroke="#663521"/><rect x="11" y="20" width="10" height="9" rx="3" fill="#f57548" stroke="#663521"/><path d="M4 5H19Q26 5 28 14L21 11H5Z" fill="#b3e4ed" stroke="#663521" stroke-width="1.65"/><rect x="3" y="4" width="6" height="10" rx="2" fill="#63bfac" stroke="#663521"/><path d="M12 7H19" fill="none" stroke="#fffaf0" stroke-width="1.7"/></g><g transform="translate(6 8) scale(0.57)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-staff" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M5 30Q5 22 16 22Q27 22 27 30Z" fill="#63bfac" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="18" rx="10" ry="9" fill="#ffce99" stroke="#663521" stroke-width="1.65"/><ellipse cx="12" cy="18" rx="1.4" ry="1.4" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="20" cy="18" rx="1.4" ry="1.4" fill="#663521" stroke="none" stroke-width="1.65"/><path d="M14 22Q16 24 18 22" fill="none" stroke="#663521" stroke-width="1.4"/><path d="M7 15V12C0 12 1 2 10 5Q16 -2 22 5C31 2 32 12 25 12V15Z" fill="#fffaf0" stroke="#663521" stroke-width="1.65"/><path d="M8 12H24" fill="none" stroke="#c98149" stroke-width="1.3"/><path d="M16 27L10 25V30L16 28L22 30V25Z" fill="#f57548" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-fire" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M14 2Q25 7 22 17Q26 15 26 11Q35 27 17 30Q0 29 6 12L10 16Q16 12 14 2Z" fill="#f57548" stroke="#663521" stroke-width="1.65"/><path d="M16 28Q9 26 14 20L15 22L19 15Q26 26 16 28Z" fill="#ffbf4f" stroke="none" stroke-width="1.65"/><path d="M18 8L19 11" fill="none" stroke="#fffaf0" stroke-width="1.7"/></g></symbol>
<symbol id="bakery-chart" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="2" y="3" width="28" height="26" rx="5" fill="#fff3cf" stroke="#663521"/><rect x="6" y="17" width="5" height="8" rx="1" fill="#f6a743" stroke="#663521"/><rect x="14" y="12" width="5" height="13" rx="1" fill="#63bfac" stroke="#663521"/><rect x="22" y="7" width="5" height="18" rx="1" fill="#f57548" stroke="#663521"/><path d="M6 13L13 7H9" fill="none" stroke="#995434" stroke-width="2"/></g></symbol>
<symbol id="bakery-view" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="14" cy="18" rx="12" ry="12" fill="#ee6471" stroke="#663521" stroke-width="1.65"/><ellipse cx="14" cy="18" rx="8" ry="8" fill="#fffaf0" stroke="#663521" stroke-width="1.65"/><ellipse cx="14" cy="18" rx="4" ry="4" fill="#f57548" stroke="none" stroke-width="1.65"/><path d="M14 18L26 6" fill="none" stroke="#663521" stroke-width="2.5"/><path d="M21 11V6L26 1V6H31L26 11Z" fill="#63bfac" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-help" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="16" rx="13" ry="13" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><path d="M6 14Q7 8 13 6" fill="none" stroke="#fffaf0" stroke-width="1.7"/><path d="M11 12C11 5 25 7 20 14L16 17V18" fill="none" stroke="#663521" stroke-width="3.7"/><ellipse cx="16" cy="23" rx="2" ry="2" fill="#663521" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-audio" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M3 12H9L18 5V27L9 20H3Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><rect x="3" y="12" width="6" height="8" rx="2" fill="#f57548" stroke="#663521"/><path d="M22 12Q26 16 22 20M26 8Q33 16 26 24" fill="none" stroke="#fff3cf" stroke-width="2.6"/></g></symbol>
<symbol id="bakery-mute" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M3 12H9L18 5V27L9 20H3Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><rect x="3" y="12" width="6" height="8" rx="2" fill="#f57548" stroke="#663521"/><path d="M22 12L29 20M22 20L29 12" fill="none" stroke="#ee6471" stroke-width="3.2"/></g></symbol>
<symbol id="bakery-home" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="6" y="12" width="20" height="17" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="13" y="18" width="7" height="11" rx="2" fill="#63bfac" stroke="#663521"/><path d="M2 14L16 2L30 14L27 17L16 8L5 17Z" fill="#f57548" stroke="#663521" stroke-width="1.65"/><ellipse cx="17" cy="24" rx="1" ry="1" fill="#fffaf0" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-money" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M13 10L9 3L16 5L23 3L19 10C36 26 28 29 16 29C4 29 -4 26 13 10Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><rect x="10" y="8" width="12" height="4" rx="2" fill="#f57548" stroke="#663521"/><path d="M19 16C11 14 11 20 16 20C22 20 20 26 13 24M16 14V26" fill="none" stroke="#995434" stroke-width="1.8"/><path d="M7 21L9 17" fill="none" stroke="#fffaf0" stroke-width="1.7"/></g></symbol>
<symbol id="bakery-play" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M8 4L27 16L8 28Z" fill="#fff3cf" stroke="#663521" stroke-width="2"/></g></symbol>
<symbol id="bakery-pause" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="6" y="5" width="7" height="22" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="19" y="5" width="7" height="22" rx="2" fill="#fff3cf" stroke="#663521"/></g></symbol>
<symbol id="bakery-music" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M11 22V6L27 3V20H24V10L14 12V22Z" fill="#63bfac" stroke="#663521" stroke-width="1.65"/><ellipse cx="9" cy="23" rx="6" ry="5" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><ellipse cx="22" cy="20" rx="6" ry="5" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-bell" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="26" rx="4" ry="4" fill="#f6a743" stroke="none" stroke-width="1.65"/><path d="M4 24Q8 21 8 15Q8 5 14 6V3H18V6Q24 6 24 15Q24 21 28 24Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><path d="M12 14Q12 10 15 10" fill="none" stroke="#fffaf0" stroke-width="1.7"/></g></symbol>
<symbol id="bakery-moon" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M20 3A13 13 0 1 0 29 21Q9 23 20 3Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><g transform="translate(24 10) scale(0.65)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-sun" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(0 16 16)"><path d="M16 2V5" fill="none" stroke="#ffbf4f" stroke-width="2.5"/></g><g transform="rotate(45 16 16)"><path d="M16 2V5" fill="none" stroke="#ffbf4f" stroke-width="2.5"/></g><g transform="rotate(90 16 16)"><path d="M16 2V5" fill="none" stroke="#ffbf4f" stroke-width="2.5"/></g><g transform="rotate(135 16 16)"><path d="M16 2V5" fill="none" stroke="#ffbf4f" stroke-width="2.5"/></g><g transform="rotate(180 16 16)"><path d="M16 2V5" fill="none" stroke="#ffbf4f" stroke-width="2.5"/></g><g transform="rotate(225 16 16)"><path d="M16 2V5" fill="none" stroke="#ffbf4f" stroke-width="2.5"/></g><g transform="rotate(270 16 16)"><path d="M16 2V5" fill="none" stroke="#ffbf4f" stroke-width="2.5"/></g><g transform="rotate(315 16 16)"><path d="M16 2V5" fill="none" stroke="#ffbf4f" stroke-width="2.5"/></g><ellipse cx="16" cy="16" rx="8" ry="8" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-cup" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M9 8H2Q3 18 12 18M23 8H30Q29 18 20 18" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><rect x="14" y="18" width="4" height="9" rx="2" fill="#f6a743" stroke="#663521"/><rect x="8" y="26" width="16" height="4" rx="2" fill="#c98149" stroke="#663521"/><path d="M7 4H25Q25 21 16 21Q7 21 7 4Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><g transform="translate(16 12) scale(0.65)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-book" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M16 8Q9 3 2 6V26Q10 23 16 28Q22 23 30 26V6Q23 3 16 8Z" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/><path d="M16 8V27M6 12L12 13M6 17L12 18M20 13L26 12M20 18L26 17" fill="none" stroke="#c98149" stroke-width="1.6"/><rect x="20" y="5" width="4" height="9" rx="1" fill="#f57548" stroke="#663521"/></g></symbol>
<symbol id="bakery-mouse" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="6" y="2" width="20" height="28" rx="10" fill="#fff3cf" stroke="#663521"/><path d="M6 14H26M16 3V14" fill="none" stroke="#663521" stroke-width="2"/><rect x="14" y="6" width="4" height="7" rx="2" fill="#f57548" stroke="#663521"/></g></symbol>
<symbol id="bakery-rotate" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M25 10A11 11 0 1 0 26 21" fill="none" stroke="#63bfac" stroke-width="5"/><path d="M27 2L29 14L17 11Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-zoom" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M20 20L28 28" fill="none" stroke="#663521" stroke-width="7"/><path d="M20 20L28 28" fill="none" stroke="#f6a743" stroke-width="4"/><ellipse cx="13" cy="13" rx="10" ry="10" fill="#b3e4ed" stroke="#663521" stroke-width="1.65"/><path d="M8 13H18M13 8V18" fill="none" stroke="#663521" stroke-width="2"/><path d="M6 10L10 6" fill="none" stroke="#fffaf0" stroke-width="1.7"/></g></symbol>
<symbol id="bakery-hand" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M9 19V8Q11 4 13 8V5Q15 1 17 5V8Q19 3 22 7V11Q25 6 27 11V21Q27 30 17 30Q10 30 3 17Q4 12 9 19Z" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/><path d="M13 8V14M17 8V13M22 10V14" fill="none" stroke="#663521" stroke-width="2"/></g></symbol>
<symbol id="bakery-phone" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="7" y="2" width="18" height="28" rx="4" fill="#63bfac" stroke="#663521"/><rect x="10" y="5" width="12" height="19" rx="2" fill="#b3e4ed" stroke="#663521"/><ellipse cx="16" cy="27" rx="1.4" ry="1.4" fill="#fffaf0" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-cart" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M2 4H6L11 23H26M8 9H30L26 20H10Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><path d="M15 12L16 17M22 12V17" fill="none" stroke="#c98149" stroke-width="2"/><ellipse cx="13" cy="27" rx="2.6" ry="2.6" fill="#63bfac" stroke="#663521" stroke-width="1.65"/><ellipse cx="24" cy="27" rx="2.6" ry="2.6" fill="#63bfac" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-bin" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M6 9H26L23 29H9Z" fill="#ee6471" stroke="#663521" stroke-width="1.65"/><rect x="11" y="3" width="10" height="5" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="4" y="7" width="24" height="5" rx="2" fill="#fff3cf" stroke="#663521"/><path d="M13 16V24M19 16V24" fill="none" stroke="#fffaf0" stroke-width="1.7"/></g></symbol>\r
<symbol id="bakery-warning" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M14 5Q16 1 18 5L30 26Q31 29 27 29H5Q1 29 2 26Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><path d="M16 11V19" fill="none" stroke="#663521" stroke-width="3.4"/><ellipse cx="16" cy="24" rx="1.8" ry="1.8" fill="#663521" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-wait" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M7 5H25Q25 13 18 16Q25 19 25 27H7Q7 19 14 16Q7 13 7 5Z" fill="#b3e4ed" stroke="#663521" stroke-width="1.65"/><path d="M10 10H22L16 16L22 25H10L16 16Z" fill="#f6a743" stroke="none" stroke-width="1.65"/><rect x="4" y="2" width="24" height="4" rx="2" fill="#c98149" stroke="#663521"/><rect x="4" y="26" width="24" height="4" rx="2" fill="#c98149" stroke="#663521"/></g></symbol>
<symbol id="bakery-bolt" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M16 2L4 19H14L11 30L29 11H19L24 2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-spark" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(12 17) scale(1.35)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g><g transform="translate(24 7) scale(0.66)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g><g transform="translate(25 24) scale(0.55)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-cash" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(-15 16 16)"><rect x="2" y="7" width="28" height="18" rx="2" fill="#84b95b" stroke="#663521"/><rect x="5" y="10" width="22" height="12" rx="2" fill="#c3e78e" stroke="#663521"/><ellipse cx="16" cy="16" rx="5" ry="5" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-expense" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(-15 16 16)"><rect x="2" y="7" width="28" height="18" rx="2" fill="#84b95b" stroke="#663521"/><rect x="5" y="10" width="22" height="12" rx="2" fill="#c3e78e" stroke="#663521"/><ellipse cx="16" cy="16" rx="5" ry="5" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g><path d="M21 13L30 21H25V29H17V21H12Z" fill="#ee6471" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-income" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="2" y="3" width="28" height="26" rx="5" fill="#fff3cf" stroke="#663521"/><rect x="6" y="17" width="5" height="8" rx="1" fill="#f6a743" stroke="#663521"/><rect x="14" y="12" width="5" height="13" rx="1" fill="#63bfac" stroke="#663521"/><rect x="22" y="7" width="5" height="18" rx="1" fill="#f57548" stroke="#663521"/><path d="M6 13L13 7H9" fill="none" stroke="#995434" stroke-width="2"/></g></symbol>
<symbol id="bakery-calendar" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="6" width="26" height="23" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="3" y="6" width="26" height="7" rx="2" fill="#f57548" stroke="#663521"/><path d="M9 3V8M23 3V8M10 20L14 24L22 16" fill="none" stroke="#663521" stroke-width="2.8"/></g></symbol>
<symbol id="bakery-case" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="10" y="4" width="12" height="8" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="2" y="9" width="28" height="19" rx="4" fill="#c98149" stroke="#663521"/><rect x="2" y="9" width="28" height="10" rx="3" fill="#f6a743" stroke="#663521"/><rect x="13" y="16" width="6" height="6" rx="2" fill="#ffbf4f" stroke="#663521"/></g></symbol>
<symbol id="bakery-building" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="5" y="3" width="22" height="27" rx="2" fill="#b3e4ed" stroke="#663521"/><rect x="9" y="6" width="5" height="4" rx="1" fill="#fff3cf" stroke="#663521"/><rect x="18" y="6" width="5" height="4" rx="1" fill="#fff3cf" stroke="#663521"/><rect x="9" y="13" width="5" height="4" rx="1" fill="#fff3cf" stroke="#663521"/><rect x="18" y="13" width="5" height="4" rx="1" fill="#fff3cf" stroke="#663521"/><rect x="9" y="20" width="5" height="4" rx="1" fill="#fff3cf" stroke="#663521"/><rect x="18" y="20" width="5" height="4" rx="1" fill="#fff3cf" stroke="#663521"/></g></symbol>
<symbol id="bakery-list" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="5" y="5" width="22" height="25" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="10" y="2" width="12" height="6" rx="2" fill="#63bfac" stroke="#663521"/><path d="M10 13H22M10 18H22M10 23H17" fill="none" stroke="#c98149" stroke-width="2"/></g></symbol>
<symbol id="bakery-guest" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M4 29Q4 19 16 19Q28 19 28 29Z" fill="#63bfac" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="12" rx="9" ry="9" fill="#ffcc94" stroke="#663521" stroke-width="1.65"/><path d="M6 13Q4 2 16 2Q27 2 26 14L20 9Q15 13 6 13Z" fill="#c98149" stroke="#663521" stroke-width="1.65"/><ellipse cx="13" cy="15" rx="1" ry="1" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="20" cy="15" rx="1" ry="1" fill="#663521" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-gold" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M3 3H11L16 12L21 3H29L19 19H13Z" fill="#ee6471" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="20" rx="10" ry="10" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><g transform="translate(16 20) scale(0.8)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-silver" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M3 3H11L16 12L21 3H29L19 19H13Z" fill="#ee6471" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="20" rx="10" ry="10" fill="#b3e4ed" stroke="#663521" stroke-width="1.65"/><g transform="translate(16 20) scale(0.8)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-bronze" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M3 3H11L16 12L21 3H29L19 19H13Z" fill="#ee6471" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="20" rx="10" ry="10" fill="#c98149" stroke="#663521" stroke-width="1.65"/><g transform="translate(16 20) scale(0.8)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-sad" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="16" rx="13" ry="13" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><path d="M6 14Q7 8 13 6" fill="none" stroke="#fffaf0" stroke-width="1.7"/><ellipse cx="11" cy="14" rx="1.8" ry="1.8" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="21" cy="14" rx="1.8" ry="1.8" fill="#663521" stroke="none" stroke-width="1.65"/><path d="M12 23Q16 18 20 23" fill="none" stroke="#663521" stroke-width="2"/><ellipse cx="23" cy="19" rx="2" ry="3" fill="#b3e4ed" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-angry" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="16" rx="13" ry="13" fill="#f57548" stroke="#663521" stroke-width="1.65"/><path d="M6 14Q7 8 13 6" fill="none" stroke="#fffaf0" stroke-width="1.7"/><ellipse cx="11" cy="14" rx="1.8" ry="1.8" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="21" cy="14" rx="1.8" ry="1.8" fill="#663521" stroke="none" stroke-width="1.65"/><path d="M12 23Q16 18 20 23" fill="none" stroke="#663521" stroke-width="2"/><path d="M8 9L13 11M19 11L24 9" fill="none" stroke="#663521" stroke-width="2"/></g></symbol>
<symbol id="bakery-plus" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="16" rx="13" ry="13" fill="#63bfac" stroke="#663521" stroke-width="1.65"/><path d="M6 14Q7 8 13 6" fill="none" stroke="#fffaf0" stroke-width="1.7"/><path d="M9 16H23M16 9V23" fill="none" stroke="#fffaf0" stroke-width="3.4"/></g></symbol>
<symbol id="bakery-close" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="16" rx="13" ry="13" fill="#ee6471" stroke="#663521" stroke-width="1.65"/><path d="M6 14Q7 8 13 6" fill="none" stroke="#fffaf0" stroke-width="1.7"/><path d="M10 10L22 22M10 22L22 10" fill="none" stroke="#fffaf0" stroke-width="3.4"/></g></symbol>
<symbol id="bakery-down" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M4 10H28L16 24Z" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-right" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(-90 16 16)"><path d="M4 10H28L16 24Z" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-M01" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M11 9L7 3H25L21 9Q36 29 23 29H9Q-4 29 11 9Z" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/><rect x="9" y="7" width="14" height="4" rx="2" fill="#f57548" stroke="#663521"/><ellipse cx="16" cy="20" rx="6" ry="6" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><path d="M16 24V16M13 18L16 21L19 18" fill="none" stroke="#995434" stroke-width="1.4"/></g></symbol>
<symbol id="bakery-M02" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M11 9L7 3H25L21 9Q36 29 23 29H9Q-4 29 11 9Z" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/><rect x="9" y="7" width="14" height="4" rx="2" fill="#63bfac" stroke="#663521"/><ellipse cx="16" cy="20" rx="6" ry="6" fill="#b3e4ed" stroke="#663521" stroke-width="1.65"/><path d="M12 20Q16 27 20 20Z" fill="none" stroke="#995434" stroke-width="1.4"/></g></symbol>
<symbol id="bakery-M03" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M3 14L18 6L29 11V22L14 29L3 24Z" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><path d="M3 14L18 6L29 11L14 19Z" fill="#fff595" stroke="#663521" stroke-width="1.65"/><path d="M3 14L14 19V29L3 24Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><path d="M10 13L18 9" fill="none" stroke="#fffaf0" stroke-width="1.7"/></g></symbol>
<symbol id="bakery-M04" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M4 16Q8 10 12 9Q16 0 21 9L28 16" fill="#fffaf0" stroke="#663521" stroke-width="1.65"/><path d="M2 15H30Q27 29 16 29Q5 29 2 15Z" fill="#b3e4ed" stroke="#663521" stroke-width="1.65"/><path d="M8 19L11 23" fill="none" stroke="#fffaf0" stroke-width="1.7"/><g transform="translate(24 7) scale(0.53)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-M05" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M10 6V10Q5 14 6 19V27Q6 30 10 30H22Q26 30 26 27V19Q27 14 22 10V6Z" fill="#fffaf0" stroke="#663521" stroke-width="1.65"/><rect x="8" y="2" width="16" height="6" rx="2" fill="#63bfac" stroke="#663521"/><rect x="6" y="15" width="20" height="11" rx="2" fill="#b3e4ed" stroke="#663521"/><path d="M16 16Q8 24 16 24Q24 24 16 16Z" fill="#fffaf0" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-M06" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(-22 16 16)"><ellipse cx="12" cy="14" rx="9" ry="12" fill="#c98149" stroke="#663521" stroke-width="1.65"/></g><g transform="rotate(24 16 16)"><ellipse cx="21" cy="16" rx="8" ry="12" fill="#ffd19b" stroke="#663521" stroke-width="1.65"/><path d="M17 14L18 11" fill="none" stroke="#fffaf0" stroke-width="1.7"/></g></g></symbol>
<symbol id="bakery-M07" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="5" y="7" width="22" height="22" rx="6" fill="#c98149" stroke="#663521"/><rect x="5" y="3" width="22" height="6" rx="2" fill="#ffbf4f" stroke="#663521"/><ellipse cx="16" cy="19" rx="7" ry="6" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/><path d="M8 13V17" fill="none" stroke="#fffaf0" stroke-width="1.7"/><ellipse cx="14" cy="18" rx="2" ry="2" fill="#f6a743" stroke="none" stroke-width="1.65"/><ellipse cx="18" cy="21" rx="1.6" ry="1.6" fill="#995434" stroke="none" stroke-width="1.65"/><ellipse cx="19" cy="16" rx="1.4" ry="1.4" fill="#f6a743" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-M08" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="8" cy="14" rx="4.5" ry="4" fill="#af3f48" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="14" rx="4.5" ry="4" fill="#af3f48" stroke="#663521" stroke-width="1.65"/><ellipse cx="24" cy="14" rx="4.5" ry="4" fill="#af3f48" stroke="#663521" stroke-width="1.65"/><ellipse cx="8" cy="10" rx="4.5" ry="4" fill="#af3f48" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="10" rx="4.5" ry="4" fill="#af3f48" stroke="#663521" stroke-width="1.65"/><ellipse cx="24" cy="10" rx="4.5" ry="4" fill="#af3f48" stroke="#663521" stroke-width="1.65"/><ellipse cx="8" cy="6" rx="4.5" ry="4" fill="#af3f48" stroke="#663521" stroke-width="1.65"/><path d="M2 15H30Q27 29 16 29Q5 29 2 15Z" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/><path d="M13 9H15" fill="none" stroke="#fffaf0" stroke-width="1.7"/><ellipse cx="16" cy="21" rx="3" ry="3" fill="#ee6471" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-M09" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(22 16 16)"><rect x="6" y="3" width="20" height="26" rx="2" fill="#995434" stroke="#663521"/><rect x="8" y="5" width="7" height="6" rx="1" fill="#c98149" stroke="#663521"/><rect x="17" y="5" width="7" height="6" rx="1" fill="#c98149" stroke="#663521"/><rect x="8" y="13" width="7" height="6" rx="1" fill="#c98149" stroke="#663521"/><rect x="17" y="13" width="7" height="6" rx="1" fill="#c98149" stroke="#663521"/><path d="M6 17L26 21V29H6Z" fill="#ee6471" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-M10" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M3 16Q8 13 12 8Q16 2 21 9L29 16" fill="#84b95b" stroke="#663521" stroke-width="1.65"/><path d="M2 15H30Q27 29 16 29Q5 29 2 15Z" fill="#63bfac" stroke="#663521" stroke-width="1.65"/><g transform="translate(16 24)"><path d="M0 0Q-8 0 -7 -5Q-2 -6 0 -2Q2 -7 7 -5Q6 0 0 0Z" fill="#84b95b" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-M11" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M2 16L21 4Q29 8 30 15V26H2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><path d="M2 16L21 4Q29 8 30 15Z" fill="#ffe68d" stroke="#663521" stroke-width="1.65"/><ellipse cx="11" cy="21" rx="3" ry="3" fill="#c98149" stroke="none" stroke-width="1.65"/><ellipse cx="24" cy="20" rx="2" ry="2" fill="#c98149" stroke="none" stroke-width="1.65"/><ellipse cx="21" cy="11" rx="2" ry="2" fill="#f6a743" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-M12" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="5" y="7" width="22" height="22" rx="6" fill="#ee6471" stroke="#663521"/><rect x="5" y="3" width="22" height="6" rx="2" fill="#f57548" stroke="#663521"/><ellipse cx="16" cy="19" rx="7" ry="6" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/><path d="M8 13V17" fill="none" stroke="#fffaf0" stroke-width="1.7"/><g transform="translate(16 20) scale(0.78)"><path d="M0 6Q-11 -4 -3 -5H3Q11 -4 0 6Z" fill="#ee6471" stroke="#663521" stroke-width="1.65"/><g transform="translate(0 -3)"><path d="M0 0Q-8 0 -7 -5Q-2 -6 0 -2Q2 -7 7 -5Q6 0 0 0Z" fill="#84b95b" stroke="#663521" stroke-width="1.65"/></g><ellipse cx="-2" cy="0" rx="1" ry="1" fill="#fff3cf" stroke="none" stroke-width="1.65"/><ellipse cx="2" cy="1" rx="1" ry="1" fill="#fff3cf" stroke="none" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-B01" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="17" rx="14" ry="10" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><path d="M3 19Q15 28 29 19Q26 27 16 27Q6 27 3 19" fill="#c98149" stroke="none" stroke-width="1.65"/><path d="M7 15L11 12" fill="none" stroke="#fffaf0" stroke-width="1.7"/><path d="M12 9Q17 14 12 20M19 9Q24 14 19 20" fill="none" stroke="#fff3cf" stroke-width="2"/></g></symbol>
<symbol id="bakery-B02" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M6 14C-4 5 11 2 16 4C24 1 35 6 26 14V27Q26 29 23 29H9Q6 29 6 27Z" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><rect x="9" y="9" width="14" height="16" rx="4" fill="#fff3cf" stroke="none"/></g></symbol>
<symbol id="bakery-B03" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="17" rx="14" ry="10" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><path d="M3 19Q15 28 29 19Q26 27 16 27Q6 27 3 19" fill="#c98149" stroke="none" stroke-width="1.65"/><path d="M7 15L11 12" fill="none" stroke="#fffaf0" stroke-width="1.7"/><path d="M6 19L17 8M12 24L25 11M8 10L21 23M16 8L27 19" fill="none" stroke="#c98149" stroke-width="2"/></g></symbol>
<symbol id="bakery-B04" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="9" width="26" height="17" rx="7" fill="#f6a743" stroke="#663521"/><path d="M4 18Q9 24 28 18Q29 27 18 26H10Q4 26 4 18" fill="#c98149" stroke="none" stroke-width="1.65"/><path d="M10 10L8 15M17 10L15 15M24 10L22 15" fill="none" stroke="#fff3cf" stroke-width="2.6"/></g></symbol>
<symbol id="bakery-B05" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="17" rx="14" ry="10" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><path d="M3 19Q15 28 29 19Q26 27 16 27Q6 27 3 19" fill="#c98149" stroke="none" stroke-width="1.65"/><path d="M7 15L11 12" fill="none" stroke="#fffaf0" stroke-width="1.7"/><ellipse cx="10" cy="13" rx="1" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="13" cy="16" rx="1" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="16" cy="13" rx="1" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="19" cy="16" rx="1" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="22" cy="13" rx="1" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-B06" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="17" rx="14" ry="10" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><path d="M3 19Q15 28 29 19Q26 27 16 27Q6 27 3 19" fill="#c98149" stroke="none" stroke-width="1.65"/><path d="M7 15L11 12" fill="none" stroke="#fffaf0" stroke-width="1.7"/><ellipse cx="16" cy="15" rx="5" ry="3" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-B07" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(-42 16 16)"><rect x="3" y="9" width="26" height="17" rx="7" fill="#f6a743" stroke="#663521"/><path d="M4 18Q9 24 28 18Q29 27 18 26H10Q4 26 4 18" fill="#c98149" stroke="none" stroke-width="1.65"/><path d="M10 10L8 15M17 10L15 15M24 10L22 15" fill="none" stroke="#fff3cf" stroke-width="2.6"/></g></g></symbol>
<symbol id="bakery-B08" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M2 24Q2 6 16 8Q30 6 30 24L20 20H12Z" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><path d="M7 10L12 21L20 21L25 10Q16 3 7 10Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><path d="M11 9L14 19M20 9L18 19" fill="none" stroke="#c98149" stroke-width="2"/></g></symbol>
<symbol id="bakery-B09" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="21" width="26" height="7" rx="2" fill="#f6a743" stroke="#663521"/><rect x="3" y="15" width="26" height="7" rx="2" fill="#ffbf4f" stroke="#663521"/><rect x="3" y="9" width="26" height="7" rx="2" fill="#f6a743" stroke="#663521"/><ellipse cx="6" cy="11" rx="1.7" ry="1.7" fill="#84b95b" stroke="none" stroke-width="1.65"/><ellipse cx="11" cy="14" rx="1.7" ry="1.7" fill="#84b95b" stroke="none" stroke-width="1.65"/><ellipse cx="16" cy="11" rx="1.7" ry="1.7" fill="#84b95b" stroke="none" stroke-width="1.65"/><ellipse cx="21" cy="14" rx="1.7" ry="1.7" fill="#84b95b" stroke="none" stroke-width="1.65"/><ellipse cx="26" cy="11" rx="1.7" ry="1.7" fill="#84b95b" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-B10" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="16" rx="13" ry="12" fill="#995434" stroke="#663521" stroke-width="1.65"/><path d="M15 16Q17 11 21 15Q24 23 14 23C2 22 7 6 17 8Q24 8 26 14" fill="none" stroke="#fff3cf" stroke-width="2.8"/></g></symbol>
<symbol id="bakery-B11" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="21" width="26" height="7" rx="2" fill="#ffbf4f" stroke="#663521"/><rect x="3" y="15" width="26" height="7" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="3" y="9" width="26" height="7" rx="2" fill="#ffbf4f" stroke="#663521"/></g></symbol>
<symbol id="bakery-B12" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M6 14C-4 5 11 2 16 4C24 1 35 6 26 14V27Q26 29 23 29H9Q6 29 6 27Z" fill="#c98149" stroke="#663521" stroke-width="1.65"/><rect x="9" y="9" width="14" height="16" rx="4" fill="#ffbf4f" stroke="none"/><ellipse cx="15" cy="15" rx="3" ry="3" fill="#f6a743" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-B13" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="17" rx="14" ry="11" fill="#84b95b" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="19" rx="8" ry="6" fill="#983741" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-B14" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M3 14H29L25 25Q16 29 7 25Z" fill="#c98149" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="14" rx="13" ry="8" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="14" rx="10" ry="5" fill="#fff3cf" stroke="#663521" stroke-width="1.65"/><path d="M8 12L11 10" fill="none" stroke="#fffaf0" stroke-width="1.7"/><g transform="translate(16 12) scale(1.23)"><path d="M0 6Q-11 -4 -3 -5H3Q11 -4 0 6Z" fill="#ee6471" stroke="#663521" stroke-width="1.65"/><g transform="translate(0 -3)"><path d="M0 0Q-8 0 -7 -5Q-2 -6 0 -2Q2 -7 7 -5Q6 0 0 0Z" fill="#84b95b" stroke="#663521" stroke-width="1.65"/></g><ellipse cx="-2" cy="0" rx="1" ry="1" fill="#fff3cf" stroke="none" stroke-width="1.65"/><ellipse cx="2" cy="1" rx="1" ry="1" fill="#fff3cf" stroke="none" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-B15" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="17" rx="14" ry="11" fill="#995434" stroke="#663521" stroke-width="1.65"/><ellipse cx="7" cy="12" rx="1.7" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="10" cy="16" rx="1.7" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="13" cy="20" rx="1.7" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="16" cy="12" rx="1.7" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="19" cy="16" rx="1.7" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="22" cy="20" rx="1.7" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/><ellipse cx="25" cy="12" rx="1.7" ry="1.7" fill="#663521" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-B16" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M3 14H29L25 25Q16 29 7 25Z" fill="#c98149" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="14" rx="13" ry="8" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="14" rx="10" ry="5" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/><path d="M8 12L11 10" fill="none" stroke="#fffaf0" stroke-width="1.7"/></g></symbol>
<symbol id="bakery-B17" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M6 14C-4 5 11 2 16 4C24 1 35 6 26 14V27Q26 29 23 29H9Q6 29 6 27Z" fill="#84b95b" stroke="#663521" stroke-width="1.65"/><rect x="9" y="9" width="14" height="16" rx="4" fill="#fff3cf" stroke="none"/><path d="M14 10L12 23M20 10L18 23" fill="none" stroke="#84b95b" stroke-width="3"/></g></symbol>
<symbol id="bakery-B18" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="16" cy="17" rx="14" ry="10" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><path d="M3 19Q15 28 29 19Q26 27 16 27Q6 27 3 19" fill="#c98149" stroke="none" stroke-width="1.65"/><path d="M7 15L11 12" fill="none" stroke="#fffaf0" stroke-width="1.7"/><rect x="3" y="15" width="26" height="7" rx="3" fill="#fffaf0" stroke="#663521"/><g transform="translate(17 17) scale(0.92)"><path d="M0 6Q-11 -4 -3 -5H3Q11 -4 0 6Z" fill="#ee6471" stroke="#663521" stroke-width="1.65"/><g transform="translate(0 -3)"><path d="M0 0Q-8 0 -7 -5Q-2 -6 0 -2Q2 -7 7 -5Q6 0 0 0Z" fill="#84b95b" stroke="#663521" stroke-width="1.65"/></g><ellipse cx="-2" cy="0" rx="1" ry="1" fill="#fff3cf" stroke="none" stroke-width="1.65"/><ellipse cx="2" cy="1" rx="1" ry="1" fill="#fff3cf" stroke="none" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-B19" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M3 14H29L25 25Q16 29 7 25Z" fill="#c98149" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="14" rx="13" ry="8" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="16" cy="14" rx="10" ry="5" fill="#663521" stroke="#663521" stroke-width="1.65"/><path d="M8 12L11 10" fill="none" stroke="#fffaf0" stroke-width="1.7"/><path d="M12 14Q19 14 19 25" fill="none" stroke="#663521" stroke-width="4"/></g></symbol>
<symbol id="bakery-B20" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="21" width="26" height="7" rx="2" fill="#f6a743" stroke="#663521"/><rect x="3" y="15" width="26" height="7" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="3" y="9" width="26" height="7" rx="2" fill="#f6a743" stroke="#663521"/><path d="M6 15H26M6 23H26" fill="none" stroke="#fffaf0" stroke-width="2"/><path d="M10 10L8 3L14 6L16 1L20 6L25 3L22 10Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-display_wood" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4" width="26" height="25" rx="4" fill="#c98149" stroke="#663521"/><rect x="5" y="7" width="22" height="14" rx="2" fill="#b3e4ed" stroke="#663521"/><ellipse cx="11" cy="11" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="21" cy="11" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="11" cy="18" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="21" cy="18" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><path d="M5 14H27" fill="none" stroke="#663521" stroke-width="2"/><rect x="9" y="24" width="14" height="2" rx="1" fill="#fff3cf" stroke="#663521"/></g></symbol>
<symbol id="bakery-display_glass" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4" width="26" height="25" rx="4" fill="#63bfac" stroke="#663521"/><rect x="5" y="7" width="22" height="14" rx="2" fill="#b3e4ed" stroke="#663521"/><ellipse cx="11" cy="11" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="21" cy="11" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="11" cy="18" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="21" cy="18" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><path d="M5 14H27" fill="none" stroke="#663521" stroke-width="2"/><rect x="9" y="24" width="14" height="2" rx="1" fill="#fff3cf" stroke="#663521"/></g></symbol>
<symbol id="bakery-display_deluxe" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4" width="26" height="25" rx="4" fill="#ffbf4f" stroke="#663521"/><rect x="5" y="7" width="22" height="14" rx="2" fill="#b3e4ed" stroke="#663521"/><ellipse cx="11" cy="11" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="21" cy="11" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="11" cy="18" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><ellipse cx="21" cy="18" rx="4" ry="2.7" fill="#f6a743" stroke="#663521" stroke-width="1.65"/><path d="M5 14H27" fill="none" stroke="#663521" stroke-width="2"/><rect x="9" y="24" width="14" height="2" rx="1" fill="#fff3cf" stroke="#663521"/></g></symbol>
<symbol id="bakery-register_standard" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="13" width="26" height="16" rx="2" fill="#63bfac" stroke="#663521"/><rect x="6" y="3" width="20" height="11" rx="2" fill="#663521" stroke="#663521"/><rect x="9" y="6" width="14" height="5" rx="1" fill="#b3e4ed" stroke="#663521"/><ellipse cx="9" cy="18" rx="2" ry="2" fill="#ffbf4f" stroke="none" stroke-width="1.65"/><ellipse cx="16" cy="18" rx="2" ry="2" fill="#ffbf4f" stroke="none" stroke-width="1.65"/><ellipse cx="23" cy="18" rx="2" ry="2" fill="#ffbf4f" stroke="none" stroke-width="1.65"/><ellipse cx="9" cy="23" rx="2" ry="2" fill="#ffbf4f" stroke="none" stroke-width="1.65"/><ellipse cx="16" cy="23" rx="2" ry="2" fill="#ffbf4f" stroke="none" stroke-width="1.65"/><ellipse cx="23" cy="23" rx="2" ry="2" fill="#ffbf4f" stroke="none" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-oven_single" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4" width="26" height="25" rx="4" fill="#fff3cf" stroke="#663521"/><rect x="6" y="11" width="20" height="14" rx="2" fill="#663521" stroke="#663521"/><ellipse cx="9" cy="8" rx="1.7" ry="1.7" fill="#ee6471" stroke="none" stroke-width="1.65"/><ellipse cx="14" cy="8" rx="1.7" ry="1.7" fill="#84b95b" stroke="none" stroke-width="1.65"/><path d="M19 8H24" fill="none" stroke="#663521" stroke-width="2"/><ellipse cx="16" cy="19" rx="7" ry="4" fill="#f6a743" stroke="#663521" stroke-width="1.65"/></g></symbol>
<symbol id="bakery-oven_double" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4" width="26" height="25" rx="4" fill="#b3e4ed" stroke="#663521"/><rect x="6" y="11" width="20" height="14" rx="2" fill="#663521" stroke="#663521"/><ellipse cx="9" cy="8" rx="1.7" ry="1.7" fill="#ee6471" stroke="none" stroke-width="1.65"/><ellipse cx="14" cy="8" rx="1.7" ry="1.7" fill="#84b95b" stroke="none" stroke-width="1.65"/><path d="M19 8H24" fill="none" stroke="#663521" stroke-width="2"/><path d="M9 15H23M9 21H23" fill="none" stroke="#ffbf4f" stroke-width="3"/></g></symbol>
<symbol id="bakery-oven_industrial" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4" width="26" height="25" rx="4" fill="#63bfac" stroke="#663521"/><rect x="6" y="11" width="20" height="14" rx="2" fill="#663521" stroke="#663521"/><ellipse cx="9" cy="8" rx="1.7" ry="1.7" fill="#ee6471" stroke="none" stroke-width="1.65"/><ellipse cx="14" cy="8" rx="1.7" ry="1.7" fill="#84b95b" stroke="none" stroke-width="1.65"/><path d="M19 8H24" fill="none" stroke="#663521" stroke-width="2"/><g transform="translate(16 18) scale(0.8)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
<symbol id="bakery-storage_small" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4" width="26" height="25" rx="4" fill="#c98149" stroke="#663521"/><rect x="5" y="7" width="22" height="8" rx="2" fill="#995434" stroke="#663521"/><rect x="7" y="9" width="8" height="6" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="17" y="9" width="7" height="6" rx="2" fill="#ffbf4f" stroke="#663521"/><rect x="5" y="17" width="22" height="8" rx="2" fill="#995434" stroke="#663521"/><rect x="7" y="19" width="8" height="6" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="17" y="19" width="7" height="6" rx="2" fill="#ee6471" stroke="#663521"/></g></symbol>
<symbol id="bakery-storage_standard" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4" width="26" height="25" rx="4" fill="#f6a743" stroke="#663521"/><rect x="5" y="7" width="22" height="8" rx="2" fill="#995434" stroke="#663521"/><rect x="7" y="9" width="8" height="6" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="17" y="9" width="7" height="6" rx="2" fill="#ffbf4f" stroke="#663521"/><rect x="5" y="17" width="22" height="8" rx="2" fill="#995434" stroke="#663521"/><rect x="7" y="19" width="8" height="6" rx="2" fill="#fff3cf" stroke="#663521"/><rect x="17" y="19" width="7" height="6" rx="2" fill="#ee6471" stroke="#663521"/></g></symbol>
<symbol id="bakery-storage_cold" viewBox="0 0 32 32"><g stroke="#663521" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4" width="26" height="25" rx="4" fill="#b3e4ed" stroke="#663521"/><rect x="6" y="7" width="20" height="18" rx="2" fill="#63bfac" stroke="#663521"/><g transform="translate(16 16) scale(1)"><path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffbf4f" stroke="#663521" stroke-width="1.65"/></g></g></symbol>
</svg>`;document.body.insertAdjacentHTML("afterbegin",Gh);const Lr={"🥖":"loaf","📦":"stock","🏗":"build","👨‍🍳":"staff","🔥":"fire","📊":"chart","🎯":"view","❓":"help","🔊":"audio","🔇":"mute","🏠":"home","💰":"money","▶":"play","⏸":"pause","🎵":"music","🔔":"bell","🌙":"moon","☀":"sun","🏆":"cup","🎉":"cup","📖":"book","🖱":"mouse","🔄":"rotate","↻":"rotate","🔍":"zoom","✋":"hand","📱":"phone","🛒":"cart","🗑":"bin","⚠":"warning","⏳":"wait","⚡":"bolt","✨":"spark","💵":"cash","💸":"expense","📈":"income","📅":"calendar","💼":"case","🏢":"building","📋":"list","🧾":"list","🧍":"guest","🥇":"gold","🥈":"silver","🥉":"bronze","😢":"sad","😤":"angry","💢":"angry","➕":"plus","❌":"close","✕":"close","▾":"down","▸":"right","🍞":"B02","💤":"moon"},kr=new RegExp("("+Object.keys(Lr).join("|")+")️?","gu");function Cs(s){return'<svg class="bakery-icon" aria-hidden="true" focusable="false" viewBox="0 0 32 32"><use href="#bakery-'+s+'"/></svg>'}function Pt(s){return s.replace(kr,(e,t)=>Cs(Lr[t]))}function vt(s,e){if(s.dataset.label===e)return;s.dataset.label=e;const t=e.split(kr);s.replaceChildren(),t.forEach((n,i)=>{i%2?s.insertAdjacentHTML("beforeend",Cs(Lr[n])):n&&s.append(n)})}const ol=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),zc=[];for(;ol.nextNode();){const s=ol.currentNode;!s.parentElement.closest("script,style,svg")&&s.data.search(kr)>=0&&zc.push(s)}for(const s of zc){const e=document.createDocumentFragment();s.data.split(kr).forEach((t,n)=>{if(n%2){const i=document.createElement("template");i.innerHTML=Cs(Lr[t]),e.append(i.content)}else t&&e.append(t)}),s.replaceWith(e)}const dt={hireCost:200,dailySalary:120,moveSpeed:3.4,carryCapacity:6,checkoutDuration:1,loadDuration:.6},tn={durationSec:600,openHour:8,closeHour:20,customerPatienceSec:22,browseDurationSec:1.4},Pr=[{id:"flour_high",code:"M01",name:"高筋麵粉",pricePerVol:2,packVol:20,packPrice:40,color:"#f5ead6",icon:"./assets/ingredients/M01_flour_high.png",emoji:"🌾"},{id:"flour_low",code:"M02",name:"低筋麵粉",pricePerVol:2,packVol:20,packPrice:40,color:"#e8f1f8",icon:"./assets/ingredients/M02_flour_low.png",emoji:"🥣"},{id:"butter",code:"M03",name:"奶油",pricePerVol:5,packVol:10,packPrice:50,color:"#ffe07d",icon:"./assets/ingredients/M03_butter.png",emoji:"🧈"},{id:"sugar",code:"M04",name:"砂糖",pricePerVol:2,packVol:15,packPrice:30,color:"#ffffff",icon:"./assets/ingredients/M04_sugar.png",emoji:"🍬"},{id:"milk",code:"M05",name:"鮮奶",pricePerVol:3,packVol:15,packPrice:45,color:"#f4f9ff",icon:"./assets/ingredients/M05_milk.png",emoji:"🥛"},{id:"egg",code:"M06",name:"雞蛋",pricePerVol:4,packVol:10,packPrice:40,color:"#f6d1a7",icon:"./assets/ingredients/M06_egg.png",emoji:"🥚"},{id:"yeast",code:"M07",name:"天然酵母",pricePerVol:6,packVol:5,packPrice:30,color:"#e9c892",icon:"./assets/ingredients/M07_yeast.png",emoji:"🫧"},{id:"redbean",code:"M08",name:"蜜紅豆餡",pricePerVol:6,packVol:10,packPrice:60,color:"#7a2e2e",icon:"./assets/ingredients/M08_redbean.png",emoji:"🫘"},{id:"chocolate",code:"M09",name:"苦甜巧克力",pricePerVol:8,packVol:10,packPrice:80,color:"#4d2918",icon:"./assets/ingredients/M09_chocolate.png",emoji:"🍫"},{id:"matcha",code:"M10",name:"宇治抹茶粉",pricePerVol:10,packVol:5,packPrice:50,color:"#5c8f41",icon:"./assets/ingredients/M10_matcha.png",emoji:"🍵"},{id:"cheese",code:"M11",name:"切達起司",pricePerVol:7,packVol:10,packPrice:70,color:"#f5a623",icon:"./assets/ingredients/M11_cheese.png",emoji:"🧀"},{id:"strawberry",code:"M12",name:"草莓果醬",pricePerVol:8,packVol:10,packPrice:80,color:"#d93848",icon:"./assets/ingredients/M12_strawberry.png",emoji:"🍓"}],Ln=Object.fromEntries(Pr.map(s=>[s.id,s])),Ss=[{id:"B01_butter_roll",num:1,name:"奶油餐包",unlockStage:1,bakeTime:3,price:32,shape:"roll",color:"#dfa14e",recipe:{flour_high:3,butter:1,sugar:1},icon:"./assets/breads/B01_butter_roll.png",emoji:"🥐"},{id:"B02_white_toast",num:2,name:"經典白吐司",unlockStage:1,bakeTime:4.5,price:52,shape:"loaf",color:"#e6b872",recipe:{flour_high:5,milk:2,yeast:1},icon:"./assets/breads/B02_white_toast.png",emoji:"🍞"},{id:"B04_milk_hearth",num:3,name:"鮮奶哈斯",unlockStage:1,bakeTime:4,price:54,shape:"oval",color:"#ebd09e",recipe:{flour_high:4,milk:3,butter:1},icon:"./assets/breads/B04_milk_hearth.png",emoji:"🥖"},{id:"B05_redbean_bun",num:4,name:"紅豆麵包",unlockStage:1,bakeTime:4.5,price:56,shape:"bun",color:"#c87d3a",recipe:{flour_high:4,redbean:2,sugar:1},icon:"./assets/breads/B05_redbean_bun.png",emoji:"🍩"},{id:"B06_plain_bagel",num:5,name:"原味貝果",unlockStage:1,bakeTime:4,price:46,shape:"ring",color:"#cd883c",recipe:{flour_high:5,yeast:1,sugar:1},icon:"./assets/breads/B06_plain_bagel.png",emoji:"🥯"},{id:"B07_baguette",num:6,name:"法式長棍",unlockStage:2,bakeTime:5.5,price:64,shape:"baguette",color:"#c9853b",recipe:{flour_high:5,flour_low:1,yeast:2},icon:"./assets/breads/B07_baguette.png",emoji:"🥖"},{id:"B08_croissant",num:7,name:"法式可頌",unlockStage:2,bakeTime:6,price:82,shape:"crescent",color:"#dd9434",recipe:{flour_high:4,butter:4,milk:1},icon:"./assets/breads/B08_croissant.png",emoji:"🥐"},{id:"B09_cheese_focaccia",num:8,name:"起司佛卡夏",unlockStage:2,bakeTime:5.5,price:90,shape:"square",color:"#e2a33a",recipe:{flour_high:4,cheese:3,yeast:1},icon:"./assets/breads/B09_cheese_focaccia.png",emoji:"🫓"},{id:"B10_choco_roll",num:9,name:"巧克力捲",unlockStage:2,bakeTime:5.5,price:92,shape:"roll",color:"#6b3b23",recipe:{flour_high:3,chocolate:3,butter:1},icon:"./assets/breads/B10_choco_roll.png",emoji:"🍫"},{id:"B11_honey_sponge",num:10,name:"蜂蜜海綿蛋糕",unlockStage:2,bakeTime:5,price:72,shape:"loaf",color:"#f0b84b",recipe:{flour_low:4,egg:3,sugar:3},icon:"./assets/breads/B11_honey_sponge.png",emoji:"🍰"},{id:"B12_cheese_toast",num:11,name:"起司吐司",unlockStage:3,bakeTime:6,price:98,shape:"loaf",color:"#ec9c2d",recipe:{flour_high:5,cheese:3,milk:2},icon:"./assets/breads/B12_cheese_toast.png",emoji:"🧀"},{id:"B13_matcha_redbean",num:12,name:"抹茶紅豆包",unlockStage:3,bakeTime:6,price:108,shape:"bun",color:"#5f8d42",recipe:{flour_high:4,matcha:2,redbean:2},icon:"./assets/breads/B13_matcha_redbean.png",emoji:"🍵"},{id:"B14_strawberry_danish",num:13,name:"草莓丹麥酥",unlockStage:3,bakeTime:6.5,price:120,shape:"square",color:"#df515c",recipe:{flour_low:3,butter:3,strawberry:3},icon:"./assets/breads/B14_strawberry_danish.png",emoji:"🍓"},{id:"B03_pineapple_bun",num:14,name:"金黃菠蘿包",unlockStage:4,bakeTime:4.5,price:62,shape:"bun",color:"#e4a73d",recipe:{flour_high:4,butter:2,sugar:2,egg:1},icon:"./assets/breads/B03_pineapple_bun.png",emoji:"🥯"},{id:"B15_double_choco_brioche",num:15,name:"雙倍巧克力布里歐",unlockStage:4,bakeTime:7,price:148,shape:"bun",color:"#4c2617",recipe:{flour_high:3,chocolate:4,egg:2,butter:2},icon:"./assets/breads/B15_double_choco_brioche.png",emoji:"🧁"},{id:"B16_basque_cheese_tart",num:16,name:"巴斯克起司塔",unlockStage:4,bakeTime:7,price:135,shape:"tart",color:"#9c5221",recipe:{flour_low:3,cheese:4,egg:2,milk:2},icon:"./assets/breads/B16_basque_cheese_tart.png",emoji:"🥧"},{id:"B17_matcha_shokupan",num:17,name:"宇治抹茶生吐司",unlockStage:4,bakeTime:7.5,price:158,shape:"loaf",color:"#4d7c36",recipe:{flour_high:5,matcha:3,butter:2,milk:2},icon:"./assets/breads/B17_matcha_shokupan.png",emoji:"🍞"},{id:"B18_strawberry_puff",num:18,name:"草莓鮮奶泡芙",unlockStage:4,bakeTime:6.5,price:138,shape:"tart",color:"#e58d6b",recipe:{flour_low:3,strawberry:3,milk:3,egg:2},icon:"./assets/breads/B18_strawberry_puff.png",emoji:"🧁"},{id:"B19_lava_choco_pie",num:19,name:"熔岩巧克力派",unlockStage:5,bakeTime:8,price:198,shape:"tart",color:"#3b1d12",recipe:{flour_low:4,chocolate:5,butter:3,egg:2},icon:"./assets/breads/B19_lava_choco_pie.png",emoji:"🥧"},{id:"B20_royal_mille_feuille",num:20,name:"皇室黃金千層酥",unlockStage:5,bakeTime:8.5,price:218,shape:"square",color:"#d89b3c",recipe:{flour_low:6,butter:5,matcha:2,strawberry:2},icon:"./assets/breads/B20_royal_mille_feuille.png",emoji:"👑"}].map(s=>{var n;let e=0,t=0;for(const[i,r]of Object.entries(s.recipe))e+=r,t+=(((n=Ln[i])==null?void 0:n.pricePerVol)||0)*r;return{...s,totalVol:e,cost:t,profit:s.price-t}}),Nt=Object.fromEntries(Ss.map(s=>[s.id,s])),Vc=[{id:"display_wood",category:"display",name:"木質展示櫃",w:2,h:1,cost:300,refundRate:.7,capacity:12,unlockStage:1,desc:"可擺放 12 個麵包供顧客挑選購買",icon:"./assets/equipment/display_wood.png",emoji:"🥖"},{id:"display_glass",category:"display",name:"玻璃展示櫃",w:2,h:1,cost:650,refundRate:.7,capacity:24,unlockStage:2,desc:"三層玻璃展櫃，可擺放 24 個麵包",icon:"./assets/equipment/display_glass.png",emoji:"🥐"},{id:"display_deluxe",category:"display",name:"精品保溫櫃",w:3,h:1,cost:1200,refundRate:.7,capacity:36,unlockStage:4,desc:"大型保溫精品櫃，可擺放 36 個麵包",icon:"./assets/equipment/display_deluxe.png",emoji:"✨"},{id:"register_standard",category:"register",name:"標準收銀台",w:2,h:1,cost:400,refundRate:.7,checkoutTime:1,maxQueue:8,unlockStage:1,desc:"需店員駐守，每筆結帳固定 1 秒，支援排隊",icon:"./assets/equipment/register_standard.png",emoji:"💵"},{id:"oven_single",category:"oven",name:"單層基礎烤箱",w:2,h:1,cost:450,refundRate:.7,speedMult:1,outputCap:6,unlockStage:1,desc:"生產速度 1.0x，成品暫存 6 個",icon:"./assets/equipment/oven_single.png",emoji:"🔥"},{id:"oven_double",category:"oven",name:"雙層專業烤箱",w:2,h:1,cost:950,refundRate:.7,speedMult:1.5,outputCap:12,unlockStage:2,desc:"生產速度 1.5x，成品暫存 12 個",icon:"./assets/equipment/oven_double.png",emoji:"♨️"},{id:"oven_industrial",category:"oven",name:"工業旋風烤箱",w:2,h:2,cost:1800,refundRate:.7,speedMult:2.2,outputCap:18,unlockStage:4,desc:"生產速度 2.2x，成品暫存 18 個",icon:"./assets/equipment/oven_industrial.png",emoji:"🏭"},{id:"storage_small",category:"storage",name:"小型原料架",w:1,h:1,cost:250,refundRate:.7,volumeCap:100,unlockStage:1,desc:"增加 100 V 材料儲存空間",icon:"./assets/equipment/storage_small.png",emoji:"📦"},{id:"storage_standard",category:"storage",name:"標準原料倉庫",w:2,h:1,cost:550,refundRate:.7,volumeCap:250,unlockStage:2,desc:"增加 250 V 材料儲存空間",icon:"./assets/equipment/storage_standard.png",emoji:"🗄️"},{id:"storage_cold",category:"storage",name:"大型恆溫冷鏈倉",w:2,h:2,cost:1100,refundRate:.7,volumeCap:500,unlockStage:3,desc:"增加 500 V 材料儲存空間",icon:"./assets/equipment/storage_cold.png",emoji:"❄️"}],yt=Object.fromEntries(Vc.map(s=>[s.id,s])),Di=[{id:1,name:"第 1 關・巷口小確幸",startCash:1e4,dailyRent:150,targetDays:10,targetCash:2e4,gridW:14,gridH:10,baseSpawnInterval:4.8,maxCustomers:10,tip:"過關目標：穩健經營滿 10 天，或手頭現金達 $20,000！"},{id:2,name:"第 2 關・上班族早晨",startCash:15e3,dailyRent:250,targetDays:20,targetCash:35e3,gridW:16,gridH:10,baseSpawnInterval:3.5,maxCustomers:16,tip:"過關目標：經營滿 20 天，或手頭現金達 $35,000！善用雙層烤箱與高毛利配方。"},{id:3,name:"第 3 關・街區人氣王",startCash:22e3,dailyRent:400,targetDays:30,targetCash:6e4,gridW:16,gridH:11,baseSpawnInterval:2.6,maxCustomers:22,tip:"過關目標：經營滿 30 天，或手頭現金達 $60,000！建議設置雙收銀台避免排隊流失。"},{id:4,name:"第 4 關・職人烘焙館",startCash:3e4,dailyRent:600,targetDays:40,targetCash:1e5,gridW:18,gridH:11,baseSpawnInterval:2.1,maxCustomers:28,tip:"過關目標：經營滿 40 天，或手頭現金達 $100,000！解鎖巴斯克起司塔與抹茶生吐司。"},{id:5,name:"第 5 關・烘焙大作戰",startCash:45e3,dailyRent:850,targetDays:50,targetCash:16e4,gridW:18,gridH:12,baseSpawnInterval:1.65,maxCustomers:36,tip:"過關目標：經營滿 50 天，或手頭現金達 $160,000！全部 20 種麵包解鎖！"}];/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Aa="170",Wh=0,al=1,$h=2,Hc=1,Gc=2,Rn=3,Un=0,Ht=1,on=2,Qn=0,Ni=1,ll=2,cl=3,hl=4,Xh=5,ui=100,qh=101,jh=102,Yh=103,Kh=104,Zh=200,Qh=201,Jh=202,ed=203,Co=204,Lo=205,td=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,ld=213,cd=214,ko=0,Po=1,Io=2,zi=3,Do=4,No=5,Uo=6,Bo=7,Wc=0,hd=1,dd=2,Jn=0,ud=1,fd=2,pd=3,$c=4,md=5,gd=6,_d=7,dl="attached",xd="detached",Xc=300,Vi=301,Hi=302,Fo=303,Oo=304,Ir=306,Gi=1e3,Kn=1001,Mr=1002,Bt=1003,qc=1004,ms=1005,Xt=1006,fr=1007,kn=1008,Bn=1009,jc=1010,Yc=1011,ws=1012,Ra=1013,pi=1014,cn=1015,Ls=1016,Ca=1017,La=1018,Wi=1020,Kc=35902,Zc=1021,Qc=1022,Qt=1023,Jc=1024,eh=1025,Ui=1026,$i=1027,ka=1028,Pa=1029,th=1030,Ia=1031,Da=1033,pr=33776,mr=33777,gr=33778,_r=33779,zo=35840,Vo=35841,Ho=35842,Go=35843,Wo=36196,$o=37492,Xo=37496,qo=37808,jo=37809,Yo=37810,Ko=37811,Zo=37812,Qo=37813,Jo=37814,ea=37815,ta=37816,na=37817,ia=37818,sa=37819,ra=37820,oa=37821,xr=36492,aa=36494,la=36495,nh=36283,ca=36284,ha=36285,da=36286,Es=2300,Ts=2301,Hr=2302,ul=2400,fl=2401,pl=2402,vd=2500,yd=0,ih=1,ua=2,Md=3200,bd=3201,sh=0,Sd=1,Yn="",At="srgb",Ot="srgb-linear",Dr="linear",st="srgb",xi=7680,ml=519,wd=512,Ed=513,Td=514,rh=515,Ad=516,Rd=517,Cd=518,Ld=519,fa=35044,gl="300 es",Pn=2e3,br=2001;class Ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _l=1234567;const xs=Math.PI/180,Xi=180/Math.PI;function hn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[s&255]+Lt[s>>8&255]+Lt[s>>16&255]+Lt[s>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Mt(s,e,t){return Math.max(e,Math.min(t,s))}function Na(s,e){return(s%e+e)%e}function kd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Pd(s,e,t){return s!==e?(t-s)/(e-s):0}function vs(s,e,t){return(1-t)*s+t*e}function Id(s,e,t,n){return vs(s,e,1-Math.exp(-t*n))}function Dd(s,e=1){return e-Math.abs(Na(s,e*2)-e)}function Nd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ud(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Bd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Fd(s,e){return s+Math.random()*(e-s)}function Od(s){return s*(.5-Math.random())}function zd(s){s!==void 0&&(_l=s);let e=_l+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vd(s){return s*xs}function Hd(s){return s*Xi}function Gd(s){return(s&s-1)===0&&s!==0}function Wd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function $d(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xd(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*d,l*h,l*u,a*c);break;case"YZY":s.set(l*u,a*d,l*h,a*c);break;case"ZXZ":s.set(l*h,l*u,a*d,a*c);break;case"XZX":s.set(a*d,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*d,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function an(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Bi={DEG2RAD:xs,RAD2DEG:Xi,generateUUID:hn,clamp:Mt,euclideanModulo:Na,mapLinear:kd,inverseLerp:Pd,lerp:vs,damp:Id,pingpong:Dd,smoothstep:Nd,smootherstep:Ud,randInt:Bd,randFloat:Fd,randFloatSpread:Od,seededRandom:zd,degToRad:Vd,radToDeg:Hd,isPowerOfTwo:Gd,ceilPowerOfTwo:Wd,floorPowerOfTwo:$d,setQuaternionFromProperEuler:Xd,normalize:nt,denormalize:an};class de{constructor(e=0,t=0){de.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fe{constructor(e,t,n,i,r,o,a,l,c){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=i,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],b=i[1],w=i[4],v=i[7],k=i[2],T=i[5],A=i[8];return r[0]=o*_+a*b+l*k,r[3]=o*m+a*w+l*T,r[6]=o*p+a*v+l*A,r[1]=c*_+d*b+h*k,r[4]=c*m+d*w+h*T,r[7]=c*p+d*v+h*A,r[2]=u*_+f*b+g*k,r[5]=u*m+f*w+g*T,r[8]=u*p+f*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*o-a*c,u=a*l-d*r,f=c*r-o*l,g=t*h+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(i*c-d*n)*_,e[2]=(a*n-i*o)*_,e[3]=u*_,e[4]=(d*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gr.makeScale(e,t)),this}rotate(e){return this.premultiply(Gr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gr=new Fe;function oh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function As(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qd(){const s=As("canvas");return s.style.display="block",s}const xl={};function gs(s){s in xl||(xl[s]=!0,console.warn(s))}function jd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Yd(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Kd(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const We={enabled:!0,workingColorSpace:Ot,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===st&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===st&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Dr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const vl=[.64,.33,.3,.6,.15,.06],yl=[.2126,.7152,.0722],Ml=[.3127,.329],bl=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[Ot]:{primaries:vl,whitePoint:Ml,transfer:Dr,toXYZ:bl,fromXYZ:Sl,luminanceCoefficients:yl,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:vl,whitePoint:Ml,transfer:st,toXYZ:bl,fromXYZ:Sl,luminanceCoefficients:yl,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});let vi;class Zd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vi===void 0&&(vi=As("canvas")),vi.width=e.width,vi.height=e.height;const n=vi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=As("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qd=0;class ah{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Wr(i[o].image)):r.push(Wr(i[o]))}else r=Wr(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Zd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jd=0;class Tt extends Ji{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,n=Kn,i=Kn,r=Xt,o=kn,a=Qt,l=Bn,c=Tt.DEFAULT_ANISOTROPY,d=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=hn(),this.name="",this.source=new ah(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Xc;Tt.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,t=0,n=0,i=1){Qe.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,v=(f+1)/2,k=(p+1)/2,T=(d+u)/4,A=(h+_)/4,L=(g+m)/4;return w>v&&w>k?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=T/n,r=A/n):v>k?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=L/i):k<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(k),n=A/r,i=L/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-_)/b,this.z=(u-d)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class eu extends Ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Tt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ah(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends eu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class lh extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tu extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==u||c!==f||d!==g){let m=1-a;const p=l*u+c*f+d*g+h*_,b=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const k=Math.sqrt(w),T=Math.atan2(k,p*b);m=Math.sin(m*T)/k,a=Math.sin(a*T)/k}const v=a*b;if(l=l*m+u*v,c=c*m+f*v,d=d*m+g*v,h=h*m+_*v,m===1-a){const k=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=k,c*=k,d*=k,h*=k}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+d*h+l*f-c*u,e[t+1]=l*g+d*u+c*h-a*f,e[t+2]=c*g+d*f+a*u-l*h,e[t+3]=d*g-a*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(i/2),h=a(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+i*c-r*l,this._y=i*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-i*a,this._w=o*d-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),d=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=i+l*h+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $r.copy(this).projectOnVector(e),this.sub($r)}reflect(e){return this.sub($r.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $r=new R,wl=new ti;class dn{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,nn):nn.fromBufferAttribute(r,o),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Os.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(e.matrixWorld),this.union(Os)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),zs.subVectors(this.max,os),yi.subVectors(e.a,os),Mi.subVectors(e.b,os),bi.subVectors(e.c,os),Vn.subVectors(Mi,yi),Hn.subVectors(bi,Mi),si.subVectors(yi,bi);let t=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-si.z,si.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,si.z,0,-si.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-si.y,si.x,0];return!Xr(t,yi,Mi,bi,zs)||(t=[1,0,0,0,1,0,0,0,1],!Xr(t,yi,Mi,bi,zs))?!1:(Vs.crossVectors(Vn,Hn),t=[Vs.x,Vs.y,Vs.z],Xr(t,yi,Mi,bi,zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bn=[new R,new R,new R,new R,new R,new R,new R,new R],nn=new R,Os=new dn,yi=new R,Mi=new R,bi=new R,Vn=new R,Hn=new R,si=new R,os=new R,zs=new R,Vs=new R,ri=new R;function Xr(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ri.fromArray(s,r);const a=i.x*Math.abs(ri.x)+i.y*Math.abs(ri.y)+i.z*Math.abs(ri.z),l=e.dot(ri),c=t.dot(ri),d=n.dot(ri);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const nu=new dn,as=new R,qr=new R;class gn{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):nu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);const t=as.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(as,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(qr)),this.expandByPoint(as.copy(e.center).sub(qr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new R,jr=new R,Hs=new R,Gn=new R,Yr=new R,Gs=new R,Kr=new R;class ks{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){jr.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(jr);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Hs),a=Gn.dot(this.direction),l=-Gn.dot(Hs),c=Gn.lengthSq(),d=Math.abs(1-o*o);let h,u,f,g;if(d>0)if(h=o*l-a,u=o*a-l,g=r*d,h>=0)if(u>=-g)if(u<=g){const _=1/d;h*=_,u*=_,f=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(jr).addScaledVector(Hs,u),f}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const n=Sn.dot(this.direction),i=Sn.dot(Sn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,i,r){Yr.subVectors(t,e),Gs.subVectors(n,e),Kr.crossVectors(Yr,Gs);let o=this.direction.dot(Kr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,e);const l=a*this.direction.dot(Gs.crossVectors(Gn,Gs));if(l<0)return null;const c=a*this.direction.dot(Yr.cross(Gn));if(c<0||l+c>o)return null;const d=-a*Gn.dot(Kr);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(e,t,n,i,r,o,a,l,c,d,h,u,f,g,_,m){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,d,h,u,f,g,_,m)}set(e,t,n,i,r,o,a,l,c,d,h,u,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Si.setFromMatrixColumn(e,0).length(),r=1/Si.setFromMatrixColumn(e,1).length(),o=1/Si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=o*d,f=o*h,g=a*d,_=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*d,f=l*h,g=c*d,_=c*h;t[0]=u+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=f*a-g,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*d,f=l*h,g=c*d,_=c*h;t[0]=u-_*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*d,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*d,f=o*h,g=a*d,_=a*h;t[0]=l*d,t[4]=g*c-f,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*d,t[4]=_-u*h,t[8]=g*h+f,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=f*h+g,t[10]=u-_*h}else if(e.order==="XZY"){const u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+_,t[5]=o*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*d,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iu,e,su)}lookAt(e,t,n){const i=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Wn.crossVectors(n,Wt),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Wn.crossVectors(n,Wt)),Wn.normalize(),Ws.crossVectors(Wt,Wn),i[0]=Wn.x,i[4]=Ws.x,i[8]=Wt.x,i[1]=Wn.y,i[5]=Ws.y,i[9]=Wt.y,i[2]=Wn.z,i[6]=Ws.z,i[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],w=n[7],v=n[11],k=n[15],T=i[0],A=i[4],L=i[8],S=i[12],y=i[1],C=i[5],z=i[9],U=i[13],W=i[2],j=i[6],$=i[10],Q=i[14],G=i[3],se=i[7],ue=i[11],be=i[15];return r[0]=o*T+a*y+l*W+c*G,r[4]=o*A+a*C+l*j+c*se,r[8]=o*L+a*z+l*$+c*ue,r[12]=o*S+a*U+l*Q+c*be,r[1]=d*T+h*y+u*W+f*G,r[5]=d*A+h*C+u*j+f*se,r[9]=d*L+h*z+u*$+f*ue,r[13]=d*S+h*U+u*Q+f*be,r[2]=g*T+_*y+m*W+p*G,r[6]=g*A+_*C+m*j+p*se,r[10]=g*L+_*z+m*$+p*ue,r[14]=g*S+_*U+m*Q+p*be,r[3]=b*T+w*y+v*W+k*G,r[7]=b*A+w*C+v*j+k*se,r[11]=b*L+w*z+v*$+k*ue,r[15]=b*S+w*U+v*Q+k*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*h-i*c*h-r*a*u+n*c*u+i*a*f-n*l*f)+_*(+t*l*f-t*c*u+r*o*u-i*o*f+i*c*d-r*l*d)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*d-n*c*d)+p*(-i*a*d-t*l*h+t*a*u+i*o*h-n*o*u+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=h*m*c-_*u*c+_*l*f-a*m*f-h*l*p+a*u*p,w=g*u*c-d*m*c-g*l*f+o*m*f+d*l*p-o*u*p,v=d*_*c-g*h*c+g*a*f-o*_*f-d*a*p+o*h*p,k=g*h*l-d*_*l-g*a*u+o*_*u+d*a*m-o*h*m,T=t*b+n*w+i*v+r*k;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=b*A,e[1]=(_*u*r-h*m*r-_*i*f+n*m*f+h*i*p-n*u*p)*A,e[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*A,e[3]=(h*l*r-a*u*r-h*i*c+n*u*c+a*i*f-n*l*f)*A,e[4]=w*A,e[5]=(d*m*r-g*u*r+g*i*f-t*m*f-d*i*p+t*u*p)*A,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*A,e[7]=(o*u*r-d*l*r+d*i*c-t*u*c-o*i*f+t*l*f)*A,e[8]=v*A,e[9]=(g*h*r-d*_*r-g*n*f+t*_*f+d*n*p-t*h*p)*A,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*A,e[11]=(d*a*r-o*h*r-d*n*c+t*h*c+o*n*f-t*a*f)*A,e[12]=k*A,e[13]=(d*_*i-g*h*i+g*n*u-t*_*u-d*n*m+t*h*m)*A,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*A,e[15]=(o*h*i-d*a*i+d*n*l-t*h*l-o*n*u+t*a*u)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,d*a+n,d*l-i*o,0,c*l-i*a,d*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,h=a+a,u=r*c,f=r*d,g=r*h,_=o*d,m=o*h,p=a*h,b=l*c,w=l*d,v=l*h,k=n.x,T=n.y,A=n.z;return i[0]=(1-(_+p))*k,i[1]=(f+v)*k,i[2]=(g-w)*k,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(u+p))*T,i[6]=(m+b)*T,i[7]=0,i[8]=(g+w)*A,i[9]=(m-b)*A,i[10]=(1-(u+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Si.set(i[0],i[1],i[2]).length();const o=Si.set(i[4],i[5],i[6]).length(),a=Si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],sn.copy(this);const c=1/r,d=1/o,h=1/a;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=d,sn.elements[5]*=d,sn.elements[6]*=d,sn.elements[8]*=h,sn.elements[9]*=h,sn.elements[10]*=h,t.setFromRotationMatrix(sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Pn){const l=this.elements,c=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i);let f,g;if(a===Pn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===br)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Pn){const l=this.elements,c=1/(t-e),d=1/(n-i),h=1/(o-r),u=(t+e)*c,f=(n+i)*d;let g,_;if(a===Pn)g=(o+r)*h,_=-2*h;else if(a===br)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Si=new R,sn=new Ie,iu=new R(0,0,0),su=new R(1,1,1),Wn=new R,Ws=new R,Wt=new R,El=new Ie,Tl=new ti;class mn{constructor(e=0,t=0,n=0,i=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return El.makeRotationFromQuaternion(e),this.setFromRotationMatrix(El,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Ua{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ru=0;const Al=new R,wi=new ti,wn=new Ie,$s=new R,ls=new R,ou=new R,au=new ti,Rl=new R(1,0,0),Cl=new R(0,1,0),Ll=new R(0,0,1),kl={type:"added"},lu={type:"removed"},Ei={type:"childadded",child:null},Zr={type:"childremoved",child:null};class ut extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ut.DEFAULT_UP.clone();const e=new R,t=new mn,n=new ti,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Fe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(Rl,e)}rotateY(e){return this.rotateOnAxis(Cl,e)}rotateZ(e){return this.rotateOnAxis(Ll,e)}translateOnAxis(e,t){return Al.copy(e).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rl,e)}translateY(e){return this.translateOnAxis(Cl,e)}translateZ(e){return this.translateOnAxis(Ll,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$s.copy(e):$s.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(ls,$s,this.up):wn.lookAt($s,ls,this.up),this.quaternion.setFromRotationMatrix(wn),i&&(wn.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(wn),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lu),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,ou),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,au,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ut.DEFAULT_UP=new R(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new R,En=new R,Qr=new R,Tn=new R,Ti=new R,Ai=new R,Pl=new R,Jr=new R,eo=new R,to=new R,no=new Qe,io=new Qe,so=new Qe;class ln{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),rn.subVectors(e,t),i.cross(rn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){rn.subVectors(i,t),En.subVectors(n,t),Qr.subVectors(e,t);const o=rn.dot(rn),a=rn.dot(En),l=rn.dot(Qr),c=En.dot(En),d=En.dot(Qr),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(c*l-a*d)*u,g=(o*d-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(o,Tn.y),l.addScaledVector(a,Tn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(e,t),io.fromBufferAttribute(e,n),so.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(no,r.x),o.addScaledVector(io,r.y),o.addScaledVector(so,r.z),o}static isFrontFacing(e,t,n,i){return rn.subVectors(n,t),En.subVectors(e,t),rn.cross(En).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),rn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return ln.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ti.subVectors(i,n),Ai.subVectors(r,n),Jr.subVectors(e,n);const l=Ti.dot(Jr),c=Ai.dot(Jr);if(l<=0&&c<=0)return t.copy(n);eo.subVectors(e,i);const d=Ti.dot(eo),h=Ai.dot(eo);if(d>=0&&h<=d)return t.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(Ti,o);to.subVectors(e,r);const f=Ti.dot(to),g=Ai.dot(to);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ai,a);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return Pl.subVectors(r,i),a=(h-d)/(h-d+(f-g)),t.copy(i).addScaledVector(Pl,a);const p=1/(m+_+u);return o=_*p,a=u*p,t.copy(n).addScaledVector(Ti,o).addScaledVector(Ai,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function ro(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ce{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=We.workingColorSpace){if(e=Na(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ro(o,r,e+1/3),this.g=ro(o,r,e),this.b=ro(o,r,e-1/3)}return We.toWorkingColorSpace(this,i),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){const n=ch[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return We.fromWorkingColorSpace(kt.copy(this),e),Math.round(Mt(kt.r*255,0,255))*65536+Math.round(Mt(kt.g*255,0,255))*256+Math.round(Mt(kt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(kt.copy(this),t);const n=kt.r,i=kt.g,r=kt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=At){We.fromWorkingColorSpace(kt.copy(this),e);const t=kt.r,n=kt.g,i=kt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(Xs);const n=vs($n.h,Xs.h,t),i=vs($n.s,Xs.s,t),r=vs($n.l,Xs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new Ce;Ce.NAMES=ch;let cu=0;class pn extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=hn(),this.name="",this.blending=Ni,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Lo,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==Lo&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class In extends pn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new R,qs=new de;class Ft{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fa,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qs.fromBufferAttribute(this,t),qs.applyMatrix3(e),this.setXY(t,qs.x,qs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=an(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=an(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=an(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=an(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fa&&(e.usage=this.usage),e}}class hh extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class dh extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}}let hu=0;const Kt=new Ie,oo=new ut,Ri=new R,$t=new dn,cs=new dn,Et=new R;class zt extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(oh(e)?dh:hh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors($t.min,cs.min),$t.expandByPoint(Et),Et.addVectors($t.max,cs.max),$t.expandByPoint(Et)):($t.expandByPoint(cs.min),$t.expandByPoint(cs.max))}$t.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Et.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Et.fromBufferAttribute(a,c),l&&(Ri.fromBufferAttribute(e,c),Et.add(Ri)),i=Math.max(i,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new R,l[L]=new R;const c=new R,d=new R,h=new R,u=new de,f=new de,g=new de,_=new R,m=new R;function p(L,S,y){c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),u.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(C),a[L].add(_),a[S].add(_),a[y].add(_),l[L].add(m),l[S].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,S=b.length;L<S;++L){const y=b[L],C=y.start,z=y.count;for(let U=C,W=C+z;U<W;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const w=new R,v=new R,k=new R,T=new R;function A(L){k.fromBufferAttribute(i,L),T.copy(k);const S=a[L];w.copy(S),w.sub(k.multiplyScalar(k.dot(S))).normalize(),v.crossVectors(T,S);const C=v.dot(l[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,C)}for(let L=0,S=b.length;L<S;++L){const y=b[L],C=y.start,z=y.count;for(let U=C,W=C+z;U<W;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,d=new R,h=new R;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let p=0;p<d;p++)u[g++]=c[f++]}return new Ft(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(i[l]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Il=new Ie,oi=new ks,js=new gn,Dl=new R,Ys=new R,Ks=new R,Zs=new R,ao=new R,Qs=new R,Nl=new R,Js=new R;class he extends ut{constructor(e=new zt,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],h=r[l];d!==0&&(ao.fromBufferAttribute(h,e),o?Qs.addScaledVector(ao,d):Qs.addScaledVector(ao.sub(t),d))}t.add(Qs)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),oi.copy(e.ray).recast(e.near),!(js.containsPoint(oi.origin)===!1&&(oi.intersectSphere(js,Dl)===null||oi.origin.distanceToSquared(Dl)>(e.far-e.near)**2))&&(Il.copy(r).invert(),oi.copy(e.ray).applyMatrix4(Il),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,k=w;v<k;v+=3){const T=a.getX(v),A=a.getX(v+1),L=a.getX(v+2);i=er(this,p,e,n,c,d,h,T,A,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);i=er(this,o,e,n,c,d,h,b,w,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,k=w;v<k;v+=3){const T=v,A=v+1,L=v+2;i=er(this,p,e,n,c,d,h,T,A,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=m,w=m+1,v=m+2;i=er(this,o,e,n,c,d,h,b,w,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function du(s,e,t,n,i,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Un,a),l===null)return null;Js.copy(a),Js.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Js);return c<t.near||c>t.far?null:{distance:c,point:Js.clone(),object:s}}function er(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ys),s.getVertexPosition(l,Ks),s.getVertexPosition(c,Zs);const d=du(s,e,t,n,Ys,Ks,Zs,Nl);if(d){const h=new R;ln.getBarycoord(Nl,Ys,Ks,Zs,h),i&&(d.uv=ln.getInterpolatedAttribute(i,a,l,c,h,new de)),r&&(d.uv1=ln.getInterpolatedAttribute(r,a,l,c,h,new de)),o&&(d.normal=ln.getInterpolatedAttribute(o,a,l,c,h,new R),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new R,materialIndex:0};ln.getNormal(Ys,Ks,Zs,u.normal),d.face=u,d.barycoord=h}return d}class Ne extends zt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(h,2));function g(_,m,p,b,w,v,k,T,A,L,S){const y=v/A,C=k/L,z=v/2,U=k/2,W=T/2,j=A+1,$=L+1;let Q=0,G=0;const se=new R;for(let ue=0;ue<$;ue++){const be=ue*C-U;for(let Ve=0;Ve<j;Ve++){const rt=Ve*y-z;se[_]=rt*b,se[m]=be*w,se[p]=W,c.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[p]=T>0?1:-1,d.push(se.x,se.y,se.z),h.push(Ve/A),h.push(1-ue/L),Q+=1}}for(let ue=0;ue<L;ue++)for(let be=0;be<A;be++){const Ve=u+be+j*ue,rt=u+be+j*(ue+1),q=u+(be+1)+j*(ue+1),te=u+(be+1)+j*ue;l.push(Ve,rt,te),l.push(rt,q,te),G+=6}a.addGroup(f,G,S),f+=G,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ne(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function qi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Dt(s){const e={};for(let t=0;t<s.length;t++){const n=qi(s[t]);for(const i in n)e[i]=n[i]}return e}function uu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function uh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}const fu={clone:qi,merge:Dt};var pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ei extends pn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pu,this.fragmentShader=mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=uu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class fh extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new R,Ul=new de,Bl=new de;class Ut extends fh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z)}getViewSize(e,t){return this.getViewBounds(e,Ul,Bl),t.subVectors(Bl,Ul)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ci=-90,Li=1;class gu extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ut(Ci,Li,e,t);i.layers=this.layers,this.add(i);const r=new Ut(Ci,Li,e,t);r.layers=this.layers,this.add(r);const o=new Ut(Ci,Li,e,t);o.layers=this.layers,this.add(o);const a=new Ut(Ci,Li,e,t);a.layers=this.layers,this.add(a);const l=new Ut(Ci,Li,e,t);l.layers=this.layers,this.add(l);const c=new Ut(Ci,Li,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ph extends Tt{constructor(e,t,n,i,r,o,a,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Vi,super(e,t,n,i,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _u extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ph(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ne(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Qn});r.uniforms.tEquirect.value=t;const o=new he(i,r),a=t.minFilter;return t.minFilter===kn&&(t.minFilter=Xt),new gu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const lo=new R,xu=new R,vu=new Fe;class jn{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=lo.subVectors(n,t).cross(xu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(lo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||vu.getNormalMatrix(e),i=this.coplanarPoint(lo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new gn,tr=new R;class Ba{constructor(e=new jn,t=new jn,n=new jn,i=new jn,r=new jn,o=new jn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],b=i[13],w=i[14],v=i[15];if(n[0].setComponents(l-r,u-c,m-f,v-p).normalize(),n[1].setComponents(l+r,u+c,m+f,v+p).normalize(),n[2].setComponents(l+o,u+d,m+g,v+b).normalize(),n[3].setComponents(l-o,u-d,m-g,v-b).normalize(),n[4].setComponents(l-a,u-h,m-_,v-w).normalize(),t===Pn)n[5].setComponents(l+a,u+h,m+_,v+w).normalize();else if(t===br)n[5].setComponents(a,h,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(tr.x=i.normal.x>0?e.max.x:e.min.x,tr.y=i.normal.y>0?e.max.y:e.min.y,tr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mh(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function yu(s){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];s.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class Nr extends zt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,d=l+1,h=e/a,u=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<d;p++){const b=p*u-o;for(let w=0;w<c;w++){const v=w*h-r;g.push(v,-b,0),_.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const w=b+c*p,v=b+c*(p+1),k=b+1+c*(p+1),T=b+1+c*p;f.push(w,v,T),f.push(v,k,T)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.width,e.height,e.widthSegments,e.heightSegments)}}var Mu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Su=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Au=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ru=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Du=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Nu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$u=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Xu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ju=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ff=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,pf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,If=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,op=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,mp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Lp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Np=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Up=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Op=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Hp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$p=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Xp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Kp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,em=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:Mu,alphahash_pars_fragment:bu,alphamap_fragment:Su,alphamap_pars_fragment:wu,alphatest_fragment:Eu,alphatest_pars_fragment:Tu,aomap_fragment:Au,aomap_pars_fragment:Ru,batching_pars_vertex:Cu,batching_vertex:Lu,begin_vertex:ku,beginnormal_vertex:Pu,bsdfs:Iu,iridescence_fragment:Du,bumpmap_pars_fragment:Nu,clipping_planes_fragment:Uu,clipping_planes_pars_fragment:Bu,clipping_planes_pars_vertex:Fu,clipping_planes_vertex:Ou,color_fragment:zu,color_pars_fragment:Vu,color_pars_vertex:Hu,color_vertex:Gu,common:Wu,cube_uv_reflection_fragment:$u,defaultnormal_vertex:Xu,displacementmap_pars_vertex:qu,displacementmap_vertex:ju,emissivemap_fragment:Yu,emissivemap_pars_fragment:Ku,colorspace_fragment:Zu,colorspace_pars_fragment:Qu,envmap_fragment:Ju,envmap_common_pars_fragment:ef,envmap_pars_fragment:tf,envmap_pars_vertex:nf,envmap_physical_pars_fragment:pf,envmap_vertex:sf,fog_vertex:rf,fog_pars_vertex:of,fog_fragment:af,fog_pars_fragment:lf,gradientmap_pars_fragment:cf,lightmap_pars_fragment:hf,lights_lambert_fragment:df,lights_lambert_pars_fragment:uf,lights_pars_begin:ff,lights_toon_fragment:mf,lights_toon_pars_fragment:gf,lights_phong_fragment:_f,lights_phong_pars_fragment:xf,lights_physical_fragment:vf,lights_physical_pars_fragment:yf,lights_fragment_begin:Mf,lights_fragment_maps:bf,lights_fragment_end:Sf,logdepthbuf_fragment:wf,logdepthbuf_pars_fragment:Ef,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:Af,map_fragment:Rf,map_pars_fragment:Cf,map_particle_fragment:Lf,map_particle_pars_fragment:kf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:If,morphinstance_vertex:Df,morphcolor_vertex:Nf,morphnormal_vertex:Uf,morphtarget_pars_vertex:Bf,morphtarget_vertex:Ff,normal_fragment_begin:Of,normal_fragment_maps:zf,normal_pars_fragment:Vf,normal_pars_vertex:Hf,normal_vertex:Gf,normalmap_pars_fragment:Wf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Xf,clearcoat_pars_fragment:qf,iridescence_pars_fragment:jf,opaque_fragment:Yf,packing:Kf,premultiplied_alpha_fragment:Zf,project_vertex:Qf,dithering_fragment:Jf,dithering_pars_fragment:ep,roughnessmap_fragment:tp,roughnessmap_pars_fragment:np,shadowmap_pars_fragment:ip,shadowmap_pars_vertex:sp,shadowmap_vertex:rp,shadowmask_pars_fragment:op,skinbase_vertex:ap,skinning_pars_vertex:lp,skinning_vertex:cp,skinnormal_vertex:hp,specularmap_fragment:dp,specularmap_pars_fragment:up,tonemapping_fragment:fp,tonemapping_pars_fragment:pp,transmission_fragment:mp,transmission_pars_fragment:gp,uv_pars_fragment:_p,uv_pars_vertex:xp,uv_vertex:vp,worldpos_vertex:yp,background_vert:Mp,background_frag:bp,backgroundCube_vert:Sp,backgroundCube_frag:wp,cube_vert:Ep,cube_frag:Tp,depth_vert:Ap,depth_frag:Rp,distanceRGBA_vert:Cp,distanceRGBA_frag:Lp,equirect_vert:kp,equirect_frag:Pp,linedashed_vert:Ip,linedashed_frag:Dp,meshbasic_vert:Np,meshbasic_frag:Up,meshlambert_vert:Bp,meshlambert_frag:Fp,meshmatcap_vert:Op,meshmatcap_frag:zp,meshnormal_vert:Vp,meshnormal_frag:Hp,meshphong_vert:Gp,meshphong_frag:Wp,meshphysical_vert:$p,meshphysical_frag:Xp,meshtoon_vert:qp,meshtoon_frag:jp,points_vert:Yp,points_frag:Kp,shadow_vert:Zp,shadow_frag:Qp,sprite_vert:Jp,sprite_frag:em},ne={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},fn={basic:{uniforms:Dt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Dt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Dt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Dt([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Dt([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Dt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Dt([ne.points,ne.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Dt([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Dt([ne.common,ne.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Dt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Dt([ne.sprite,ne.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Dt([ne.common,ne.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Dt([ne.lights,ne.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};fn.physical={uniforms:Dt([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const nr={r:0,b:0,g:0},li=new mn,tm=new Ie;function nm(s,e,t,n,i,r,o){const a=new Ce(0);let l=r===!0?0:1,c,d,h=null,u=0,f=null;function g(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?t:e).get(w)),w}function _(b){let w=!1;const v=g(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),w=!0);const k=s.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,w){const v=g(w);v&&(v.isCubeTexture||v.mapping===Ir)?(d===void 0&&(d=new he(new Ne(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:qi(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(k,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),li.copy(w.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(li)),d.material.toneMapped=We.getTransfer(v.colorSpace)!==st,(h!==v||u!==v.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new he(new Nr(2,2),new ei({name:"BackgroundMaterial",uniforms:qi(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=We.getTransfer(v.colorSpace)!==st,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,w){b.getRGB(nr,uh(s)),n.buffers.color.setClear(nr.r,nr.g,nr.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),l=w,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:m}}function im(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(y,C,z,U,W){let j=!1;const $=h(U,z,C);r!==$&&(r=$,c(r.object)),j=f(y,U,z,W),j&&g(y,U,z,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(y,C,z,U),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function d(y){return s.deleteVertexArray(y)}function h(y,C,z){const U=z.wireframe===!0;let W=n[y.id];W===void 0&&(W={},n[y.id]=W);let j=W[C.id];j===void 0&&(j={},W[C.id]=j);let $=j[U];return $===void 0&&($=u(l()),j[U]=$),$}function u(y){const C=[],z=[],U=[];for(let W=0;W<t;W++)C[W]=0,z[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,C,z,U){const W=r.attributes,j=C.attributes;let $=0;const Q=z.getAttributes();for(const G in Q)if(Q[G].location>=0){const ue=W[G];let be=j[G];if(be===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(be=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(be=y.instanceColor)),ue===void 0||ue.attribute!==be||be&&ue.data!==be.data)return!0;$++}return r.attributesNum!==$||r.index!==U}function g(y,C,z,U){const W={},j=C.attributes;let $=0;const Q=z.getAttributes();for(const G in Q)if(Q[G].location>=0){let ue=j[G];ue===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor));const be={};be.attribute=ue,ue&&ue.data&&(be.data=ue.data),W[G]=be,$++}r.attributes=W,r.attributesNum=$,r.index=U}function _(){const y=r.newAttributes;for(let C=0,z=y.length;C<z;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){const z=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;z[y]=1,U[y]===0&&(s.enableVertexAttribArray(y),U[y]=1),W[y]!==C&&(s.vertexAttribDivisor(y,C),W[y]=C)}function b(){const y=r.newAttributes,C=r.enabledAttributes;for(let z=0,U=C.length;z<U;z++)C[z]!==y[z]&&(s.disableVertexAttribArray(z),C[z]=0)}function w(y,C,z,U,W,j,$){$===!0?s.vertexAttribIPointer(y,C,z,W,j):s.vertexAttribPointer(y,C,z,U,W,j)}function v(y,C,z,U){_();const W=U.attributes,j=z.getAttributes(),$=C.defaultAttributeValues;for(const Q in j){const G=j[Q];if(G.location>=0){let se=W[Q];if(se===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),se!==void 0){const ue=se.normalized,be=se.itemSize,Ve=e.get(se);if(Ve===void 0)continue;const rt=Ve.buffer,q=Ve.type,te=Ve.bytesPerElement,ve=q===s.INT||q===s.UNSIGNED_INT||se.gpuType===Ra;if(se.isInterleavedBufferAttribute){const re=se.data,Re=re.stride,De=se.offset;if(re.isInstancedInterleavedBuffer){for(let He=0;He<G.locationSize;He++)p(G.location+He,re.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let He=0;He<G.locationSize;He++)m(G.location+He);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let He=0;He<G.locationSize;He++)w(G.location+He,be/G.locationSize,q,ue,Re*te,(De+be/G.locationSize*He)*te,ve)}else{if(se.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)p(G.location+re,se.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let re=0;re<G.locationSize;re++)m(G.location+re);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let re=0;re<G.locationSize;re++)w(G.location+re,be/G.locationSize,q,ue,be*te,be/G.locationSize*re*te,ve)}}else if($!==void 0){const ue=$[Q];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(G.location,ue);break;case 3:s.vertexAttrib3fv(G.location,ue);break;case 4:s.vertexAttrib4fv(G.location,ue);break;default:s.vertexAttrib1fv(G.location,ue)}}}}b()}function k(){L();for(const y in n){const C=n[y];for(const z in C){const U=C[z];for(const W in U)d(U[W].object),delete U[W];delete C[z]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const z in C){const U=C[z];for(const W in U)d(U[W].object),delete U[W];delete C[z]}delete n[y.id]}function A(y){for(const C in n){const z=n[C];if(z[y.id]===void 0)continue;const U=z[y.id];for(const W in U)d(U[W].object),delete U[W];delete z[y.id]}}function L(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:k,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function sm(s,e,t){let n;function i(c){n=c}function r(c,d){s.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function a(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];t.update(f,n,1)}function l(c,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*u[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Qt&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===Ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Bn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==cn&&!L)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:k,maxSamples:T}}function om(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new jn,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?d(null):c();else{const b=r?0:n,w=b*4;let v=p.clippingState||null;l.value=v,v=d(g,u,w,f);for(let k=0;k!==w;++k)v[k]=t[k];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,v=f;w!==_;++w,v+=4)o.copy(h[w]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function am(s){let e=new WeakMap;function t(o,a){return a===Fo?o.mapping=Vi:a===Oo&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fo||a===Oo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new _u(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Fa extends fh{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ii=4,Fl=[.125,.215,.35,.446,.526,.582],fi=20,co=new Fa,Ol=new Ce;let ho=null,uo=0,fo=0,po=!1;const di=(1+Math.sqrt(5))/2,ki=1/di,zl=[new R(-di,ki,0),new R(di,ki,0),new R(-ki,0,di),new R(ki,0,di),new R(0,di,-ki),new R(0,di,ki),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Vl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ho,uo,fo),this._renderer.xr.enabled=po,e.scissorTest=!1,ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Hi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Ls,format:Qt,colorSpace:Ot,depthBuffer:!1},i=Hl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lm(r)),this._blurMaterial=cm(r,e,t)}return i}_compileMaterial(e){const t=new he(this._lodPlanes[0],e);this._renderer.compile(t,co)}_sceneToCubeUV(e,t,n,i){const a=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Ol),d.toneMapping=Jn,d.autoClear=!1;const f=new In({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new he(new Ne,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Ol),_=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const w=this._cubeSize;ir(i,b*w,p>2?w:0,w,w),d.setRenderTarget(i),_&&d.render(g,a),d.render(e,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Vi||e.mapping===Hi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ir(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,co)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zl[(i-r-1)%zl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new he(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fi-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):fi;m>fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fi}`);const p=[];let b=0;for(let A=0;A<fi;++A){const L=A/_,S=Math.exp(-L*L/2);p.push(S),A===0?b+=S:A<m&&(b+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:w}=this;u.dTheta.value=g,u.mipInt.value=w-n;const v=this._sizeLods[i],k=3*v*(i>w-Ii?i-w+Ii:0),T=4*(this._cubeSize-v);ir(t,k,T,3*v,2*v),l.setRenderTarget(t),l.render(h,co)}}function lm(s){const e=[],t=[],n=[];let i=s;const r=s-Ii+1+Fl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Ii?l=Fl[o-s+Ii-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),w=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,L=T>2?0:-1,S=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];b.set(S,_*g*T),w.set(u,m*g*T);const y=[T,T,T,T,T,T];v.set(y,p*g*T)}const k=new zt;k.setAttribute("position",new Ft(b,_)),k.setAttribute("uv",new Ft(w,m)),k.setAttribute("faceIndex",new Ft(v,p)),e.push(k),i>Ii&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hl(s,e,t){const n=new mi(s,e,t);return n.texture.mapping=Ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function cm(s,e,t){const n=new Float32Array(fi),i=new R(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Gl(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Wl(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Oa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hm(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fo||l===Oo,d=l===Vi||l===Hi;if(c||d){let h=e.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Vl(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&i(f)?(t===null&&(t=new Vl(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function dm(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&gs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function um(s,e,t,n){const i={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}u.removeEventListener("dispose",o),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const g in u)e.update(u[g],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],s.ARRAY_BUFFER)}}function c(h){const u=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let w=0,v=b.length;w<v;w+=3){const k=b[w+0],T=b[w+1],A=b[w+2];u.push(k,T,T,A,A,k)}}else if(g!==void 0){const b=g.array;_=g.version;for(let w=0,v=b.length/3-1;w<v;w+=3){const k=w+0,T=w+1,A=w+2;u.push(k,T,T,A,A,k)}}else return;const m=new(oh(u)?dh:hh)(u,1);m.version=_;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function d(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function fm(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,u*o,g),t.update(f,n,g))}function d(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(u,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function pm(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function mm(s,e,t){const n=new WeakMap,i=new Qe;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let y=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let k=a.attributes.position.count*v,T=1;k>e.maxTextureSize&&(T=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const A=new Float32Array(k*T*4*h),L=new lh(A,k,T,h);L.type=cn,L.needsUpdate=!0;const S=v*4;for(let C=0;C<h;C++){const z=p[C],U=b[C],W=w[C],j=k*T*4*C;for(let $=0;$<z.count;$++){const Q=$*S;g===!0&&(i.fromBufferAttribute(z,$),A[j+Q+0]=i.x,A[j+Q+1]=i.y,A[j+Q+2]=i.z,A[j+Q+3]=0),_===!0&&(i.fromBufferAttribute(U,$),A[j+Q+4]=i.x,A[j+Q+5]=i.y,A[j+Q+6]=i.z,A[j+Q+7]=0),m===!0&&(i.fromBufferAttribute(W,$),A[j+Q+8]=i.x,A[j+Q+9]=i.y,A[j+Q+10]=i.z,A[j+Q+11]=W.itemSize===4?i.w:1)}}u={count:h,texture:L,size:new de(k,T)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function gm(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,h=e.get(l,d);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class gh extends Tt{constructor(e,t,n,i,r,o,a,l,c,d=Ui){if(d!==Ui&&d!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ui&&(n=pi),n===void 0&&d===$i&&(n=Wi),super(null,i,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Bt,this.minFilter=l!==void 0?l:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const _h=new Tt,$l=new gh(1,1),xh=new lh,vh=new tu,yh=new ph,Xl=[],ql=[],jl=new Float32Array(16),Yl=new Float32Array(9),Kl=new Float32Array(4);function es(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Xl[i];if(r===void 0&&(r=new Float32Array(i),Xl[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function St(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ur(s,e){let t=ql[e];t===void 0&&(t=new Int32Array(e),ql[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function _m(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function xm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2fv(this.addr,e),wt(t,e)}}function vm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;s.uniform3fv(this.addr,e),wt(t,e)}}function ym(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4fv(this.addr,e),wt(t,e)}}function Mm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;Kl.set(n),s.uniformMatrix2fv(this.addr,!1,Kl),wt(t,n)}}function bm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;Yl.set(n),s.uniformMatrix3fv(this.addr,!1,Yl),wt(t,n)}}function Sm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;jl.set(n),s.uniformMatrix4fv(this.addr,!1,jl),wt(t,n)}}function wm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Em(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2iv(this.addr,e),wt(t,e)}}function Tm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3iv(this.addr,e),wt(t,e)}}function Am(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4iv(this.addr,e),wt(t,e)}}function Rm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Cm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2uiv(this.addr,e),wt(t,e)}}function Lm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3uiv(this.addr,e),wt(t,e)}}function km(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4uiv(this.addr,e),wt(t,e)}}function Pm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?($l.compareFunction=rh,r=$l):r=_h,t.setTexture2D(e||r,i)}function Im(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||vh,i)}function Dm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||yh,i)}function Nm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||xh,i)}function Um(s){switch(s){case 5126:return _m;case 35664:return xm;case 35665:return vm;case 35666:return ym;case 35674:return Mm;case 35675:return bm;case 35676:return Sm;case 5124:case 35670:return wm;case 35667:case 35671:return Em;case 35668:case 35672:return Tm;case 35669:case 35673:return Am;case 5125:return Rm;case 36294:return Cm;case 36295:return Lm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Nm}}function Bm(s,e){s.uniform1fv(this.addr,e)}function Fm(s,e){const t=es(e,this.size,2);s.uniform2fv(this.addr,t)}function Om(s,e){const t=es(e,this.size,3);s.uniform3fv(this.addr,t)}function zm(s,e){const t=es(e,this.size,4);s.uniform4fv(this.addr,t)}function Vm(s,e){const t=es(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Hm(s,e){const t=es(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Gm(s,e){const t=es(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Wm(s,e){s.uniform1iv(this.addr,e)}function $m(s,e){s.uniform2iv(this.addr,e)}function Xm(s,e){s.uniform3iv(this.addr,e)}function qm(s,e){s.uniform4iv(this.addr,e)}function jm(s,e){s.uniform1uiv(this.addr,e)}function Ym(s,e){s.uniform2uiv(this.addr,e)}function Km(s,e){s.uniform3uiv(this.addr,e)}function Zm(s,e){s.uniform4uiv(this.addr,e)}function Qm(s,e,t){const n=this.cache,i=e.length,r=Ur(t,i);St(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||_h,r[o])}function Jm(s,e,t){const n=this.cache,i=e.length,r=Ur(t,i);St(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||vh,r[o])}function eg(s,e,t){const n=this.cache,i=e.length,r=Ur(t,i);St(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||yh,r[o])}function tg(s,e,t){const n=this.cache,i=e.length,r=Ur(t,i);St(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||xh,r[o])}function ng(s){switch(s){case 5126:return Bm;case 35664:return Fm;case 35665:return Om;case 35666:return zm;case 35674:return Vm;case 35675:return Hm;case 35676:return Gm;case 5124:case 35670:return Wm;case 35667:case 35671:return $m;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return jm;case 36294:return Ym;case 36295:return Km;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return tg}}class ig{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Um(t.type)}}class sg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ng(t.type)}}class rg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function Zl(s,e){s.seq.push(e),s.map[e.id]=e}function og(s,e,t){const n=s.name,i=n.length;for(mo.lastIndex=0;;){const r=mo.exec(n),o=mo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Zl(t,c===void 0?new ig(a,s,e):new sg(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new rg(a),Zl(t,h)),t=h}}}class vr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);og(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Ql(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const ag=37297;let lg=0;function cg(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Jl=new Fe;function hg(s){We._getMatrix(Jl,We.workingColorSpace,s);const e=`mat3( ${Jl.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(s)){case Dr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ec(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+cg(s.getShaderSource(e),o)}else return i}function dg(s,e){const t=hg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ug(s,e){let t;switch(e){case ud:t="Linear";break;case fd:t="Reinhard";break;case pd:t="Cineon";break;case $c:t="ACESFilmic";break;case gd:t="AgX";break;case _d:t="Neutral";break;case md:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sr=new R;function fg(){We.getLuminanceCoefficients(sr);const s=sr.x.toFixed(4),e=sr.y.toFixed(4),t=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function mg(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function _s(s){return s!==""}function tc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function pa(s){return s.replace(_g,vg)}const xg=new Map;function vg(s,e){let t=ze[e];if(t===void 0){const n=xg.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pa(t)}const yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(s){return s.replace(yg,Mg)}function Mg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Gc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function Sg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Vi:case Hi:e="ENVMAP_TYPE_CUBE";break;case Ir:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Hi:e="ENVMAP_MODE_REFRACTION";break}return e}function Eg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wc:e="ENVMAP_BLENDING_MULTIPLY";break;case hd:e="ENVMAP_BLENDING_MIX";break;case dd:e="ENVMAP_BLENDING_ADD";break}return e}function Tg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ag(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=bg(t),c=Sg(t),d=wg(t),h=Eg(t),u=Tg(t),f=pg(t),g=mg(r),_=i.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_s).join(`
`),p.length>0&&(p+=`
`)):(m=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Jn?ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,dg("linearToOutputTexel",t.outputColorSpace),fg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_s).join(`
`)),o=pa(o),o=tc(o,t),o=nc(o,t),a=pa(a),a=tc(a,t),a=nc(a,t),o=ic(o),a=ic(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=b+m+o,v=b+p+a,k=Ql(i,i.VERTEX_SHADER,w),T=Ql(i,i.FRAGMENT_SHADER,v);i.attachShader(_,k),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(C){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(k).trim(),W=i.getShaderInfoLog(T).trim();let j=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,k,T);else{const Q=ec(i,k,"vertex"),G=ec(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+Q+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(U===""||W==="")&&($=!1);$&&(C.diagnostics={runnable:j,programLog:z,vertexShader:{log:U,prefix:m},fragmentShader:{log:W,prefix:p}})}i.deleteShader(k),i.deleteShader(T),L=new vr(i,_),S=gg(i,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,ag)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=k,this.fragmentShader=T,this}let Rg=0;class Cg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Lg(e),t.set(e,n)),n}}class Lg{constructor(e){this.id=Rg++,this.code=e,this.usedTimes=0}}function kg(s,e,t,n,i,r,o){const a=new Ua,l=new Cg,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,z,U){const W=z.fog,j=U.geometry,$=S.isMeshStandardMaterial?z.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||$),G=Q&&Q.mapping===Ir?Q.image.height:null,se=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,be=ue!==void 0?ue.length:0;let Ve=0;j.morphAttributes.position!==void 0&&(Ve=1),j.morphAttributes.normal!==void 0&&(Ve=2),j.morphAttributes.color!==void 0&&(Ve=3);let rt,q,te,ve;if(se){const tt=fn[se];rt=tt.vertexShader,q=tt.fragmentShader}else rt=S.vertexShader,q=S.fragmentShader,l.update(S),te=l.getVertexShaderID(S),ve=l.getFragmentShaderID(S);const re=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),De=U.isInstancedMesh===!0,He=U.isBatchedMesh===!0,pt=!!S.map,Ye=!!S.matcap,_t=!!Q,N=!!S.aoMap,jt=!!S.lightMap,$e=!!S.bumpMap,Xe=!!S.normalMap,we=!!S.displacementMap,lt=!!S.emissiveMap,Se=!!S.metalnessMap,E=!!S.roughnessMap,x=S.anisotropy>0,B=S.clearcoat>0,Y=S.dispersion>0,Z=S.iridescence>0,X=S.sheen>0,ye=S.transmission>0,oe=x&&!!S.anisotropyMap,fe=B&&!!S.clearcoatMap,Ke=B&&!!S.clearcoatNormalMap,J=B&&!!S.clearcoatRoughnessMap,pe=Z&&!!S.iridescenceMap,Te=Z&&!!S.iridescenceThicknessMap,Le=X&&!!S.sheenColorMap,me=X&&!!S.sheenRoughnessMap,qe=!!S.specularMap,Oe=!!S.specularColorMap,ot=!!S.specularIntensityMap,P=ye&&!!S.transmissionMap,ie=ye&&!!S.thicknessMap,H=!!S.gradientMap,K=!!S.alphaMap,ce=S.alphaTest>0,ae=!!S.alphaHash,Ue=!!S.extensions;let mt=Jn;S.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(mt=s.toneMapping);const Ct={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:rt,fragmentShader:q,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:ve,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:He,batchingColor:He&&U._colorsTexture!==null,instancing:De,instancingColor:De&&U.instanceColor!==null,instancingMorph:De&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ot,alphaToCoverage:!!S.alphaToCoverage,map:pt,matcap:Ye,envMap:_t,envMapMode:_t&&Q.mapping,envMapCubeUVHeight:G,aoMap:N,lightMap:jt,bumpMap:$e,normalMap:Xe,displacementMap:u&&we,emissiveMap:lt,normalMapObjectSpace:Xe&&S.normalMapType===Sd,normalMapTangentSpace:Xe&&S.normalMapType===sh,metalnessMap:Se,roughnessMap:E,anisotropy:x,anisotropyMap:oe,clearcoat:B,clearcoatMap:fe,clearcoatNormalMap:Ke,clearcoatRoughnessMap:J,dispersion:Y,iridescence:Z,iridescenceMap:pe,iridescenceThicknessMap:Te,sheen:X,sheenColorMap:Le,sheenRoughnessMap:me,specularMap:qe,specularColorMap:Oe,specularIntensityMap:ot,transmission:ye,transmissionMap:P,thicknessMap:ie,gradientMap:H,opaque:S.transparent===!1&&S.blending===Ni&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:ce,alphaHash:ae,combine:S.combine,mapUv:pt&&_(S.map.channel),aoMapUv:N&&_(S.aoMap.channel),lightMapUv:jt&&_(S.lightMap.channel),bumpMapUv:$e&&_(S.bumpMap.channel),normalMapUv:Xe&&_(S.normalMap.channel),displacementMapUv:we&&_(S.displacementMap.channel),emissiveMapUv:lt&&_(S.emissiveMap.channel),metalnessMapUv:Se&&_(S.metalnessMap.channel),roughnessMapUv:E&&_(S.roughnessMap.channel),anisotropyMapUv:oe&&_(S.anisotropyMap.channel),clearcoatMapUv:fe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:me&&_(S.sheenRoughnessMap.channel),specularMapUv:qe&&_(S.specularMap.channel),specularColorMapUv:Oe&&_(S.specularColorMap.channel),specularIntensityMapUv:ot&&_(S.specularIntensityMap.channel),transmissionMapUv:P&&_(S.transmissionMap.channel),thicknessMapUv:ie&&_(S.thicknessMap.channel),alphaMapUv:K&&_(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Xe||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!j.attributes.uv&&(pt||K),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Re,skinning:U.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ve,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:mt,decodeVideoTexture:pt&&S.map.isVideoTexture===!0&&We.getTransfer(S.map.colorSpace)===st,decodeVideoTextureEmissive:lt&&S.emissiveMap.isVideoTexture===!0&&We.getTransfer(S.emissiveMap.colorSpace)===st,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===Ht,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ue&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&S.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(y,S),w(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function b(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function w(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const y=g[S.type];let C;if(y){const z=fn[y];C=fu.clone(z.uniforms)}else C=S.uniforms;return C}function k(S,y){let C;for(let z=0,U=d.length;z<U;z++){const W=d[z];if(W.cacheKey===y){C=W,++C.usedTimes;break}}return C===void 0&&(C=new Ag(s,y,S,r),d.push(C)),C}function T(S){if(--S.usedTimes===0){const y=d.indexOf(S);d[y]=d[d.length-1],d.pop(),S.destroy()}}function A(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:k,releaseProgram:T,releaseShaderCache:A,programs:d,dispose:L}}function Pg(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Ig(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function rc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function oc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,u,f,g,_,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,u,f,g,_,m){const p=o(h,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(h,u,f,g,_,m){const p=o(h,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||Ig),n.length>1&&n.sort(u||rc),i.length>1&&i.sort(u||rc)}function d(){for(let h=e,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:d,sort:c}}function Dg(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new oc,s.set(n,[o])):i>=r.length?(o=new oc,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ng(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ce};break;case"SpotLight":t={position:new R,direction:new R,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function Ug(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Bg=0;function Fg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Og(s){const e=new Ng,t=Ug(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new Ie,o=new Ie;function a(c){let d=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,w=0,v=0,k=0,T=0,A=0;c.sort(Fg);for(let S=0,y=c.length;S<y;S++){const C=c[S],z=C.color,U=C.intensity,W=C.distance,j=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=z.r*U,h+=z.g*U,u+=z.b*U;else if(C.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(C.sh.coefficients[$],U);A++}else if(C.isDirectionalLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,G=t.get(C);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=C.shadow.matrix,b++}n.directional[f]=$,f++}else if(C.isSpotLight){const $=e.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(z).multiplyScalar(U),$.distance=W,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[_]=$;const Q=C.shadow;if(C.map&&(n.spotLightMap[k]=C.map,k++,Q.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=Q.matrix,C.castShadow){const G=t.get(C);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=j,v++}_++}else if(C.isRectAreaLight){const $=e.get(C);$.color.copy(z).multiplyScalar(U),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=$,m++}else if(C.isPointLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){const Q=C.shadow,G=t.get(C);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=$,g++}else if(C.isHemisphereLight){const $=e.get(C);$.skyColor.copy(C.color).multiplyScalar(U),$.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=$,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==w||L.numSpotShadows!==v||L.numSpotMaps!==k||L.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+k-T,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=w,L.numSpotShadows=v,L.numSpotMaps=k,L.numLightProbes=A,n.version=Bg++)}function l(c,d){let h=0,u=0,f=0,g=0,_=0;const m=d.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const w=c[p];if(w.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),h++}else if(w.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(w.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function ac(s){const e=new Og(s),t=[],n=[];function i(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function zg(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new ac(s),e.set(i,[a])):r>=o.length?(a=new ac(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Vg extends pn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hg extends pn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $g(s,e,t){let n=new Ba;const i=new de,r=new de,o=new Qe,a=new Vg({depthPacking:bd}),l=new Hg,c={},d=t.maxTextureSize,h={[Un]:Ht,[Ht]:Un,[on]:on},u=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Gg,fragmentShader:Wg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new zt;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new he(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let p=this.type;this.render=function(T,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Qn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const U=p!==Rn&&this.type===Rn,W=p===Rn&&this.type!==Rn;for(let j=0,$=T.length;j<$;j++){const Q=T[j],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const se=G.getFrameExtents();if(i.multiply(se),r.copy(G.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/se.x),i.x=r.x*se.x,G.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/se.y),i.y=r.y*se.y,G.mapSize.y=r.y)),G.map===null||U===!0||W===!0){const be=this.type!==Rn?{minFilter:Bt,magFilter:Bt}:{};G.map!==null&&G.map.dispose(),G.map=new mi(i.x,i.y,be),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const ue=G.getViewportCount();for(let be=0;be<ue;be++){const Ve=G.getViewport(be);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),z.viewport(o),G.updateMatrices(Q,be),n=G.getFrustum(),v(A,L,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Rn&&b(G,L),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,C)};function b(T,A){const L=e.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new mi(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,L,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,L,f,_,null)}function w(T,A,L,S){let y=null;const C=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)y=C;else if(y=L.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=y.uuid,U=A.uuid;let W=c[z];W===void 0&&(W={},c[z]=W);let j=W[U];j===void 0&&(j=y.clone(),W[U]=j,A.addEventListener("dispose",k)),y=j}if(y.visible=A.visible,y.wireframe=A.wireframe,S===Rn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=s.properties.get(y);z.light=L}return y}function v(T,A,L,S,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Rn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const U=e.update(T),W=T.material;if(Array.isArray(W)){const j=U.groups;for(let $=0,Q=j.length;$<Q;$++){const G=j[$],se=W[G.materialIndex];if(se&&se.visible){const ue=w(T,se,S,y);T.onBeforeShadow(s,T,A,L,U,ue,G),s.renderBufferDirect(L,null,U,ue,T,G),T.onAfterShadow(s,T,A,L,U,ue,G)}}}else if(W.visible){const j=w(T,W,S,y);T.onBeforeShadow(s,T,A,L,U,j,null),s.renderBufferDirect(L,null,U,j,T,null),T.onAfterShadow(s,T,A,L,U,j,null)}}const z=T.children;for(let U=0,W=z.length;U<W;U++)v(z[U],A,L,S,y)}function k(T){T.target.removeEventListener("dispose",k);for(const L in c){const S=c[L],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Xg={[ko]:Po,[Io]:Uo,[Do]:Bo,[zi]:No,[Po]:ko,[Uo]:Io,[Bo]:Do,[No]:zi};function qg(s,e){function t(){let P=!1;const ie=new Qe;let H=null;const K=new Qe(0,0,0,0);return{setMask:function(ce){H!==ce&&!P&&(s.colorMask(ce,ce,ce,ce),H=ce)},setLocked:function(ce){P=ce},setClear:function(ce,ae,Ue,mt,Ct){Ct===!0&&(ce*=mt,ae*=mt,Ue*=mt),ie.set(ce,ae,Ue,mt),K.equals(ie)===!1&&(s.clearColor(ce,ae,Ue,mt),K.copy(ie))},reset:function(){P=!1,H=null,K.set(-1,0,0,0)}}}function n(){let P=!1,ie=!1,H=null,K=null,ce=null;return{setReversed:function(ae){if(ie!==ae){const Ue=e.get("EXT_clip_control");ie?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);const mt=ce;ce=null,this.setClear(mt)}ie=ae},getReversed:function(){return ie},setTest:function(ae){ae?re(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(ae){H!==ae&&!P&&(s.depthMask(ae),H=ae)},setFunc:function(ae){if(ie&&(ae=Xg[ae]),K!==ae){switch(ae){case ko:s.depthFunc(s.NEVER);break;case Po:s.depthFunc(s.ALWAYS);break;case Io:s.depthFunc(s.LESS);break;case zi:s.depthFunc(s.LEQUAL);break;case Do:s.depthFunc(s.EQUAL);break;case No:s.depthFunc(s.GEQUAL);break;case Uo:s.depthFunc(s.GREATER);break;case Bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ae}},setLocked:function(ae){P=ae},setClear:function(ae){ce!==ae&&(ie&&(ae=1-ae),s.clearDepth(ae),ce=ae)},reset:function(){P=!1,H=null,K=null,ce=null,ie=!1}}}function i(){let P=!1,ie=null,H=null,K=null,ce=null,ae=null,Ue=null,mt=null,Ct=null;return{setTest:function(tt){P||(tt?re(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(tt){ie!==tt&&!P&&(s.stencilMask(tt),ie=tt)},setFunc:function(tt,Jt,yn){(H!==tt||K!==Jt||ce!==yn)&&(s.stencilFunc(tt,Jt,yn),H=tt,K=Jt,ce=yn)},setOp:function(tt,Jt,yn){(ae!==tt||Ue!==Jt||mt!==yn)&&(s.stencilOp(tt,Jt,yn),ae=tt,Ue=Jt,mt=yn)},setLocked:function(tt){P=tt},setClear:function(tt){Ct!==tt&&(s.clearStencil(tt),Ct=tt)},reset:function(){P=!1,ie=null,H=null,K=null,ce=null,ae=null,Ue=null,mt=null,Ct=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,w=null,v=null,k=null,T=null,A=new Ce(0,0,0),L=0,S=!1,y=null,C=null,z=null,U=null,W=null;const j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Q=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=Q>=2);let se=null,ue={};const be=s.getParameter(s.SCISSOR_BOX),Ve=s.getParameter(s.VIEWPORT),rt=new Qe().fromArray(be),q=new Qe().fromArray(Ve);function te(P,ie,H,K){const ce=new Uint8Array(4),ae=s.createTexture();s.bindTexture(P,ae),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<H;Ue++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D(ie+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return ae}const ve={};ve[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(s.DEPTH_TEST),o.setFunc(zi),$e(!1),Xe(al),re(s.CULL_FACE),N(Qn);function re(P){d[P]!==!0&&(s.enable(P),d[P]=!0)}function Re(P){d[P]!==!1&&(s.disable(P),d[P]=!1)}function De(P,ie){return h[P]!==ie?(s.bindFramebuffer(P,ie),h[P]=ie,P===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ie),P===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ie),!0):!1}function He(P,ie){let H=f,K=!1;if(P){H=u.get(ie),H===void 0&&(H=[],u.set(ie,H));const ce=P.textures;if(H.length!==ce.length||H[0]!==s.COLOR_ATTACHMENT0){for(let ae=0,Ue=ce.length;ae<Ue;ae++)H[ae]=s.COLOR_ATTACHMENT0+ae;H.length=ce.length,K=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,K=!0);K&&s.drawBuffers(H)}function pt(P){return g!==P?(s.useProgram(P),g=P,!0):!1}const Ye={[ui]:s.FUNC_ADD,[qh]:s.FUNC_SUBTRACT,[jh]:s.FUNC_REVERSE_SUBTRACT};Ye[Yh]=s.MIN,Ye[Kh]=s.MAX;const _t={[Zh]:s.ZERO,[Qh]:s.ONE,[Jh]:s.SRC_COLOR,[Co]:s.SRC_ALPHA,[rd]:s.SRC_ALPHA_SATURATE,[id]:s.DST_COLOR,[td]:s.DST_ALPHA,[ed]:s.ONE_MINUS_SRC_COLOR,[Lo]:s.ONE_MINUS_SRC_ALPHA,[sd]:s.ONE_MINUS_DST_COLOR,[nd]:s.ONE_MINUS_DST_ALPHA,[od]:s.CONSTANT_COLOR,[ad]:s.ONE_MINUS_CONSTANT_COLOR,[ld]:s.CONSTANT_ALPHA,[cd]:s.ONE_MINUS_CONSTANT_ALPHA};function N(P,ie,H,K,ce,ae,Ue,mt,Ct,tt){if(P===Qn){_===!0&&(Re(s.BLEND),_=!1);return}if(_===!1&&(re(s.BLEND),_=!0),P!==Xh){if(P!==m||tt!==S){if((p!==ui||v!==ui)&&(s.blendEquation(s.FUNC_ADD),p=ui,v=ui),tt)switch(P){case Ni:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ll:s.blendFunc(s.ONE,s.ONE);break;case cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ni:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ll:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}b=null,w=null,k=null,T=null,A.set(0,0,0),L=0,m=P,S=tt}return}ce=ce||ie,ae=ae||H,Ue=Ue||K,(ie!==p||ce!==v)&&(s.blendEquationSeparate(Ye[ie],Ye[ce]),p=ie,v=ce),(H!==b||K!==w||ae!==k||Ue!==T)&&(s.blendFuncSeparate(_t[H],_t[K],_t[ae],_t[Ue]),b=H,w=K,k=ae,T=Ue),(mt.equals(A)===!1||Ct!==L)&&(s.blendColor(mt.r,mt.g,mt.b,Ct),A.copy(mt),L=Ct),m=P,S=!1}function jt(P,ie){P.side===on?Re(s.CULL_FACE):re(s.CULL_FACE);let H=P.side===Ht;ie&&(H=!H),$e(H),P.blending===Ni&&P.transparent===!1?N(Qn):N(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);const K=P.stencilWrite;a.setTest(K),K&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),lt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function $e(P){y!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),y=P)}function Xe(P){P!==Wh?(re(s.CULL_FACE),P!==C&&(P===al?s.cullFace(s.BACK):P===$h?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),C=P}function we(P){P!==z&&($&&s.lineWidth(P),z=P)}function lt(P,ie,H){P?(re(s.POLYGON_OFFSET_FILL),(U!==ie||W!==H)&&(s.polygonOffset(ie,H),U=ie,W=H)):Re(s.POLYGON_OFFSET_FILL)}function Se(P){P?re(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function E(P){P===void 0&&(P=s.TEXTURE0+j-1),se!==P&&(s.activeTexture(P),se=P)}function x(P,ie,H){H===void 0&&(se===null?H=s.TEXTURE0+j-1:H=se);let K=ue[H];K===void 0&&(K={type:void 0,texture:void 0},ue[H]=K),(K.type!==P||K.texture!==ie)&&(se!==H&&(s.activeTexture(H),se=H),s.bindTexture(P,ie||ve[P]),K.type=P,K.texture=ie)}function B(){const P=ue[se];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{s.texSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ke(){try{s.texStorage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function J(){try{s.texStorage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pe(){try{s.texImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Te(){try{s.texImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Le(P){rt.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),rt.copy(P))}function me(P){q.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),q.copy(P))}function qe(P,ie){let H=c.get(ie);H===void 0&&(H=new WeakMap,c.set(ie,H));let K=H.get(P);K===void 0&&(K=s.getUniformBlockIndex(ie,P.name),H.set(P,K))}function Oe(P,ie){const K=c.get(ie).get(P);l.get(ie)!==K&&(s.uniformBlockBinding(ie,K,P.__bindingPointIndex),l.set(ie,K))}function ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},se=null,ue={},h={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,w=null,v=null,k=null,T=null,A=new Ce(0,0,0),L=0,S=!1,y=null,C=null,z=null,U=null,W=null,rt.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:Re,bindFramebuffer:De,drawBuffers:He,useProgram:pt,setBlending:N,setMaterial:jt,setFlipSided:$e,setCullFace:Xe,setLineWidth:we,setPolygonOffset:lt,setScissorTest:Se,activeTexture:E,bindTexture:x,unbindTexture:B,compressedTexImage2D:Y,compressedTexImage3D:Z,texImage2D:pe,texImage3D:Te,updateUBOMapping:qe,uniformBlockBinding:Oe,texStorage2D:Ke,texStorage3D:J,texSubImage2D:X,texSubImage3D:ye,compressedTexSubImage2D:oe,compressedTexSubImage3D:fe,scissor:Le,viewport:me,reset:ot}}function lc(s,e,t,n){const i=jg(n);switch(t){case Zc:return s*e;case Jc:return s*e;case eh:return s*e*2;case ka:return s*e/i.components*i.byteLength;case Pa:return s*e/i.components*i.byteLength;case th:return s*e*2/i.components*i.byteLength;case Ia:return s*e*2/i.components*i.byteLength;case Qc:return s*e*3/i.components*i.byteLength;case Qt:return s*e*4/i.components*i.byteLength;case Da:return s*e*4/i.components*i.byteLength;case pr:case mr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gr:case _r:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Go:return Math.max(s,16)*Math.max(e,8)/4;case zo:case Ho:return Math.max(s,8)*Math.max(e,8)/2;case Wo:case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ea:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ta:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case na:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ia:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case sa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ra:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case oa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case xr:case aa:case la:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nh:case ca:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ha:case da:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jg(s){switch(s){case Bn:case jc:return{byteLength:1,components:1};case ws:case Yc:case Ls:return{byteLength:2,components:1};case Ca:case La:return{byteLength:2,components:4};case pi:case Ra:case cn:return{byteLength:4,components:1};case Kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Yg(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return f?new OffscreenCanvas(E,x):As("canvas")}function _(E,x,B){let Y=1;const Z=Se(E);if((Z.width>B||Z.height>B)&&(Y=B/Math.max(Z.width,Z.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const X=Math.floor(Y*Z.width),ye=Math.floor(Y*Z.height);h===void 0&&(h=g(X,ye));const oe=x?g(X,ye):h;return oe.width=X,oe.height=ye,oe.getContext("2d").drawImage(E,0,0,X,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+ye+")."),oe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(E,x,B,Y,Z=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=x;if(x===s.RED&&(B===s.FLOAT&&(X=s.R32F),B===s.HALF_FLOAT&&(X=s.R16F),B===s.UNSIGNED_BYTE&&(X=s.R8)),x===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(X=s.R8UI),B===s.UNSIGNED_SHORT&&(X=s.R16UI),B===s.UNSIGNED_INT&&(X=s.R32UI),B===s.BYTE&&(X=s.R8I),B===s.SHORT&&(X=s.R16I),B===s.INT&&(X=s.R32I)),x===s.RG&&(B===s.FLOAT&&(X=s.RG32F),B===s.HALF_FLOAT&&(X=s.RG16F),B===s.UNSIGNED_BYTE&&(X=s.RG8)),x===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(X=s.RG8UI),B===s.UNSIGNED_SHORT&&(X=s.RG16UI),B===s.UNSIGNED_INT&&(X=s.RG32UI),B===s.BYTE&&(X=s.RG8I),B===s.SHORT&&(X=s.RG16I),B===s.INT&&(X=s.RG32I)),x===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(X=s.RGB8UI),B===s.UNSIGNED_SHORT&&(X=s.RGB16UI),B===s.UNSIGNED_INT&&(X=s.RGB32UI),B===s.BYTE&&(X=s.RGB8I),B===s.SHORT&&(X=s.RGB16I),B===s.INT&&(X=s.RGB32I)),x===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),B===s.UNSIGNED_INT&&(X=s.RGBA32UI),B===s.BYTE&&(X=s.RGBA8I),B===s.SHORT&&(X=s.RGBA16I),B===s.INT&&(X=s.RGBA32I)),x===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),x===s.RGBA){const ye=Z?Dr:We.getTransfer(Y);B===s.FLOAT&&(X=s.RGBA32F),B===s.HALF_FLOAT&&(X=s.RGBA16F),B===s.UNSIGNED_BYTE&&(X=ye===st?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(E,x){let B;return E?x===null||x===pi||x===Wi?B=s.DEPTH24_STENCIL8:x===cn?B=s.DEPTH32F_STENCIL8:x===ws&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pi||x===Wi?B=s.DEPTH_COMPONENT24:x===cn?B=s.DEPTH_COMPONENT32F:x===ws&&(B=s.DEPTH_COMPONENT16),B}function k(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Bt&&E.minFilter!==Xt?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function T(E){const x=E.target;x.removeEventListener("dispose",T),L(x),x.isVideoTexture&&d.delete(x)}function A(E){const x=E.target;x.removeEventListener("dispose",A),y(x)}function L(E){const x=n.get(E);if(x.__webglInit===void 0)return;const B=E.source,Y=u.get(B);if(Y){const Z=Y[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(E),Object.keys(Y).length===0&&u.delete(B)}n.remove(E)}function S(E){const x=n.get(E);s.deleteTexture(x.__webglTexture);const B=E.source,Y=u.get(B);delete Y[x.__cacheKey],o.memory.textures--}function y(E){const x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let Z=0;Z<x.__webglFramebuffer[Y].length;Z++)s.deleteFramebuffer(x.__webglFramebuffer[Y][Z]);else s.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)s.deleteFramebuffer(x.__webglFramebuffer[Y]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const B=E.textures;for(let Y=0,Z=B.length;Y<Z;Y++){const X=n.get(B[Y]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(E)}let C=0;function z(){C=0}function U(){const E=C;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),C+=1,E}function W(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function j(E,x){const B=n.get(E);if(E.isVideoTexture&&we(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){const Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,E,x);return}}t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+x)}function $(E,x){const B=n.get(E);if(E.version>0&&B.__version!==E.version){q(B,E,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+x)}function Q(E,x){const B=n.get(E);if(E.version>0&&B.__version!==E.version){q(B,E,x);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+x)}function G(E,x){const B=n.get(E);if(E.version>0&&B.__version!==E.version){te(B,E,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+x)}const se={[Gi]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[Mr]:s.MIRRORED_REPEAT},ue={[Bt]:s.NEAREST,[qc]:s.NEAREST_MIPMAP_NEAREST,[ms]:s.NEAREST_MIPMAP_LINEAR,[Xt]:s.LINEAR,[fr]:s.LINEAR_MIPMAP_NEAREST,[kn]:s.LINEAR_MIPMAP_LINEAR},be={[wd]:s.NEVER,[Ld]:s.ALWAYS,[Ed]:s.LESS,[rh]:s.LEQUAL,[Td]:s.EQUAL,[Cd]:s.GEQUAL,[Ad]:s.GREATER,[Rd]:s.NOTEQUAL};function Ve(E,x){if(x.type===cn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Xt||x.magFilter===fr||x.magFilter===ms||x.magFilter===kn||x.minFilter===Xt||x.minFilter===fr||x.minFilter===ms||x.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,se[x.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,se[x.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,se[x.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,ue[x.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,ue[x.minFilter]),x.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,be[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Bt||x.minFilter!==ms&&x.minFilter!==kn||x.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function rt(E,x){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",T));const Y=x.source;let Z=u.get(Y);Z===void 0&&(Z={},u.set(Y,Z));const X=W(x);if(X!==E.__cacheKey){Z[X]===void 0&&(Z[X]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Z[X].usedTimes++;const ye=Z[E.__cacheKey];ye!==void 0&&(Z[E.__cacheKey].usedTimes--,ye.usedTimes===0&&S(x)),E.__cacheKey=X,E.__webglTexture=Z[X].texture}return B}function q(E,x,B){let Y=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=s.TEXTURE_3D);const Z=rt(E,x),X=x.source;t.bindTexture(Y,E.__webglTexture,s.TEXTURE0+B);const ye=n.get(X);if(X.version!==ye.__version||Z===!0){t.activeTexture(s.TEXTURE0+B);const oe=We.getPrimaries(We.workingColorSpace),fe=x.colorSpace===Yn?null:We.getPrimaries(x.colorSpace),Ke=x.colorSpace===Yn||oe===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let J=_(x.image,!1,i.maxTextureSize);J=lt(x,J);const pe=r.convert(x.format,x.colorSpace),Te=r.convert(x.type);let Le=w(x.internalFormat,pe,Te,x.colorSpace,x.isVideoTexture);Ve(Y,x);let me;const qe=x.mipmaps,Oe=x.isVideoTexture!==!0,ot=ye.__version===void 0||Z===!0,P=X.dataReady,ie=k(x,J);if(x.isDepthTexture)Le=v(x.format===$i,x.type),ot&&(Oe?t.texStorage2D(s.TEXTURE_2D,1,Le,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,Le,J.width,J.height,0,pe,Te,null));else if(x.isDataTexture)if(qe.length>0){Oe&&ot&&t.texStorage2D(s.TEXTURE_2D,ie,Le,qe[0].width,qe[0].height);for(let H=0,K=qe.length;H<K;H++)me=qe[H],Oe?P&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,me.width,me.height,pe,Te,me.data):t.texImage2D(s.TEXTURE_2D,H,Le,me.width,me.height,0,pe,Te,me.data);x.generateMipmaps=!1}else Oe?(ot&&t.texStorage2D(s.TEXTURE_2D,ie,Le,J.width,J.height),P&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,J.width,J.height,pe,Te,J.data)):t.texImage2D(s.TEXTURE_2D,0,Le,J.width,J.height,0,pe,Te,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Oe&&ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ie,Le,qe[0].width,qe[0].height,J.depth);for(let H=0,K=qe.length;H<K;H++)if(me=qe[H],x.format!==Qt)if(pe!==null)if(Oe){if(P)if(x.layerUpdates.size>0){const ce=lc(me.width,me.height,x.format,x.type);for(const ae of x.layerUpdates){const Ue=me.data.subarray(ae*ce/me.data.BYTES_PER_ELEMENT,(ae+1)*ce/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,ae,me.width,me.height,1,pe,Ue)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,me.width,me.height,J.depth,pe,me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,H,Le,me.width,me.height,J.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?P&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,me.width,me.height,J.depth,pe,Te,me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,H,Le,me.width,me.height,J.depth,0,pe,Te,me.data)}else{Oe&&ot&&t.texStorage2D(s.TEXTURE_2D,ie,Le,qe[0].width,qe[0].height);for(let H=0,K=qe.length;H<K;H++)me=qe[H],x.format!==Qt?pe!==null?Oe?P&&t.compressedTexSubImage2D(s.TEXTURE_2D,H,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(s.TEXTURE_2D,H,Le,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?P&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,me.width,me.height,pe,Te,me.data):t.texImage2D(s.TEXTURE_2D,H,Le,me.width,me.height,0,pe,Te,me.data)}else if(x.isDataArrayTexture)if(Oe){if(ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ie,Le,J.width,J.height,J.depth),P)if(x.layerUpdates.size>0){const H=lc(J.width,J.height,x.format,x.type);for(const K of x.layerUpdates){const ce=J.data.subarray(K*H/J.data.BYTES_PER_ELEMENT,(K+1)*H/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,J.width,J.height,1,pe,Te,ce)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,Te,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Le,J.width,J.height,J.depth,0,pe,Te,J.data);else if(x.isData3DTexture)Oe?(ot&&t.texStorage3D(s.TEXTURE_3D,ie,Le,J.width,J.height,J.depth),P&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,Te,J.data)):t.texImage3D(s.TEXTURE_3D,0,Le,J.width,J.height,J.depth,0,pe,Te,J.data);else if(x.isFramebufferTexture){if(ot)if(Oe)t.texStorage2D(s.TEXTURE_2D,ie,Le,J.width,J.height);else{let H=J.width,K=J.height;for(let ce=0;ce<ie;ce++)t.texImage2D(s.TEXTURE_2D,ce,Le,H,K,0,pe,Te,null),H>>=1,K>>=1}}else if(qe.length>0){if(Oe&&ot){const H=Se(qe[0]);t.texStorage2D(s.TEXTURE_2D,ie,Le,H.width,H.height)}for(let H=0,K=qe.length;H<K;H++)me=qe[H],Oe?P&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,pe,Te,me):t.texImage2D(s.TEXTURE_2D,H,Le,pe,Te,me);x.generateMipmaps=!1}else if(Oe){if(ot){const H=Se(J);t.texStorage2D(s.TEXTURE_2D,ie,Le,H.width,H.height)}P&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,Te,J)}else t.texImage2D(s.TEXTURE_2D,0,Le,pe,Te,J);m(x)&&p(Y),ye.__version=X.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function te(E,x,B){if(x.image.length!==6)return;const Y=rt(E,x),Z=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+B);const X=n.get(Z);if(Z.version!==X.__version||Y===!0){t.activeTexture(s.TEXTURE0+B);const ye=We.getPrimaries(We.workingColorSpace),oe=x.colorSpace===Yn?null:We.getPrimaries(x.colorSpace),fe=x.colorSpace===Yn||ye===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Ke=x.isCompressedTexture||x.image[0].isCompressedTexture,J=x.image[0]&&x.image[0].isDataTexture,pe=[];for(let K=0;K<6;K++)!Ke&&!J?pe[K]=_(x.image[K],!0,i.maxCubemapSize):pe[K]=J?x.image[K].image:x.image[K],pe[K]=lt(x,pe[K]);const Te=pe[0],Le=r.convert(x.format,x.colorSpace),me=r.convert(x.type),qe=w(x.internalFormat,Le,me,x.colorSpace),Oe=x.isVideoTexture!==!0,ot=X.__version===void 0||Y===!0,P=Z.dataReady;let ie=k(x,Te);Ve(s.TEXTURE_CUBE_MAP,x);let H;if(Ke){Oe&&ot&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ie,qe,Te.width,Te.height);for(let K=0;K<6;K++){H=pe[K].mipmaps;for(let ce=0;ce<H.length;ce++){const ae=H[ce];x.format!==Qt?Le!==null?Oe?P&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,0,0,ae.width,ae.height,Le,ae.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,qe,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?P&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,0,0,ae.width,ae.height,Le,me,ae.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,qe,ae.width,ae.height,0,Le,me,ae.data)}}}else{if(H=x.mipmaps,Oe&&ot){H.length>0&&ie++;const K=Se(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ie,qe,K.width,K.height)}for(let K=0;K<6;K++)if(J){Oe?P&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,pe[K].width,pe[K].height,Le,me,pe[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qe,pe[K].width,pe[K].height,0,Le,me,pe[K].data);for(let ce=0;ce<H.length;ce++){const Ue=H[ce].image[K].image;Oe?P&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,0,0,Ue.width,Ue.height,Le,me,Ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,qe,Ue.width,Ue.height,0,Le,me,Ue.data)}}else{Oe?P&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Le,me,pe[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qe,Le,me,pe[K]);for(let ce=0;ce<H.length;ce++){const ae=H[ce];Oe?P&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,0,0,Le,me,ae.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,qe,Le,me,ae.image[K])}}}m(x)&&p(s.TEXTURE_CUBE_MAP),X.__version=Z.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ve(E,x,B,Y,Z,X){const ye=r.convert(B.format,B.colorSpace),oe=r.convert(B.type),fe=w(B.internalFormat,ye,oe,B.colorSpace),Ke=n.get(x),J=n.get(B);if(J.__renderTarget=x,!Ke.__hasExternalTextures){const pe=Math.max(1,x.width>>X),Te=Math.max(1,x.height>>X);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,X,fe,pe,Te,x.depth,0,ye,oe,null):t.texImage2D(Z,X,fe,pe,Te,0,ye,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),Xe(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,Z,J.__webglTexture,0,$e(x)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,Z,J.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(E,x,B){if(s.bindRenderbuffer(s.RENDERBUFFER,E),x.depthBuffer){const Y=x.depthTexture,Z=Y&&Y.isDepthTexture?Y.type:null,X=v(x.stencilBuffer,Z),ye=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=$e(x);Xe(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,X,x.width,x.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,X,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,X,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,E)}else{const Y=x.textures;for(let Z=0;Z<Y.length;Z++){const X=Y[Z],ye=r.convert(X.format,X.colorSpace),oe=r.convert(X.type),fe=w(X.internalFormat,ye,oe,X.colorSpace),Ke=$e(x);B&&Xe(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,fe,x.width,x.height):Xe(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke,fe,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,fe,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j(x.depthTexture,0);const Z=Y.__webglTexture,X=$e(x);if(x.depthTexture.format===Ui)Xe(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(x.depthTexture.format===$i)Xe(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function De(E){const x=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const Y=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",Z)};Y.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=Y}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Re(x.__webglFramebuffer,E)}else if(B){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=s.createRenderbuffer(),re(x.__webglDepthbuffer[Y],E,!1);else{const Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,X)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),re(x.__webglDepthbuffer,E,!1);else{const Y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,Z)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(E,x,B){const Y=n.get(E);x!==void 0&&ve(Y.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&De(E)}function pt(E){const x=E.texture,B=n.get(E),Y=n.get(x);E.addEventListener("dispose",A);const Z=E.textures,X=E.isWebGLCubeRenderTarget===!0,ye=Z.length>1;if(ye||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=x.version,o.memory.textures++),X){B.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[oe]=[];for(let fe=0;fe<x.mipmaps.length;fe++)B.__webglFramebuffer[oe][fe]=s.createFramebuffer()}else B.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let oe=0;oe<x.mipmaps.length;oe++)B.__webglFramebuffer[oe]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ye)for(let oe=0,fe=Z.length;oe<fe;oe++){const Ke=n.get(Z[oe]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&Xe(E)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oe=0;oe<Z.length;oe++){const fe=Z[oe];B.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[oe]);const Ke=r.convert(fe.format,fe.colorSpace),J=r.convert(fe.type),pe=w(fe.internalFormat,Ke,J,fe.colorSpace,E.isXRRenderTarget===!0),Te=$e(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,pe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,B.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),re(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Ve(s.TEXTURE_CUBE_MAP,x);for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0)for(let fe=0;fe<x.mipmaps.length;fe++)ve(B.__webglFramebuffer[oe][fe],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,fe);else ve(B.__webglFramebuffer[oe],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(x)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let oe=0,fe=Z.length;oe<fe;oe++){const Ke=Z[oe],J=n.get(Ke);t.bindTexture(s.TEXTURE_2D,J.__webglTexture),Ve(s.TEXTURE_2D,Ke),ve(B.__webglFramebuffer,E,Ke,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,0),m(Ke)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(oe=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,Y.__webglTexture),Ve(oe,x),x.mipmaps&&x.mipmaps.length>0)for(let fe=0;fe<x.mipmaps.length;fe++)ve(B.__webglFramebuffer[fe],E,x,s.COLOR_ATTACHMENT0,oe,fe);else ve(B.__webglFramebuffer,E,x,s.COLOR_ATTACHMENT0,oe,0);m(x)&&p(oe),t.unbindTexture()}E.depthBuffer&&De(E)}function Ye(E){const x=E.textures;for(let B=0,Y=x.length;B<Y;B++){const Z=x[B];if(m(Z)){const X=b(E),ye=n.get(Z).__webglTexture;t.bindTexture(X,ye),p(X),t.unbindTexture()}}}const _t=[],N=[];function jt(E){if(E.samples>0){if(Xe(E)===!1){const x=E.textures,B=E.width,Y=E.height;let Z=s.COLOR_BUFFER_BIT;const X=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(E),oe=x.length>1;if(oe)for(let fe=0;fe<x.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let fe=0;fe<x.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);const Ke=n.get(x[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ke,0)}s.blitFramebuffer(0,0,B,Y,0,0,B,Y,Z,s.NEAREST),l===!0&&(_t.length=0,N.length=0,_t.push(s.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(_t.push(X),N.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let fe=0;fe<x.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);const Ke=n.get(x[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,Ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const x=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function $e(E){return Math.min(i.maxSamples,E.samples)}function Xe(E){const x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function we(E){const x=o.render.frame;d.get(E)!==x&&(d.set(E,x),E.update())}function lt(E,x){const B=E.colorSpace,Y=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Ot&&B!==Yn&&(We.getTransfer(B)===st?(Y!==Qt||Z!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function Se(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=z,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=He,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Xe}function Kg(s,e){function t(n,i=Yn){let r;const o=We.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===Ca)return s.UNSIGNED_SHORT_4_4_4_4;if(n===La)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return s.BYTE;if(n===Yc)return s.SHORT;if(n===ws)return s.UNSIGNED_SHORT;if(n===Ra)return s.INT;if(n===pi)return s.UNSIGNED_INT;if(n===cn)return s.FLOAT;if(n===Ls)return s.HALF_FLOAT;if(n===Zc)return s.ALPHA;if(n===Qc)return s.RGB;if(n===Qt)return s.RGBA;if(n===Jc)return s.LUMINANCE;if(n===eh)return s.LUMINANCE_ALPHA;if(n===Ui)return s.DEPTH_COMPONENT;if(n===$i)return s.DEPTH_STENCIL;if(n===ka)return s.RED;if(n===Pa)return s.RED_INTEGER;if(n===th)return s.RG;if(n===Ia)return s.RG_INTEGER;if(n===Da)return s.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===_r)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===Vo||n===Ho||n===Go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===$o||n===Xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===$o)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qo||n===jo||n===Yo||n===Ko||n===Zo||n===Qo||n===Jo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ta)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===na)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ia)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ra)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===aa||n===la)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xr)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ca||n===ha||n===da)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Zg extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Rt extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qg={type:"move"};class go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class t0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Tt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ei({vertexShader:Jg,fragmentShader:e0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new he(new Nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n0 extends Ji{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const _=new t0,m=t.getContextAttributes();let p=null,b=null;const w=[],v=[],k=new de;let T=null;const A=new Ut;A.viewport=new Qe;const L=new Ut;L.viewport=new Qe;const S=[A,L],y=new Zg;let C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=w[q];return te===void 0&&(te=new go,w[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=w[q];return te===void 0&&(te=new go,w[q]=te),te.getGripSpace()},this.getHand=function(q){let te=w[q];return te===void 0&&(te=new go,w[q]=te),te.getHandSpace()};function U(q){const te=v.indexOf(q.inputSource);if(te===-1)return;const ve=w[te];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||o),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",j);for(let q=0;q<w.length;q++){const te=v[q];te!==null&&(v[q]=null,w[q].disconnect(te))}C=null,z=null,_.reset(),e.setRenderTarget(p),f=null,u=null,h=null,i=null,b=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",W),i.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(k),i.renderState.layers===void 0){const te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new mi(f.framebufferWidth,f.framebufferHeight,{format:Qt,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,ve=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?$i:Ui,ve=m.stencil?Wi:pi);const Re={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};h=new XRWebGLBinding(i,t),u=h.createProjectionLayer(Re),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new mi(u.textureWidth,u.textureHeight,{format:Qt,type:Bn,depthTexture:new gh(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),rt.setContext(i),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(q){for(let te=0;te<q.removed.length;te++){const ve=q.removed[te],re=v.indexOf(ve);re>=0&&(v[re]=null,w[re].disconnect(ve))}for(let te=0;te<q.added.length;te++){const ve=q.added[te];let re=v.indexOf(ve);if(re===-1){for(let De=0;De<w.length;De++)if(De>=v.length){v.push(ve),re=De;break}else if(v[De]===null){v[De]=ve,re=De;break}if(re===-1)break}const Re=w[re];Re&&Re.connect(ve)}}const $=new R,Q=new R;function G(q,te,ve){$.setFromMatrixPosition(te.matrixWorld),Q.setFromMatrixPosition(ve.matrixWorld);const re=$.distanceTo(Q),Re=te.projectionMatrix.elements,De=ve.projectionMatrix.elements,He=Re[14]/(Re[10]-1),pt=Re[14]/(Re[10]+1),Ye=(Re[9]+1)/Re[5],_t=(Re[9]-1)/Re[5],N=(Re[8]-1)/Re[0],jt=(De[8]+1)/De[0],$e=He*N,Xe=He*jt,we=re/(-N+jt),lt=we*-N;if(te.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(lt),q.translateZ(we),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Re[10]===-1)q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Se=He+we,E=pt+we,x=$e-lt,B=Xe+(re-lt),Y=Ye*pt/E*Se,Z=_t*pt/E*Se;q.projectionMatrix.makePerspective(x,B,Y,Z,Se,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function se(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let te=q.near,ve=q.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),y.near=L.near=A.near=te,y.far=L.far=A.far=ve,(C!==y.near||z!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,z=y.far),A.layers.mask=q.layers.mask|2,L.layers.mask=q.layers.mask|4,y.layers.mask=A.layers.mask|L.layers.mask;const re=q.parent,Re=y.cameras;se(y,re);for(let De=0;De<Re.length;De++)se(Re[De],re);Re.length===2?G(y,A,L):y.projectionMatrix.copy(A.projectionMatrix),ue(q,y,re)};function ue(q,te,ve){ve===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Xi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let be=null;function Ve(q,te){if(d=te.getViewerPose(c||o),g=te,d!==null){const ve=d.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let re=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,re=!0);for(let De=0;De<ve.length;De++){const He=ve[De];let pt=null;if(f!==null)pt=f.getViewport(He);else{const _t=h.getViewSubImage(u,He);pt=_t.viewport,De===0&&(e.setRenderTargetTextures(b,_t.colorTexture,u.ignoreDepthValues?void 0:_t.depthStencilTexture),e.setRenderTarget(b))}let Ye=S[De];Ye===void 0&&(Ye=new Ut,Ye.layers.enable(De),Ye.viewport=new Qe,S[De]=Ye),Ye.matrix.fromArray(He.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(He.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(pt.x,pt.y,pt.width,pt.height),De===0&&(y.matrix.copy(Ye.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),re===!0&&y.cameras.push(Ye)}const Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const De=h.getDepthInformation(ve[0]);De&&De.isValid&&De.texture&&_.init(e,De,i.renderState)}}for(let ve=0;ve<w.length;ve++){const re=v[ve],Re=w[ve];re!==null&&Re!==void 0&&Re.update(re,te,c||o)}be&&be(q,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const rt=new mh;rt.setAnimationLoop(Ve),this.setAnimationLoop=function(q){be=q},this.dispose=function(){}}}const ci=new mn,i0=new Ie;function s0(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,w,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),w=b.envMap,v=b.envMapRotation;w&&(m.envMap.value=w,ci.copy(v),ci.x*=-1,ci.y*=-1,ci.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(ci)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function r0(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){const v=w.program;n.uniformBlockBinding(b,v)}function c(b,w){let v=i[b.id];v===void 0&&(g(b),v=d(b),i[b.id]=v,b.addEventListener("dispose",m));const k=w.program;n.updateUBOMapping(b,k);const T=e.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function d(b){const w=h();b.__bindingPointIndex=w;const v=s.createBuffer(),k=b.__size,T=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,k,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,v),v}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const w=i[b.id],v=b.uniforms,k=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let T=0,A=v.length;T<A;T++){const L=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,y=L.length;S<y;S++){const C=L[S];if(f(C,T,S,k)===!0){const z=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let W=0;for(let j=0;j<U.length;j++){const $=U[j],Q=_($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,z+W,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,W),W+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,w,v,k){const T=b.value,A=w+"_"+v;if(k[A]===void 0)return typeof T=="number"||typeof T=="boolean"?k[A]=T:k[A]=T.clone(),!0;{const L=k[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return k[A]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(b){const w=b.uniforms;let v=0;const k=16;for(let A=0,L=w.length;A<L;A++){const S=Array.isArray(w[A])?w[A]:[w[A]];for(let y=0,C=S.length;y<C;y++){const z=S[y],U=Array.isArray(z.value)?z.value:[z.value];for(let W=0,j=U.length;W<j;W++){const $=U[W],Q=_($),G=v%k,se=G%Q.boundary,ue=G+se;v+=se,ue!==0&&k-ue<Q.storage&&(v+=k-ue),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=Q.storage}}}const T=v%k;return T>0&&(v+=k-T),b.__size=v,b.__cache={},this}function _(b){const w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){const w=b.target;w.removeEventListener("dispose",m);const v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(const b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class o0{constructor(e={}){const{canvas:t=qd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=Jn,this.toneMappingExposure=1;const v=this;let k=!1,T=0,A=0,L=null,S=-1,y=null;const C=new Qe,z=new Qe;let U=null;const W=new Ce(0);let j=0,$=t.width,Q=t.height,G=1,se=null,ue=null;const be=new Qe(0,0,$,Q),Ve=new Qe(0,0,$,Q);let rt=!1;const q=new Ba;let te=!1,ve=!1;const re=new Ie,Re=new Ie,De=new R,He=new Qe,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function _t(){return L===null?G:1}let N=n;function jt(M,I){return t.getContext(M,I)}try{const M={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Aa}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",ae,!1),N===null){const I="webgl2";if(N=jt(I,M),N===null)throw jt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let $e,Xe,we,lt,Se,E,x,B,Y,Z,X,ye,oe,fe,Ke,J,pe,Te,Le,me,qe,Oe,ot,P;function ie(){$e=new dm(N),$e.init(),Oe=new Kg(N,$e),Xe=new rm(N,$e,e,Oe),we=new qg(N,$e),Xe.reverseDepthBuffer&&u&&we.buffers.depth.setReversed(!0),lt=new pm(N),Se=new Pg,E=new Yg(N,$e,we,Se,Xe,Oe,lt),x=new am(v),B=new hm(v),Y=new yu(N),ot=new im(N,Y),Z=new um(N,Y,lt,ot),X=new gm(N,Z,Y,lt),Le=new mm(N,Xe,E),J=new om(Se),ye=new kg(v,x,B,$e,Xe,ot,J),oe=new s0(v,Se),fe=new Dg,Ke=new zg($e),Te=new nm(v,x,B,we,X,f,l),pe=new $g(v,X,Xe),P=new r0(N,lt,Xe,we),me=new sm(N,$e,lt),qe=new fm(N,$e,lt),lt.programs=ye.programs,v.capabilities=Xe,v.extensions=$e,v.properties=Se,v.renderLists=fe,v.shadowMap=pe,v.state=we,v.info=lt}ie();const H=new n0(v,N);this.xr=H,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const M=$e.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=$e.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize($,Q,!1))},this.getSize=function(M){return M.set($,Q)},this.setSize=function(M,I,F=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=M,Q=I,t.width=Math.floor(M*G),t.height=Math.floor(I*G),F===!0&&(t.style.width=M+"px",t.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set($*G,Q*G).floor()},this.setDrawingBufferSize=function(M,I,F){$=M,Q=I,G=F,t.width=Math.floor(M*F),t.height=Math.floor(I*F),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(C)},this.getViewport=function(M){return M.copy(be)},this.setViewport=function(M,I,F,O){M.isVector4?be.set(M.x,M.y,M.z,M.w):be.set(M,I,F,O),we.viewport(C.copy(be).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(Ve)},this.setScissor=function(M,I,F,O){M.isVector4?Ve.set(M.x,M.y,M.z,M.w):Ve.set(M,I,F,O),we.scissor(z.copy(Ve).multiplyScalar(G).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(M){we.setScissorTest(rt=M)},this.setOpaqueSort=function(M){se=M},this.setTransparentSort=function(M){ue=M},this.getClearColor=function(M){return M.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(M=!0,I=!0,F=!0){let O=0;if(M){let D=!1;if(L!==null){const ee=L.texture.format;D=ee===Da||ee===Ia||ee===Pa}if(D){const ee=L.texture.type,le=ee===Bn||ee===pi||ee===ws||ee===Wi||ee===Ca||ee===La,ge=Te.getClearColor(),_e=Te.getClearAlpha(),ke=ge.r,Be=ge.g,xe=ge.b;le?(g[0]=ke,g[1]=Be,g[2]=xe,g[3]=_e,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=ke,_[1]=Be,_[2]=xe,_[3]=_e,N.clearBufferiv(N.COLOR,0,_))}else O|=N.COLOR_BUFFER_BIT}I&&(O|=N.DEPTH_BUFFER_BIT),F&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),fe.dispose(),Ke.dispose(),Se.dispose(),x.dispose(),B.dispose(),X.dispose(),ot.dispose(),P.dispose(),ye.dispose(),H.dispose(),H.removeEventListener("sessionstart",Qa),H.removeEventListener("sessionend",Ja),ii.stop()};function K(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const M=lt.autoReset,I=pe.enabled,F=pe.autoUpdate,O=pe.needsUpdate,D=pe.type;ie(),lt.autoReset=M,pe.enabled=I,pe.autoUpdate=F,pe.needsUpdate=O,pe.type=D}function ae(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ue(M){const I=M.target;I.removeEventListener("dispose",Ue),mt(I)}function mt(M){Ct(M),Se.remove(M)}function Ct(M){const I=Se.get(M).programs;I!==void 0&&(I.forEach(function(F){ye.releaseProgram(F)}),M.isShaderMaterial&&ye.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,F,O,D,ee){I===null&&(I=pt);const le=D.isMesh&&D.matrixWorld.determinant()<0,ge=zh(M,I,F,O,D);we.setMaterial(O,le);let _e=F.index,ke=1;if(O.wireframe===!0){if(_e=Z.getWireframeAttribute(F),_e===void 0)return;ke=2}const Be=F.drawRange,xe=F.attributes.position;let Ze=Be.start*ke,at=(Be.start+Be.count)*ke;ee!==null&&(Ze=Math.max(Ze,ee.start*ke),at=Math.min(at,(ee.start+ee.count)*ke)),_e!==null?(Ze=Math.max(Ze,0),at=Math.min(at,_e.count)):xe!=null&&(Ze=Math.max(Ze,0),at=Math.min(at,xe.count));const ct=at-Ze;if(ct<0||ct===1/0)return;ot.setup(D,O,ge,F,_e);let Vt,Je=me;if(_e!==null&&(Vt=Y.get(_e),Je=qe,Je.setIndex(Vt)),D.isMesh)O.wireframe===!0?(we.setLineWidth(O.wireframeLinewidth*_t()),Je.setMode(N.LINES)):Je.setMode(N.TRIANGLES);else if(D.isLine){let Me=O.linewidth;Me===void 0&&(Me=1),we.setLineWidth(Me*_t()),D.isLineSegments?Je.setMode(N.LINES):D.isLineLoop?Je.setMode(N.LINE_LOOP):Je.setMode(N.LINE_STRIP)}else D.isPoints?Je.setMode(N.POINTS):D.isSprite&&Je.setMode(N.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Je.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))Je.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Me=D._multiDrawStarts,Mn=D._multiDrawCounts,et=D._multiDrawCount,en=_e?Y.get(_e).bytesPerElement:1,_i=Se.get(O).currentProgram.getUniforms();for(let Gt=0;Gt<et;Gt++)_i.setValue(N,"_gl_DrawID",Gt),Je.render(Me[Gt]/en,Mn[Gt])}else if(D.isInstancedMesh)Je.renderInstances(Ze,ct,D.count);else if(F.isInstancedBufferGeometry){const Me=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Mn=Math.min(F.instanceCount,Me);Je.renderInstances(Ze,ct,Mn)}else Je.render(Ze,ct)};function tt(M,I,F){M.transparent===!0&&M.side===on&&M.forceSinglePass===!1?(M.side=Ht,M.needsUpdate=!0,Fs(M,I,F),M.side=Un,M.needsUpdate=!0,Fs(M,I,F),M.side=on):Fs(M,I,F)}this.compile=function(M,I,F=null){F===null&&(F=M),p=Ke.get(F),p.init(I),w.push(p),F.traverseVisible(function(D){D.isLight&&D.layers.test(I.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),M!==F&&M.traverseVisible(function(D){D.isLight&&D.layers.test(I.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();const O=new Set;return M.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const ee=D.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){const ge=ee[le];tt(ge,F,D),O.add(ge)}else tt(ee,F,D),O.add(ee)}),w.pop(),p=null,O},this.compileAsync=function(M,I,F=null){const O=this.compile(M,I,F);return new Promise(D=>{function ee(){if(O.forEach(function(le){Se.get(le).currentProgram.isReady()&&O.delete(le)}),O.size===0){D(M);return}setTimeout(ee,10)}$e.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Jt=null;function yn(M){Jt&&Jt(M)}function Qa(){ii.stop()}function Ja(){ii.start()}const ii=new mh;ii.setAnimationLoop(yn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(M){Jt=M,H.setAnimationLoop(M),M===null?ii.stop():ii.start()},H.addEventListener("sessionstart",Qa),H.addEventListener("sessionend",Ja),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(I),I=H.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,I,L),p=Ke.get(M,w.length),p.init(I),w.push(p),Re.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),q.setFromProjectionMatrix(Re),ve=this.localClippingEnabled,te=J.init(this.clippingPlanes,ve),m=fe.get(M,b.length),m.init(),b.push(m),H.enabled===!0&&H.isPresenting===!0){const ee=v.xr.getDepthSensingMesh();ee!==null&&Vr(ee,I,-1/0,v.sortObjects)}Vr(M,I,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(se,ue),Ye=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Ye&&Te.addToRenderList(m,M),this.info.render.frame++,te===!0&&J.beginShadows();const F=p.state.shadowsArray;pe.render(F,M,I),te===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=m.opaque,D=m.transmissive;if(p.setupLights(),I.isArrayCamera){const ee=I.cameras;if(D.length>0)for(let le=0,ge=ee.length;le<ge;le++){const _e=ee[le];tl(O,D,M,_e)}Ye&&Te.render(M);for(let le=0,ge=ee.length;le<ge;le++){const _e=ee[le];el(m,M,_e,_e.viewport)}}else D.length>0&&tl(O,D,M,I),Ye&&Te.render(M),el(m,M,I);L!==null&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(v,M,I),ot.resetDefaultState(),S=-1,y=null,w.pop(),w.length>0?(p=w[w.length-1],te===!0&&J.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Vr(M,I,F,O){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)F=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||q.intersectsSprite(M)){O&&He.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Re);const le=X.update(M),ge=M.material;ge.visible&&m.push(M,le,ge,F,He.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||q.intersectsObject(M))){const le=X.update(M),ge=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),He.copy(M.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),He.copy(le.boundingSphere.center)),He.applyMatrix4(M.matrixWorld).applyMatrix4(Re)),Array.isArray(ge)){const _e=le.groups;for(let ke=0,Be=_e.length;ke<Be;ke++){const xe=_e[ke],Ze=ge[xe.materialIndex];Ze&&Ze.visible&&m.push(M,le,Ze,F,He.z,xe)}}else ge.visible&&m.push(M,le,ge,F,He.z,null)}}const ee=M.children;for(let le=0,ge=ee.length;le<ge;le++)Vr(ee[le],I,F,O)}function el(M,I,F,O){const D=M.opaque,ee=M.transmissive,le=M.transparent;p.setupLightsView(F),te===!0&&J.setGlobalState(v.clippingPlanes,F),O&&we.viewport(C.copy(O)),D.length>0&&Bs(D,I,F),ee.length>0&&Bs(ee,I,F),le.length>0&&Bs(le,I,F),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function tl(M,I,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[O.id]===void 0&&(p.state.transmissionRenderTarget[O.id]=new mi(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?Ls:Bn,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));const ee=p.state.transmissionRenderTarget[O.id],le=O.viewport||C;ee.setSize(le.z,le.w);const ge=v.getRenderTarget();v.setRenderTarget(ee),v.getClearColor(W),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),Ye&&Te.render(F);const _e=v.toneMapping;v.toneMapping=Jn;const ke=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),p.setupLightsView(O),te===!0&&J.setGlobalState(v.clippingPlanes,O),Bs(M,F,O),E.updateMultisampleRenderTarget(ee),E.updateRenderTargetMipmap(ee),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let xe=0,Ze=I.length;xe<Ze;xe++){const at=I[xe],ct=at.object,Vt=at.geometry,Je=at.material,Me=at.group;if(Je.side===on&&ct.layers.test(O.layers)){const Mn=Je.side;Je.side=Ht,Je.needsUpdate=!0,nl(ct,F,O,Vt,Je,Me),Je.side=Mn,Je.needsUpdate=!0,Be=!0}}Be===!0&&(E.updateMultisampleRenderTarget(ee),E.updateRenderTargetMipmap(ee))}v.setRenderTarget(ge),v.setClearColor(W,j),ke!==void 0&&(O.viewport=ke),v.toneMapping=_e}function Bs(M,I,F){const O=I.isScene===!0?I.overrideMaterial:null;for(let D=0,ee=M.length;D<ee;D++){const le=M[D],ge=le.object,_e=le.geometry,ke=O===null?le.material:O,Be=le.group;ge.layers.test(F.layers)&&nl(ge,I,F,_e,ke,Be)}}function nl(M,I,F,O,D,ee){M.onBeforeRender(v,I,F,O,D,ee),M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),D.onBeforeRender(v,I,F,O,M,ee),D.transparent===!0&&D.side===on&&D.forceSinglePass===!1?(D.side=Ht,D.needsUpdate=!0,v.renderBufferDirect(F,I,O,D,M,ee),D.side=Un,D.needsUpdate=!0,v.renderBufferDirect(F,I,O,D,M,ee),D.side=on):v.renderBufferDirect(F,I,O,D,M,ee),M.onAfterRender(v,I,F,O,D,ee)}function Fs(M,I,F){I.isScene!==!0&&(I=pt);const O=Se.get(M),D=p.state.lights,ee=p.state.shadowsArray,le=D.state.version,ge=ye.getParameters(M,D.state,ee,I,F),_e=ye.getProgramCacheKey(ge);let ke=O.programs;O.environment=M.isMeshStandardMaterial?I.environment:null,O.fog=I.fog,O.envMap=(M.isMeshStandardMaterial?B:x).get(M.envMap||O.environment),O.envMapRotation=O.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,ke===void 0&&(M.addEventListener("dispose",Ue),ke=new Map,O.programs=ke);let Be=ke.get(_e);if(Be!==void 0){if(O.currentProgram===Be&&O.lightsStateVersion===le)return sl(M,ge),Be}else ge.uniforms=ye.getUniforms(M),M.onBeforeCompile(ge,v),Be=ye.acquireProgram(ge,_e),ke.set(_e,Be),O.uniforms=ge.uniforms;const xe=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(xe.clippingPlanes=J.uniform),sl(M,ge),O.needsLights=Hh(M),O.lightsStateVersion=le,O.needsLights&&(xe.ambientLightColor.value=D.state.ambient,xe.lightProbe.value=D.state.probe,xe.directionalLights.value=D.state.directional,xe.directionalLightShadows.value=D.state.directionalShadow,xe.spotLights.value=D.state.spot,xe.spotLightShadows.value=D.state.spotShadow,xe.rectAreaLights.value=D.state.rectArea,xe.ltc_1.value=D.state.rectAreaLTC1,xe.ltc_2.value=D.state.rectAreaLTC2,xe.pointLights.value=D.state.point,xe.pointLightShadows.value=D.state.pointShadow,xe.hemisphereLights.value=D.state.hemi,xe.directionalShadowMap.value=D.state.directionalShadowMap,xe.directionalShadowMatrix.value=D.state.directionalShadowMatrix,xe.spotShadowMap.value=D.state.spotShadowMap,xe.spotLightMatrix.value=D.state.spotLightMatrix,xe.spotLightMap.value=D.state.spotLightMap,xe.pointShadowMap.value=D.state.pointShadowMap,xe.pointShadowMatrix.value=D.state.pointShadowMatrix),O.currentProgram=Be,O.uniformsList=null,Be}function il(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=vr.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function sl(M,I){const F=Se.get(M);F.outputColorSpace=I.outputColorSpace,F.batching=I.batching,F.batchingColor=I.batchingColor,F.instancing=I.instancing,F.instancingColor=I.instancingColor,F.instancingMorph=I.instancingMorph,F.skinning=I.skinning,F.morphTargets=I.morphTargets,F.morphNormals=I.morphNormals,F.morphColors=I.morphColors,F.morphTargetsCount=I.morphTargetsCount,F.numClippingPlanes=I.numClippingPlanes,F.numIntersection=I.numClipIntersection,F.vertexAlphas=I.vertexAlphas,F.vertexTangents=I.vertexTangents,F.toneMapping=I.toneMapping}function zh(M,I,F,O,D){I.isScene!==!0&&(I=pt),E.resetTextureUnits();const ee=I.fog,le=O.isMeshStandardMaterial?I.environment:null,ge=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ot,_e=(O.isMeshStandardMaterial?B:x).get(O.envMap||le),ke=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Be=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),xe=!!F.morphAttributes.position,Ze=!!F.morphAttributes.normal,at=!!F.morphAttributes.color;let ct=Jn;O.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ct=v.toneMapping);const Vt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Je=Vt!==void 0?Vt.length:0,Me=Se.get(O),Mn=p.state.lights;if(te===!0&&(ve===!0||M!==y)){const Yt=M===y&&O.id===S;J.setState(O,M,Yt)}let et=!1;O.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Mn.state.version||Me.outputColorSpace!==ge||D.isBatchedMesh&&Me.batching===!1||!D.isBatchedMesh&&Me.batching===!0||D.isBatchedMesh&&Me.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Me.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Me.instancing===!1||!D.isInstancedMesh&&Me.instancing===!0||D.isSkinnedMesh&&Me.skinning===!1||!D.isSkinnedMesh&&Me.skinning===!0||D.isInstancedMesh&&Me.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Me.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Me.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Me.instancingMorph===!1&&D.morphTexture!==null||Me.envMap!==_e||O.fog===!0&&Me.fog!==ee||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==J.numPlanes||Me.numIntersection!==J.numIntersection)||Me.vertexAlphas!==ke||Me.vertexTangents!==Be||Me.morphTargets!==xe||Me.morphNormals!==Ze||Me.morphColors!==at||Me.toneMapping!==ct||Me.morphTargetsCount!==Je)&&(et=!0):(et=!0,Me.__version=O.version);let en=Me.currentProgram;et===!0&&(en=Fs(O,I,D));let _i=!1,Gt=!1,ss=!1;const ht=en.getUniforms(),un=Me.uniforms;if(we.useProgram(en.program)&&(_i=!0,Gt=!0,ss=!0),O.id!==S&&(S=O.id,Gt=!0),_i||y!==M){we.buffers.depth.getReversed()?(re.copy(M.projectionMatrix),Yd(re),Kd(re),ht.setValue(N,"projectionMatrix",re)):ht.setValue(N,"projectionMatrix",M.projectionMatrix),ht.setValue(N,"viewMatrix",M.matrixWorldInverse);const On=ht.map.cameraPosition;On!==void 0&&On.setValue(N,De.setFromMatrixPosition(M.matrixWorld)),Xe.logarithmicDepthBuffer&&ht.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ht.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Gt=!0,ss=!0)}if(D.isSkinnedMesh){ht.setOptional(N,D,"bindMatrix"),ht.setOptional(N,D,"bindMatrixInverse");const Yt=D.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),ht.setValue(N,"boneTexture",Yt.boneTexture,E))}D.isBatchedMesh&&(ht.setOptional(N,D,"batchingTexture"),ht.setValue(N,"batchingTexture",D._matricesTexture,E),ht.setOptional(N,D,"batchingIdTexture"),ht.setValue(N,"batchingIdTexture",D._indirectTexture,E),ht.setOptional(N,D,"batchingColorTexture"),D._colorsTexture!==null&&ht.setValue(N,"batchingColorTexture",D._colorsTexture,E));const rs=F.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&Le.update(D,F,en),(Gt||Me.receiveShadow!==D.receiveShadow)&&(Me.receiveShadow=D.receiveShadow,ht.setValue(N,"receiveShadow",D.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(un.envMap.value=_e,un.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&I.environment!==null&&(un.envMapIntensity.value=I.environmentIntensity),Gt&&(ht.setValue(N,"toneMappingExposure",v.toneMappingExposure),Me.needsLights&&Vh(un,ss),ee&&O.fog===!0&&oe.refreshFogUniforms(un,ee),oe.refreshMaterialUniforms(un,O,G,Q,p.state.transmissionRenderTarget[M.id]),vr.upload(N,il(Me),un,E)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(vr.upload(N,il(Me),un,E),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ht.setValue(N,"center",D.center),ht.setValue(N,"modelViewMatrix",D.modelViewMatrix),ht.setValue(N,"normalMatrix",D.normalMatrix),ht.setValue(N,"modelMatrix",D.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const Yt=O.uniformsGroups;for(let On=0,zn=Yt.length;On<zn;On++){const rl=Yt[On];P.update(rl,en),P.bind(rl,en)}}return en}function Vh(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Hh(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,I,F){Se.get(M.texture).__webglTexture=I,Se.get(M.depthTexture).__webglTexture=F;const O=Se.get(M);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,I){const F=Se.get(M);F.__webglFramebuffer=I,F.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,F=0){L=M,T=I,A=F;let O=!0,D=null,ee=!1,le=!1;if(M){const _e=Se.get(M);if(_e.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(N.FRAMEBUFFER,null),O=!1;else if(_e.__webglFramebuffer===void 0)E.setupRenderTarget(M);else if(_e.__hasExternalTextures)E.rebindTextures(M,Se.get(M.texture).__webglTexture,Se.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const xe=M.depthTexture;if(_e.__boundDepthTexture!==xe){if(xe!==null&&Se.has(xe)&&(M.width!==xe.image.width||M.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(M)}}const ke=M.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(le=!0);const Be=Se.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Be[I])?D=Be[I][F]:D=Be[I],ee=!0):M.samples>0&&E.useMultisampledRTT(M)===!1?D=Se.get(M).__webglMultisampledFramebuffer:Array.isArray(Be)?D=Be[F]:D=Be,C.copy(M.viewport),z.copy(M.scissor),U=M.scissorTest}else C.copy(be).multiplyScalar(G).floor(),z.copy(Ve).multiplyScalar(G).floor(),U=rt;if(we.bindFramebuffer(N.FRAMEBUFFER,D)&&O&&we.drawBuffers(M,D),we.viewport(C),we.scissor(z),we.setScissorTest(U),ee){const _e=Se.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,_e.__webglTexture,F)}else if(le){const _e=Se.get(M.texture),ke=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.__webglTexture,F||0,ke)}S=-1},this.readRenderTargetPixels=function(M,I,F,O,D,ee,le){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&le!==void 0&&(ge=ge[le]),ge){we.bindFramebuffer(N.FRAMEBUFFER,ge);try{const _e=M.texture,ke=_e.format,Be=_e.type;if(!Xe.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-O&&F>=0&&F<=M.height-D&&N.readPixels(I,F,O,D,Oe.convert(ke),Oe.convert(Be),ee)}finally{const _e=L!==null?Se.get(L).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(M,I,F,O,D,ee,le){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&le!==void 0&&(ge=ge[le]),ge){const _e=M.texture,ke=_e.format,Be=_e.type;if(!Xe.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=M.width-O&&F>=0&&F<=M.height-D){we.bindFramebuffer(N.FRAMEBUFFER,ge);const xe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,xe),N.bufferData(N.PIXEL_PACK_BUFFER,ee.byteLength,N.STREAM_READ),N.readPixels(I,F,O,D,Oe.convert(ke),Oe.convert(Be),0);const Ze=L!==null?Se.get(L).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,Ze);const at=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await jd(N,at,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,xe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ee),N.deleteBuffer(xe),N.deleteSync(at),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,I=null,F=0){M.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,M=arguments[1]);const O=Math.pow(2,-F),D=Math.floor(M.image.width*O),ee=Math.floor(M.image.height*O),le=I!==null?I.x:0,ge=I!==null?I.y:0;E.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,F,0,0,le,ge,D,ee),we.unbindTexture()},this.copyTextureToTexture=function(M,I,F=null,O=null,D=0){M.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,M=arguments[1],I=arguments[2],D=arguments[3]||0,F=null);let ee,le,ge,_e,ke,Be,xe,Ze,at;const ct=M.isCompressedTexture?M.mipmaps[D]:M.image;F!==null?(ee=F.max.x-F.min.x,le=F.max.y-F.min.y,ge=F.isBox3?F.max.z-F.min.z:1,_e=F.min.x,ke=F.min.y,Be=F.isBox3?F.min.z:0):(ee=ct.width,le=ct.height,ge=ct.depth||1,_e=0,ke=0,Be=0),O!==null?(xe=O.x,Ze=O.y,at=O.z):(xe=0,Ze=0,at=0);const Vt=Oe.convert(I.format),Je=Oe.convert(I.type);let Me;I.isData3DTexture?(E.setTexture3D(I,0),Me=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(E.setTexture2DArray(I,0),Me=N.TEXTURE_2D_ARRAY):(E.setTexture2D(I,0),Me=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const Mn=N.getParameter(N.UNPACK_ROW_LENGTH),et=N.getParameter(N.UNPACK_IMAGE_HEIGHT),en=N.getParameter(N.UNPACK_SKIP_PIXELS),_i=N.getParameter(N.UNPACK_SKIP_ROWS),Gt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ct.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ct.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_e),N.pixelStorei(N.UNPACK_SKIP_ROWS,ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Be);const ss=M.isDataArrayTexture||M.isData3DTexture,ht=I.isDataArrayTexture||I.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){const un=Se.get(M),rs=Se.get(I),Yt=Se.get(un.__renderTarget),On=Se.get(rs.__renderTarget);we.bindFramebuffer(N.READ_FRAMEBUFFER,Yt.__webglFramebuffer),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let zn=0;zn<ge;zn++)ss&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(M).__webglTexture,D,Be+zn),M.isDepthTexture?(ht&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(I).__webglTexture,D,at+zn),N.blitFramebuffer(_e,ke,ee,le,xe,Ze,ee,le,N.DEPTH_BUFFER_BIT,N.NEAREST)):ht?N.copyTexSubImage3D(Me,D,xe,Ze,at+zn,_e,ke,ee,le):N.copyTexSubImage2D(Me,D,xe,Ze,at+zn,_e,ke,ee,le);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ht?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Me,D,xe,Ze,at,ee,le,ge,Vt,Je,ct.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Me,D,xe,Ze,at,ee,le,ge,Vt,ct.data):N.texSubImage3D(Me,D,xe,Ze,at,ee,le,ge,Vt,Je,ct):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,D,xe,Ze,ee,le,Vt,Je,ct.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,D,xe,Ze,ct.width,ct.height,Vt,ct.data):N.texSubImage2D(N.TEXTURE_2D,D,xe,Ze,ee,le,Vt,Je,ct);N.pixelStorei(N.UNPACK_ROW_LENGTH,Mn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,et),N.pixelStorei(N.UNPACK_SKIP_PIXELS,en),N.pixelStorei(N.UNPACK_SKIP_ROWS,_i),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Gt),D===0&&I.generateMipmaps&&N.generateMipmap(Me),we.unbindTexture()},this.copyTextureToTexture3D=function(M,I,F=null,O=null,D=0){return M.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,M=arguments[2],I=arguments[3],D=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,I,F,O,D)},this.initRenderTarget=function(M){Se.get(M).__webglFramebuffer===void 0&&E.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?E.setTextureCube(M,0):M.isData3DTexture?E.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?E.setTexture2DArray(M,0):E.setTexture2D(M,0),we.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,we.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}}class a0 extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class l0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fa,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const It=new R;class za{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=an(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=an(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=an(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=an(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new za(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const cc=new R,hc=new Qe,dc=new Qe,c0=new R,uc=new Ie,rr=new R,_o=new gn,fc=new Ie,xo=new ks;class h0 extends he{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dl,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rr),this.boundingBox.expandByPoint(rr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rr),this.boundingSphere.expandByPoint(rr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),e.ray.intersectsSphere(_o)!==!1&&(fc.copy(i).invert(),xo.copy(e.ray).applyMatrix4(fc),!(this.boundingBox!==null&&xo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;hc.fromBufferAttribute(i.attributes.skinIndex,e),dc.fromBufferAttribute(i.attributes.skinWeight,e),cc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=dc.getComponent(r);if(o!==0){const a=hc.getComponent(r);uc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(c0.copy(cc).applyMatrix4(uc),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Mh extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}}class bh extends Tt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Bt,d=Bt,h,u){super(null,o,a,l,c,d,i,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const pc=new Ie,d0=new Ie;class Va{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ie;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:d0;pc.multiplyMatrices(a,t[r]),pc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Va(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new bh(t,e,e,Qt,cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mh),this.bones.push(o),this.boneInverses.push(new Ie().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ma extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Pi=new Ie,mc=new Ie,or=[],gc=new dn,u0=new Ie,hs=new he,ds=new gn;class f0 extends he{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,u0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pi),gc.copy(e.boundingBox).applyMatrix4(Pi),this.boundingBox.union(gc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pi),ds.copy(e.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),e.ray.intersectsSphere(ds)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Pi),mc.multiplyMatrices(n,Pi),hs.matrixWorld=mc,hs.raycast(e,or);for(let o=0,a=or.length;o<a;o++){const l=or[o];l.instanceId=r,l.object=this,t.push(l)}or.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bh(new Float32Array(i*this.count),i,this.count,ka,cn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Sh extends pn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sr=new R,wr=new R,_c=new Ie,us=new ks,ar=new gn,vo=new R,xc=new R;class Ha extends ut{constructor(e=new zt,t=new Sh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Sr.fromBufferAttribute(t,i-1),wr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Sr.distanceTo(wr);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(i),ar.radius+=r,e.ray.intersectsSphere(ar)===!1)return;_c.copy(i).invert(),us.copy(e.ray).applyMatrix4(_c);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=d.getX(_),b=d.getX(_+1),w=lr(this,e,us,l,p,b);w&&t.push(w)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(f),p=lr(this,e,us,l,_,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=lr(this,e,us,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){const _=lr(this,e,us,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function lr(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Sr.fromBufferAttribute(o,i),wr.fromBufferAttribute(o,r),t.distanceSqToSegment(Sr,wr,vo,xc)>n)return;vo.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(vo);if(!(l<e.near||l>e.far))return{distance:l,point:xc.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const vc=new R,yc=new R;class p0 extends Ha{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)vc.fromBufferAttribute(t,i),yc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+vc.distanceTo(yc);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class m0 extends Ha{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class wh extends pn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Mc=new Ie,ga=new ks,cr=new gn,hr=new R;class g0 extends ut{constructor(e=new zt,t=new wh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(i),cr.radius+=r,e.ray.intersectsSphere(cr)===!1)return;Mc.copy(i).invert(),ga.copy(e.ray).applyMatrix4(Mc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,_=f;g<_;g++){const m=c.getX(g);hr.fromBufferAttribute(h,m),bc(hr,m,l,i,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=u,_=f;g<_;g++)hr.fromBufferAttribute(h,g),bc(hr,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function bc(s,e,t,n,i,r,o){const a=ga.distanceSqToPoint(s);if(a<t){const l=new R;ga.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class _n{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const d=n[i],u=n[i+1]-d,f=(o-d)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new de:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new R,i=[],r=[],o=[],a=new R,l=new Ie;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Mt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Mt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ga extends _n{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class _0 extends Ga{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wa(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let u=(o-r)/c-(a-r)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+h)+(l-a)/h;u*=d,f*=d,i(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const dr=new R,yo=new Wa,Mo=new Wa,bo=new Wa;class x0 extends _n{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=i[(a-1)%r]:(dr.subVectors(i[0],i[1]).add(i[0]),c=dr);const h=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?d=i[(a+2)%r]:(dr.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=dr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),yo.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,_,m),Mo.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,_,m),bo.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(yo.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Mo.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),bo.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(yo.calc(l),Mo.calc(l),bo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sc(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function v0(s,e){const t=1-s;return t*t*e}function y0(s,e){return 2*(1-s)*s*e}function M0(s,e){return s*s*e}function ys(s,e,t,n){return v0(s,e)+y0(s,t)+M0(s,n)}function b0(s,e){const t=1-s;return t*t*t*e}function S0(s,e){const t=1-s;return 3*t*t*s*e}function w0(s,e){return 3*(1-s)*s*s*e}function E0(s,e){return s*s*s*e}function Ms(s,e,t,n,i){return b0(s,e)+S0(s,t)+w0(s,n)+E0(s,i)}class Eh extends _n{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ms(e,i.x,r.x,o.x,a.x),Ms(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class T0 extends _n{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ms(e,i.x,r.x,o.x,a.x),Ms(e,i.y,r.y,o.y,a.y),Ms(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Th extends _n{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class A0 extends _n{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ah extends _n{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ys(e,i.x,r.x,o.x),ys(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class R0 extends _n{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ys(e,i.x,r.x,o.x),ys(e,i.y,r.y,o.y),ys(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rh extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],d=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Sc(a,l.x,c.x,d.x,h.x),Sc(a,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new de().fromArray(i))}return this}}var wc=Object.freeze({__proto__:null,ArcCurve:_0,CatmullRomCurve3:x0,CubicBezierCurve:Eh,CubicBezierCurve3:T0,EllipseCurve:Ga,LineCurve:Th,LineCurve3:A0,QuadraticBezierCurve:Ah,QuadraticBezierCurve3:R0,SplineCurve:Rh});class C0 extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new wc[i.type]().fromJSON(i))}return this}}class L0 extends C0{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Th(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Ah(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Eh(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Rh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Ga(e,t,n,i,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $a extends zt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Mt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],d=1/t,h=new R,u=new de,f=new R,g=new R,_=new R;let m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let b=0;b<=t;b++){const w=n+b*d*i,v=Math.sin(w),k=Math.cos(w);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*v,h.y=e[T].y,h.z=e[T].x*k,o.push(h.x,h.y,h.z),u.x=b/t,u.y=T/(e.length-1),a.push(u.x,u.y);const A=l[3*T+0]*v,L=l[3*T+1],S=l[3*T+0]*k;c.push(A,L,S)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){const v=w+b*e.length,k=v,T=v+e.length,A=v+e.length+1,L=v+1;r.push(k,T,L),r.push(A,L,T)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.points,e.segments,e.phiStart,e.phiLength)}}class Xa extends $a{constructor(e=1,t=1,n=4,i=8){const r=new L0;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Xa(e.radius,e.length,e.capSegments,e.radialSegments)}}class gi extends zt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const d=[],h=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2));function b(){const v=new R,k=new R;let T=0;const A=(t-e)/n;for(let L=0;L<=r;L++){const S=[],y=L/r,C=y*(t-e)+e;for(let z=0;z<=i;z++){const U=z/i,W=U*l+a,j=Math.sin(W),$=Math.cos(W);k.x=C*j,k.y=-y*n+m,k.z=C*$,h.push(k.x,k.y,k.z),v.set(j,A,$).normalize(),u.push(v.x,v.y,v.z),f.push(U,1-y),S.push(g++)}_.push(S)}for(let L=0;L<i;L++)for(let S=0;S<r;S++){const y=_[S][L],C=_[S+1][L],z=_[S+1][L+1],U=_[S][L+1];(e>0||S!==0)&&(d.push(y,C,U),T+=3),(t>0||S!==r-1)&&(d.push(C,z,U),T+=3)}c.addGroup(p,T,0),p+=T}function w(v){const k=g,T=new de,A=new R;let L=0;const S=v===!0?e:t,y=v===!0?1:-1;for(let z=1;z<=i;z++)h.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;const C=g;for(let z=0;z<=i;z++){const W=z/i*l+a,j=Math.cos(W),$=Math.sin(W);A.x=S*$,A.y=m*y,A.z=S*j,h.push(A.x,A.y,A.z),u.push(0,y,0),T.x=j*.5+.5,T.y=$*.5*y+.5,f.push(T.x,T.y),g++}for(let z=0;z<i;z++){const U=k+z,W=C+z;v===!0?d.push(W,W+1,U):d.push(W+1,W,U),L+=3}c.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qa extends zt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],d=[];let h=e;const u=(t-e)/i,f=new R,g=new de;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,d.push(g.x,g.y)}h+=u}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const b=p+m,w=b,v=b+n+1,k=b+n+2,T=b+1;a.push(w,v,T),a.push(v,k,T)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Fn extends zt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new R,u=new R,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const b=[],w=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let k=0;k<=t;k++){const T=k/t;h.x=-e*Math.cos(i+T*r)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(i+T*r)*Math.sin(o+w*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(T+v,1-w),b.push(c++)}d.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){const w=d[p][b+1],v=d[p][b],k=d[p+1][b],T=d[p+1][b+1];(p!==0||o>0)&&f.push(w,v,T),(p!==n-1||l<Math.PI)&&f.push(v,k,T)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Er extends zt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],d=new R,h=new R,u=new R;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,b=(i+1)*f+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Er(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Br extends pn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xn extends Br{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function ur(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function k0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function P0(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ec(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Ch(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Ps{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class I0 extends Ps{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ul,endingEnd:ul}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case fl:r=e,a=2*t-n;break;case pl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fl:o=e,l=2*n-t;break;case pl:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,b=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,w=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let k=0;k!==a;++k)r[k]=p*o[d+k]+b*o[c+k]+w*o[l+k]+v*o[h+k];return r}}class D0 extends Ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(i-t),h=1-d;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[l+u]*d;return r}}class N0 extends Ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class vn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new N0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new D0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new I0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case Ts:t=this.InterpolantFactoryMethodLinear;break;case Hr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return Hr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&k0(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hr,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(i)l=!0;else{const h=a*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){const _=t[h+g];if(_!==t[u+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Ts;class ts extends vn{constructor(e,t,n){super(e,t,n)}}ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Es;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;class Lh extends vn{}Lh.prototype.ValueTypeName="color";class ji extends vn{}ji.prototype.ValueTypeName="number";class U0 extends Ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let d=c+a;c!==d;c+=4)ti.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Yi extends vn{InterpolantFactoryMethodLinear(e){return new U0(this.times,this.values,this.getValueSize(),e)}}Yi.prototype.ValueTypeName="quaternion";Yi.prototype.InterpolantFactoryMethodSmooth=void 0;class ns extends vn{constructor(e,t,n){super(e,t,n)}}ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Es;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;class Ki extends vn{}Ki.prototype.ValueTypeName="vector";class B0{constructor(e="",t=-1,n=[],i=vd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(O0(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(vn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const d=P0(l);l=Ec(l,1,d),c=Ec(c,1,d),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ji(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],d=c.name.match(r);if(d&&d.length>1){const h=d[1];let u=i[h];u||(i[h]=u=[]),u.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,g,_){if(f.length!==0){const m=[],p=[];Ch(f,m,p,g),m.length!==0&&_.push(new h(u,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let _=0;_<u[g].morphTargets.length;_++)f[u[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let b=0;b!==u[g].morphTargets.length;++b){const w=u[g];m.push(w.time),p.push(w.morphTarget===_?1:0)}i.push(new ji(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{const f=".bones["+t[h].name+"]";n(Ki,f+".position",u,"pos",i),n(Yi,f+".quaternion",u,"rot",i),n(Ki,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function F0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ji;case"vector":case"vector2":case"vector3":case"vector4":return Ki;case"color":return Lh;case"quaternion":return Yi;case"bool":case"boolean":return ts;case"string":return ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function O0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=F0(s.type);if(s.times===void 0){const t=[],n=[];Ch(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Zn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class z0{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){a++,r===!1&&i.onStart!==void 0&&i.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,i.onProgress!==void 0&&i.onProgress(d,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const V0=new z0;class is{constructor(e){this.manager=e!==void 0?e:V0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}is.DEFAULT_MATERIAL_NAME="__DEFAULT";const An={};class H0 extends Error{constructor(e,t){super(e),this.response=t}}class kh extends is{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Zn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(An[e]!==void 0){An[e].push({onLoad:t,onProgress:n,onError:i});return}An[e]=[],An[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=An[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){b();function b(){h.read().then(({done:w,value:v})=>{if(w)p.close();else{_+=v.byteLength;const k=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let T=0,A=d.length;T<A;T++){const L=d[T];L.onProgress&&L.onProgress(k)}p.enqueue(v),b()}},w=>{p.error(w)})}}});return new Response(m)}else throw new H0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Zn.add(e,c);const d=An[e];delete An[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const d=An[e];if(d===void 0)throw this.manager.itemError(e),c;delete An[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class G0 extends is{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Zn.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=As("img");function l(){d(),Zn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){d(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class W0 extends is{constructor(e){super(e)}load(e,t,n,i){const r=new Tt,o=new G0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Fr extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class $0 extends Fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const So=new Ie,Tc=new R,Ac=new R;class ja{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ba,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tc),Ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ac),t.updateMatrixWorld(),So.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(So),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(So)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class X0 extends ja{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Xi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class q0 extends Fr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new X0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Rc=new Ie,fs=new R,wo=new R;class j0 extends ja{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fs.setFromMatrixPosition(e.matrixWorld),n.position.copy(fs),wo.copy(n.position),wo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wo),n.updateMatrixWorld(),i.makeTranslation(-fs.x,-fs.y,-fs.z),Rc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc)}}class Ph extends Fr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new j0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Y0 extends ja{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ih extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Y0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class bs{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class K0 extends is{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Zn.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zn.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Zn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Zn.add(e,l),r.manager.itemStart(e)}}const Ya="\\[\\]\\.:\\/",Z0=new RegExp("["+Ya+"]","g"),Ka="[^"+Ya+"]",Q0="[^"+Ya.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",Ka),e_=/(WCOD+)?/.source.replace("WCOD",Q0),t_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ka),n_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ka),i_=new RegExp("^"+J0+e_+t_+n_+"$"),s_=["material","materials","bones","map"];class r_{constructor(e,t,n){const i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new it.Composite(e,t,n):new it(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(e){const t=i_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);s_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=it.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=r_;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Cc=new Ie;class o_{constructor(e,t,n=0,i=1/0){this.ray=new ks(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cc),this}intersectObject(e,t=!0,n=[]){return _a(e,this,n,t),n.sort(Lc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)_a(e[i],this,n,t);return n.sort(Lc),n}}function Lc(s,e){return s.distance-e.distance}function _a(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)_a(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Aa);function kc(s,e){if(e===yd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ua||e===ih){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===ua)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class a_ extends is{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new u_(t)}),this.register(function(t){return new f_(t)}),this.register(function(t){return new b_(t)}),this.register(function(t){return new S_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new m_(t)}),this.register(function(t){return new g_(t)}),this.register(function(t){return new __(t)}),this.register(function(t){return new x_(t)}),this.register(function(t){return new d_(t)}),this.register(function(t){return new v_(t)}),this.register(function(t){return new p_(t)}),this.register(function(t){return new M_(t)}),this.register(function(t){return new y_(t)}),this.register(function(t){return new c_(t)}),this.register(function(t){return new E_(t)}),this.register(function(t){return new T_(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=bs.extractUrlBase(e);o=bs.resolveURL(c,this.path)}else o=bs.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new kh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(d){t(d),r.manager.itemEnd(e)},a)}catch(d){a(d)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Dh){try{o[Ge.KHR_BINARY_GLTF]=new A_(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Ge.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new z_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(h){case Ge.KHR_MATERIALS_UNLIT:o[h]=new h_;break;case Ge.KHR_DRACO_MESH_COMPRESSION:o[h]=new R_(r,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:o[h]=new C_;break;case Ge.KHR_MESH_QUANTIZATION:o[h]=new L_;break;default:u.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function l_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class c_{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const d=new Ce(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],Ot);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ih(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ph(d),c.distance=h;break;case"spot":c=new q0(d),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Cn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class h_{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return In}extendParams(e,t,n){const i=[];e.color=new Ce(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ot),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(i)}}class d_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class u_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(a,a)}return Promise.all(r)}}class f_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class p_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class m_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ot)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,At)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class g_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class __{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],Ot),Promise.all(r)}}class x_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class v_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],Ot),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,At)),Promise.all(r)}}class y_{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class M_{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class b_{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class S_{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class w_{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class E_{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,d=i.count,h=i.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,h,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(d*h);return o.decodeGltfBuffer(new Uint8Array(f),d,h,u,i.mode,i.filter),f})})}else return null}}class T_{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Zt.TRIANGLES&&c.mode!==Zt.TRIANGLE_STRIP&&c.mode!==Zt.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const d=c.pop(),h=d.isGroup?d.children:[d],u=c[0].count,f=[];for(const g of h){const _=new Ie,m=new R,p=new ti,b=new R(1,1,1),w=new f0(g.geometry,g.material,u);for(let v=0;v<u;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&b.fromBufferAttribute(l.SCALE,v),w.setMatrixAt(v,_.compose(m,p,b));for(const v in l)if(v==="_COLOR_0"){const k=l[v];w.instanceColor=new ma(k.array,k.itemSize,k.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);ut.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),f.push(w)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const Dh="glTF",ps=12,Pc={JSON:1313821514,BIN:5130562};class A_{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ps),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ps,r=new DataView(e,ps);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Pc.JSON){const c=new Uint8Array(e,ps+o,a);this.content=n.decode(c)}else if(l===Pc.BIN){const c=ps+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class R_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const d in o){const h=xa[d]||d.toLowerCase();a[h]=o[d]}for(const d in e.attributes){const h=xa[d]||d.toLowerCase();if(o[d]!==void 0){const u=n.accessors[e.attributes[d]],f=Oi[u.componentType];c[h]=f.name,l[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,u){i.decodeDracoFile(d,function(f){for(const g in f.attributes){const _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}h(f)},a,c,Ot,u)})})}}class C_{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class L_{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}}class Nh extends Ps{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=i-t,h=(n-t)/d,u=h*h,f=u*h,g=e*c,_=g-c,m=-2*f+3*u,p=f-u,b=1-m,w=p-u+h;for(let v=0;v!==a;v++){const k=o[_+v+a],T=o[_+v+l]*d,A=o[g+v+a],L=o[g+v]*d;r[v]=b*k+w*T+m*A+p*L}return r}}const k_=new ti;class P_ extends Nh{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return k_.fromArray(r).normalize().toArray(r),r}}const Zt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Oi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ic={9728:Bt,9729:Xt,9984:qc,9985:fr,9986:ms,9987:kn},Dc={33071:Kn,33648:Mr,10497:Gi},Eo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},I_={CUBICSPLINE:void 0,LINEAR:Ts,STEP:Es},To={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function D_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Br({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Un})),s.DefaultMaterial}function hi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Cn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function N_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,d=e.length;c<d;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){const h=e[c];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(u)}if(i){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(u)}if(r){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const d=c[0],h=c[1],u=c[2];return n&&(s.morphAttributes.position=d),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function U_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function B_(s){let e;const t=s.extensions&&s.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ao(t.attributes):e=s.indices+":"+Ao(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ao(s.targets[n]);return e}function Ao(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function va(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function F_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const O_=new Ie;class z_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new W0(this.options.manager):this.textureLoader=new K0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return hi(r,a,i),Cn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,d]of o.children.entries())r(d,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(bs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Eo[i.type],a=Oi[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ft(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Eo[i.type],c=Oi[i.componentType],d=c.BYTES_PER_ELEMENT,h=d*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==h){const p=Math.floor(u/f),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let w=t.cache.get(b);w||(_=new c(a,p*f,i.count*f/d),w=new l0(_,f/d),t.cache.add(b,w)),m=new za(w,l,u%f/d,g)}else a===null?_=new c(i.count*l):_=new c(a,u,i.count*l),m=new Ft(_,l,g);if(i.sparse!==void 0){const p=Eo.SCALAR,b=Oi[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,k=new b(o[1],w,i.sparse.count*p),T=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,L=k.length;A<L;A++){const S=k[A];if(m.setX(S,T[A*l]),l>=2&&m.setY(S,T[A*l+1]),l>=3&&m.setZ(S,T[A*l+2]),l>=4&&m.setW(S,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);const u=(r.samplers||{})[o.sampler]||{};return d.magFilter=Ic[u.magFilter]||Xt,d.minFilter=Ic[u.minFilter]||kn,d.wrapS=Dc[u.wrapS]||Gi,d.wrapT=Dc[u.wrapT]||Gi,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Bt&&d.minFilter!==Xt,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const u=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(l).then(function(h){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Tt(_);m.needsUpdate=!0,u(m)}),t.load(bs.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Cn(h,o),h.userData.mimeType=o.mimeType||F_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ge.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new wh,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Sh,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Br}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[Ge.KHR_MATERIALS_UNLIT]){const h=i[Ge.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Ot),a.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,At)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=on);const d=r.alphaMode||To.OPAQUE;if(d===To.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===To.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==In&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==In&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==In){const h=r.emissiveFactor;a.emissive=new Ce().setRGB(h[0],h[1],h[2],Ot)}return r.emissiveTexture!==void 0&&o!==In&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,At)),Promise.all(c).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Cn(h,r),t.associations.set(h,{materials:e}),r.extensions&&hi(i,h,r),h})}createUniqueName(e){const t=it.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Nc(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],d=B_(c),h=i[d];if(h)o.push(h.promise);else{let u;c.extensions&&c.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Nc(new zt,c,t),i[d]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const d=o[l].material===void 0?D_(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],h=[];for(let f=0,g=d.length;f<g;f++){const _=d[f],m=o[f];let p;const b=c[f];if(m.mode===Zt.TRIANGLES||m.mode===Zt.TRIANGLE_STRIP||m.mode===Zt.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new h0(_,b):new he(_,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Zt.TRIANGLE_STRIP?p.geometry=kc(p.geometry,ih):m.mode===Zt.TRIANGLE_FAN&&(p.geometry=kc(p.geometry,ua));else if(m.mode===Zt.LINES)p=new p0(_,b);else if(m.mode===Zt.LINE_STRIP)p=new Ha(_,b);else if(m.mode===Zt.LINE_LOOP)p=new m0(_,b);else if(m.mode===Zt.POINTS)p=new g0(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&U_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Cn(p,r),m.extensions&&hi(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&hi(i,h[0],r),h[0];const u=new Rt;r.extensions&&hi(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(Bi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Fa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Cn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,d=o.length;c<d;c++){const h=o[c];if(h){a.push(h);const u=new Ie;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Va(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let h=0,u=i.channels.length;h<u;h++){const f=i.channels[h],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),d.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let b=0,w=u.length;b<w;b++){const v=u[b],k=f[b],T=g[b],A=_[b],L=m[b];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const S=n._createAnimationTracks(v,k,T,A,L);if(S)for(let y=0;y<S.length;y++)p.push(S[y])}return new B0(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,d=a.length;c<d;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const d=c[0],h=c[1],u=c[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,O_)});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(r.isBone===!0?d=new Mh:c.length>1?d=new Rt:c.length===1?d=c[0]:d=new ut,d!==c[0])for(let h=0,u=c.length;h<u;h++)d.add(c[h]);if(r.name&&(d.userData.name=r.name,d.name=o),Cn(d,r),r.extensions&&hi(n,d,r),r.matrix!==void 0){const h=new Ie;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return i.associations.has(d)||i.associations.set(d,{}),i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Rt;n.name&&(r.name=i.createUniqueName(n.name)),Cn(r,n),n.extensions&&hi(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,h=l.length;d<h;d++)r.add(l[d]);const c=d=>{const h=new Map;for(const[u,f]of i.associations)(u instanceof pn||u instanceof Tt)&&h.set(u,f);return d.traverse(u=>{const f=i.associations.get(u);f!=null&&h.set(u,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];qn[r.path]===qn.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(qn[r.path]){case qn.weights:c=ji;break;case qn.rotation:c=Yi;break;case qn.position:case qn.scale:c=Ki;break;default:switch(n.itemSize){case 1:c=ji;break;case 2:case 3:default:c=Ki;break}break}const d=i.interpolation!==void 0?I_[i.interpolation]:Ts,h=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){const g=new c(l[u]+"."+qn[r.path],t.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=va(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Yi?P_:Nh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function V_(s,e,t){const n=e.attributes,i=new dn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){const d=va(Oi[a.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new R,l=new R;for(let c=0,d=r.length;c<d;c++){const h=r[c];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const _=va(Oi[u.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new gn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Nc(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=xa[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return We.workingColorSpace!==Ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${We.workingColorSpace}" not supported.`),Cn(s,e),V_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?N_(s,e.targets,t):s})}const H_={display_wood:{file:"display_wood.glb",targetSize:1.85},display_glass:{file:"display_glass.glb",targetSize:1.9},display_deluxe:{file:"display_deluxe.glb",targetSize:2.75},register_standard:{file:"register_standard.glb",targetSize:1.85},oven_single:{file:"oven_single.glb",targetSize:1.85},oven_double:{file:"oven_double.glb",targetSize:1.95},oven_industrial:{file:"oven_industrial.glb",targetSize:2.05},storage_small:{file:"storage_small.glb",targetSize:1.15},storage_standard:{file:"storage_standard.glb",targetSize:1.9},storage_cold:{file:"storage_cold.glb",targetSize:2.07},...Object.fromEntries(Ss.map(({id:s,shape:e})=>[s,{file:s+".glb",targetSize:e==="baguette"?.29:.22}])),customer_grandpa:{file:"customer_grandpa.glb",targetSize:1.22},customer_grandma:{file:"customer_grandma.glb",targetSize:1.18},customer_strawhat:{file:"customer_strawhat.glb",targetSize:1.26},customer_green:{file:"customer_green.glb",targetSize:1.23},staff_baker:{file:"staff_baker.glb",targetSize:1.25},customer_office:{file:"customer_office.glb",targetSize:1.25},customer_student:{file:"customer_student.glb",targetSize:1.2},customer_lady:{file:"customer_lady.glb",targetSize:1.22}},G_=new a_,Tr=new Map;let ya={},Uc=!1;async function W_(){try{const s=await fetch("./models/model_overrides.json");if(s.ok){const e=await s.json();e&&typeof e=="object"&&(ya=e)}}catch{ya={}}}async function $_(s,e){const t=`./models/${e.file}`;return new Promise(n=>{G_.load(t,i=>{const r=i.scene,o=ya[s]||{};r.rotation.set(Bi.degToRad(o.rotXDeg||0),Bi.degToRad((e.defaultRotYDeg||0)+(o.rotYDeg||0)),Bi.degToRad(o.rotZDeg||0)),r.updateMatrixWorld(!0);const a=new dn().setFromObject(r),l=new R;a.getSize(l);const c=Math.max(l.x,l.y,l.z,.001),d=e.targetSize/c*(o.scale??1);r.scale.multiplyScalar(d),r.updateMatrixWorld(!0);const h=new dn().setFromObject(r),u=new R;h.getCenter(u),r.position.x-=u.x,r.position.z-=u.z,r.position.y-=h.min.y,o.offsetY&&(r.position.y+=o.offsetY),r.traverse(g=>{g.isMesh&&(g.castShadow=!g.material.transparent,g.receiveShadow=!0)});const f=new Rt;f.add(r),f.userData.isGlb=!0,Tr.set(s,f),n(!0)},void 0,()=>n(!1))})}async function X_(){return Uc||(await W_(),await Promise.all(Object.entries(H_).map(([s,e])=>$_(s,e))),Uc=!0),Tr.size}function Or(s){const e=Tr.get(s);return e?e.clone(!0):null}function Pe(s,e={}){return new Br({color:s,roughness:e.roughness??.65,metalness:e.metalness??.05,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??0,transparent:e.transparent??!1,opacity:e.opacity??1})}function je(s){return s.castShadow=!0,s.receiveShadow=!0,s}function q_(s,e){const t=new Rt,n=je(new he(new Ne(s+1.2,.36,e+1.4),Pe(7227950,{roughness:.85})));n.position.set(s/2,-.19,e/2+.1),t.add(n);const i=new Ne(.98,.04,.98),r=Pe(16772043,{roughness:.72}),o=Pe(15915446,{roughness:.72}),a=Pe(14938086,{roughness:.55}),l=Pe(13295574,{roughness:.55});for(let L=0;L<s;L++)for(let S=0;S<e;S++){const y=S<2,C=(L+S)%2===0,z=y?C?a:l:C?r:o,U=new he(i,z);U.position.set(L+.5,0,S+.5),U.receiveShadow=!0,t.add(U)}const c=Pe(16774628,{roughness:.8}),d=Pe(10907203,{roughness:.75}),h=Pe(7029029,{roughness:.7}),u=je(new he(new Ne(s+.4,2.6,.24),c));u.position.set(s/2,1.3,-.12),t.add(u);const f=je(new he(new Ne(s+.42,.85,.28),d));f.position.set(s/2,.42,-.12),t.add(f);const g=je(new he(new Ne(.24,2.6,e+.2),c));g.position.set(-.12,1.3,e/2),t.add(g);const _=je(new he(new Ne(.28,.85,e+.22),d));_.position.set(-.12,.42,e/2),t.add(_);const m=je(new he(new Ne(2.8,.55,.1),h));m.position.set(s/2,2.05,.04),t.add(m);const p=new he(new Ne(2.55,.36,.05),Pe(16105563,{roughness:.4,metalness:.25,emissive:6043904,emissiveIntensity:.25}));p.position.set(s/2,2.05,.09),t.add(p);const b=Pe(14217471,{roughness:.2,metalness:.1,emissive:16774097,emissiveIntensity:.25}),w=[],v=Math.max(2,Math.floor(e/3));for(let L=0;L<v;L++){const S=1.6+L*((e-2.4)/Math.max(1,v-1)),y=je(new he(new Ne(.12,1.15,1.3),h));y.position.set(.03,1.6,S),t.add(y);const C=new he(new Ne(.14,.96,1.12),b);C.position.set(.04,1.6,S),t.add(C),w.push(y,C)}const k=Math.floor(s/2)+.5,T=new he(new Ne(1.7,.04,.72),Pe(13193787,{roughness:.9}));T.position.set(k,.025,e-.15),T.receiveShadow=!0,t.add(T);for(const L of[-.95,.95]){const S=je(new he(new Ne(.18,2.1,.18),h));S.position.set(k+L,1.05,e+.08),t.add(S)}const A=je(new he(new Ne(2.3,.16,.75),Pe(14245699,{roughness:.7})));A.position.set(k,2.08,e+.35),A.rotation.x=.28,t.add(A);for(const L of[-1.45,1.45]){const S=je(new he(new gi(.22,.16,.34,10),Pe(12082491)));S.position.set(k+L,.17,e+.22),t.add(S);const y=je(new he(new Fn(.28,10,8),Pe(5410627,{roughness:.85})));y.position.set(k+L,.48,e+.22),t.add(y)}return t.userData.back=[u,f,m,p],t.userData.left=[g,_,...w],t}function j_(s){const e=Or(s.id);if(e)return e.children[0].position.y-=.075,e;const t=new Ce(s.color||"#dfa14e"),n=Pe(t,{roughness:.55});let i;switch(s.shape){case"loaf":i=new he(new Ne(.22,.16,.14),n);break;case"baguette":i=new he(new Xa(.05,.22,4,8),n),i.rotation.z=Math.PI/2;break;case"ring":i=new he(new Er(.085,.038,8,14),n),i.rotation.x=Math.PI/2;break;case"crescent":i=new he(new Er(.09,.042,6,10,Math.PI*1.15),n),i.rotation.x=Math.PI/2;break;case"square":i=new he(new Ne(.18,.09,.18),n);break;case"tart":i=new he(new gi(.095,.08,.09,12),n);break;default:i=new he(new Fn(.095,10,8),n),i.scale.set(1.15,.72,.95);break}return i.castShadow=!0,i}function Y_(s){const e=new Rt;e.userData.equipDefId=s.id;const t=Or(s.id);if(t){if(e.add(t),t.traverse(r=>{var o;r.isMesh&&(r.name.startsWith("ovenGlow")&&((o=e.userData).ovenGlowMat??(o.ovenGlowMat=r.material.clone()),r.material=e.userData.ovenGlowMat),r.name==="statusLamp"&&(r.material=r.material.clone()))}),s.category==="display"){const r=new Rt;r.name="breadSlots",e.add(r)}return e}const n=s.w,i=s.h;if(s.category==="display"){const r=s.id==="display_deluxe",o=s.id==="display_glass",a=r?15920353:o?13079907:10841405,l=r?14264385:7357731,c=je(new he(new Ne(n-.12,.62,i-.14),Pe(a,{roughness:r?.35:.7})));c.position.y=.31,e.add(c);const d=je(new he(new Ne(n-.08,.08,i-.1),Pe(l,{roughness:.4,metalness:r?.5:.1})));d.position.y=.64,e.add(d);const h=new he(new Ne(n-.16,.58,i-.18),Pe(15661567,{roughness:.1,metalness:.1,transparent:!0,opacity:.32}));h.position.y=.96,e.add(h);const u=new he(new Ne(n-.22,.04,i-.24),Pe(16112040,{roughness:.6}));u.position.y=.94,e.add(u);const f=new Rt;f.name="breadSlots",e.add(f)}else if(s.category==="register"){const r=je(new he(new Ne(n-.12,.85,i-.14),Pe(10314808,{roughness:.7})));r.position.y=.425,e.add(r);const o=je(new he(new Ne(n-.06,.08,i-.08),Pe(16115147,{roughness:.45})));o.position.y=.88,e.add(o);const a=je(new he(new Ne(.46,.24,.36),Pe(3816770,{roughness:.4,metalness:.3})));a.position.set(-.25,1.03,0),e.add(a);const l=new he(new Ne(.36,.22,.05),Pe(6939292,{emissive:1797695,emissiveIntensity:.7}));l.position.set(-.25,1.24,-.05),l.rotation.x=-.25,e.add(l);const c=je(new he(new Ne(.28,.26,.18),Pe(14133358,{roughness:.85})));c.position.set(.42,1.04,.05),e.add(c);const d=Pe(16761157,{emissive:16750592,emissiveIntensity:.6}),h=new he(new Fn(.08,10,8),d);h.position.set(.7,1.02,0),h.name="statusLamp",e.add(h)}else if(s.category==="oven"){const r=s.id==="oven_industrial",o=s.id==="oven_double",a=r?1.65:o?1.42:1.05,l=r?10134701:o?12502990:15916996,c=je(new he(new Ne(n-.12,a,i-.12),Pe(l,{roughness:.38,metalness:r||o?.55:.15})));c.position.y=a/2,e.add(c);const d=Pe(5387302,{roughness:.2,emissive:16738816,emissiveIntensity:.15}),h=o?[.48,1.02]:r?[.85]:[.56],u=r?.88:.36;h.forEach(g=>{const _=new he(new Ne(n-.44,u,.06),d);_.position.set(-.08,g,(i-.12)/2+.02),_.name="ovenGlow",e.add(_)}),e.userData.ovenGlowMat=d;const f=je(new he(new Ne(n-.24,.22,i-.24),Pe(7173501,{roughness:.4,metalness:.5})));f.position.y=a+.11,e.add(f)}else if(s.category==="storage"){const r=s.id==="storage_cold",o=r?1.68:1.35;if(r){const a=je(new he(new Ne(n-.12,o,i-.12),Pe(14543088,{roughness:.3,metalness:.45})));a.position.y=o/2,e.add(a);const l=new he(new Ne(n-.38,1.25,.06),Pe(10212341,{roughness:.15,emissive:3902402,emissiveIntensity:.22}));l.position.set(0,.86,(i-.12)/2+.02),e.add(l)}else{const a=Pe(9329716,{roughness:.78}),l=(n-.16)/2,c=(i-.16)/2;for(const u of[-l,l])for(const f of[-c,c]){const g=je(new he(new Ne(.08,o,.08),a));g.position.set(u,o/2,f),e.add(g)}for(const u of[.18,.68,1.18]){const f=je(new he(new Ne(n-.12,.06,i-.12),a));f.position.y=u,e.add(f)}const d=je(new he(new Ne(.36,.32,.32),Pe(16181972)));d.position.set(-n*.18,.38,0),e.add(d);const h=je(new he(new Ne(.36,.3,.34),Pe(13076806)));h.position.set(n*.18,.86,0),e.add(h)}}return e}function K_(){const s=new Rt,e=Or("staff_baker");if(e)s.add(e);else{const i=je(new he(new gi(.22,.28,.68,12),Pe(16774628)));i.position.y=.42,s.add(i);const r=je(new he(new Ne(.36,.5,.12),Pe(10378036)));r.position.set(0,.38,.18),s.add(r);const o=je(new he(new Fn(.21,14,12),Pe(16766901)));o.position.y=.95,s.add(o);const a=je(new he(new gi(.18,.19,.14,12),Pe(16777215)));a.position.y=1.16,s.add(a);const l=je(new he(new Fn(.23,12,10),Pe(16777215)));l.position.y=1.32,l.scale.set(1.1,.85,1.1),s.add(l)}const t=new Rt;t.position.set(0,.62,.36);const n=je(new he(new Ne(.46,.05,.32),Pe(12089922)));return t.add(n),t.visible=!1,t.name="carryTray",s.add(t),s}const Ma=[{id:"customer_grandpa",shirt:7445964,hair:14076091},{id:"customer_grandma",shirt:11897810,hair:14800079},{id:"customer_strawhat",shirt:16760653,hair:4728874},{id:"customer_green",shirt:7113023,hair:10043941},{id:"customer_office",shirt:3894949,hair:2826782},{id:"customer_student",shirt:15107145,hair:4533278},{id:"customer_lady",shirt:14248842,hair:3810331}];function Z_(s=0){const e=Ma[s%Ma.length],t=new Rt,n=Or(e.id);if(n)t.add(n);else{const r=je(new he(new gi(.2,.27,.66,12),Pe(e.shirt)));r.position.y=.4,t.add(r);const o=je(new he(new Fn(.2,14,12),Pe(16766901)));o.position.y=.92,t.add(o);const a=je(new he(new Fn(.215,12,10,0,Math.PI*2,0,Math.PI*.58),Pe(e.hair)));a.position.y=.96,t.add(a)}const i=je(new he(new Ne(.24,.28,.16),Pe(14197603)));return i.position.set(.26,.42,.16),i.visible=!1,i.name="carryBag",t.add(i),t}const Q_={C:[36,52,55,59,62],Am:[45,52,55,60,64],F:[41,53,57,60,64],G:[43,53,57,59,62],Dm:[38,53,57,60,64],Em:[40,52,55,59,62],A7:[45,52,55,58,61],E7:[40,50,56,59,64]},J_={title:[102,"C Am F G Em Am Dm G",[[76,79,0,81,79,0,72],[0,72,76,79,0,76,0,72],[77,0,76,72,69,0,72],[74,0,0,71,74,0,79],[83,0,79,76,74,0,76],[81,0,79,0,76,72],[74,77,0,81,0,77,76],[74,0,71,0,0,0,72,74]]],morning:[108,"C Em F G C Am F G",[[0,76,79,0,76,0,74,72],[71,0,0,74,76,0,79],[81,0,77,0,0,76,72],[74,0,71,74,0,0,0,71],[72,0,76,79,84,0,79],[0,81,0,79,76,0,72],[69,72,77,0,76,0,72],[74,0,0,71,0,0,67]]],afternoon:[84,"Dm G C A7 Dm G Em Am",[[0,0,69,72,76,0,0,77],[0,74,0,71,69,0,65],[64,0,67,0,71,74,0,76],[0,73,0,70,0,67],[65,0,69,72,0,0,76,77],[79,0,0,77,74,0,71],[0,67,71,0,74,0,0,76],[72,0,0,69,0,0,0,67]]],evening:[72,"Am F C G Dm Em F E7",[[76,0,0,72,71,0,69],[0,0,69,0,72,0,76],[79,0,0,0,76,0,74],[71,0,0,67],[69,0,0,72,77,0,76],[74,0,0,71,67],[69,0,72,0,76,0,77],[76,0,0,71,68,0,0,71]]]};class ex{constructor(e,t){this.ctx=e,this.output=t;const n=(...i)=>e.createPeriodicWave(new Float32Array(i.length+1),new Float32Array([0,...i]));this.piano=n(1,.41,.19,.08,.025),this.guitar=n(1,.24,.31,.13,.1,.05),this.keys=n(1,.12,.045,.02),this.bass=n(1,.2,.07)}play(e){if(e===this.scene)return;clearInterval(this.timer);const t=this.ctx,n=t.currentTime;if(this.bus){const p=this.bus;p.gain.setTargetAtTime(0,n,.19),setTimeout(()=>p.disconnect(),1100),this.bus=null}if(this.scene=e,!e)return;const[i,r,o]=J_[e],a=r.split(" "),l=30/i,c=this.bus=t.createGain();c.gain.value=0,c.gain.setTargetAtTime(1,n,.32),c.connect(this.output);const d=e==="afternoon",h=e==="morning",u=e==="evening",f=d?this.keys:h?this.guitar:this.piano;let g=0,_=n+.04;const m=()=>{if(_<t.currentTime){const p=Math.ceil((t.currentTime-_)/l);g+=p,_+=p*l}for(;_<t.currentTime+.38;){const p=Math.floor(g/8),b=g%8,w=p%a.length,v=Q_[a[w]],k=_+(d&&b%2?l*.29:0),T=(L,S,y,C,z=0)=>{const U=k+z,W=t.createOscillator(),j=t.createGain();W.setPeriodicWave(S),W.frequency.value=440*2**((L-69)/12),j.gain.setValueAtTime(0,U),j.gain.linearRampToValueAtTime(y,U+.012),j.gain.exponentialRampToValueAtTime(1e-4,U+C),W.connect(j).connect(c),W.start(U),W.stop(U+C+.015)};(b===0||b===4)&&T(v[0]+(b?7:0),this.bass,.105,l*4),h||d?(h?[0,3,5,7]:[1,4]).includes(b)&&v.slice(1,4).forEach((L,S)=>T(L,f,.035,h?.39:1.28,.016*S)):b%2===0&&T(v[(u?[1,3,4,2]:[2,3,1,4])[b/2]],this.piano,.072,u?1.9:1.08);const A=o[w][b];A&&p%16!==10&&p%16!==11&&(T(A,f,b%2?.091:.115,h?.64:u?2.2:1.2),p%16>=12&&b===0&&T(A-12,this.keys,.044,1.35,.025)),g++,_+=l}};m(),this.timer=setInterval(m,125)}}const Bc="operation-bakery.audio.v1";class tx{constructor(){this.ctx=null,this.scene="title",this.settings={music:35,effects:65,musicOn:!0,effectsOn:!0};try{const e=JSON.parse(localStorage.getItem(Bc));for(const t of["music","effects"]){Number.isFinite(e==null?void 0:e[t])&&(this.settings[t]=Math.min(100,Math.max(0,e[t])));const n=t+"On";typeof(e==null?void 0:e[n])=="boolean"&&(this.settings[n]=e[n])}}catch{}document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend().catch(()=>{}):this.unlock())})}unlock(){if(document.hidden)return;const e=window.AudioContext||window.webkitAudioContext;if(e){if(!this.ctx){let t;try{t=new e}catch{return}this.ctx=t,this.musicBus=t.createGain(),this.effectsBus=t.createGain(),this.musicBus.connect(t.destination),this.effectsBus.connect(t.destination),this.score=new ex(t,this.musicBus),this._apply()}this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}}set(e,t){this.settings[e]=t,this._apply();try{localStorage.setItem(Bc,JSON.stringify(this.settings))}catch{}}level(e){return this.settings[e+"On"]?this.settings[e]/100:0}setScene(e,t){this.scene===e&&this.baking===t||(this.scene=e,this.baking=t,this._apply())}_apply(){if(!this.ctx)return;const e=this.ctx.currentTime;this.musicBus.gain.setTargetAtTime(this.level("music"),e,.035),this.effectsBus.gain.setTargetAtTime(this.level("effects"),e,.02),this.score.play(this.level("music")?this.scene:null);const t=this.scene&&this.scene!=="title"&&this.level("effects");if(t&&!this.air){const n=this.ctx,i=n.createBuffer(1,n.sampleRate*2,n.sampleRate),r=i.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;const o=this.air=n.createBufferSource(),a=n.createBiquadFilter();a.frequency.value=620,o.buffer=i,o.loop=!0,this.room=n.createGain(),this.room.gain.value=0,o.connect(a).connect(this.room).connect(this.effectsBus),o.start()}t?this.room.gain.setTargetAtTime(this.baking?.048:.019,e,.4):this.air&&(this.room.gain.setTargetAtTime(0,e,.07),this.air.stop(e+.4),this.air=null)}_ensureCtx(){var e;return this.level("effects")&&!document.hidden&&((e=this.ctx)==null?void 0:e.state)==="running"?this.ctx:null}_tone(e,t,n="sine",i=.08,r=0){const o=this._ensureCtx();if(!o)return;const a=o.currentTime+r,l=o.createOscillator(),c=o.createGain();l.type=n,l.frequency.setValueAtTime(e,a),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+.015),c.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(this.effectsBus),l.start(a),l.stop(a+t+.02)}_bell(e,t,n,i=0){this._tone(e,n,"sine",t,i),this._tone(e*2.71,n*.42,"sine",t*.33,i),this._tone(e*4.08,n*.21,"sine",t*.13,i)}playDoor(){const e=this._ensureCtx();!e||e.currentTime-(this.lastDoor??-10)<3.5||(this.lastDoor=e.currentTime,this._bell(1174.66,.041,.7),this._bell(880,.031,.84,.135))}playCash(){this._tone(164,.082,"triangle",.092),this._bell(1567.98,.068,.29,.035),this._bell(2093,.062,.39,.112)}playOvenDing(){this._tone(310,.065,"triangle",.07),this._bell(1318.51,.104,1.24,.022),this._tone(1321,.71,"sine",.04,.024)}playPlace(){this._tone(262,.105,"triangle",.085),this._tone(392,.135,"sine",.068,.046)}playPop(){this._tone(620,.07,"sine",.05,0)}playWarn(){this._tone(240,.14,"sawtooth",.05,0),this._tone(190,.18,"sawtooth",.05,.12)}playDayEnd(){this._tone(523.25,.16,"triangle",.07,0),this._tone(659.25,.16,"triangle",.07,.12),this._tone(783.99,.28,"triangle",.08,.24)}playVictory(){[523.25,659.25,783.99,1046.5].forEach((e,t)=>{this._tone(e,.25,"triangle",.09,t*.1)})}}const Ae=new tx,Fc=["小麥","可頌","奶酥","焦糖","布丁","抹茶","肉桂","蜂蜜","起司","香草"];class nx{constructor(e,t,n={}){this.container=e,this.overlayLayer=t,this.cb=n,this.scene=new a0,this.scene.background=new Ce(6309432);const i=e.clientWidth||window.innerWidth,r=e.clientHeight||window.innerHeight;this.camera=new Ut(42,i/r,.1,120),this.renderer=new o0({antialias:!0}),this.renderer.setSize(i,r),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Gc,this.renderer.toneMapping=$c,this.renderer.toneMappingExposure=1.08,e.appendChild(this.renderer.domElement),this._setupLights(),this.worldGroup=new Rt,this.scene.add(this.worldGroup),this.camTarget=new R(5,0,4),this.camDist=14.5,this.camYaw=Math.PI*.25,this.camPitch=.78,this._updateCamera(),this.raycaster=new o_,this.pointer=new de,this.floorPlane=new jn(new R(0,1,0),0),this.isDragging=!1,this.dragMoved=!1,this.lastPointer={x:0,y:0},this.buildMode=null,this.moveMode=null,this.touchPreviewCell=null,this.ghostGroup=null,this.hoverCell=null,this.selectedEquipId=null,this.draggedStaff=null,this.selectRing=this._createSelectRing(),this.selectRing.visible=!1,this.scene.add(this.selectRing),this.stageIndex=0,this.running=!1,this.paused=!1,this.waitingNextDay=!1,this.speed=1,this.stageCleared=!1,this.bankrupt=!1,this.nextId=1,this.cash=0,this.day=1,this.dayTime=0,this.spawnTimer=2,this.inventory={},this.equipment=[],this.staff=[],this.customers=[],this.floatingTexts=[],this.stats=this._emptyStats(),this.navVersion=0,this._bindInput(),this._lastTime=performance.now(),this._uiSyncAccum=0,this._raf=requestAnimationFrame(o=>this._loop(o))}_emptyStats(){return{todayRevenue:0,todayIncome:0,todayExpense:0,todayMaterialCost:0,todaySalaryPaid:0,todayRentPaid:0,todaySoldCount:0,todayLostCustomers:0,todaySoldByBread:{},totalRevenue:0,totalIncome:0,totalExpense:0,totalMaterialCost:0,totalSalaryPaid:0,totalRentPaid:0,totalSoldCount:0,soldByBread:{}}}_setupLights(){const e=new $0(16774628,8148796,.85);this.scene.add(e);const t=new Ih(16773334,1.35);t.position.set(12,18,10),t.castShadow=!0,t.shadow.mapSize.width=2048,t.shadow.mapSize.height=2048,t.shadow.camera.near=1,t.shadow.camera.far=45,t.shadow.camera.left=-14,t.shadow.camera.right=14,t.shadow.camera.top=14,t.shadow.camera.bottom=-14,t.shadow.bias=-5e-4,this.scene.add(t,t.target),this.sun=t;const n=new Ph(16758118,.45,25);n.position.set(5,4,4),this.scene.add(n)}_createSelectRing(){const e=new qa(.62,.74,32),t=new In({color:16765276,side:on}),n=new he(e,t);return n.rotation.x=-Math.PI/2,n.position.y=.05,n}async init(){await X_(),this.startStage(0),this.paused=!0,this._notifyState()}getStage(){return Di[this.stageIndex]||Di[0]}startStage(e){var i,r;this.stageIndex=Math.max(0,Math.min(Di.length-1,e));const t=this.getStage();for(;this.worldGroup.children.length>0;)this.worldGroup.remove(this.worldGroup.children[0]);this.overlayLayer.innerHTML="",this.cash=t.startCash,this.day=1,this.dayTime=0,this.spawnTimer=2.5,this.stageCleared=!1,this.bankrupt=!1,this.waitingNextDay=!1,this.insolventTimer=0,this.paused=!1,this.running=!0,this.inventory={};for(const o of Pr)this.inventory[o.id]=0;this.equipment=[],this.staff=[],this.customers=[],this.floatingTexts=[],this.stats=this._emptyStats(),this.navVersion=0,this.selectedEquipId=null,this.draggedStaff=null,this.selectRing.visible=!1,this.cancelBuildMode();const n=q_(t.gridW,t.gridH);this.worldGroup.add(n),this.room=n,this.sun.target.position.set(t.gridW/2,0,t.gridH/2),this.sun.position.set(12,18,10).add(this.sun.target.position),this.resetCamera(),(r=(i=this.cb).onToast)==null||r.call(i,`歡迎來到「${t.name}」！${t.tip}`,"info"),this._notifyState()}applyStarterSetup(){var n,i,r,o;if(this.equipment.length>0||this.staff.length>0)return(i=(n=this.cb).onToast)==null||i.call(n,"店內已有設備或人員，可直接手動調整！","warn"),!1;const e=[{defId:"storage_small",gx:0,gz:0,rot:0},{defId:"oven_single",gx:2,gz:0,rot:0},{defId:"oven_single",gx:5,gz:0,rot:0},{defId:"display_wood",gx:1,gz:3,rot:0},{defId:"display_wood",gx:4,gz:3,rot:0},{defId:"display_wood",gx:7,gz:3,rot:0},{defId:"register_standard",gx:7,gz:5,rot:0}];for(const a of e)this.placeEquipment(a.defId,a.gx,a.gz,a.rot,!0);this.hireStaff(!0),this.buyIngredientPack("flour_high",!0),this.buyIngredientPack("flour_high",!0),this.buyIngredientPack("butter",!0),this.buyIngredientPack("sugar",!0),this.buyIngredientPack("milk",!0);const t=this.equipment.filter(a=>a.category==="oven");return t[0]&&(this.scheduleOven(t[0].id,"B01_butter_roll",4),t[0].autoRepeat=!0),t[1]&&(this.scheduleOven(t[1].id,"B04_milk_hearth",3),t[1].autoRepeat=!0),Ae.playPlace(),(o=(r=this.cb).onToast)==null||o.call(r,"已套用開局配置（收銀×1、烤箱×2、展示櫃×3、倉庫×1、店員×1）！","success"),this._notifyState(),!0}getFootprint(e,t){return t%2===1?{w:e.h,h:e.w}:{w:e.w,h:e.h}}canPlaceAt(e,t,n,i=0,r=null){const o=yt[e];if(!o)return!1;const a=this.getStage(),{w:l,h:c}=this.getFootprint(o,i);if(t<0||n<0||t+l>a.gridW||n+c>a.gridH)return!1;const d=Math.floor(a.gridW/2);for(let h=t;h<t+l;h++)for(let u=n;u<n+c;u++)if(u===a.gridH-1&&(h===d||h===d-1))return!1;for(const h of this.equipment)if(h.id!==r&&t<h.gx+h.w&&t+l>h.gx&&n<h.gz+h.h&&n+c>h.gz)return!1;return!0}enterBuildMode(e){var n,i;const t=yt[e];if(t){if(t.unlockStage>this.getStage().id){(i=(n=this.cb).onToast)==null||i.call(n,`「${t.name}」需於第 ${t.unlockStage} 關解鎖。`,"warn");return}this.cancelBuildMode(),this.buildMode={defId:e,rot:0},this._rebuildGhost(),this._notifyState()}}enterMoveMode(e){const t=this.equipment.find(n=>n.id===e);t&&(this.cancelBuildMode(),this.moveMode={equipId:t.id,defId:t.defId,rot:t.rot},this._rebuildGhost(),this._notifyState())}rotateBuildMode(){if(this.buildMode){if(this.buildMode.rot=(this.buildMode.rot+1)%2,this._rebuildGhost(),this.touchPreviewCell&&this.ghostGroup){const e=yt[this.buildMode.defId],{w:t,h:n}=this.getFootprint(e,this.buildMode.rot),i=this.canPlaceAt(this.buildMode.defId,this.touchPreviewCell.gx,this.touchPreviewCell.gz,this.buildMode.rot);this.ghostGroup.position.set(this.touchPreviewCell.gx+t/2,.03,this.touchPreviewCell.gz+n/2),this.ghostGroup.userData.mat.color.setHex(i?5025616:15022389),this.ghostGroup.visible=!0}}else if(this.moveMode&&(this.moveMode.rot=(this.moveMode.rot+1)%2,this._rebuildGhost(),this.touchPreviewCell&&this.ghostGroup)){const e=yt[this.moveMode.defId],{w:t,h:n}=this.getFootprint(e,this.moveMode.rot),i=this.canPlaceAt(this.moveMode.defId,this.touchPreviewCell.gx,this.touchPreviewCell.gz,this.moveMode.rot,this.moveMode.equipId);this.ghostGroup.position.set(this.touchPreviewCell.gx+t/2,.03,this.touchPreviewCell.gz+n/2),this.ghostGroup.userData.mat.color.setHex(i?5025616:15022389),this.ghostGroup.visible=!0}}cancelBuildMode(){this.buildMode=null,this.moveMode=null,this.touchPreviewCell=null,this.ghostGroup&&(this.scene.remove(this.ghostGroup),this.ghostGroup=null),this._notifyState()}confirmTouchPlacement(){if(!this.hoverCell)return!1;if(this.moveMode){const e=this.moveEquipment(this.moveMode.equipId,this.hoverCell.gx,this.hoverCell.gz,this.moveMode.rot);return e&&(this.touchPreviewCell=null),e}if(this.buildMode){const e=this.placeEquipment(this.buildMode.defId,this.hoverCell.gx,this.hoverCell.gz,this.buildMode.rot);return this.touchPreviewCell=null,e&&this.cash<yt[this.buildMode.defId].cost?this.cancelBuildMode():this._notifyState(),e}return!1}_rebuildGhost(){this.ghostGroup&&this.scene.remove(this.ghostGroup);const e=this.buildMode||this.moveMode;if(!e)return;const t=yt[e.defId],{w:n,h:i}=this.getFootprint(t,e.rot),r=new Ne(n-.06,.85,i-.06),o=new In({color:5025616,transparent:!0,opacity:.45}),a=new he(r,o);a.position.y=.44,this.ghostGroup=new Rt,this.ghostGroup.add(a),this.ghostGroup.userData.mat=o,this.ghostGroup.visible=!1,this.scene.add(this.ghostGroup)}moveEquipment(e,t,n,i=0){var c,d,h,u;const r=this.equipment.find(f=>f.id===e);if(!r)return!1;const o=yt[r.defId];if(!this.canPlaceAt(r.defId,t,n,i,r.id))return Ae.playWarn(),(d=(c=this.cb).onToast)==null||d.call(c,"此位置已被佔用或過於靠近大門！","warn"),!1;const{w:a,h:l}=this.getFootprint(o,i);r.gx=t,r.gz=n,r.w=a,r.h=l,r.rot=i,r.cx=t+a/2,r.cz=n+l/2,r.mesh.position.set(r.cx,.02,r.cz),r.mesh.rotation.y=i*(Math.PI/2),this.navVersion++;for(const f of[...this.staff,...this.customers])this._resolveEquipmentCollision(f),f.mesh.position.set(f.x,.02,f.z),f._path=null,f._pathGoalKey=null,f.task&&(f.task.spot=null,f.task.ovenSpot=null,f.task.storageSpot=null);return this.selectedEquipId===r.id&&this.selectRing.position.set(r.cx,.05,r.cz),this.cancelBuildMode(),Ae.playPlace(),(u=(h=this.cb).onToast)==null||u.call(h,`已移動「${r.name}」至新位置`,"success"),this._notifyState(),!0}placeEquipment(e,t,n,i=0,r=!1){var u,f,g,_,m,p;const o=yt[e];if(!o)return!1;if(this.cash<o.cost)return r||(Ae.playWarn(),(f=(u=this.cb).onToast)==null||f.call(u,`現金不足！購買「${o.name}」需要 $${o.cost}。`,"warn")),!1;if(!this.canPlaceAt(e,t,n,i))return r||(Ae.playWarn(),(_=(g=this.cb).onToast)==null||_.call(g,"此位置已被佔用或過於靠近大門！","warn")),!1;this.cash-=o.cost,this.stats.todayExpense+=o.cost,this.stats.totalExpense+=o.cost;const{w:a,h:l}=this.getFootprint(o,i),c=Y_(o);c.position.set(t+a/2,.02,n+l/2),c.rotation.y=i*(Math.PI/2);const d=`eq_${this.nextId++}`;c.userData.equipId=d,this.worldGroup.add(c);const h={id:d,defId:e,category:o.category,name:o.name,gx:t,gz:n,w:a,h:l,rot:i,cx:t+a/2,cz:n+l/2,mesh:c,items:[],capacity:o.capacity||0,queueBreadId:null,remainingToStart:0,autoRepeat:!1,baking:null,finished:[],outputCap:o.outputCap||0,speedMult:o.speedMult||1,reservedLoadStaffId:null,reservedUnloadStaffId:null,queue:[],checkoutTimer:0,staffId:null,volumeCap:o.volumeCap||0};this.equipment.push(h),this.navVersion++;for(const b of[...this.staff,...this.customers])this._resolveEquipmentCollision(b),b.mesh.position.set(b.x,.02,b.z);return r||(Ae.playPlace(),(p=(m=this.cb).onToast)==null||p.call(m,`已安置「${o.name}」（-$${o.cost}）`,"success"),this._notifyState()),!0}sellEquipment(e){var o,a,l,c;const t=this.equipment.findIndex(d=>d.id===e);if(t<0)return!1;const n=this.equipment[t],i=yt[n.defId];if(n.category==="storage"&&this.getTotalStorageVolume()-n.volumeCap<this.getUsedStorageVolume())return Ae.playWarn(),(a=(o=this.cb).onToast)==null||a.call(o,"無法拆除倉庫：目前存放的材料體積超過剩餘倉庫空間！","warn"),!1;if(n.category==="display"&&n.items.length>0){const d=this.equipment.filter(h=>h.category==="display"&&h.id!==n.id);for(const h of n.items){const u=d.find(f=>f.items.length<f.capacity);u&&(u.items.push(h),this._syncDisplayVisual(u))}}if(n.category==="oven"&&n.queueBreadId&&n.remainingToStart>0){const d=Nt[n.queueBreadId];if(d)for(const[h,u]of Object.entries(d.recipe)){const f=Math.min(u*n.remainingToStart,this.getFreeStorageVolume());f>0&&(this.inventory[h]=(this.inventory[h]||0)+f)}n.remainingToStart=0}if(n.category==="register"&&n.queue.length>0)for(const d of n.queue){const h=this.customers.find(u=>u.id===d);h&&(h.registerId=null,h.state="find_register")}const r=Math.round(i.cost*(i.refundRate??.7));return this.cash+=r,this.stats.todayIncome+=r,this.stats.totalIncome+=r,this.worldGroup.remove(n.mesh),this.equipment.splice(t,1),this.navVersion++,this.selectedEquipId===e&&(this.selectedEquipId=null,this.selectRing.visible=!1),Ae.playCash(),(c=(l=this.cb).onToast)==null||c.call(l,`已拆除「${n.name}」，退還 $${r}`,"info"),this._notifyState(),!0}selectEquipment(e){this.selectedEquipId=e;const t=this.equipment.find(n=>n.id===e);if(t){this.selectRing.visible=!0,this.selectRing.position.set(t.cx,.05,t.cz);const n=Math.max(t.w,t.h)*.85;this.selectRing.scale.set(n,n,1)}else this.selectRing.visible=!1;this._notifyState()}getTotalStorageVolume(){return this.equipment.filter(e=>e.category==="storage").reduce((e,t)=>e+t.volumeCap,0)}getUsedStorageVolume(){let e=0;for(const t of Object.values(this.inventory))e+=t;return e}getFreeStorageVolume(){return Math.max(0,this.getTotalStorageVolume()-this.getUsedStorageVolume())}buyIngredientPack(e,t=!1){var i,r,o,a;const n=Ln[e];return n?this.cash<n.packPrice?(t||(Ae.playWarn(),(r=(i=this.cb).onToast)==null||r.call(i,`現金不足！購買 ${n.name} 需要 $${n.packPrice}`,"warn")),!1):this.getFreeStorageVolume()<n.packVol?(t||(Ae.playWarn(),(a=(o=this.cb).onToast)==null||a.call(o,`倉庫空間不足！${n.name} 需要 ${n.packVol}V，請先增設倉庫。`,"warn")),!1):(this.cash-=n.packPrice,this.inventory[e]=(this.inventory[e]||0)+n.packVol,this.stats.todayMaterialCost+=n.packPrice,this.stats.totalMaterialCost+=n.packPrice,this.stats.todayExpense+=n.packPrice,this.stats.totalExpense+=n.packPrice,t||(Ae.playPop(),this._notifyState()),!0):!1}buyIngredientsBatch(e){var r,o,a,l,c,d;let t=0,n=0,i=0;for(const[h,u]of Object.entries(e)){if(!u||u<=0)continue;const f=Ln[h];f&&(t+=f.packPrice*u,n+=f.packVol*u,i+=u)}if(i===0)return!1;if(this.cash<t)return Ae.playWarn(),(o=(r=this.cb).onToast)==null||o.call(r,`現金不足！本次採購總計 $${t.toLocaleString()}，目前現金 $${Math.round(this.cash).toLocaleString()}。`,"warn"),!1;if(this.getFreeStorageVolume()<n)return Ae.playWarn(),(l=(a=this.cb).onToast)==null||l.call(a,`倉庫空間不足！本次採購需要 ${n}V，目前僅剩 ${this.getFreeStorageVolume()}V。`,"warn"),!1;for(const[h,u]of Object.entries(e)){if(!u||u<=0)continue;const f=Ln[h];f&&(this.inventory[h]=(this.inventory[h]||0)+f.packVol*u)}return this.cash-=t,this.stats.todayMaterialCost+=t,this.stats.totalMaterialCost+=t,this.stats.todayExpense+=t,this.stats.totalExpense+=t,Ae.playCash(),(d=(c=this.cb).onToast)==null||d.call(c,`採購完成！共進貨 ${i} 包（+${n}V），花費 $${t.toLocaleString()}`,"success"),this._notifyState(),!0}discardIngredient(e,t=null){var o,a;const n=Ln[e];if(!n)return!1;const i=this.inventory[e]||0;if(i<=0)return!1;const r=t===null?i:Math.min(i,Math.max(1,t));return this.inventory[e]=i-r,Ae.playPop(),(a=(o=this.cb).onToast)==null||a.call(o,`🗑️ 已丟棄「${n.name}」${r}V（釋出 ${r}V 倉庫空間）`,"info"),this._notifyState(),!0}restockForBread(e,t=5){var r,o,a,l;const n=Nt[e];if(!n)return!1;let i=!1;for(const[c,d]of Object.entries(n.recipe)){const h=d*t;for(;(this.inventory[c]||0)<h&&this.buyIngredientPack(c,!0);)i=!0}return i?(Ae.playPop(),(o=(r=this.cb).onToast)==null||o.call(r,`已為「${n.name}」自動補貨原料！`,"success")):(l=(a=this.cb).onToast)==null||l.call(a,"原料已充足，或現金／倉庫空間不足。","info"),this._notifyState(),i}canAffordIngredients(e,t=1){const n=Nt[e];if(!n)return!1;for(const[i,r]of Object.entries(n.recipe))if((this.inventory[i]||0)<r*t)return!1;return!0}_consumeIngredients(e,t=1){const n=Nt[e];for(const[i,r]of Object.entries(n.recipe))this.inventory[i]-=r*t}scheduleOven(e,t,n=1){var o,a,l,c,d,h;const i=this.equipment.find(u=>u.id===e&&u.category==="oven"),r=Nt[t];if(!i||!r||n<=0)return!1;if(r.unlockStage>this.getStage().id)return(a=(o=this.cb).onToast)==null||a.call(o,`「${r.name}」需於第 ${r.unlockStage} 關解鎖。`,"warn"),!1;if(!this.canAffordIngredients(t,n))return Ae.playWarn(),(c=(l=this.cb).onToast)==null||c.call(l,`倉庫材料體積不足以製作 ${n} 個「${r.name}」，請先採購原料！`,"warn"),!1;if(i.queueBreadId&&i.queueBreadId!==t&&i.remainingToStart>0){const u=Nt[i.queueBreadId];if(u)for(const[f,g]of Object.entries(u.recipe))this.inventory[f]=(this.inventory[f]||0)+g*i.remainingToStart;i.remainingToStart=0}return this._consumeIngredients(t,n),i.queueBreadId=t,i.remainingToStart+=n,Ae.playPop(),(h=(d=this.cb).onToast)==null||h.call(d,`已排程製作 ${n} 個「${r.name}」（扣除 ${r.totalVol*n}V 材料）`,"success"),this._notifyState(),!0}toggleOvenAutoRepeat(e){const t=this.equipment.find(n=>n.id===e&&n.category==="oven");t&&(t.autoRepeat=!t.autoRepeat,this._notifyState())}hireStaff(e=!1){var c,d,h,u;if(this.cash<dt.hireCost)return e||(Ae.playWarn(),(d=(c=this.cb).onToast)==null||d.call(c,`現金不足！招募店員需要 $${dt.hireCost}`,"warn")),!1;this.cash-=dt.hireCost,this.stats.todayExpense+=dt.hireCost,this.stats.totalExpense+=dt.hireCost;const t=this.getStage(),n=`st_${this.nextId++}`,i=Fc[this.staff.length%Fc.length],r=K_();r.userData.staffId=n;const o=this._findNearestWalkableCell(Math.floor(t.gridW/2),Math.max(1,t.gridH-2)),a=o.gx+.5,l=o.gz+.5;return r.position.set(a,.02,l),this.worldGroup.add(r),this.staff.push({id:n,name:i,role:"all",x:a,z:l,state:"idle",task:null,actionTimer:0,carrying:[],mesh:r}),e||(Ae.playPlace(),(u=(h=this.cb).onToast)==null||u.call(h,`已招募店員「${i}」（招募費 $${dt.hireCost}，日薪 $${dt.dailySalary}）`,"success"),this._notifyState()),!0}fireStaff(e){var i,r;const t=this.staff.findIndex(o=>o.id===e);if(t<0)return;const n=this.staff[t];for(const o of this.equipment)o.staffId===e&&(o.staffId=null),o.reservedLoadStaffId===e&&(o.reservedLoadStaffId=null),o.reservedUnloadStaffId===e&&(o.reservedUnloadStaffId=null);this.worldGroup.remove(n.mesh),this.staff.splice(t,1),(r=(i=this.cb).onToast)==null||r.call(i,`已解雇店員「${n.name}」`,"info"),this._notifyState()}setStaffRole(e,t){const n=this.staff.find(i=>i.id===e);if(n){if(n.role=t,t==="baker"){for(const i of this.equipment)i.staffId===e&&(i.staffId=null);(n.state==="cashiering"||n.state==="to_register")&&(n.state="idle",n.task=null,n._path=null)}else if(t==="cashier"&&n.carrying.length===0){for(const i of this.equipment)i.reservedLoadStaffId===e&&(i.reservedLoadStaffId=null),i.reservedUnloadStaffId===e&&(i.reservedUnloadStaffId=null);n.state!=="cashiering"&&n.state!=="to_register"&&(n.state="idle",n.task=null,n._path=null)}this._notifyState()}}_syncDisplayVisual(e){const t=e.mesh.getObjectByName("breadSlots");if(!t)return;for(;t.children.length>0;)t.remove(t.children[0]);const n=Math.max(3,e.w*3),i=Math.min(e.items.length,n*2);for(let r=0;r<i;r++){const o=Nt[e.items[r]];if(!o)continue;const a=j_(o),l=Math.floor(r/n),c=r%n,d=e.w-.45,h=-d/2+(n>1?c/(n-1)*d:0),u=l===0?.74:1.03,f=l===0?.1:-.06;a.position.set(h,u,f),t.add(a)}}_loop(e){this._raf=requestAnimationFrame(n=>this._loop(n));const t=Math.min((e-this._lastTime)/1e3,.08);if(this._lastTime=e,this.running&&!this.paused&&!this.waitingNextDay&&!this.stageCleared&&!this.bankrupt){const n=t*this.speed;this._updateSimulation(n)}this._updateFloatingTexts(t),this._updateWorldOverlays(),this.renderer.render(this.scene,this.camera),this._uiSyncAccum+=t,this._uiSyncAccum>=.25&&(this._uiSyncAccum=0,this._notifyState())}_updateSimulation(e){const t=this.getStage();if(this.dayTime+=e,this.dayTime>=tn.durationSec){this._finishDay();return}if(this._updateOvens(e),this._updateCustomerSpawner(e,t),this._updateCustomers(e,t),this._updateStaff(e),this._resolveCharacterCollisions(t),this._updateRegisters(e),this.cash>=t.targetCash&&!this.stageCleared){this._triggerStageClear("cash");return}this._checkOperatingInsolvency(e,t)}_triggerStageClear(e){var t,n;this.stageCleared||this.bankrupt||(this.stageCleared=!0,this.waitingNextDay=!1,Ae.playVictory(),(n=(t=this.cb).onStageClear)==null||n.call(t,{stage:this.getStage(),day:this.day,cash:Math.round(this.cash),netBalance:Math.round(this.stats.totalIncome-this.stats.totalExpense),clearReason:e,stats:{...this.stats}}),this._notifyState())}_triggerStageFail(e){var t,n;this.bankrupt||this.stageCleared||(this.bankrupt=!0,this.cancelBuildMode(),Ae.playWarn(),(n=(t=this.cb).onBankrupt)==null||n.call(t,{stage:this.getStage(),day:this.day,cash:Math.round(this.cash),reason:e,stats:{...this.stats}}),this._notifyState())}_checkOperatingInsolvency(e,t){const n=this.equipment.some(h=>h.category==="display"&&h.items.length>0),i=this.equipment.some(h=>h.category==="oven"&&(h.baking||h.remainingToStart>0||h.finished.length>0)),r=this.staff.some(h=>h.carrying.length>0),o=this.customers.some(h=>h.basket.length>0&&h.state!=="leaving");if(n||i||r||o){this.insolventTimer=0;return}let a=0;const l=[];this.equipment.some(h=>h.category==="display")||(a+=yt.display_wood.cost,l.push("展示櫃")),this.equipment.some(h=>h.category==="register")||(a+=yt.register_standard.cost,l.push("收銀台")),this.equipment.some(h=>h.category==="oven")||(a+=yt.oven_single.cost,l.push("烤箱")),this.staff.length===0&&(a+=dt.hireCost,l.push("店員"));const c=Ss.filter(h=>h.unlockStage<=t.id);if(!c.some(h=>this.canAffordIngredients(h.id,1))){this.getTotalStorageVolume()===0&&(a+=yt.storage_small.cost,l.push("倉庫"));let h=1/0;for(const u of c){let f=0;for(const[g,_]of Object.entries(u.recipe)){const m=this.inventory[g]||0;if(m<_){const p=Ln[g],b=Math.ceil((_-m)/p.packVol);f+=b*p.packPrice}}f<h&&(h=f)}Number.isFinite(h)&&h>0&&(a+=h,l.push("原料"))}if(this.cash<a){if(this.insolventTimer+=e,this.insolventTimer>=2.5){const h=l.length>0?`缺少${l.join("、")}，至少需 $${a.toLocaleString()}`:"現金已不足以維持營運";this._triggerStageFail(`目前現金僅剩 $${Math.round(this.cash).toLocaleString()}，${h}，無法繼續營業！`)}}else this.insolventTimer=0}_finishDay(){var o,a;this.dayTime=tn.durationSec;const e=this.getStage(),t=this.staff.length*dt.dailySalary,n=e.dailyRent||0,i=t+n;if(this.cash-=i,this.stats.todaySalaryPaid=t,this.stats.totalSalaryPaid+=t,this.stats.todayRentPaid=n,this.stats.totalRentPaid+=n,this.stats.todayExpense+=i,this.stats.totalExpense+=i,Ae.playDayEnd(),this.cash<0){this._triggerStageFail(`第 ${this.day} 天打烊扣除店員薪資（$${t}）與每日房租（$${n}）後現金不足（$${Math.round(this.cash)}），烘焙坊破產！`);return}if(this.day>=e.targetDays&&!this.stageCleared){this._triggerStageClear("days");return}this.waitingNextDay=!0;const r=Object.entries(this.stats.todaySoldByBread).filter(([,l])=>l>0).map(([l,c])=>{const d=Nt[l];return{breadId:l,name:(d==null?void 0:d.name)||l,emoji:(d==null?void 0:d.emoji)||"🍞",qty:c,amount:c*((d==null?void 0:d.price)||0),profit:c*((d==null?void 0:d.profit)||0)}}).sort((l,c)=>c.amount-l.amount||c.qty-l.qty);(a=(o=this.cb).onDaySummary)==null||a.call(o,{day:this.day,nextDay:this.day+1,stage:e,cash:Math.round(this.cash),todayRevenue:Math.round(this.stats.todayRevenue),todayIncome:Math.round(this.stats.todayIncome),todayExpense:Math.round(this.stats.todayExpense),todayBalance:Math.round(this.stats.todayIncome-this.stats.todayExpense),todayMaterialCost:Math.round(this.stats.todayMaterialCost),todaySalaryPaid:Math.round(t),todayRentPaid:Math.round(n),todaySoldCount:this.stats.todaySoldCount,todayLostCustomers:this.stats.todayLostCustomers,todayRanking:r}),this._notifyState()}confirmNextDay(){var e,t;this.waitingNextDay&&(this.waitingNextDay=!1,this.day+=1,this.dayTime=0,this.stats.todayRevenue=0,this.stats.todayIncome=0,this.stats.todayExpense=0,this.stats.todayMaterialCost=0,this.stats.todaySalaryPaid=0,this.stats.todayRentPaid=0,this.stats.todaySoldCount=0,this.stats.todayLostCustomers=0,this.stats.todaySoldByBread={},Ae.playPop(),(t=(e=this.cb).onToast)==null||t.call(e,`☀️ 第 ${this.day} 天開始營業！`,"info"),this._notifyState())}_updateOvens(e){var t,n;for(const i of this.equipment){if(i.category!=="oven")continue;if(i.reservedLoadStaffId){const o=this.staff.find(a=>a.id===i.reservedLoadStaffId);(!o||o.state!=="to_storage_fetch"&&o.state!=="fetching_ingredients"&&o.state!=="carry_ingredients"||((t=o.task)==null?void 0:t.ovenId)!==i.id)&&(i.reservedLoadStaffId=null)}if(i.reservedUnloadStaffId){const o=this.staff.find(a=>a.id===i.reservedUnloadStaffId);(!o||o.state!=="to_oven_unload"||((n=o.task)==null?void 0:n.ovenId)!==i.id)&&(i.reservedUnloadStaffId=null)}const r=i.mesh.userData.ovenGlowMat;i.baking?(i.baking.progress+=e*i.speedMult,r&&(r.emissiveIntensity=1.25+Math.sin(performance.now()*.008)*.25),i.baking.progress>=i.baking.duration&&(i.finished.push(i.baking.breadId),i.baking=null,Ae.playOvenDing(),this._spawnFloatingText(i.cx,1.5,i.cz,"🍞 出爐!","#ffd166"))):(r&&(r.emissiveIntensity=.12),i.autoRepeat&&i.queueBreadId&&i.remainingToStart===0&&i.finished.length<i.outputCap&&this.canAffordIngredients(i.queueBreadId,1)&&(this._consumeIngredients(i.queueBreadId,1),i.remainingToStart+=1))}}_updateCustomerSpawner(e,t){const n=this.dayTime/tn.durationSec,i=n>=.05&&n<=.25||n>=.6&&n<=.9,r=t.baseSpawnInterval*(i?.65:1);this.spawnTimer-=e,this.spawnTimer<=0&&this.customers.length<t.maxCustomers&&(this.spawnTimer=r*(.75+Math.random()*.5),this._spawnCustomer(t))}_spawnCustomer(e){const t=Math.floor(e.gridW/2)+.5,n=`cu_${this.nextId++}`,i=Math.floor(Math.random()*Ma.length),r=Z_(i);r.position.set(t+(Math.random()-.5)*.4,.02,e.gridH+.5),this.worldGroup.add(r),Ae.playDoor(),this.customers.push({id:n,x:r.position.x,z:r.position.z,state:"find_display",wantCount:1+Math.floor(Math.random()*3),basket:[],targetDisplayId:null,registerId:null,browseTimer:0,patience:tn.customerPatienceSec,maxPatience:tn.customerPatienceSec,mesh:r})}_updateCustomers(e,t){const n=Math.floor(t.gridW/2)+.5,i=t.gridH+.7;for(let r=this.customers.length-1;r>=0;r--){const o=this.customers[r];if(o.state==="find_display"){const a=this.equipment.filter(l=>l.category==="display"&&l.items.length>0);if(a.length===0){const l=this._moveEntity(o,n,t.gridH-1.2,2.6,e);o.browseTimer+=e,(l||o.z<=t.gridH-1||o.browseTimer>=1.2)&&(this._spawnFloatingText(o.x,1.45,o.z,"😢 沒麵包可買","#ff7b7b"),this.stats.todayLostCustomers+=1,o.state="leaving")}else{const l=a[Math.floor(Math.random()*a.length)];o.targetDisplayId=l.id,o.state="to_display"}}else if(o.state==="to_display"){const a=this.equipment.find(c=>c.id===o.targetDisplayId);if(!a||a.items.length===0){o.state=o.basket.length>0?"find_register":"find_display";continue}const l=this._getEquipInteractSpot(a,"front",o.x,o.z);this._moveEntity(o,l.x,l.z,2.7,e)&&(o.browseTimer=tn.browseDurationSec*.65,o.state="browsing")}else if(o.state==="browsing"){if(o.browseTimer-=e,o.browseTimer<=0){const a=this.equipment.find(l=>l.id===o.targetDisplayId);if(a&&a.items.length>0){const l=Math.min(o.wantCount-o.basket.length,a.items.length);for(let d=0;d<l;d++){const h=Math.floor(Math.random()*a.items.length),[u]=a.items.splice(h,1);o.basket.push(u)}this._syncDisplayVisual(a);const c=o.mesh.getObjectByName("carryBag");c&&(c.visible=o.basket.length>0)}o.basket.length>0?o.state="find_register":o.state="find_display"}}else if(o.state==="find_register"){const a=this.equipment.filter(l=>l.category==="register");if(a.length===0)o.patience-=e*2.5,o.patience<=0&&(this._spawnFloatingText(o.x,1.45,o.z,"💢 沒收銀台","#ff7b7b"),this.stats.todayLostCustomers+=1,o.state="leaving");else{a.sort((c,d)=>c.queue.length-d.queue.length);const l=a[0];o.registerId=l.id,l.queue.push(o.id),o.state="queuing"}}else if(o.state==="queuing"){const a=this.equipment.find(h=>h.id===o.registerId);if(!a){o.state="find_register";continue}const l=a.queue.indexOf(o.id);if(l<0){o.state="find_register";continue}const c=this._getRegisterQueueSpot(a,l,t);this._moveEntity(o,c.x,c.z,2.7,e),l===0&&a.staffId&&a.checkoutTimer>0||(o.patience-=e,o.patience<=0&&(a.queue.splice(l,1),l===0&&(a.checkoutTimer=0),this._spawnFloatingText(o.x,1.45,o.z,"😤 等太久了!","#ff6b6b"),this.stats.todayLostCustomers+=1,o.state="leaving"))}else o.state==="leaving"&&this._moveEntity(o,n,i,3,e,!0)&&(this.worldGroup.remove(o.mesh),this.customers.splice(r,1))}}_updateRegisters(e){for(const t of this.equipment){if(t.category!=="register")continue;t.queue=t.queue.filter(h=>{const u=this.customers.find(f=>f.id===h);return u&&u.state==="queuing"&&u.registerId===t.id});const n=t.mesh.getObjectByName("statusLamp"),i=t.queue[0],r=i?this.customers.find(h=>h.id===i):null,o=t.staffId?this.staff.find(h=>h.id===t.staffId):null;t.staffId&&!o&&(t.staffId=null);const a=this.getStage(),l=this._getRegisterQueueSpot(t,0,a),c=o&&(o.state==="cashiering"||this._isNearEquip(o,t,1.65)),d=r&&(this._isNearEquip(r,t,1.85)||Math.hypot(r.x-l.x,r.z-l.z)<1.35);if(n&&(n.material.color.setHex(c?5691772:t.queue.length>0?16734810:16761157),n.material.emissive.setHex(c?2000704:t.queue.length>0?12066077:10052864)),r&&c&&d){if(t.checkoutTimer+=e,t.checkoutTimer>=dt.checkoutDuration){t.checkoutTimer=0,t.queue.shift();let h=0;for(const u of r.basket){const f=Nt[u];f&&(h+=f.price,this.stats.soldByBread[u]=(this.stats.soldByBread[u]||0)+1,this.stats.todaySoldByBread[u]=(this.stats.todaySoldByBread[u]||0)+1)}this.cash+=h,this.stats.todayRevenue+=h,this.stats.todayIncome+=h,this.stats.totalRevenue+=h,this.stats.totalIncome+=h,this.stats.todaySoldCount+=r.basket.length,this.stats.totalSoldCount+=r.basket.length,Ae.playCash(),this._spawnFloatingText(t.cx,1.75,t.cz,`+$${h}`,"#6ef09c"),r.state="leaving",r.registerId=null}}else t.checkoutTimer=0}}_updateStaff(e){for(const t of this.staff){if(t===this.draggedStaff)continue;const n=t.mesh.getObjectByName("carryTray");if(n&&(n.visible=t.carrying.length>0||t.state==="carry_ingredients"),t.state==="idle"){this._assignStaffTask(t);continue}if(t.state==="to_register"){const i=this.equipment.find(r=>{var o;return r.id===((o=t.task)==null?void 0:o.registerId)});if(!i){t.state="idle",t.task=null;continue}t.task.spot||(t.task.spot=this._getEquipInteractSpot(i,"back",t.x,t.z)),(this._moveEntity(t,t.task.spot.x,t.task.spot.z,dt.moveSpeed,e)||this._isNearEquip(t,i,1.35))&&(t.state="cashiering",t.task.spot=null)}else if(t.state==="cashiering"){const i=this.equipment.find(r=>{var o;return r.id===((o=t.task)==null?void 0:o.registerId)});if(!i){t.state="idle",t.task=null;continue}t.mesh.rotation.y=Math.atan2(i.cx-t.x,i.cz-t.z),t.role==="all"&&i.queue.length===0&&this._hasBackstageWork()&&(i.staffId=null,t.state="idle",t.task=null)}else if(t.state==="to_oven_unload"){const i=this.equipment.find(r=>{var o;return r.id===((o=t.task)==null?void 0:o.ovenId)});if(!i||i.finished.length===0){i&&i.reservedUnloadStaffId===t.id&&(i.reservedUnloadStaffId=null),t.state="idle",t.task=null;continue}if(t.task.spot||(t.task.spot=this._getEquipInteractSpot(i,"front",t.x,t.z)),this._moveEntity(t,t.task.spot.x,t.task.spot.z,dt.moveSpeed,e)||this._isNearEquip(t,i,1.45)){const r=Math.min(dt.carryCapacity,i.finished.length);t.carrying=i.finished.splice(0,r),i.reservedUnloadStaffId===t.id&&(i.reservedUnloadStaffId=null),t.task={},t.state="to_display_stock"}}else if(t.state==="to_display_stock"){const i=this.equipment.find(r=>r.category==="display"&&r.items.length<r.capacity);if(!i)continue;if((!t.task||t.task.displayId!==i.id||!t.task.spot)&&(t.task={displayId:i.id,spot:this._getEquipInteractSpot(i,"back",t.x,t.z)}),this._moveEntity(t,t.task.spot.x,t.task.spot.z,dt.moveSpeed,e)||this._isNearEquip(t,i,1.45)){for(;t.carrying.length>0&&i.items.length<i.capacity;)i.items.push(t.carrying.shift());this._syncDisplayVisual(i),Ae.playPop(),t.carrying.length===0&&(t.state="idle"),t.task=null}}else if(t.state==="to_storage_fetch"){const i=this.equipment.find(o=>{var a;return o.id===((a=t.task)==null?void 0:a.ovenId)});if(!i||i.remainingToStart<=0||i.baking){i&&i.reservedLoadStaffId===t.id&&(i.reservedLoadStaffId=null),t.state="idle",t.task=null;continue}const r=this._findNearestStorage(t.x,t.z);if(!r){t.state="carry_ingredients";continue}(!t.task.storageSpot||t.task.storageId!==r.id)&&(t.task.storageId=r.id,t.task.storageSpot=this._getEquipInteractSpot(r,"front",t.x,t.z)),(this._moveEntity(t,t.task.storageSpot.x,t.task.storageSpot.z,dt.moveSpeed,e)||this._isNearEquip(t,r,1.45))&&(t.actionTimer=dt.loadDuration*.5,t.task.ovenSpot=null,t.state="fetching_ingredients")}else if(t.state==="fetching_ingredients")t.actionTimer-=e,t.actionTimer<=0&&(t.state="carry_ingredients");else if(t.state==="carry_ingredients"){const i=this.equipment.find(r=>{var o;return r.id===((o=t.task)==null?void 0:o.ovenId)});if(!i||i.remainingToStart<=0||i.baking){i&&i.reservedLoadStaffId===t.id&&(i.reservedLoadStaffId=null),t.state="idle",t.task=null;continue}if(t.task.ovenSpot||(t.task.ovenSpot=this._getEquipInteractSpot(i,"front",t.x,t.z)),this._moveEntity(t,t.task.ovenSpot.x,t.task.ovenSpot.z,dt.moveSpeed,e)||this._isNearEquip(t,i,1.45)){const r=Nt[i.queueBreadId];r&&(i.remainingToStart-=1,i.baking={breadId:r.id,progress:0,duration:r.bakeTime}),i.reservedLoadStaffId===t.id&&(i.reservedLoadStaffId=null),t.state="idle",t.task=null}}}}_hasBackstageWork(){const e=this.equipment.some(t=>t.category==="display"&&t.items.length<t.capacity);return this.equipment.some(t=>t.category==="oven"&&(e&&t.finished.length>0&&!t.reservedUnloadStaffId||!t.baking&&t.remainingToStart>0&&t.finished.length<t.outputCap&&!t.reservedLoadStaffId))}_findNearestStorage(e,t){const n=this.equipment.filter(i=>i.category==="storage");return n.length===0?null:(n.sort((i,r)=>Math.hypot(i.cx-e,i.cz-t)-Math.hypot(r.cx-e,r.cz-t)),n[0])}_assignStaffTask(e){if(e.role==="cashier"||e.role==="all"){const i=this.equipment.find(r=>r.category==="register"&&!r.staffId&&this._isNearEquip(e,r,1.65));if(i&&(e.role==="cashier"||i.queue.length>0||!this._hasBackstageWork())){i.staffId=e.id,e.task={registerId:i.id},e.state="cashiering",e.mesh.rotation.y=Math.atan2(i.cx-e.x,i.cz-e.z);return}}if(e.role==="cashier"||e.role==="all"){const i=this.equipment.find(r=>r.category==="register"&&!r.staffId&&r.queue.length>0);if(i){i.staffId=e.id,e.task={registerId:i.id},e.state="to_register";return}if(e.role==="cashier"){const r=this.equipment.find(o=>o.category==="register"&&!o.staffId);r&&(r.staffId=e.id,e.task={registerId:r.id},e.state="to_register");return}}if(this.equipment.some(i=>i.category==="display"&&i.items.length<i.capacity)){const i=this.equipment.find(r=>r.category==="oven"&&r.finished.length>0&&!r.reservedUnloadStaffId);if(i){i.reservedUnloadStaffId=e.id,e.task={ovenId:i.id},e.state="to_oven_unload";return}}const n=this.equipment.find(i=>i.category==="oven"&&!i.baking&&i.remainingToStart>0&&i.finished.length<i.outputCap&&!i.reservedLoadStaffId);if(n){n.reservedLoadStaffId=e.id,e.task={ovenId:n.id},e.state="to_storage_fetch";return}if(e.role==="all"){const i=this.equipment.find(r=>r.category==="register"&&!r.staffId);i&&(i.staffId=e.id,e.task={registerId:i.id},e.state="to_register")}}_isCellBlocked(e,t){const n=this.getStage();if(e<0||t<0||e>=n.gridW||t>=n.gridH)return!0;for(const i of this.equipment)if(e>=i.gx&&e<i.gx+i.w&&t>=i.gz&&t<i.gz+i.h)return!0;return!1}_findNearestWalkableCell(e,t){const n=this.getStage(),i=Math.max(0,Math.min(n.gridW-1,e)),r=Math.max(0,Math.min(n.gridH-1,t));if(!this._isCellBlocked(i,r))return{gx:i,gz:r};for(let o=1;o<=Math.max(n.gridW,n.gridH);o++){let a=null,l=1/0;for(let c=-o;c<=o;c++)for(let d=-o;d<=o;d++){if(Math.abs(c)!==o&&Math.abs(d)!==o)continue;const h=i+c,u=r+d;if(!this._isCellBlocked(h,u)){const f=c*c+d*d;f<l&&(l=f,a={gx:h,gz:u})}}if(a)return a}return{gx:i,gz:r}}_getEquipInteractSpot(e,t="front",n=null,i=null){const r=[],o=[];for(let d=e.gx;d<e.gx+e.w;d++){const h={gx:d,gz:e.gz+e.h},u={gx:d,gz:e.gz-1};t==="back"?(this._isCellBlocked(u.gx,u.gz)||r.push(u),this._isCellBlocked(h.gx,h.gz)||o.push(h)):(this._isCellBlocked(h.gx,h.gz)||r.push(h),this._isCellBlocked(u.gx,u.gz)||o.push(u))}for(let d=e.gz;d<e.gz+e.h;d++)this._isCellBlocked(e.gx-1,d)||o.push({gx:e.gx-1,gz:d}),this._isCellBlocked(e.gx+e.w,d)||o.push({gx:e.gx+e.w,gz:d});const a=r.length>0?r:o;if(a.length===0){const d=this._findNearestWalkableCell(Math.floor(e.cx),Math.floor(e.cz));return{x:d.gx+.5,z:d.gz+.5}}const l=n??e.cx,c=i??e.cz;return a.sort((d,h)=>Math.hypot(d.gx+.5-l,d.gz+.5-c)-Math.hypot(h.gx+.5-l,h.gz+.5-c)),{x:a[0].gx+.5,z:a[0].gz+.5}}_getRegisterQueueSpot(e,t,n){const i=this._getEquipInteractSpot(e,"front");if(t===0)return i;const r=Math.min(n.gridH-.5,i.z+t*.8),o=Math.floor(i.x),a=Math.floor(r);if(!this._isCellBlocked(o,a))return{x:i.x,z:r};const l=this._findNearestWalkableCell(o,a);return{x:l.gx+.5,z:l.gz+.5}}_findGridPath(e,t,n,i){const r=this.getStage(),o=this._findNearestWalkableCell(Math.floor(e),Math.floor(t)),a=this._findNearestWalkableCell(Math.floor(n),Math.floor(i));if(o.gx===a.gx&&o.gz===a.gz)return[{x:a.gx+.5,z:a.gz+.5}];const l=r.gridW,c=r.gridH,d=l*c,h=new Uint8Array(d),u=new Int32Array(d).fill(-1),f=[],g=o.gz*l+o.gx,_=a.gz*l+a.gx;h[g]=1,f.push(g);const m=[[1,0],[-1,0],[0,1],[0,-1]];let p=0,b=!1;for(;p<f.length;){const k=f[p++];if(k===_){b=!0;break}const T=k%l,A=Math.floor(k/l);for(const[L,S]of m){const y=T+L,C=A+S;if(y<0||C<0||y>=l||C>=c)continue;const z=C*l+y;h[z]||this._isCellBlocked(y,C)||(h[z]=1,u[z]=k,f.push(z))}}if(!b)return[{x:a.gx+.5,z:a.gz+.5}];const w=[];let v=_;for(;v!==-1&&v!==g;)w.push({x:v%l+.5,z:Math.floor(v/l)+.5}),v=u[v];return w.reverse(),w}_resolveEquipmentCollision(e){for(const n of this.equipment){const i=n.gx,r=n.gx+n.w,o=n.gz,a=n.gz+n.h,l=Math.max(i,Math.min(e.x,r)),c=Math.max(o,Math.min(e.z,a)),d=e.x-l,h=e.z-c,u=d*d+h*h;if(u<.3*.3)if(u>1e-5){const f=Math.sqrt(u),g=.3-f;e.x+=d/f*g,e.z+=h/f*g}else{const f=Math.abs(e.x-i),g=Math.abs(r-e.x),_=Math.abs(e.z-o),m=Math.abs(a-e.z),p=Math.min(f,g,_,m);p===f?e.x=i-.3:p===g?e.x=r+.3:p===_?e.z=o-.3:e.z=a+.3}}}_resolveCharacterCollisions(e){const t=[...this.staff.filter(n=>n!==this.draggedStaff),...this.customers];for(let n=0;n<t.length;n++){const i=t[n];for(let r=n+1;r<t.length;r++){const o=t[r],l=i.state==="leaving"||o.state==="leaving"?.44:.54;let c=o.x-i.x,d=o.z-i.z,h=Math.hypot(c,d);if(h<l){if(h<.001){const T=(n*7+r*13)%12*(Math.PI/6);c=Math.cos(T),d=Math.sin(T),h=1}const u=Math.min(.12,(l-h)*.45),f=c/h,g=d/h,_=-g,m=f,p=u*.65,b=i.state==="cashiering",w=o.state==="cashiering",v=b&&!w?.1:!b&&w?.9:.5,k=1-v;i.x+=(-f*u+_*p)*v,i.z+=(-g*u+m*p)*v,o.x+=(f*u-_*p)*k,o.z+=(g*u-m*p)*k}}}for(const n of t){const i=n.state==="leaving";n.x=Math.max(.35,Math.min(e.gridW-.35,n.x)),i?n.z=Math.max(.35,n.z):n.z=Math.max(.35,Math.min(e.gridH-.35,n.z)),this._resolveEquipmentCollision(n),n.mesh.position.x=n.x,n.mesh.position.z=n.z}}_isNearEquip(e,t,n=1.4){const i=Math.max(t.gx,Math.min(e.x,t.gx+t.w)),r=Math.max(t.gz,Math.min(e.z,t.gz+t.h));return Math.hypot(e.x-i,e.z-r)<=n*.62}_moveEntity(e,t,n,i,r,o=!1){if(Math.hypot(t-e.x,n-e.z)<.35)return e._path=null,e._pathGoalKey=null,e._stuckTimer=0,!0;const a=`${Math.floor(t)},${Math.floor(n)},${o?1:0}`;if(!e._path||e._path.length===0||e._pathGoalKey!==a||e._pathNavVer!==this.navVersion){const w=this._findGridPath(e.x,e.z,t,n);o&&w.push({x:t,z:n}),w.length===0&&w.push({x:t,z:n}),e._path=w,e._pathGoalKey=a,e._pathNavVer=this.navVersion,e._stuckTimer=0}const l=e._path[0],c=e._path.length===1,d=l.x-e.x,h=l.z-e.z,u=Math.hypot(d,h);if(u<(c?.35:.24))return e.x=l.x,e.z=l.z,e._path.shift(),e._stuckTimer=0,e._path.length===0?(e._path=null,e._pathGoalKey=null,e.mesh.position.set(e.x,.02,e.z),!0):!1;const g=e.x,_=e.z,m=Math.min(u,i*r);if(e.x+=d/u*m,e.z+=h/u*m,this._resolveEquipmentCollision(e),Math.hypot(e.x-g,e.z-_)<i*r*.15){if(e._stuckTimer=(e._stuckTimer||0)+r,e._stuckTimer>=1.5){if(e._stuckTimer=0,c)return e._path=null,e._pathGoalKey=null,!0;e._path.shift()}}else e._stuckTimer=0;const b=Math.abs(Math.sin(performance.now()*.014))*.06;return e.mesh.position.set(e.x,.02+b,e.z),e.mesh.rotation.y=Math.atan2(d,h),!1}_spawnFloatingText(e,t,n,i,r="#ffffff"){const o=document.createElement("div");o.className="float-pop",vt(o,i),o.style.color=r,this.overlayLayer.appendChild(o),this.floatingTexts.push({x:e,y:t,z:n,el:o,age:0,life:1.25})}_updateFloatingTexts(e){for(let t=this.floatingTexts.length-1;t>=0;t--){const n=this.floatingTexts[t];if(n.age+=e,n.y+=e*.7,n.age>=n.life){n.el.remove(),this.floatingTexts.splice(t,1);continue}const i=this._projectToScreen(n.x,n.y,n.z);n.el.style.transform=`translate(${i.x}px, ${i.y}px) translate(-50%, -50%)`,n.el.style.opacity=String(1-n.age/n.life)}}_updateWorldOverlays(){const e=new Set;for(const t of this.equipment){let n="",i=-1;if(t.category==="oven")if(t.baking){const c=Nt[t.baking.breadId];i=Math.min(100,Math.round(t.baking.progress/t.baking.duration*100)),n=`🔥 ${(c==null?void 0:c.name)||""} ${i}%`}else t.finished.length>0?n=`🍞 待上架 ${t.finished.length}/${t.outputCap}`:t.remainingToStart>0&&(n=`⏳ 待店員投料 (${t.remainingToStart})`);else t.category==="register"?t.checkoutTimer>0?(i=Math.min(100,Math.round(t.checkoutTimer/dt.checkoutDuration*100)),n=`💵 結帳中 ${i}%`):t.queue.length>0&&!t.staffId&&(n=`⚠️ 排隊 ${t.queue.length} 人（缺店員）`):t.category==="display"&&(n=`🥖 ${t.items.length}/${t.capacity}`);if(!n)continue;const r=`ov_${t.id}`;e.add(r);let o=this.overlayLayer.querySelector(`[data-ov="${r}"]`);o||(o=document.createElement("div"),o.className="world-badge",o.dataset.ov=r,this.overlayLayer.appendChild(o)),o.dataset.label!==n&&(vt(o,n),o.dataset.state=t.category==="display"?t.items.length?"stock":"empty":i>=0?"working":t.category==="oven"&&t.finished.length?"ready":"waiting");const a=this._projectToScreen(t.cx,1.55,t.cz),l=`translate(${Math.round(a.x)}px, ${Math.round(a.y)}px) translate(-50%, -100%)`;o.style.transform!==l&&(o.style.transform=l)}this.overlayLayer.querySelectorAll(".world-badge").forEach(t=>{e.has(t.dataset.ov)||t.remove()})}_projectToScreen(e,t,n){const i=new R(e,t,n).project(this.camera),r=this.container.clientWidth,o=this.container.clientHeight;return{x:(i.x*.5+.5)*r,y:(-i.y*.5+.5)*o}}_updateCamera(){const e=this.camTarget.x+Math.sin(this.camYaw)*Math.cos(this.camPitch)*this.camDist,t=this.camTarget.y+Math.sin(this.camPitch)*this.camDist,n=this.camTarget.z+Math.cos(this.camYaw)*Math.cos(this.camPitch)*this.camDist;if(this.camera.position.set(e,t,n),this.camera.lookAt(this.camTarget),this.room){for(const i of this.room.userData.back)i.visible=n>=0;for(const i of this.room.userData.left)i.visible=e>=0}}resetCamera(){const e=this.getStage();this.camTarget.set(e.gridW/2,.45,e.gridH/2),this.camYaw=Math.PI*.25,this.camPitch=.78;const t=Math.hypot(e.gridW+.8,e.gridH+1)/2,n=Math.tan(Bi.degToRad(this.camera.fov/2));this.camDist=t*Math.max(.9/this.camera.aspect,.94)/n,this.maxDistance=this.camDist*1.8,this.camera.far=Math.max(120,this.maxDistance+40),this.camera.updateProjectionMatrix(),this._updateCamera()}_panCamera(e,t){const n=this.camDist*.0013,i=Math.sin(this.camYaw),r=Math.cos(this.camYaw);this.camTarget.x-=(e*r+t*i)*n,this.camTarget.z-=(-e*i+t*r)*n}zoomCamera(e){this.camDist=Math.max(4,Math.min(this.maxDistance??60,this.camDist+e)),this._updateCamera()}_bindInput(){const e=this.renderer.domElement;window.addEventListener("resize",()=>{const a=this.container.clientWidth||window.innerWidth,l=this.container.clientHeight||window.innerHeight;this.camera.aspect=a/l,this.camera.updateProjectionMatrix(),this.renderer.setSize(a,l),this.room&&this.resetCamera()}),window.addEventListener("keydown",a=>{var l;document.querySelector("#audio-panel[open]")||((a.key==="r"||a.key==="R")&&this.rotateBuildMode(),a.key==="Escape"&&(this.cancelBuildMode(),this.selectEquipment(null)),a.key===" "&&((l=document.activeElement)==null?void 0:l.tagName)!=="BUTTON"&&(a.preventDefault(),this.paused=!this.paused,this._notifyState()))});const t=new Map,n=()=>{const[a,l]=t.values();return Math.max(1,Math.hypot(a.x-l.x,a.y-l.y))},i=()=>{const[a,l]=t.values();return Math.atan2(l.y-a.y,l.x-a.x)},r=()=>{const a=this.draggedStaff;if(!a)return;if(this.draggedStaff=null,e.style.cursor="",this._isCellBlocked(Math.floor(a.x),Math.floor(a.z))){const c=this._findNearestWalkableCell(Math.floor(a.x),Math.floor(a.z));a.x=c.gx+.5,a.z=c.gz+.5}this._resolveEquipmentCollision(a),a.mesh.position.set(a.x,.02,a.z);for(const c of this.equipment)c.staffId===a.id&&(c.staffId=null),c.reservedLoadStaffId===a.id&&(c.reservedLoadStaffId=null),c.reservedUnloadStaffId===a.id&&(c.reservedUnloadStaffId=null);a._path=null,a._pathGoalKey=null,a._stuckTimer=0,a.task=null;const l=a.carrying.length===0?this.equipment.find(c=>c.category==="register"&&!c.staffId&&this._isNearEquip(a,c,1.75)):null;l?(l.staffId=a.id,a.task={registerId:l.id},a.state="cashiering",a.mesh.rotation.y=Math.atan2(l.cx-a.x,l.cz-a.z),Ae.playPop(),this._spawnFloatingText(a.x,1.45,a.z,`💵 ${a.name} 就位收銀`,"#7ae59b")):(a.state=a.carrying.length>0?"to_display_stock":"idle",Ae.playPop(),this._spawnFloatingText(a.x,1.45,a.z,`✨ 移動 ${a.name}`,"#ffd875"))},o=()=>{t.clear(),this.isDragging=!1,r()};window.addEventListener("blur",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",a=>{a.preventDefault(),(this.buildMode||this.moveMode)&&!this.dragMoved&&this.cancelBuildMode()}),e.addEventListener("pointerdown",a=>{if(a.button===0||a.button===2){if(t.size>=2)return;if(e.setPointerCapture(a.pointerId),t.set(a.pointerId,{x:a.clientX,y:a.clientY}),t.size===2){r(),this.isDragging=!0,this.dragMoved=!0;return}if(a.button===0&&!this.buildMode&&!this.moveMode&&this.staff.length>0){const l=e.getBoundingClientRect();this.pointer.x=(a.clientX-l.left)/l.width*2-1,this.pointer.y=-((a.clientY-l.top)/l.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const c=this.raycaster.intersectObjects(this.staff.map(h=>h.mesh),!0);let d=null;if(c.length>0){let h=c[0].object;for(;h&&!h.userData.staffId;)h=h.parent;h!=null&&h.userData.staffId&&(d=this.staff.find(u=>u.id===h.userData.staffId))}if(d){this.draggedStaff=d,this.isDragging=!1,this.dragMoved=!0,d.mesh.position.y=.55,e.style.cursor="grabbing",Ae.playPop();return}}this.isDragging=!0,this.dragMoved=!1,this.dragButton=a.pointerType==="touch"?-1:a.button,this.lastPointer={x:a.clientX,y:a.clientY}}}),window.addEventListener("pointermove",a=>{const l=e.getBoundingClientRect();if(this.pointer.x=(a.clientX-l.left)/l.width*2-1,this.pointer.y=-((a.clientY-l.top)/l.height)*2+1,this.draggedStaff){this.raycaster.setFromCamera(this.pointer,this.camera);const c=new R;if(this.raycaster.ray.intersectPlane(this.floorPlane,c)){const d=this.getStage();this.draggedStaff.x=Math.max(.4,Math.min(d.gridW-.4,c.x)),this.draggedStaff.z=Math.max(.4,Math.min(d.gridH-.4,c.z)),this.draggedStaff.mesh.position.set(this.draggedStaff.x,.55,this.draggedStaff.z)}return}if(this.isDragging){if(!t.has(a.pointerId))return;const c=t.size===2?n():0,d=t.size===2?i():0,h=t.get(a.pointerId);if(t.set(a.pointerId,{x:a.clientX,y:a.clientY}),c){this.zoomCamera(this.camDist*(c/n()-1));let g=i()-d;g>Math.PI&&(g-=Math.PI*2),g<-Math.PI&&(g+=Math.PI*2),this.camYaw+=g,this._panCamera((a.clientX-h.x)/2,(a.clientY-h.y)/2),this._updateCamera();return}if(a.pointerType==="touch"||this.dragButton<0){this._updateBuildHover();return}const u=a.clientX-this.lastPointer.x,f=a.clientY-this.lastPointer.y;Math.hypot(u,f)>4&&(this.dragMoved=!0),this.dragMoved&&(this.lastPointer={x:a.clientX,y:a.clientY},this.dragButton===2?(this.camYaw-=u*.007,this.camPitch=Math.max(.45,Math.min(1.25,this.camPitch+f*.006))):this._panCamera(u,f),this._updateCamera())}this._updateBuildHover()}),window.addEventListener("pointerup",a=>{if(!t.delete(a.pointerId))return;if(this.draggedStaff){r();return}if(t.size){this.lastPointer=t.values().next().value;return}const l=!this.dragMoved&&a.button===0;if(this.isDragging=!1,l){const c=e.getBoundingClientRect();a.clientX>=c.left&&a.clientX<=c.right&&a.clientY>=c.top&&a.clientY<=c.bottom&&(this.pointer.set((a.clientX-c.left)/c.width*2-1,1-(a.clientY-c.top)/c.height*2),this._updateBuildHover(),a.pointerType==="touch"&&(this.buildMode||this.moveMode)&&this.hoverCell?this.touchPreviewCell&&this.touchPreviewCell.gx===this.hoverCell.gx&&this.touchPreviewCell.gz===this.hoverCell.gz?this.confirmTouchPlacement():(this.touchPreviewCell={...this.hoverCell},Ae.playPop(),this._notifyState()):this._handleCanvasClick())}}),e.addEventListener("wheel",a=>{a.preventDefault(),this.zoomCamera(this.camDist*Math.expm1(Bi.clamp(a.deltaY*(a.deltaMode?.04:.001),-.5,.5))),this._updateBuildHover()},{passive:!1})}_updateBuildHover(){var c;const e=this.buildMode||this.moveMode;if(!e||!this.ghostGroup)return;this.raycaster.setFromCamera(this.pointer,this.camera);const t=new R;if(!this.raycaster.ray.intersectPlane(this.floorPlane,t)){this.ghostGroup.visible=!1,this.hoverCell=null;return}const n=yt[e.defId],{w:i,h:r}=this.getFootprint(n,e.rot),o=Math.floor(t.x-i/2+.5),a=Math.floor(t.z-r/2+.5);this.hoverCell={gx:o,gz:a};const l=this.canPlaceAt(e.defId,o,a,e.rot,((c=this.moveMode)==null?void 0:c.equipId)||null);this.ghostGroup.position.set(o+i/2,.03,a+r/2),this.ghostGroup.userData.mat.color.setHex(l?5025616:15022389),this.ghostGroup.visible=!0}_handleCanvasClick(){if(this.moveMode&&this.hoverCell){this.moveEquipment(this.moveMode.equipId,this.hoverCell.gx,this.hoverCell.gz,this.moveMode.rot);return}if(this.buildMode&&this.hoverCell){this.placeEquipment(this.buildMode.defId,this.hoverCell.gx,this.hoverCell.gz,this.buildMode.rot)&&this.cash<yt[this.buildMode.defId].cost&&this.cancelBuildMode();return}this.raycaster.setFromCamera(this.pointer,this.camera);const e=this.equipment.map(n=>n.mesh),t=this.raycaster.intersectObjects(e,!0);if(t.length>0){let n=t[0].object;for(;n&&!n.userData.equipId;)n=n.parent;if(n!=null&&n.userData.equipId){this.selectEquipment(n.userData.equipId);return}}this.selectEquipment(null)}getSnapshot(){const e=this.getStage(),t=tn.openHour+this.dayTime/tn.durationSec*(tn.closeHour-tn.openHour),n=String(Math.floor(t)).padStart(2,"0"),i=String(Math.floor(t%1*60)).padStart(2,"0"),r=this.equipment.filter(a=>a.category==="display").reduce((a,l)=>a+l.items.length,0),o=this.equipment.filter(a=>a.category==="display").reduce((a,l)=>a+l.capacity,0);return{stageIndex:this.stageIndex,stage:e,cash:Math.round(this.cash),day:this.day,clock:`${n}:${i}`,dayProgress:this.dayTime/tn.durationSec,paused:this.paused,speed:this.speed,buildMode:this.buildMode,moveMode:this.moveMode,hasTouchPreview:!!(this.touchPreviewCell&&this.hoverCell),selectedEquipId:this.selectedEquipId,usedVol:this.getUsedStorageVolume(),totalVol:this.getTotalStorageVolume(),totalDisplayed:r,totalDisplayCap:o,customerCount:this.customers.length,inventory:{...this.inventory},equipment:this.equipment.map(a=>({id:a.id,defId:a.defId,category:a.category,name:a.name,itemsCount:a.items.length,capacity:a.capacity,queueBreadId:a.queueBreadId,remainingToStart:a.remainingToStart,autoRepeat:a.autoRepeat,baking:a.baking?{...a.baking}:null,finishedCount:a.finished.length,outputCap:a.outputCap,queueCount:a.queue.length,hasStaff:!!a.staffId,volumeCap:a.volumeCap})),staff:this.staff.map(a=>({id:a.id,name:a.name,role:a.role,state:a.state,carryingCount:a.carrying.length})),stats:{...this.stats}}}_notifyState(){var e,t;(t=(e=this.cb).onStateChange)==null||t.call(e,this.getSnapshot())}}const V=s=>document.getElementById(s);let gt=null,Nn=null,Ar=0,bt=null,qt={},Rs=!1,ba="",Sa="",wa="",Ea="";document.addEventListener("pointerdown",s=>{s.target.closest(".drawer, .inventory-panel, .oven-panel, .selected-card, .dock-tabs")&&(Rs=!0)},!0);window.addEventListener("pointerup",()=>{Rs&&(Rs=!1)},!0);window.addEventListener("pointercancel",()=>{Rs=!1},!0);function Uh(){let s=0,e=0,t=0;for(const[n,i]of Object.entries(qt)){if(!i||i<=0)continue;const r=Ln[n];r&&(s+=i,e+=r.packVol*i,t+=r.packPrice*i)}return{packs:s,vol:e,cost:t}}function Rr(s,e){const t=Math.max(0,(qt[s]||0)+e);t===0?delete qt[s]:qt[s]=t,bt&&(zr(bt,!0),gt==="ingredients"&&ni(bt,!0))}function Bh(){qt={},bt&&(zr(bt,!0),gt==="ingredients"&&ni(bt,!0))}function Fh(){Ee.buyIngredientsBatch(qt)&&(qt={},bt&&(zr(bt,!0),gt==="ingredients"&&ni(bt,!0)))}function ix(s,e="info"){const t=V("toast-container");for(;t.children.length>=2;)t.firstElementChild.remove();const n=document.createElement("div");n.className=`toast ${e}`,vt(n,s),t.appendChild(n),setTimeout(()=>{n.style.opacity="0",n.style.transition="opacity 0.2s",setTimeout(()=>n.remove(),210)},1e3)}function Zi(s){return s!=null&&s.icon?`<img class="product-icon" src="${s.icon}" alt="" decoding="async" draggable="false">`:Cs("loaf")}function Ro(s){return'<div class="thumb">'+Zi(s)+"</div>"}const Ee=new nx(V("canvas-container"),V("overlay-layer"),{onToast:ix,onStateChange:s=>{bt=s,hx(s),sx(s),Rs||(zr(s),rx(s),ox(s),gt&&ni(s))},onDaySummary:s=>{vt(V("day-summary-title"),`🌙 第 ${s.day} 天打烊・今日營業總計`);const e=s.todayBalance>=0?"+":"-",t=s.todayBalance>=0?"#26733e":"#c0392b";V("day-summary-stats").innerHTML=Pt(`
      <div>💵 今日營收（收入）：<strong style="color:#26733e">+$${s.todayIncome.toLocaleString()}</strong></div>
      <div>💸 今日總支出：<strong style="color:#c0392b">-$${s.todayExpense.toLocaleString()}</strong></div>
      <div>📊 今日結餘：<strong style="color:${t}">${e}$${Math.abs(s.todayBalance).toLocaleString()}</strong></div>
      <div>💰 目前現金：<strong>$${s.cash.toLocaleString()} / $${s.stage.targetCash.toLocaleString()}</strong>（第 ${s.day}/${s.stage.targetDays} 天）</div>
      <div>📦 今日原料進貨：<strong>$${s.todayMaterialCost.toLocaleString()}</strong></div>
      <div>👨‍🍳 今日發放薪資：<strong>$${s.todaySalaryPaid.toLocaleString()}</strong></div>
      <div>🏠 今日房租支出：<strong>$${(s.todayRentPaid||0).toLocaleString()}</strong></div>
      <div>🥖 今日售出 / 流失：<strong>${s.todaySoldCount} 個 / ${s.todayLostCustomers} 人</strong></div>
    `);const n=["🥇","🥈","🥉"];s.todayRanking.length===0?V("day-summary-ranking").innerHTML='<div style="color:#7d6046">今日尚無麵包銷售紀錄</div>':V("day-summary-ranking").innerHTML=Pt(s.todayRanking.map((i,r)=>`
        <div class="day-rank-row">
          <span><strong>${n[r]||`#${r+1}`}</strong> ${Zi(Nt[i.breadId])} ${i.name}</span>
          <span><strong>${i.qty} 個</strong> ｜ <strong style="color:#a65c17">$${i.amount.toLocaleString()}</strong></span>
        </div>
      `).join("")),vt(V("btn-next-day"),`確認，進入第 ${s.nextDay} 天 ▶`),V("day-summary-modal").classList.remove("hidden")},onStageClear:({stage:s,day:e,cash:t,netBalance:n,clearReason:i,stats:r})=>{V("day-summary-modal").classList.add("hidden"),vt(V("result-title"),`🎉 恭喜通關「${s.name}」！`);const o=i==="days"?`你成功穩健經營滿 ${s.targetDays} 天，達成經營天數目標！`:`你在第 ${e} 天成功累積現金 $${t.toLocaleString()}（達成現金目標 $${s.targetCash.toLocaleString()}）！`;V("result-desc").textContent=o;const a=n>=0?"+":"-";V("result-stats").innerHTML=Pt(`
      <div>💰 目前現金：<strong>$${t.toLocaleString()}</strong></div>
      <div>📊 累計結餘：<strong>${a}$${Math.abs(n).toLocaleString()}</strong></div>
      <div>📅 經營天數：<strong>第 ${e} / ${s.targetDays} 天</strong></div>
      <div>🥖 累計售出：<strong>${r.totalSoldCount} 個麵包</strong></div>
      <div>📈 累計總收入：<strong>$${Math.round(r.totalIncome||0).toLocaleString()}</strong></div>
      <div>💸 累計總支出：<strong>$${Math.round(r.totalExpense||0).toLocaleString()}</strong></div>
    `);const l=Ee.stageIndex<Di.length-1;vt(V("btn-result-continue"),"繼續自由經營"),vt(V("btn-result-next"),l?"前往下一關 ▶":"重新挑戰第 1 關"),V("result-modal").classList.remove("hidden")},onBankrupt:({stage:s,day:e,cash:t,reason:n,stats:i})=>{V("day-summary-modal").classList.add("hidden"),vt(V("result-title"),"❌ 闖關失敗・資金不足以營運"),V("result-desc").textContent=n||`第 ${e} 天現金僅剩 $${t.toLocaleString()}，已無法繼續營運「${(s==null?void 0:s.name)||""}」。`,V("result-stats").innerHTML=Pt(`
      <div>💰 剩餘現金：<strong>$${t.toLocaleString()}</strong></div>
      <div>📅 營業天數：<strong>第 ${e} 天</strong></div>
      <div>🥖 累計售出：<strong>${(i==null?void 0:i.totalSoldCount)??0} 個麵包</strong></div>
      <div>📈 累計營收：<strong>$${((i==null?void 0:i.totalRevenue)??0).toLocaleString()}</strong></div>
    `),vt(V("btn-result-continue"),"返回關卡選單 🏠"),vt(V("btn-result-next"),"重新挑戰本關 🔄"),V("result-modal").classList.remove("hidden")}});function sx(s){V("ui-stage-name").textContent=s.stage.name,V("ui-day").textContent=`第 ${s.day} / ${s.stage.targetDays} 天`,V("ui-clock").textContent=s.clock,V("ui-day-bar").style.width=`${Math.min(100,s.dayProgress*100)}%`;const e=Math.round(s.stats.totalIncome||0),t=Math.round(s.stats.totalExpense||0);V("ui-income").textContent=`+$${e.toLocaleString()}`,V("ui-expense").textContent=`-$${t.toLocaleString()}`;const n=V("ui-balance");if(n.textContent=`${s.cash<0?"-":""}$${Math.abs(s.cash).toLocaleString()}`,n.className=s.cash<0?"val-neg":"",V("ui-storage").textContent=`${s.usedVol} / ${s.totalVol} V`,V("ui-display").textContent=`${s.totalDisplayed} / ${s.totalDisplayCap}`,V("ui-staff-count").textContent=`${s.staff.length} 人`,V("btn-pause").setAttribute("aria-label",s.paused?"繼續":"暫停"),vt(V("btn-pause"),s.paused?"▶":"⏸"),V("btn-spd-1").classList.toggle("active",s.speed===1&&!s.paused),V("btn-spd-2").classList.toggle("active",s.speed===2&&!s.paused),s.moveMode){const i=yt[s.moveMode.defId];V("build-banner-text").textContent=s.hasTouchPreview?`預覽移動「${i.name}」：按「確認放置」或再點一次該格落定`:`移動「${i.name}」：點地板選擇位置 ｜ R 旋轉 ｜ 右鍵或 Esc 取消`,V("btn-build-confirm").classList.toggle("hidden",!s.hasTouchPreview),V("build-banner").classList.remove("hidden")}else if(s.buildMode){const i=yt[s.buildMode.defId];V("build-banner-text").textContent=s.hasTouchPreview?`預覽安置「${i.name}」（$${i.cost}）：按「確認放置」或再點一次該格`:`安置「${i.name}」（$${i.cost}）：點地板放置 ｜ R 旋轉 ｜ 右鍵取消`,V("btn-build-confirm").classList.toggle("hidden",!s.hasTouchPreview),V("build-banner").classList.remove("hidden")}else V("btn-build-confirm").classList.add("hidden"),V("build-banner").classList.add("hidden")}function zr(s,e=!1){const t=Uh(),n=`${s.usedVol}|${s.totalVol}|${t.packs?s.cash:0}|${JSON.stringify(s.inventory)}|${JSON.stringify(qt)}`;if(!e&&n===ba)return;ba=n,V("inv-total-vol").textContent=`${s.usedVol}/${s.totalVol}V`;const i=s.totalVol-s.usedVol;V("inv-list").innerHTML=Pt(Pr.map(o=>{const a=s.inventory[o.id]||0,l=qt[o.id]||0,c=a===0?"empty":a<10?"low":"ok";return`
      <div class="inv-row">
        <span class="inv-name">${Zi(o)} ${o.name}</span>
        <span style="display:flex;align-items:center;gap:4px">
          <span class="inv-val ${c}">${a}V</span>
          ${a>0?`<button class="inv-drop-btn" data-drop-ing="${o.id}" data-drop-vol="${o.packVol}" title="丟棄 ${Math.min(a,o.packVol)}V 釋出倉庫空間">🗑️</button>`:""}
          ${l>0?`<span class="inv-cart-badge">(+${l})</span>`:""}
          ${l>0?`<button class="inv-buy-btn" data-cart-sub="${o.id}" title="減少 1 包">-</button>`:""}
          <button class="inv-buy-btn" data-cart-add="${o.id}" title="加入採購單 +1 包 (+${o.packVol}V / $${o.packPrice})">+</button>
        </span>
      </div>
    `}).join(""));const r=V("inv-cart-footer");if(t.packs>0){const o=t.vol>i,a=t.cost>s.cash,l=Object.entries(qt).filter(([,c])=>c>0).map(([c,d])=>{const h=Ln[c];return h?`
          <div class="inv-cart-item">
            <span>${Zi(h)} ${h.name} ×${d}</span>
            <span style="display:flex;align-items:center;gap:4px">
              <span style="color:#ffd875">$${h.packPrice*d}</span>
              <button class="inv-buy-btn" data-cart-sub="${c}" title="減少 1 包">-</button>
            </span>
          </div>
        `:""}).join("");r.innerHTML=Pt(`
      <div class="inv-cart-title">
        <span>🛒 購物清單 (${t.packs} 包)</span>
        <span style="color:${o?"#ff8b8b":"#7ae59b"}">+${t.vol}V</span>
      </div>
      <div class="inv-cart-items">${l}</div>
      <div class="inv-cart-summary">
        <span>總計金額</span>
        <strong style="color:${a?"#ff8b8b":"#ffd875"}">$${t.cost.toLocaleString()}</strong>
      </div>
      ${o?'<div style="color:#ff8b8b;font-size:11px">⚠️ 超過倉庫剩餘空間</div>':""}
      ${a?'<div style="color:#ff8b8b;font-size:11px">⚠️ 現金不足</div>':""}
      <div style="display:flex;gap:5px">
        <button class="small-btn green" style="flex:1" data-act="submit-cart" ${o||a?"disabled":""}>🛒 送出購物</button>
        <button class="small-btn danger" data-act="clear-cart">清空</button>
      </div>
    `),r.classList.remove("hidden")}else r.classList.add("hidden")}function rx(s,e=!1){const t=s.equipment.filter(r=>r.category==="oven"),n=`${s.staff.length}|${s.selectedEquipId||""}|`+t.map(r=>{var a;const o=r.baking?Math.min(100,Math.round(r.baking.progress/r.baking.duration*100)):0;return`${r.id}:${r.queueBreadId}:${r.remainingToStart}:${r.finishedCount}:${r.autoRepeat}:${((a=r.baking)==null?void 0:a.breadId)||""}:${o}`}).join(";");if(!e&&n===Sa)return;Sa=n,V("oven-count-badge").textContent=`${t.length} 台`;const i=V("oven-progress-list");if(t.length===0){i.innerHTML=Pt('<div style="font-size:11px;color:#cbb79c;padding:4px">尚未安置烤箱</div>');return}i.innerHTML=Pt(t.map((r,o)=>{var g,_;const a=yt[r.defId],l=Math.round(a.cost*(a.refundRate??.7)),c=((g=r.baking)==null?void 0:g.breadId)||r.queueBreadId,d=c?((_=Nt[c])==null?void 0:_.name)||"":"未排程",h=r.baking?Math.min(100,Math.round(r.baking.progress/r.baking.duration*100)):0,u=s.selectedEquipId===r.id;let f="💤 閒置中";return r.baking?f=`🔥 烘烤「${d}」${h}%${r.remainingToStart>0?`（待烤 ${r.remainingToStart}）`:""}`:r.remainingToStart>0?f=s.staff.length===0?`⚠️ 缺店員投料（待烤 ${r.remainingToStart}）`:`⏳ 店員領料中（待烤 ${r.remainingToStart}）`:r.finishedCount>0&&(f=`🍞 已出爐待上架（${r.finishedCount}/${r.outputCap}）`),`
      <div class="oven-prog-card ${u?"selected":""}">
        <div class="oven-prog-head">
          <span>#${o+1} ${r.name}</span>
          <span>${r.autoRepeat?"🔄":""} ${r.finishedCount}/${r.outputCap}</span>
        </div>
        <div class="oven-prog-sub">${f}</div>
        <div class="oven-prog-bar">
          <div class="oven-prog-fill" style="width:${h}%"></div>
        </div>
        <div class="oven-prog-actions">
          <button class="small-btn gold" style="flex:1" data-open-oven="${r.id}">🔥 排程</button>
          <button class="small-btn" data-move-oven="${r.id}" title="移動位置">移動</button>
          <button class="small-btn danger" data-sell-oven="${r.id}" title="拆除退還 $${l}">拆除</button>
        </div>
      </div>
    `}).join(""))}function ox(s,e=!1){var c;const t=V("selected-card"),n=s.equipment.find(d=>d.id===s.selectedEquipId),i=n&&n.category!=="oven"?n:null,r=i?JSON.stringify(i)+`|${s.usedVol}|${s.totalVol}`:"none";if(!e&&r===wa)return;if(wa=r,!i){t.classList.add("hidden");return}const o=yt[n.defId],a=Math.round(o.cost*(o.refundRate??.7));let l="";n.category==="display"?l=`<p>🥖 擺放麵包：<strong>${n.itemsCount} / ${n.capacity}</strong></p>`:n.category==="register"?l=`<p>🧍 排隊顧客：<strong>${n.queueCount} 人</strong></p><p>👨‍🍳 駐守狀態：<strong>${n.hasStaff?"店員值守中":"目前無人"}</strong></p>`:n.category==="oven"?l=`
      <p>🔥 目前配方：<strong>${n.queueBreadId?(c=Nt[n.queueBreadId])==null?void 0:c.name:"未指定"}</strong></p>
      <p>📋 待烤排程：<strong>${n.remainingToStart} 個</strong> ｜ 出爐待上架：<strong>${n.finishedCount}/${n.outputCap}</strong></p>
    `:n.category==="storage"&&(l=`<p>📦 提供空間：<strong>+${n.volumeCap} V</strong></p><p>全店總容量：${s.usedVol} / ${s.totalVol} V</p>`),t.innerHTML=Pt(`
    <h4>${n.name}</h4>
    ${l}
    <div class="selected-actions">
      <button class="small-btn gold" data-act="move-equip" data-id="${n.id}">📦 移動位置</button>
      <button class="small-btn danger" data-act="sell-equip" data-id="${n.id}">拆除 (退 $${a})</button>
    </div>
  `),t.classList.remove("hidden")}const Za={build:"🏗️ 設備建造與店面配置",staff:"👨‍🍳 店員管理（每日結算固定薪資）",ingredients:"📦 原料進貨採購（12 種烘焙材料）",oven:"🔥 烤箱生產排程（20 種預設麵包配方）",finance:"📊 營業財務報表"},Is=()=>window.innerWidth<=900;function Ds(s){V("inv-list").classList.toggle("collapsed",s),V("inventory-panel").classList.toggle("is-collapsed",s),vt(V("btn-inv-toggle"),s?"▸":"▾")}function Ns(s){var e;V("oven-progress-list").classList.toggle("collapsed",s),(e=document.querySelector(".right-column"))==null||e.classList.toggle("is-collapsed",s),vt(V("btn-oven-toggle"),s?"▸":"▾")}function ax(s){gt===s?(gt=null,V("drawer").classList.add("hidden"),V("drawer").classList.remove("compact")):(Is()&&(Ds(!0),Ns(!0)),gt=s,vt(V("drawer-title"),Za[s]||s),V("drawer").classList.toggle("compact",s==="finance"),V("drawer").classList.remove("hidden"),bt&&ni(bt,!0)),document.querySelectorAll(".dock-tab").forEach(e=>{e.classList.toggle("active",e.dataset.tab===gt)})}function lx(s){var e;if(gt==="build")return`build|${s.stage.id}|${s.equipment.length}|${s.staff.length}|${((e=s.buildMode)==null?void 0:e.defId)||""}`;if(gt==="staff")return`staff|${JSON.stringify(s.staff)}`;if(gt==="ingredients")return`ing|${s.cash}|${s.usedVol}|${s.totalVol}|${JSON.stringify(s.inventory)}|${JSON.stringify(qt)}`;if(gt==="oven"){const t=s.equipment.filter(n=>n.category==="oven");return`oven|${Nn}|${s.stage.id}|${JSON.stringify(t)}|${JSON.stringify(s.inventory)}`}return gt==="finance"?`fin|${s.staff.length}|${JSON.stringify(s.stats)}`:gt||""}function ni(s,e=!1){const t=lx(s);if(!e&&t===Ea)return;Ea=t;const n=V("drawer-body"),i=n.scrollTop,r=n.querySelector(".card-grid"),o=(r==null?void 0:r.scrollLeft)||0,a=(r==null?void 0:r.scrollTop)||0;if(gt==="build"){const c=s.equipment.length===0&&s.staff.length===0?'<button class="small-btn gold" data-act="starter-setup">⚡ 一鍵開局配置（收銀×1 烤箱×2 展示櫃×3 倉庫×1 店員×1｜$2,855）</button>':"",d=Vc.map(h=>{var g;const u=h.unlockStage>s.stage.id,f=((g=s.buildMode)==null?void 0:g.defId)===h.id;return`
        <div class="item-card ${u?"locked":""} ${f?"active":""}">
          <div class="item-head">
            ${Ro(h)}
            <div>
              <div class="item-title">${h.name}</div>
              <div class="item-sub">佔地 ${h.w}×${h.h} ｜ 價格 $${h.cost}</div>
            </div>
          </div>
          <div class="item-meta">${h.desc}</div>
          <div class="item-actions">
            ${u?`<button class="small-btn" disabled>第 ${h.unlockStage} 關解鎖</button>`:`<button class="small-btn gold" data-act="build-equip" data-id="${h.id}">選擇安置</button>`}
          </div>
        </div>
      `}).join("");n.innerHTML=Pt(`
      <div class="section-bar">
        <span class="mobile-hide-hint">點選設備後在店內地板左鍵安置，按 <strong>R</strong> 旋轉；點選場上既有設備可拆除退費 70%。</span>
        ${c}
      </div>
      <div class="card-grid grid-5">${d}</div>
    `)}else if(gt==="staff"){const c={idle:"待命中",to_register:"前往收銀台",cashiering:"收銀值守中",to_oven_unload:"前往烤箱取麵包",to_display_stock:"上架展示櫃中",to_storage_fetch:"前往倉庫領料",fetching_ingredients:"領取材料中",carry_ingredients:"送材料入烤箱"},d=s.staff.map(h=>`
      <div class="item-card staff-card">
        <div class="item-head">
          <div class="thumb">${Cs("staff")}</div>
          <div>
            <div class="item-title">${h.name}</div>
            <div class="item-sub">日薪 $${dt.dailySalary} ｜ ${c[h.state]||h.state}</div>
          </div>
        </div>
        <div class="item-actions">
          <button class="small-btn ${h.role==="all"?"gold":""}" data-act="staff-role" data-id="${h.id}" data-role="all">全能</button>
          <button class="small-btn ${h.role==="cashier"?"gold":""}" data-act="staff-role" data-id="${h.id}" data-role="cashier">收銀</button>
          <button class="small-btn ${h.role==="baker"?"gold":""}" data-act="staff-role" data-id="${h.id}" data-role="baker">烘焙</button>
          <button class="small-btn danger" data-act="fire-staff" data-id="${h.id}">解雇</button>
        </div>
      </div>
    `).join("");n.innerHTML=Pt(`
      <div class="section-bar">
        <span class="mobile-hide-hint">目前共有 <strong>${s.staff.length}</strong> 位店員，每日打烊固定支出薪資 <strong>$${s.staff.length*dt.dailySalary}</strong>。</span>
        <button class="small-btn gold" data-act="hire-staff">➕ 招募新店員（招募費 $${dt.hireCost} / 日薪 $${dt.dailySalary}）</button>
      </div>
      ${s.staff.length?`<div class="card-grid">${d}</div>`:"<p>目前沒有店員！請點擊上方按鈕招募店員來負責備料、烘烤、上架與收銀。</p>"}
    `)}else if(gt==="ingredients"){const c=Math.max(0,s.totalVol-s.usedVol),d=Uh(),h=d.vol>c,u=d.cost>s.cash,f=Pr.map(g=>{const _=s.inventory[g.id]||0,m=qt[g.id]||0;return`
        <div class="item-card ${m>0?"active":""}">
          <div class="item-head">
            ${Ro(g)}
            <div>
              <div class="item-title">${g.name}</div>
              <div class="item-sub">庫存：<strong>${_} V</strong></div>
            </div>
          </div>
          <div class="item-meta">
            每包：+${g.packVol} V ／ <strong>$${g.packPrice}</strong>（$${g.pricePerVol}/V）
            ${m>0?`<br/><span style="color:#a65c17;font-weight:700">已選 ${m} 包：+${m*g.packVol}V ／ $${m*g.packPrice}</span>`:""}
          </div>
          <div class="item-actions">
            <div class="cart-stepper" style="width:100%">
              <button class="small-btn" data-act="cart-delta" data-id="${g.id}" data-delta="-1" ${m===0?"disabled":""}>-1</button>
              <span class="cart-qty">${m}</span>
              <button class="small-btn gold" data-act="cart-delta" data-id="${g.id}" data-delta="1">+1</button>
              <button class="small-btn" data-act="cart-delta" data-id="${g.id}" data-delta="5">+5</button>
              ${_>0?`<button class="small-btn danger" style="margin-left:auto" data-act="drop-ing" data-id="${g.id}" data-vol="${g.packVol}" title="丟棄 1 包庫存（${Math.min(_,g.packVol)}V）">-1</button>`:""}
            </div>
          </div>
        </div>
      `}).join("");n.innerHTML=Pt(`
      <div class="cart-summary-bar">
        <div>
          倉庫剩餘：<strong>${c} V</strong>（${s.usedVol}/${s.totalVol} V）
          ${s.totalVol===0?'<span style="color:#ff9494;margin-left:8px">⚠️ 請先安置倉庫！</span>':""}
        </div>
        <div class="mobile-hide-hint" style="color:#ffe3a8;font-size:12px">
          ${d.packs>0?`已加入左側 <strong>🛒 購物清單</strong>（${d.packs} 包｜+${d.vol}V｜$${d.cost.toLocaleString()}），請於左側按下「送出購物」或「清空」`:"請先點選下方各食材的 +1 / +5，購物清單會顯示於畫面左側庫存下方"}
        </div>
        ${d.packs>0?`
          <div class="mobile-only-cart-bar">
            <span>已選 ${d.packs}包 (+${d.vol}V / $${d.cost.toLocaleString()})</span>
            <button class="small-btn green" data-act="submit-cart" ${h||u?"disabled":""}>🛒 送出</button>
            <button class="small-btn danger" data-act="clear-cart">清空</button>
          </div>
        `:""}
      </div>
      <div class="card-grid grid-5 grid-ing">${f}</div>
    `)}else if(gt==="oven"){const c=s.equipment.filter(f=>f.category==="oven");if(c.length===0){n.innerHTML=Pt("<p>店內還沒有烤箱！請先至「🏗️ 設備建造」購買並安置至少 1 台烤箱。</p>");return}c.some(f=>f.id===Nn)||(Nn=c[0].id);const d=c.find(f=>f.id===Nn),h=c.map((f,g)=>`
      <button class="oven-pill ${f.id===d.id?"active":""}" data-act="select-oven" data-id="${f.id}">
        🔥 烤箱${g+1}<span class="mobile-hide-hint">（${f.name}｜排程 ${f.remainingToStart}｜成品 ${f.finishedCount}/${f.outputCap}）</span>
      </button>
    `).join(""),u=Ss.map(f=>{const g=f.unlockStage>s.stage.id,_=Object.entries(f.recipe).map(([b,w])=>`<div style="color:${(s.inventory[b]||0)>=w?"#26733e":"#c0392b"}">${Ln[b].name} ${w}V</div>`).join(""),m=!g&&Ee.canAffordIngredients(f.id,1),p=!g&&Ee.canAffordIngredients(f.id,5);return`
        <div class="item-card ${g?"locked":""} ${d.queueBreadId===f.id?"active":""}">
          <div class="item-head recipe-head">
            ${Ro(f)}
            <div class="recipe-head-main">
              <div class="item-title" style="font-size:13.5px">${f.name}</div>
              <div class="recipe-head-btns">
                ${g?`<button class="small-btn" disabled>第 ${f.unlockStage} 關</button>`:`
                    <button class="small-btn gold" data-act="bake" data-oven="${d.id}" data-bread="${f.id}" data-qty="1" ${m?"":"disabled"}>+1</button>
                    <button class="small-btn green" data-act="bake" data-oven="${d.id}" data-bread="${f.id}" data-qty="5" ${p?"":"disabled"}>+5</button>
                  `}
              </div>
            </div>
          </div>
          <div class="recipe-cols">
            <div class="recipe-col-price">
              <div>售價 <strong>$${f.price}</strong></div>
              <div>成本 $${f.cost}</div>
              <div>烤時 ${f.bakeTime}秒</div>
            </div>
            <div class="recipe-col-ing">
              ${_}
            </div>
          </div>
        </div>
      `}).join("");n.innerHTML=Pt(`
      <div class="section-bar">
        <div class="oven-selector">${h}</div>
        <button class="small-btn ${d.autoRepeat?"green":""}" data-act="toggle-auto" data-id="${d.id}">
          ${d.autoRepeat?"🔄 自動續烤：開啟":"🔄 自動續烤：關閉"}
        </button>
      </div>
      <div class="card-grid grid-5 grid-oven">${u}</div>
    `)}else if(gt==="finance"){let c=0,d=0,h=0;const u=Ss.map(f=>{const g=s.stats.soldByBread[f.id]||0,_=g*f.price,m=g*f.profit;c+=g,d+=_,h+=m;const p=f.unlockStage>s.stage.id;return`
        <tr class="${g>0?"has-sales":""} ${p?"locked-row":""}">
          <td>#${String(f.num).padStart(2,"0")} ${Zi(f)} ${f.name}${p?` <span class="lock-tag">(第${f.unlockStage}關)</span>`:""}</td>
          <td class="num">$${f.price}</td>
          <td class="num"><strong>${g.toLocaleString()}</strong> 個</td>
          <td class="num"><strong>$${_.toLocaleString()}</strong></td>
          <td class="num" style="color:${m>0?"#7ae59b":"#b8a58d"}">$${m.toLocaleString()}</td>
        </tr>
      `}).join("");n.innerHTML=Pt(`
      <div class="result-stats" style="color:#3a2416">
        <div>💵 今日營收：<strong>$${s.stats.todayRevenue.toLocaleString()}</strong></div>
        <div>📈 累計總營收：<strong>$${s.stats.totalRevenue.toLocaleString()}</strong></div>
        <div>📦 今日原料進貨：<strong>$${s.stats.todayMaterialCost.toLocaleString()}</strong></div>
        <div>🧾 累計原料進貨：<strong>$${(s.stats.totalMaterialCost||0).toLocaleString()}</strong></div>
        <div>👨‍🍳 預計今日薪資：<strong>$${(s.staff.length*dt.dailySalary).toLocaleString()}</strong></div>
        <div>💼 累計已付薪資：<strong>$${(s.stats.totalSalaryPaid||0).toLocaleString()}</strong></div>
        <div>🏠 每日店面房租：<strong>$${(s.stage.dailyRent||0).toLocaleString()}</strong></div>
        <div>🏢 累計已付房租：<strong>$${(s.stats.totalRentPaid||0).toLocaleString()}</strong></div>
        <div>🥖 今日售出麵包：<strong>${s.stats.todaySoldCount} 個</strong></div>
        <div>😢 今日流失顧客：<strong>${s.stats.todayLostCustomers} 人</strong></div>
      </div>
      <h4 style="margin:12px 0 6px;color:#ffd875">🥖 全麵包銷售明細（全部 20 種）</h4>
      <table class="sales-table">
        <thead>
          <tr>
            <th>麵包品項</th>
            <th class="num">單價</th>
            <th class="num">累計數量</th>
            <th class="num">累計金額</th>
            <th class="num">累計毛利</th>
          </tr>
        </thead>
        <tbody>
          ${u}
        </tbody>
        <tfoot>
          <tr>
            <td><strong>合計（20 種麵包）</strong></td>
            <td class="num">—</td>
            <td class="num"><strong>${c.toLocaleString()} 個</strong></td>
            <td class="num"><strong>$${d.toLocaleString()}</strong></td>
            <td class="num"><strong style="color:#7ae59b">$${h.toLocaleString()}</strong></td>
          </tr>
        </tfoot>
      </table>
    `)}n.scrollTop=i;const l=n.querySelector(".card-grid");l&&(l.scrollLeft=o,l.scrollTop=a)}document.querySelectorAll(".dock-tab").forEach(s=>{s.addEventListener("click",()=>ax(s.dataset.tab))});function Qi(){gt=null,V("drawer").classList.add("hidden"),V("drawer").classList.remove("compact"),document.querySelectorAll(".dock-tab").forEach(s=>s.classList.remove("active"))}V("btn-drawer-close").addEventListener("click",Qi);V("drawer-body").addEventListener("wheel",s=>{const e=s.target.closest(".card-grid");e&&e.scrollWidth>e.clientWidth+2&&Math.abs(s.deltaY)>Math.abs(s.deltaX)&&(s.preventDefault(),e.scrollLeft+=s.deltaY)},{passive:!1});V("drawer-body").addEventListener("click",s=>{const e=s.target.closest("button[data-act]");if(!e)return;const t=e.dataset.act;t==="starter-setup"?Ee.applyStarterSetup()&&Qi():t==="build-equip"?(Ee.enterBuildMode(e.dataset.id),Qi()):t==="hire-staff"?Ee.hireStaff():t==="fire-staff"?Ee.fireStaff(e.dataset.id):t==="staff-role"?Ee.setStaffRole(e.dataset.id,e.dataset.role):t==="cart-delta"?Rr(e.dataset.id,Number(e.dataset.delta)):t==="clear-cart"?Bh():t==="submit-cart"?Fh():t==="drop-ing"?Ee.discardIngredient(e.dataset.id,Number(e.dataset.vol)):t==="drop-ing-all"?Ee.discardIngredient(e.dataset.id,null):t==="select-oven"?(Nn=e.dataset.id,bt&&ni(bt,!0)):t==="toggle-auto"?Ee.toggleOvenAutoRepeat(e.dataset.id):t==="bake"&&Ee.scheduleOven(e.dataset.oven,e.dataset.bread,Number(e.dataset.qty))});V("selected-card").addEventListener("click",s=>{const e=s.target.closest("button[data-act]");e&&(e.dataset.act==="move-equip"?Ee.enterMoveMode(e.dataset.id):e.dataset.act==="sell-equip"?Ee.sellEquipment(e.dataset.id):e.dataset.act==="open-oven"&&(Nn=e.dataset.id,gt="oven",vt(V("drawer-title"),Za.oven),V("drawer").classList.remove("hidden"),document.querySelectorAll(".dock-tab").forEach(t=>t.classList.toggle("active",t.dataset.tab==="oven")),bt&&ni(bt,!0)))});V("btn-oven-toggle").addEventListener("click",()=>{const s=!V("oven-progress-list").classList.contains("collapsed");Ns(s),!s&&Is()&&(Ds(!0),Qi())});V("oven-progress-list").addEventListener("click",s=>{const e=s.target.closest("button[data-move-oven]");if(e){Ee.enterMoveMode(e.dataset.moveOven);return}const t=s.target.closest("button[data-sell-oven]");if(t){Ee.sellEquipment(t.dataset.sellOven);return}const n=s.target.closest("button[data-open-oven]");n&&(Nn=n.dataset.openOven,Ee.selectEquipment(Nn),gt="oven",vt(V("drawer-title"),Za.oven),V("drawer").classList.remove("hidden"),document.querySelectorAll(".dock-tab").forEach(i=>i.classList.toggle("active",i.dataset.tab==="oven")),bt&&ni(bt,!0))});V("btn-inv-toggle").addEventListener("click",()=>{const s=!V("inv-list").classList.contains("collapsed");Ds(s),!s&&Is()&&(Ns(!0),Qi())});V("inv-list").addEventListener("click",s=>{const e=s.target.closest("button[data-drop-ing]");if(e)return Ee.discardIngredient(e.dataset.dropIng,Number(e.dataset.dropVol));const t=s.target.closest("button[data-cart-add]");if(t)return Rr(t.dataset.cartAdd,1);const n=s.target.closest("button[data-cart-sub]");if(n)return Rr(n.dataset.cartSub,-1)});V("inv-cart-footer").addEventListener("click",s=>{const e=s.target.closest("button[data-cart-sub]");if(e)return Rr(e.dataset.cartSub,-1);const t=s.target.closest("button[data-act]");t&&(t.dataset.act==="submit-cart"?Fh():t.dataset.act==="clear-cart"&&Bh())});V("btn-pause").addEventListener("click",()=>{Ee.paused=!Ee.paused,Ee._notifyState()});V("btn-spd-1").addEventListener("click",()=>{Ee.paused=!1,Ee.speed=1,Ee._notifyState()});V("btn-spd-2").addEventListener("click",()=>{Ee.paused=!1,Ee.speed=2,Ee._notifyState()});const Us=()=>{V("sys-dropdown-menu").classList.add("hidden"),V("btn-sys-menu").setAttribute("aria-expanded","false")};V("btn-sys-menu").addEventListener("click",s=>{s.stopPropagation();const t=V("sys-dropdown-menu").classList.toggle("hidden");V("btn-sys-menu").setAttribute("aria-expanded",String(!t))});document.addEventListener("click",s=>{s.target.closest(".sys-dropdown")||Us()});V("btn-goal").addEventListener("click",()=>{const s=bt||Ee.getSnapshot(),e=s.stage,t=Math.max(0,Math.min(100,Math.round((s.day-1+s.dayProgress)/e.targetDays*100))),n=Math.max(0,Math.min(100,Math.round(s.cash/e.targetCash*100))),i=Math.round((s.stats.totalIncome||0)-(s.stats.totalExpense||0));vt(V("goal-modal-title"),`🏆 ${e.name}・過關目標`),V("goal-modal-tip").textContent="以下兩項過關條件達成「任一項」即可通關！",V("goal-modal-body").innerHTML=Pt(`
    <div>
      <strong>📅 條件一・經營天數：第 ${s.day} / ${e.targetDays} 天（${t}%）</strong>
      <div class="goal-modal-bar"><div class="goal-modal-fill" style="width:${t}%"></div></div>
    </div>
    <div>
      <strong>💰 條件二・手頭現金：$${s.cash.toLocaleString()} / $${e.targetCash.toLocaleString()}（${n}%）</strong>
      <div class="goal-modal-bar"><div class="goal-modal-fill" style="width:${n}%"></div></div>
    </div>
    <div>🏠 每日店面房租：<strong>$${e.dailyRent}</strong> ｜ 👨‍🍳 店員日薪：<strong>$${dt.dailySalary} / 人</strong></div>
    <div>📊 目前累計結餘：<strong>${i>=0?"+":"-"}$${Math.abs(i).toLocaleString()}</strong></div>
  `),V("goal-modal").classList.remove("hidden")});V("btn-goal-close").addEventListener("click",()=>{V("goal-modal").classList.add("hidden")});V("goal-modal").addEventListener("click",s=>{s.target===V("goal-modal")&&V("goal-modal").classList.add("hidden")});V("btn-cam-reset").addEventListener("click",()=>{Us(),Ee.resetCamera()});V("btn-help").addEventListener("click",()=>{Us(),V("help-modal").classList.remove("hidden")});V("btn-help-close").addEventListener("click",()=>{V("help-modal").classList.add("hidden")});V("help-modal").addEventListener("click",s=>{s.target===V("help-modal")&&V("help-modal").classList.add("hidden")});function Cr(){var s;Ae.unlock(),((s=Ae.ctx)==null?void 0:s.state)==="running"&&(document.removeEventListener("pointerdown",Cr,!0),document.removeEventListener("keydown",Cr,!0))}document.addEventListener("pointerdown",Cr,!0);document.addEventListener("keydown",Cr,!0);const yr=V("audio-panel"),cx=[V("btn-mute"),V("title-audio")];function Ta(){for(const e of["music","effects"])V(e+"-on").checked=Ae.settings[e+"On"],V(e+"-volume").value=Ae.settings[e],V(e+"-value").textContent=Ae.settings[e]+"%";const s=Ae.level("effects")||Ae.level("music")?"🔊":"🔇";vt(V("btn-mute"),s==="🔇"?"🔇 聲音設定 (靜音)":"🔊 聲音設定"),vt(V("title-audio"),s+" 聲音設定")}for(const s of cx)s.addEventListener("click",()=>{Us(),Ae.unlock(),yr.showModal()});for(const s of["music","effects"])V(s+"-on").addEventListener("change",e=>{Ae.set(s+"On",e.target.checked),Ta(),s==="effects"&&Ae.playPop()}),V(s+"-volume").addEventListener("input",e=>{Ae.set(s,e.target.valueAsNumber),Ta()});V("effects-volume").addEventListener("change",()=>Ae.playCash());yr.addEventListener("click",s=>{s.target===yr&&yr.close()});Ta();function hx(s){if(!V("title-modal").classList.contains("hidden"))return Ae.setScene("title",!1);if(s.paused||Ee.waitingNextDay||Ee.stageCleared||Ee.bankrupt)return Ae.setScene(null,!1);const e=Number(s.clock.slice(0,2));Ae.setScene(e<12?"morning":e<17?"afternoon":"evening",s.equipment.some(t=>t.baking))}V("btn-build-confirm").addEventListener("click",()=>Ee.confirmTouchPlacement());V("btn-build-rot").addEventListener("click",()=>Ee.rotateBuildMode());V("btn-build-cancel").addEventListener("click",()=>Ee.cancelBuildMode());V("btn-menu").addEventListener("click",()=>{Us(),Ee.paused=!0,Ae.setScene("title",!1),V("title-modal").classList.remove("hidden")});const dx=["B02_white_toast","B08_croissant","B14_strawberry_danish","B18_strawberry_puff","B20_royal_mille_feuille"];function ux(){V("stage-list").innerHTML=Di.map((s,e)=>`
    <button class="stage-btn ${e===Ar?"active":""}" data-idx="${e}" aria-pressed="${e===Ar}">
      ${Zi(Nt[dx[e]])}
      <strong>${s.name}</strong>
      <span>開局 $${s.startCash.toLocaleString()} ｜ 日租 $${s.dailyRent}</span>
      <span class="stage-goal">目標：${s.targetDays}天 或 現金 $${s.targetCash.toLocaleString()}</span>
    </button>
  `).join("")}V("stage-list").addEventListener("click",s=>{const e=s.target.closest(".stage-btn");if(e){Ar=Number(e.dataset.idx);for(const t of V("stage-list").querySelectorAll(".stage-btn"))t.classList.toggle("active",t===e),t.setAttribute("aria-pressed",String(t===e))}});function Oh(){qt={},Nn=null,ba="",Sa="",wa="",Ea="",Ds(!0),Is()&&(Ns(!0),Qi())}V("btn-next-day").addEventListener("click",()=>{V("day-summary-modal").classList.add("hidden"),Ee.confirmNextDay()});V("btn-start-game").addEventListener("click",()=>{V("title-modal").classList.add("hidden"),V("day-summary-modal").classList.add("hidden"),Oh(),Ee.startStage(Ar)});V("btn-result-continue").addEventListener("click",()=>{if(V("result-modal").classList.add("hidden"),Ee.bankrupt){V("title-modal").classList.remove("hidden");return}Ee.stageCleared=!1,Ee.bankrupt=!1});V("btn-result-next").addEventListener("click",()=>{if(V("result-modal").classList.add("hidden"),Oh(),Ee.bankrupt)Ee.startStage(Ee.stageIndex);else{const s=Ee.stageIndex<Di.length-1?Ee.stageIndex+1:0;Ee.startStage(s)}});Ds(!0);Is()&&Ns(!0);ux();Ee.init();const Oc=document.querySelector(".hud-top");new ResizeObserver(()=>{const s=Math.ceil(Oc.getBoundingClientRect().bottom)+8;document.documentElement.style.setProperty("--panel-top",s+"px")}).observe(Oc);
