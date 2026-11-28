let currentCategory = "all", searchQuery = "", currentOS = detectUserOS();
const cardsGrid = document.getElementById("cardsGrid");
const searchInput = document.getElementById("searchInput");
const osSelect = document.getElementById("osSelect");
osSelect.value = currentOS;

function detectUserOS() {
    const p = navigator.userAgent.toLowerCase();
    return p.includes("mac") ? "macos" : p.includes("linux") ? "linux" : "windows";
}

function copyCmd(btn, text) {
    navigator.clipboard.writeText(text);
    btn.innerText = "已复制 ✓";
    setTimeout(() => btn.innerText = "复制命令", 1500);
}

function renderCards() {
    cardsGrid.innerHTML = "";
    const osNames = { windows: "Windows", macos: "macOS", linux: "Linux" };

    // 如果点击了第 5 个标签“安装示例”
    if (currentCategory === "examples") {
        const examples = toolsDatabase.filter(t => t.commands && (t.name.toLowerCase().includes(searchQuery) || t.description.toLowerCase().includes(searchQuery)));
        examples.forEach(tool => {
            const cmd = tool.commands[currentOS] || "请前往官方下载页面安装";
            const cleanGuide = (tool.guide || "").replace(/```/g, "");
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <div>
                    <div class="card-header">
                        <span class="card-title">${tool.name}</span>
                        <span class="badge examples">${osNames[currentOS]} 安装示例</span>
                    </div>
                    <p class="card-desc">1. 终端一键安装命令：</p>
                    <div class="cmd-box">
                        <span>$ ${cmd}</span>
                        <button class="btn-copy" onclick="copyCmd(this, '${cmd}')">复制命令</button>
                    </div>
                    <p class="card-desc" style="margin-top:12px;">2. 验证与运行示例：</p>
                    <div class="code-demo">${cleanGuide}</div>
                </div>`;
            cardsGrid.appendChild(card);
        });
        return;
    }

    // 正常的下载卡片渲染
    const filtered = toolsDatabase.filter(item =>
        (currentCategory === "all" || item.category === currentCategory) &&
        (item.name.toLowerCase().includes(searchQuery) || item.description.toLowerCase().includes(searchQuery))
    );

    if (!filtered.length) {
        cardsGrid.innerHTML = `<p style="color:#94a3b8;grid-column:1/-1;text-align:center;padding:40px;">没有找到匹配的语言或编译器</p>`;
        return;
    }

    const badgeMap = { language: "编程语言", compiler: "编译器", ide: "编辑器 / IDE" };
    filtered.forEach(tool => {
        const latest = tool.versions.find(v => v.isLatest) || tool.versions;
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
                    <span class="badge ${tool.category}">${badgeMap[tool.category] || "工具"}</span>
                </div>
                <p class="card-desc">${tool.description}</p>
            </div>
            <div>
                <a href="${url || '#'}" target="_blank" class="btn-download">⬇ 下载 ${latest.ver} (${osNames[currentOS]})</a>
                <button class="history-toggle" onclick="document.getElementById('h-${tool.id}').classList.toggle('show')">▼ 历代版本与官方归档库</button>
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
