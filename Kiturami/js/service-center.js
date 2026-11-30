// 서비스센터 찾기: CS센터 7곳 + 지역별 서비스센터(난방) 목록을 지역/키워드로 검색 (js/service-centers-data.js)
(() => {
    const CS = [
        { name: "수도권CS센터", region: "서울", address: "서울특별시 강서구 마곡동 771, 귀뚜라미냉난방기술연구소 7층", tag: "CS센터" },
        { name: "강원CS센터", region: "강원", address: "강원도 원주시 봉화서부로 14-3(단계동 1177-1), 201호", tag: "CS센터" },
        { name: "중부CS센터", region: "대전", address: "대전 동구 한밭대로 1215, 2층", tag: "CS센터" },
        { name: "전북CS센터", region: "전북", address: "전주시 덕진구 만성북로63. 베스트에버빌딩 201호", tag: "CS센터" },
        { name: "전남CS센터", region: "광주", address: "광주광역시 광산구 하남산단6번로 57 지식산업센터 KBI 하남 A동 1016호", tag: "CS센터" },
        { name: "대구CS센터", region: "대구", address: "대구광역시 동구 동대구로 501 5층", tag: "CS센터" },
        { name: "부산CS센터", region: "부산", address: "부산광역시 중구 중앙대로 135 1층", tag: "CS센터" }
    ];
    // 난방(KITURAMI_SERVICE_CENTERS)과 냉방(KITURAMI_SERVICE_CENTERS_AC) 목록을 구분(type)과 함께 합칩니다.
    const toCenter = (type) => ([name, region, address, phone]) => ({ name, region, address, phone, type, tag: /CS$/.test(name) ? "CS센터" : "" });
    const CENTERS = CS.map((c) => Object.assign({ type: "난방" }, c))
        .concat((window.KITURAMI_SERVICE_CENTERS || []).map(toCenter("난방")))
        .concat((window.KITURAMI_SERVICE_CENTERS_AC || []).map(toCenter("냉방")));
    const PHONE = "1588-9000";
    const form = document.getElementById("locator-form");
    const type = document.getElementById("type");
    const region = document.getElementById("region");
    const district = document.getElementById("district");
    const list = document.getElementById("sc-list");
    const empty = document.getElementById("sc-empty");
    const title = document.getElementById("sc-title");
    const count = document.getElementById("sc-count");
    const hint = document.getElementById("sc-hint");
    const norm = (v) => v.replace(/\s+/g, "").toLowerCase();

    const card = (c) => {
        const li = document.createElement("li");
        li.className = "locator-card";
        const h = document.createElement("h4");
        h.textContent = c.name;
        const addr = document.createElement("p");
        addr.textContent = c.address;
        const tel = document.createElement("a");
        const number = c.phone || PHONE;
        tel.href = "tel:" + number.replace(/[^0-9]/g, "");
        tel.textContent = (c.phone ? "" : "고객센터 ") + number;
        if (c.tag) { const tag = document.createElement("span"); tag.className = "locator-tag"; tag.textContent = c.tag; li.appendChild(tag); }
        li.append(h, addr, tel);
        return li;
    };
    const show = (items) => {
        list.textContent = "";
        items.forEach((c) => list.appendChild(card(c)));
    };
    const search = () => {
        const r = region.value;
        const found = CENTERS.filter((c) => {
            const byDistrict = !district.value || districtOf(c.address) === district.value;
            const byType = c.type === type.value;
            const byRegion = !r || inRegion(c, r);
            return byType && byRegion && byDistrict;
        });
        hint.hidden = true;
        title.textContent = "검색 결과";
        count.textContent = found.length + "곳";
        empty.hidden = found.length > 0;
        show(found);
        if (!found.length) {
            const label = [type.value, r, district.value].filter(Boolean).join(" ");
            document.getElementById("sc-empty-text").innerHTML = "";
            document.getElementById("sc-empty-text").append(
                "‘" + label + "’에 등록된 센터가 없습니다.",
                document.createElement("br"),
                "고객센터로 문의해 주세요."
            );
        }
    };
    // 주소에서 시/군/구 이름을 뽑습니다. (예: 경기도 가평군 ... → 가평군, 경기도 수원시 팔달구 ... → 수원시 팔달구)
    const PROVINCE = /^(서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충청|충북|충남|전라|전북|전남|경상|경북|경남|제주)/;
    const districtOf = (address) => {
        const t = address.split(/\s+/);
        if (PROVINCE.test(t[0])) t.shift();
        let name = (t[0] || "").replace(/,$/, "");
        if (/시$/.test(name) && t[1] && /구,?$/.test(t[1])) name += " " + t[1].replace(/,$/, "");
        return name;
    };
    const inRegion = (c, r) => c.region === r || (r === "전남" && c.name === "전남CS센터");
    // 시/도를 고르면 그 지역의 시/군/구 이름이 선택 목록에 나타납니다.
    const fillDistricts = () => {
        const r = region.value;
        district.textContent = "";
        const first = document.createElement("option");
        first.value = "";
        first.textContent = r ? r + " 전체" : "시/도를 먼저 선택";
        district.appendChild(first);
        district.disabled = !r;
        if (!r) return;
        const names = new Set(CENTERS.filter((c) => c.type === type.value && inRegion(c, r)).map((c) => districtOf(c.address)));
        Array.from(names).filter(Boolean).sort((a, b) => a.localeCompare(b, "ko")).forEach((name) => {
            const opt = document.createElement("option");
            opt.value = name;
            opt.textContent = name;
            district.appendChild(opt);
        });
    };
    region.addEventListener("change", fillDistricts);
    type.addEventListener("change", fillDistricts);

    // 검색 버튼을 눌렀을 때만 결과를 보여줍니다.
    form.addEventListener("submit", (event) => { event.preventDefault(); search(); });
})();
