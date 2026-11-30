// 서비스센터 찾기: 전국 CS센터 7곳 지역/키워드 검색 (주소는 귀뚜라미 서비스센터 안내 기준)
(() => {
    const CENTERS = [
        { name: "수도권CS센터", regions: ["서울"], address: "서울특별시 강서구 마곡동 771, 귀뚜라미냉난방기술연구소 7층" },
        { name: "강원CS센터", regions: ["강원"], address: "강원도 원주시 봉화서부로 14-3(단계동 1177-1), 201호" },
        { name: "중부CS센터", regions: ["대전"], address: "대전 동구 한밭대로 1215, 2층" },
        { name: "전북CS센터", regions: ["전북"], address: "전주시 덕진구 만성북로63. 베스트에버빌딩 201호" },
        { name: "전남CS센터", regions: ["광주", "전남"], address: "광주광역시 광산구 하남산단6번로 57 지식산업센터 KBI 하남 A동 1016호" },
        { name: "대구CS센터", regions: ["대구"], address: "대구광역시 동구 동대구로 501 5층" },
        { name: "부산CS센터", regions: ["부산"], address: "부산광역시 중구 중앙대로 135 1층" }
    ];
    const PHONE = "1588-9000";
    const form = document.getElementById("locator-form");
    const region = document.getElementById("region");
    const keyword = document.getElementById("keyword");
    const list = document.getElementById("sc-list");
    const empty = document.getElementById("sc-empty");
    const title = document.getElementById("sc-title");
    const count = document.getElementById("sc-count");
    const norm = (v) => v.replace(/\s+/g, "").toLowerCase();

    const card = (c) => {
        const li = document.createElement("li");
        li.className = "locator-card";
        const h = document.createElement("h4");
        h.textContent = c.name;
        const addr = document.createElement("p");
        addr.textContent = c.address;
        const tel = document.createElement("a");
        tel.href = "tel:" + PHONE.replace("-", "");
        tel.textContent = "고객센터 " + PHONE;
        li.append(h, addr, tel);
        return li;
    };
    const show = (items) => {
        list.textContent = "";
        items.forEach((c) => list.appendChild(card(c)));
    };
    const search = () => {
        const r = region.value;
        const q = norm(keyword.value);
        const found = CENTERS.filter((c) => {
            const byRegion = !r || c.regions.includes(r) || c.name.includes(r);
            const byWord = !q || norm(c.name + c.address).includes(q);
            return byRegion && byWord;
        });
        const filtered = Boolean(r || q);
        title.textContent = filtered ? "검색 결과" : "전국 CS센터";
        count.textContent = found.length + "곳";
        empty.hidden = found.length > 0;
        if (found.length) show(found);
        else show(CENTERS);
        if (!found.length) {
            const label = [r, keyword.value.trim()].filter(Boolean).join(" ");
            document.getElementById("sc-empty-text").innerHTML = "";
            document.getElementById("sc-empty-text").append(
                "‘" + label + "’에 등록된 CS센터가 없습니다.",
                document.createElement("br"),
                "아래 전국 CS센터 목록을 확인하거나 고객센터로 문의해 주세요."
            );
        }
    };
    form.addEventListener("submit", (event) => { event.preventDefault(); search(); });
    region.addEventListener("change", search);
    search();
})();
