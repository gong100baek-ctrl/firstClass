// 영업대리점 찾기: 구분(난방/냉방)·시/도·시/군/구로 검색 (js/service-centers-data.js)
(() => {
    // 영업대리점 목록: 난방(KITURAMI_SERVICE_CENTERS) + 냉방(KITURAMI_SERVICE_CENTERS_AC). 서비스센터 목록과 같은 데이터를 씁니다.
    const toAgency = (type) => ([name, region, address, phone]) => ({ name, region, address, phone, type, tag: /CS$/.test(name) ? "CS센터" : "" });
    const CENTERS = (window.KITURAMI_SERVICE_CENTERS || []).map(toAgency("난방"))
        .concat((window.KITURAMI_SERVICE_CENTERS_AC || []).map(toAgency("냉방")));
    const PHONE = "1588-9000";
    const form = document.getElementById("locator-form");
    const type = document.getElementById("type");
    const region = document.getElementById("region");
    const district = document.getElementById("district");
    const list = document.getElementById("ag-list");
    const empty = document.getElementById("ag-empty");
    const title = document.getElementById("ag-title");
    const count = document.getElementById("ag-count");
    const hint = document.getElementById("ag-hint");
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
            document.getElementById("ag-empty-text").innerHTML = "";
            document.getElementById("ag-empty-text").append(
                "‘" + label + "’에 등록된 영업대리점이 없습니다.",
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
    const inRegion = (c, r) => c.region === r || false;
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
