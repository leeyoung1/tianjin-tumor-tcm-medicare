const DRUG_GROUPS = [
  {
    id: "zc01-regular",
    sectionId: "zc01",
    sectionTitle: "一、肿瘤用药 · 抗肿瘤药（ZC01）",
    sectionDesc: "国家医保目录肿瘤用药抗肿瘤子类中，天津赋予 C 标识的品种",
    subTitle: "常规目录（15 种，含 2026 年起由国谈转入常规目录的复方黄黛片）",
    items: [
      {
        index: 1,
        name: "华蟾素片（胶囊）",
        tier: "甲",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: "仅口服剂型纳入肿瘤门特，华蟾素注射液未标 C"
      },
      {
        index: 2,
        name: "平消片（胶囊）",
        tier: "甲",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: ""
      },
      {
        index: 3,
        name: "安替可胶囊",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: ""
      },
      {
        index: 4,
        name: "参莲胶囊（颗粒）",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: ""
      },
      {
        index: 5,
        name: "复方斑蝥胶囊",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: ""
      },
      {
        index: 6,
        name: "复方红豆杉胶囊",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: ""
      },
      {
        index: 7,
        name: "肝复乐片（胶囊）",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: ""
      },
      {
        index: 8,
        name: "回生口服液",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: ""
      },
      {
        index: 9,
        name: "金龙胶囊",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: ""
      },
      {
        index: 10,
        name: "康莱特软胶囊",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: ""
      },
      {
        index: 11,
        name: "威麦宁胶囊",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: ""
      },
      {
        index: 12,
        name: "消癌平丸、消癌平颗粒（通关藤颗粒）、消癌平片（通关藤片）、消癌平胶囊（通关藤胶囊）、消癌平口服液（通关藤口服液）",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "限肿瘤患者。",
        tip: "仅口服剂型纳入肿瘤门特，通关藤注射液（消癌平注射液）未标 C"
      },
      {
        index: 13,
        name: "鸦胆子油软胶囊（口服乳液）",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: "仅口服剂型纳入肿瘤门特，鸦胆子油乳注射液未标 C"
      },
      {
        index: 14,
        name: "紫龙金片",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "",
        tip: ""
      },
      {
        index: 15,
        name: "复方黄黛片",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC01 抗肿瘤药",
        limit: "限初治的急性早幼粒细胞白血病。",
        tip: "2026年1月1日起由协议期内谈判药品转入常规目录"
      }
    ]
  },
  {
    id: "zc01-negotiated",
    sectionId: "zc01",
    sectionTitle: "",
    sectionDesc: "",
    subTitle: "协议期内谈判药品（2 种）",
    items: [
      {
        index: 16,
        name: "康莱特注射液",
        tier: "乙",
        isNegotiated: true,
        mark: "C",
        category: "ZC01 抗肿瘤药 · 国谈",
        limit: "限二级及以上医疗机构。",
        tip: "肿瘤门特目录中唯一标有 C 标识的中成药注射液（2026版国家目录已续约至2028年底）"
      },
      {
        index: 17,
        name: "淫羊藿素软胶囊",
        tier: "乙",
        isNegotiated: true,
        mark: "C",
        category: "ZC01 抗肿瘤药 · 国谈",
        limit: "限不适合或患者拒绝接受标准治疗，且既往未接受过全身系统性治疗的、不可切除的肝细胞癌，患者外周血复合标志物满足以下检测指标的至少两项：AFP≥400 ng/mL；TNF-α＜2.5 pg/mL；IFN-γ≥7.0 pg/mL。",
        tip: "协议有效期：2026年1月1日至2027年12月31日"
      }
    ]
  },
  {
    id: "zc02",
    sectionId: "zc02",
    sectionTitle: "二、肿瘤用药 · 肿瘤辅助用药（ZC02）",
    sectionDesc: "用于扶正固本、升白细胞及配合放化疗减毒增效的肿瘤辅助中成药",
    subTitle: "",
    items: [
      {
        index: 18,
        name: "贞芪扶正片（胶囊、颗粒）",
        tier: "甲",
        isNegotiated: false,
        mark: "C",
        category: "ZC02 肿瘤辅助用药",
        limit: "",
        tip: ""
      },
      {
        index: 19,
        name: "槐耳颗粒",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC02 肿瘤辅助用药",
        limit: "",
        tip: ""
      },
      {
        index: 20,
        name: "健脾益肾颗粒",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC02 肿瘤辅助用药",
        limit: "",
        tip: ""
      },
      {
        index: 21,
        name: "金复康口服液",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC02 肿瘤辅助用药",
        limit: "",
        tip: ""
      },
      {
        index: 22,
        name: "生白颗粒（口服液、合剂）",
        tier: "乙",
        isNegotiated: false,
        mark: "BCI",
        category: "ZC02 肿瘤辅助用药",
        limit: "限肿瘤患者。",
        tip: "标识 BCI：同时纳入肾移植抗排异(B)、肿瘤门特(C)、肝移植抗排异(I)"
      },
      {
        index: 23,
        name: "益肺清化膏",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC02 肿瘤辅助用药",
        limit: "限肿瘤患者。",
        tip: ""
      },
      {
        index: 24,
        name: "参一胶囊",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZC02 肿瘤辅助用药",
        limit: "限原发性肺癌、肝癌化疗期间使用。",
        tip: ""
      }
    ]
  },
  {
    id: "za-zb",
    sectionId: "za-zb",
    sectionTitle: "三、内科扶正剂与外科散结剂（ZA09 / ZB02）",
    sectionDesc: "归属内科扶正剂或外科散结剂，但在天津政策中明确赋予 C / BCI 肿瘤门特标识的品种",
    subTitle: "",
    items: [
      {
        index: 25,
        name: "参芪十一味颗粒",
        tier: "乙",
        isNegotiated: false,
        mark: "BCI",
        category: "ZA09AA 健脾益气剂",
        limit: "",
        tip: "常用于放化疗引起的白细胞减少等；标识 BCI 同时覆盖 B/C/I 门特"
      },
      {
        index: 26,
        name: "十一味参芪片（胶囊）",
        tier: "乙",
        isNegotiated: false,
        mark: "BCI",
        category: "ZA09AA 健脾益气剂",
        limit: "",
        tip: "标识 BCI 同时覆盖 B/C/I 门特"
      },
      {
        index: 27,
        name: "益血生片（胶囊）",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZA09B 养血剂",
        limit: "",
        tip: ""
      },
      {
        index: 28,
        name: "复方皂矾丸",
        tier: "乙",
        isNegotiated: false,
        mark: "BCI",
        category: "ZA09G 益气养阴剂",
        limit: "",
        tip: "标识 BCI 同时覆盖 B/C/I 门特"
      },
      {
        index: 29,
        name: "西黄丸（胶囊）",
        tier: "乙",
        isNegotiated: false,
        mark: "C",
        category: "ZB02 温经理气活血散结剂",
        limit: "",
        tip: ""
      }
    ]
  }
];

const EXCLUDED_TUMOR_TCM = [
  { name: "华蟾素注射液", type: "注射剂", note: "未标 C（仅华蟾素片/胶囊纳入肿瘤门特）" },
  { name: "艾迪注射液", type: "注射剂", note: "国家医保目录内肿瘤用药，但天津未标 C" },
  { name: "复方苦参注射液", type: "注射剂", note: "国家医保目录内肿瘤用药，但天津未标 C" },
  { name: "通关藤注射液（消癌平注射液）", type: "注射剂", note: "未标 C（仅消癌平口服剂型纳入肿瘤门特）" },
  { name: "鸦胆子油乳注射液", type: "注射剂", note: "未标 C（仅鸦胆子油软胶囊/口服乳液纳入肿瘤门特）" },
  { name: "参芪扶正注射液", type: "注射剂", note: "国家医保目录内肿瘤辅助用药，但天津未标 C" },
  { name: "猪苓多糖注射液", type: "注射剂", note: "国家医保目录内肿瘤辅助用药，但天津未标 C" },
  { name: "康艾注射液", type: "注射剂（国谈）", note: "国家医保谈判肿瘤用药，但天津未标 C" },
  { name: "注射用黄芪多糖", type: "注射剂", note: "限住院支付，未纳入肿瘤门特" },
  { name: "慈丹胶囊", type: "口服", note: "在国家目录 ZC01 中，但天津未标 C" },
  { name: "化癥回生口服液", type: "口服", note: "在国家目录 ZC01 中，但天津未标 C（注意与“回生口服液”区分）" },
  { name: "食道平散", type: "口服", note: "在国家目录 ZC01 中，但天津未标 C" },
  { name: "艾愈胶囊", type: "口服", note: "在国家目录 ZC02 中，但天津未标 C" },
  { name: "安康欣胶囊", type: "口服", note: "在国家目录 ZC02 中，但天津未标 C" },
  { name: "参丹散结胶囊", type: "口服", note: "在国家目录 ZC02 中，但天津未标 C" },
  { name: "复方蟾酥膏", type: "外用", note: "在国家目录 ZC02 中，但天津未标 C" },
  { name: "康力欣胶囊", type: "口服", note: "在国家目录 ZC02 中，但天津未标 C" },
  { name: "芪珍胶囊", type: "口服", note: "在国家目录 ZC02 中，但天津未标 C" },
  { name: "养血饮口服液", type: "口服", note: "在国家目录 ZC02 中，但天津未标 C" },
  { name: "养正合剂", type: "口服", note: "在国家目录 ZC02 中，但天津未标 C" },
  { name: "养正消积胶囊", type: "口服", note: "在国家目录 ZC02 中，但天津未标 C" },
  { name: "小金丸（片、胶囊）", type: "口服", note: "外科散结剂（ZB02），未标 C" }
];

const state = {
  query: "",
  filter: "all"
};

const searchInput = document.getElementById("drug-search");
const clearBtn = document.getElementById("search-clear");
const filterContainer = document.getElementById("filter-pills");
const resultCountEl = document.getElementById("result-count");
const catalogRoot = document.getElementById("catalog-root");
const excludedAlert = document.getElementById("excluded-alert");
const emptyState = document.getElementById("empty-state");
const resetBtn = document.getElementById("reset-filters");
const copyBtn = document.getElementById("copy-list-btn");
const printBtn = document.getElementById("print-btn");
const toastEl = document.getElementById("toast");

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function highlight(text, query) {
  if (!query) return escapeHtml(text);
  const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${safeQuery})`, "gi");
  return escapeHtml(text).replace(regex, "<mark>$1</mark>");
}

function matchesFilter(item, filter) {
  switch (filter) {
    case "a":
      return item.tier === "甲";
    case "b-reg":
      return item.tier === "乙" && !item.isNegotiated;
    case "neg":
      return item.isNegotiated;
    case "limited":
      return Boolean(item.limit);
    case "bci":
      return item.mark === "BCI";
    default:
      return true;
  }
}

function matchesQuery(item, q) {
  if (!q) return true;
  const hay = `${item.name} ${item.category} ${item.limit} ${item.tip} ${item.mark} ${item.tier}类`.toLowerCase();
  return hay.includes(q.toLowerCase());
}

function renderExcludedMatches(q) {
  if (!q || q.length < 2) {
    excludedAlert.classList.remove("visible");
    excludedAlert.innerHTML = "";
    return;
  }
  const lower = q.toLowerCase();
  const hits = EXCLUDED_TUMOR_TCM.filter(
    (d) => d.name.toLowerCase().includes(lower) || d.note.toLowerCase().includes(lower)
  );
  if (hits.length === 0) {
    excludedAlert.classList.remove("visible");
    excludedAlert.innerHTML = "";
    return;
  }
  const listHtml = hits
    .map(
      (d) =>
        `<li><strong>${highlight(d.name, q)}</strong>（${escapeHtml(d.type)}）：${escapeHtml(d.note)}</li>`
    )
    .join("");
  excludedAlert.innerHTML = `
    <div class="excluded-alert-title">注意：以下匹配到的医保肿瘤中成药未纳入天津肿瘤门特（未标 C 标识）</div>
    <ul>${listHtml}</ul>
  `;
  excludedAlert.classList.add("visible");
}

function renderCatalog() {
  const q = state.query.trim();
  renderExcludedMatches(q);

  // Merge zc01-regular and zc01-negotiated under one section card
  const sections = [
    {
      id: "zc01",
      title: "一、肿瘤用药 · 抗肿瘤药（ZC01）",
      desc: "国家医保目录抗肿瘤中成药中，天津赋予 C 标识的品种",
      subgroups: [DRUG_GROUPS[0], DRUG_GROUPS[1]]
    },
    {
      id: "zc02",
      title: "二、肿瘤用药 · 肿瘤辅助用药（ZC02）",
      desc: "用于扶正固本、升白及配合放化疗减毒增效的肿瘤辅助中成药",
      subgroups: [DRUG_GROUPS[2]]
    },
    {
      id: "za-zb",
      title: "三、内科扶正剂与外科散结剂（ZA09 / ZB02）",
      desc: "虽归属内科扶正剂或外科散结剂，但在天津明确赋予 C / BCI 肿瘤门特标识",
      subgroups: [DRUG_GROUPS[3]]
    }
  ];

  let totalMatched = 0;
  let html = "";

  for (const sec of sections) {
    const filteredSubs = sec.subgroups
      .map((sg) => ({
        ...sg,
        filtered: sg.items.filter((it) => matchesFilter(it, state.filter) && matchesQuery(it, q))
      }))
      .filter((sg) => sg.filtered.length > 0);

    const secCount = filteredSubs.reduce((acc, sg) => acc + sg.filtered.length, 0);
    if (secCount === 0) continue;
    totalMatched += secCount;

    let subHtml = "";
    for (const sg of filteredSubs) {
      if (sg.subTitle) {
        subHtml += `<div class="sub-heading">${escapeHtml(sg.subTitle)}</div>`;
      }
      subHtml += `<ul class="drug-list">`;
      for (const item of sg.filtered) {
        const tierBadge =
          item.tier === "甲"
            ? `<span class="badge badge-a">甲类</span>`
            : `<span class="badge badge-b">乙类</span>`;
        const negBadge = item.isNegotiated
          ? `<span class="badge badge-neg">协议期内谈判</span>`
          : "";
        const markBadge =
          item.mark === "BCI"
            ? `<span class="badge badge-bci" title="同时覆盖肾移植(B)、肿瘤(C)、肝移植(I)门特">标识 BCI</span>`
            : `<span class="badge badge-mark" title="肿瘤门特标识 C">标识 C</span>`;

        const noteMain = item.limit
          ? `<div class="note-limit">${highlight(item.limit, q)}</div>`
          : `<div class="note-empty">国家目录无特殊适应症限定</div>`;
        const tipHtml = item.tip ? `<div class="note-tip">${highlight(item.tip, q)}</div>` : "";

        subHtml += `
          <li class="drug-item">
            <div class="drug-num">${String(item.index).padStart(2, "0")}</div>
            <div class="drug-main">
              <div class="drug-name">${highlight(item.name, q)}</div>
              <div class="drug-subcat">${highlight(item.category, q)}</div>
            </div>
            <div class="drug-badges">
              ${tierBadge}
              ${negBadge}
              ${markBadge}
            </div>
            <div class="drug-notes">
              ${noteMain}
              ${tipHtml}
            </div>
          </li>
        `;
      }
      subHtml += `</ul>`;
    }

    html += `
      <section class="group-section" aria-labelledby="heading-${sec.id}">
        <div class="group-header">
          <div class="group-title-wrap">
            <h2 id="heading-${sec.id}">${escapeHtml(sec.title)}</h2>
            <p class="group-desc">${escapeHtml(sec.desc)}</p>
          </div>
          <span class="group-count">${secCount} 种</span>
        </div>
        ${subHtml}
      </section>
    `;
  }

  catalogRoot.innerHTML = html;
  resultCountEl.textContent = `显示 ${totalMatched} / 29 种`;
  emptyState.classList.toggle("visible", totalMatched === 0);
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function buildPlainTextList() {
  const lines = [
    "【天津市现行医保政策·肿瘤门特（C标识）中成药目录（共29种）】",
    "依据：津医保局发〔2025〕17号、津医保局发〔2025〕96号（衔接2025/2026版国家医保目录）",
    ""
  ];
  const groupHeaders = {
    "zc01-regular": "一、抗肿瘤药（ZC01）· 常规目录（15种）",
    "zc01-negotiated": "一、抗肿瘤药（ZC01）· 协议期内谈判药品（2种）",
    zc02: "二、肿瘤辅助用药（ZC02）（7种）",
    "za-zb": "三、内科扶正剂与外科散结剂（ZA09/ZB02）（5种）"
  };
  for (const g of DRUG_GROUPS) {
    lines.push(groupHeaders[g.id]);
    for (const item of g.items) {
      const tag = `${item.tier}类${item.isNegotiated ? "/谈判" : ""} · 标识${item.mark}`;
      const limit = item.limit ? ` ｜ 备注：${item.limit}` : "";
      lines.push(`${item.index}. ${item.name}（${tag}）${limit}`);
    }
    lines.push("");
  }
  lines.push("提示：除康莱特注射液外，其余抗肿瘤/肿瘤辅助中成药注射液均未标C；实际结算请以“津医保”APP及定点医院医保系统为准。");
  return lines.join("\n");
}

searchInput.addEventListener("input", (e) => {
  state.query = e.target.value;
  clearBtn.classList.toggle("visible", state.query.length > 0);
  renderCatalog();
});

clearBtn.addEventListener("click", () => {
  state.query = "";
  searchInput.value = "";
  clearBtn.classList.remove("visible");
  searchInput.focus();
  renderCatalog();
});

filterContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  state.filter = btn.dataset.filter;
  filterContainer.querySelectorAll(".pill").forEach((p) => {
    p.classList.toggle("active", p === btn);
    p.setAttribute("aria-pressed", p === btn ? "true" : "false");
  });
  renderCatalog();
});

resetBtn.addEventListener("click", () => {
  state.query = "";
  state.filter = "all";
  searchInput.value = "";
  clearBtn.classList.remove("visible");
  filterContainer.querySelectorAll(".pill").forEach((p) => {
    const isAll = p.dataset.filter === "all";
    p.classList.toggle("active", isAll);
    p.setAttribute("aria-pressed", isAll ? "true" : "false");
  });
  renderCatalog();
});

copyBtn.addEventListener("click", async () => {
  const text = buildPlainTextList();
  try {
    await navigator.clipboard.writeText(text);
    showToast("已复制全部 29 种中成药清单");
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast("已复制全部 29 种中成药清单");
  }
});

printBtn.addEventListener("click", () => {
  window.print();
});

// Populate excluded tags in details block
const injRoot = document.getElementById("excluded-injections");
const oralRoot = document.getElementById("excluded-orals");
EXCLUDED_TUMOR_TCM.forEach((d) => {
  const chip = document.createElement("span");
  chip.className = "tag-chip";
  chip.textContent = d.name;
  chip.title = d.note;
  if (d.type.includes("注射")) {
    injRoot.appendChild(chip);
  } else {
    oralRoot.appendChild(chip);
  }
});

renderCatalog();
