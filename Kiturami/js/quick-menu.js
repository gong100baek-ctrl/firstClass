(function () {
  if (document.querySelector(".quick-menu")) return;
  var nav = document.createElement("aside");
  nav.className = "quick-menu";
  nav.setAttribute("aria-label", "퀵메뉴");
  nav.innerHTML =
    '<a class="quick-menu__cta" href="mall.html">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.5l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L20 8H6.2"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>' +
    '<span>귀뚜라미몰 바로가기</span></a>' +
    '<button class="quick-menu__top" type="button" aria-label="맨 위로">TOP</button>';
  nav.querySelector(".quick-menu__top").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(nav);
})();
