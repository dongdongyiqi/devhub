let currentCategory = "all", searchQuery = "", currentOS = detectUserOS();
const cardsGrid = document.getElementById("cardsGrid");
const searchInput = document.getElementById("searchInput");
const osSelect = document.getElementById("osSelect");
osSelect.value = currentOS;

function detectUserOS() {
    const p = navigator.userAgent.toLowerCase();
    return p.includes("mac") ? "macos" : p.includes("linux") ? "linux" : "windows";
}

function renderCards() {
    cardsGrid.innerHTML = "";
    const filtered = toolsDatabase.filter(item =>
        (currentCategory === "all" || item.category === currentCategory) &&
        (item.name.toLowerCase().includes(searchQuery) || item.description.toLowerCase().includes(searchQuery))
    );

    if (!filtered.length) {
        cardsGrid.innerHTML = `<p style="color:#94a3b8;grid-column:1/-1;text-align:center;padding:40px;">没有找到匹配的语言或编译器</p>`;
        return;
    }

    const osNames = { windows: "Windows", macos: "macOS", linux: "Linux" };
    filtered.forEach(tool => {
        const latest = tool.versions.find(v => v.isLatest) || tool.versions[0];
        const history = tool.versions.filter(v => v !== latest);
        const url = latest.links[currentOS];

        const historyItems = history.map(v => `
            <div class="history-item">
                <span>${v.ver}</span>
                ${v.links[currentOS] ? `<a href="${v.links[currentOS]}" target="_blank">下载 (${osNames[currentOS]})</a>` : `<span>无此系统包</span>`}
            </div>`).join("");

        const archiveLink = tool.archiveUrl ? `
            <div class="history-item" style="border:none;padding-top:8px;">
                <span style="color:#94a3b8;">更多历史版本：</span>
                <a href="${tool.archiveUrl}" target="_blank" style="font-weight:bold;">官方全量归档库 ↗</a>
            </div>` : "";

        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div>
                <div class="card-header">
                    <span class="card-title">${tool.name}</span>
                    <span class="badge ${tool.category}">${tool.category === "language" ? "编程语言" : "编译器"}</span>
                </div>
                <p class="card-desc">${tool.description}</p>
            </div>
            <div>
                <a href="${url || '#'}" target="_blank" class="btn-download ${!url ? 'disabled' : ''}">
                    ${url ? `⬇ 下载 ${latest.ver} (${osNames[currentOS]})` : `暂不支持 ${osNames[currentOS]}`}
                </a>
                <button class="history-toggle" onclick="document.getElementById('h-${tool.id}').classList.toggle('show')">
                    ▼ 历代版本与官方归档库
                </button>
                <div class="history-list" id="h-${tool.id}">${historyItems}${archiveLink}</div>
            </div>`;
        cardsGrid.appendChild(card);
    });
}

searchInput.addEventListener("input", e => { searchQuery = e.target.value.toLowerCase(); renderCards(); });
osSelect.addEventListener("change", e => { currentOS = e.target.value; renderCards(); });
document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentCategory = tab.dataset.category;
    renderCards();
}));

renderCards();
