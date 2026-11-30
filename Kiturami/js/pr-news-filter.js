// 홍보센터 소식 목록: 분류 탭 + 페이지 번호
(() => {
    const PER_PAGE = 5;
    const tabs = document.querySelectorAll(".pr-news-tabs button");
    const items = [...document.querySelectorAll("#pr-news-list li")];
    const pager = document.getElementById("pr-news-pager");
    if (!items.length) return;

    let filter = "ALL";
    let page = 1;

    const matched = () => items.filter((li) => filter === "ALL" || li.dataset.category === filter);

    function render() {
        const list = matched();
        const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
        page = Math.min(Math.max(page, 1), pages);
        items.forEach((li) => { li.hidden = true; });
        list.slice((page - 1) * PER_PAGE, page * PER_PAGE).forEach((li) => { li.hidden = false; });
        if (!pager) return;
        pager.hidden = pages <= 1;
        let html = `<button type="button" class="pr-pager__arrow" data-page="${page - 1}" aria-label="이전 페이지"${page === 1 ? " disabled" : ""}>&lsaquo;</button>`;
        for (let i = 1; i <= pages; i++) {
            html += `<button type="button" data-page="${i}"${i === page ? ' class="is-active" aria-current="page"' : ""}>${i}</button>`;
        }
        html += `<button type="button" class="pr-pager__arrow" data-page="${page + 1}" aria-label="다음 페이지"${page === pages ? " disabled" : ""}>&rsaquo;</button>`;
        pager.innerHTML = html;
    }

    tabs.forEach((tab) => tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        filter = tab.dataset.filter;
        page = 1;
        render();
    }));

    if (pager) pager.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-page]");
        if (!btn || btn.disabled) return;
        page = Number(btn.dataset.page);
        render();
    });

    render();
})();
