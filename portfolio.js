const projects = [
  {
    name: "KhaiRC", category: "android iot", tags: ["Kotlin", "ESP32-S3", "C++"], keywords: "Smart Home Ecosystem Jetpack Compose Material 3 WOL IR",
    summary: ["Điều khiển quạt, máy lạnh và ổ cắm từ một ứng dụng Android.", "Control fans, air conditioners and power outlets from one Android app."],
    detail: [
      "KhaiRC dùng hồng ngoại trên điện thoại hoặc qua hub ESP32-S3 để điều khiển thiết bị trong nhà. Ứng dụng cũng có thể gửi lệnh đánh thức máy tính qua mạng nội bộ và điều khiển ổ cắm qua Tuya Cloud. Với thiết bị hồng ngoại một chiều, ứng dụng chỉ ước tính trạng thái sau khi gửi lệnh.",
      "KhaiRC controls home appliances over infrared, either from a phone or through an ESP32-S3 hub. It also sends Wake-on-LAN packets to a PC and controls outlets through Tuya Cloud. For one-way infrared devices, the app can only estimate the device state after a command."
    ],
    links: [["KhaiRC", "Android"], ["KhaiRC-ESP32-Hub", "ESP32 Hub"]]
  },
  {
    name: "Real-Time Translator", category: "ai desktop", tags: ["Python", "Ollama", "Whisper"],
    summary: ["Dịch âm thanh trên máy tính thành phụ đề tiếng Việt theo thời gian thực.", "Turn PC audio into live Vietnamese subtitles."],
    detail: [
      "Ứng dụng thu âm thanh đang phát trên Windows, nhận dạng lời nói và hiển thị bản dịch ngay trên màn hình. Bạn có thể dùng Ollama để dịch trên máy hoặc kết nối với Gemini. Chế độ thuyết minh đọc bản dịch tiếng Việt cùng với âm thanh gốc.",
      "The app captures Windows audio, transcribes speech and displays a translation over the current window. It can translate locally with Ollama or connect to Gemini. An optional voice-over reads the Vietnamese translation alongside the original audio."
    ],
    links: [["Real-Time-Translator"]]
  },
  {
    name: "KWallet", category: "web", keywords: "full-stack", tags: ["Vue 3", "NestJS", "SQLite"],
    summary: ["Theo dõi thu chi theo từng ví và xem báo cáo tài chính cá nhân.", "Track income and spending across wallets and review personal finance reports."],
    detail: [
      "KWallet giúp bạn ghi lại giao dịch, phân loại khoản thu chi và xem báo cáo để biết tiền đã được dùng vào việc gì. Phần giao diện viết bằng Vue 3 và TypeScript. Máy chủ dùng NestJS và Prisma để lưu dữ liệu trong SQLite.",
      "KWallet lets you record transactions, organize income and expenses by category, and see where your money went. The interface uses Vue 3 and TypeScript. A NestJS backend stores the data in SQLite through Prisma."
    ],
    links: [["qlct_fe", "Frontend"], ["qlct_be", "Backend"]]
  },
  {
    name: "Hi75C Pro RGB", category: "desktop iot", keywords: "Hi75C Pro Artemis Native RGB", tags: ["C#", ".NET", "USB HID"],
    summary: ["Điều chỉnh đèn RGB của từng phím trên bàn phím LEOBOG Hi75C Pro.", "Customize the RGB lighting of each key on a LEOBOG Hi75C Pro keyboard."],
    detail: [
      "Plugin kết nối trực tiếp bàn phím với Artemis RGB qua cáp USB. Bạn có thể chọn màu riêng cho từng phím, tạo hiệu ứng chuyển màu hoặc để đèn lan ra từ phím vừa nhấn. Plugin tự kết nối lại khi cắm lại cáp. Hiện dự án chỉ hỗ trợ kết nối có dây.",
      "The plugin connects the keyboard to Artemis RGB over USB. You can set colors by key, apply gradients or trigger ripples as you type. The plugin reconnects when the cable is plugged back in. It currently supports wired connections only."
    ],
    links: [["Hi75CProArtemisNativeRGB"]]
  },
  {
    name: "SRT AI Translator", category: "ai automation", tags: ["Python", "Gemini API", "Pydantic"],
    summary: ["Dịch phụ đề SRT với bảng thuật ngữ riêng cho từng bộ phim.", "Translate SRT subtitles using a glossary for each film."],
    detail: [
      "Công cụ dùng Gemini để dịch các tệp phụ đề. Mỗi phim có bảng thuật ngữ, quy tắc chỉnh sửa và bộ nhớ đệm riêng để giữ cách dịch tên nhân vật nhất quán. Khi quá trình dịch bị gián đoạn, bạn có thể chạy lại để tiếp tục từ phần đã lưu.",
      "This tool uses Gemini to translate subtitle files. Each film keeps its own glossary, overrides and cache so character names stay consistent. If a translation is interrupted, you can run it again to resume from the last checkpoint."
    ],
    links: [["srt-ai-translator"]]
  },
  {
    name: "KhaiUSAGE", category: "desktop", tags: [".NET", "WPF", "Windows 11"],
    summary: ["Xem hạn mức Claude Code ngay trên thanh tác vụ Windows 11.", "See Claude Code usage limits directly on the Windows 11 taskbar."],
    detail: [
      "KhaiUSAGE hiển thị mức sử dụng Claude Code theo hai khoảng thời gian, 5 giờ và một tuần. Thành phần thu thập dữ liệu lấy số liệu từ Claude Code trên máy, còn ứng dụng WPF đưa thông tin lên thanh tác vụ và khay hệ thống.",
      "KhaiUSAGE displays Claude Code usage for both the five-hour and weekly windows. A local collector receives usage data from Claude Code, and a WPF app shows the figures on the Windows taskbar and in the system tray."
    ],
    links: [["Kusage"]]
  },
  {
    name: "KhaiRC ESP32 Hub", category: "iot web", tags: ["C++", "ESP32-S3", "PlatformIO"],
    summary: ["Bộ điều khiển hồng ngoại qua Wi-Fi cho các thiết bị trong nhà.", "A Wi-Fi hub for infrared control of home appliances."],
    detail: [
      "Hub ESP32-S3 nhận lệnh qua mạng rồi phát tín hiệu hồng ngoại đến thiết bị. Bạn có thể điều khiển qua ứng dụng KhaiRC, giao diện web HTTPS hoặc REST API. Hub hỗ trợ tích hợp thiết bị trong mạng nội bộ và cập nhật firmware qua mạng (OTA).",
      "The ESP32-S3 hub receives network commands and sends infrared signals to home appliances. You can use KhaiRC, the HTTPS web interface or its REST API. The hub supports local device integrations and over-the-air firmware updates."
    ],
    links: [["KhaiRC-ESP32-Hub", "Firmware"], ["KhaiRC", "Android"]]
  },
  {
    name: "SPX Label Studio", category: "web automation", tags: ["JavaScript", "SVG", "Web Bluetooth"],
    summary: ["Tạo và in nhãn vận đơn SPX 50 × 30 mm ngay trên trình duyệt.", "Create and print 50 × 30 mm SPX shipping labels in your browser."],
    detail: [
      "Công cụ tạo mã vạch CODE128 từ mã vận đơn và dàn trang cho khổ nhãn 50 × 30 mm. Bạn có thể xuất tệp PNG, in từ trình duyệt hoặc gửi nhãn đến máy in Bluetooth tương thích.",
      "SPX Label Studio generates CODE128 barcodes from tracking numbers and formats them for 50 × 30 mm labels. Export a PNG, print from a browser or send the label to a compatible Bluetooth printer."
    ],
    app: "https://spx.khaiit96.cv/"
  },
  {
    name: "KTimer", category: "web", tags: ["HTML", "JavaScript", "Canvas API"],
    summary: ["Giữ đồng hồ nổi trên màn hình khi chuyển sang cửa sổ khác.", "Keep a clock visible while you switch between windows."],
    detail: [
      "KTimer sử dụng thời gian từ Time.is. Chế độ Picture-in-Picture đưa đồng hồ ra một cửa sổ nhỏ để bạn theo dõi thời gian mà vẫn làm việc trên ứng dụng khác.",
      "KTimer uses Time.is as its time source. Picture-in-Picture mode puts the clock in a floating window so you can keep track of time while working in another app."
    ],
    links: [["KTimer"]]
  },
  {
    name: "QLNS", category: "web", tags: ["PHP", "Bootstrap"],
    summary: ["Ứng dụng quản lý nhân sự trên nền web, viết bằng PHP.", "A web-based human resource management application built with PHP."],
    detail: [
      "QLNS là một trong những dự án web đầu tiên của mình về quản lý nhân sự. Mình dùng PHP cho phần xử lý và Bootstrap để xây dựng giao diện trên trình duyệt.",
      "QLNS is an early project of mine in human resource management. It uses PHP for server-side logic and Bootstrap for the browser interface."
    ],
    links: [["QLNS"]]
  },
  {
    name: "HRM Workspace Rules", category: "ai automation", tags: ["Markdown", "AGENTS.md", "Roo Code"],
    summary: ["Tập hợp hướng dẫn và quy trình dùng AI khi phát triển phần mềm HRM.", "Reusable instructions and workflows for AI-assisted HRM development."],
    detail: [
      "Kho tài liệu tập hợp quy tắc làm việc cho trợ lý AI, hướng dẫn trong AGENTS.md và các quy trình có thể dùng lại khi thực hiện nhiều tác vụ lập trình trong cùng dự án.",
      "This repository collects project documentation, AGENTS.md instructions, agent rules and reusable skills for software development tasks in an HRM workspace."
    ],
    links: [["hrm-workflow"]]
  }
];

const one = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const grid = one(".grid");
const dialog = one("dialog");
const menu = one("#menu");
const navigation = one("nav");
const strings = [...all("[data-en]")].map(element => [element, element.textContent]);
const labels = [...all("[data-label]")].map(element => [element, element.getAttribute("aria-label")]);
let language = "vi";
let filter = "all";
const translate = pair => pair[language === "vi" ? 0 : 1];

function tags(project) {
  return project.tags.map(tag => '<span>' + tag + '</span>').join("");
}

const projectSearch = one("#project-search");
const normalize = value => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
const categoryLabels = new Map([...all(".filters button")].map(button => [button.dataset.filter, button.textContent]));
const searchableProjects = projects.map(project => normalize([
  project.name, project.category, project.keywords, ...project.tags, ...project.summary,
  ...project.category.split(" ").map(category => categoryLabels.get(category)),
  ...project.detail, ...(project.links || []).flat()
].join(" ")));

function renderProjects() {
  const query = normalize(projectSearch.value.trim()).replace(/\s+/g, " ");
  grid.innerHTML = projects.map((project, index) => {
    const categories = project.category.split(" ");
    if (filter !== "all" && !categories.includes(filter)) return "";
    if (query === "ai" ? !categories.includes("ai") : !searchableProjects[index].includes(query)) return "";
    const action = translate(["Chi tiết dự án", "Project details"]);
    return `<article class="card">
      <div class="art art-${index}"></div>
      <div class="card-body">
        <h3><button type="button" data-index="${index}" aria-haspopup="dialog" aria-label="${action} · ${project.name}">${project.name}<span class="plus" aria-hidden="true"></span></button></h3>
        <p>${translate(project.summary)}</p>
        <div class="tags">${tags(project)}</div>
      </div>
    </article>`;
  }).join("");
  const count = grid.childElementCount;
  one("#project-count").textContent = String(count);
  one("#project-count").setAttribute("aria-label", count + translate([" dự án",count === 1 ? " project" : " projects"]));
  one("#project-empty").hidden = count !== 0;
}
projectSearch.addEventListener("input", renderProjects);

function changeLanguage(code) {
  language = code;
  document.documentElement.lang = code;
  document.title = translate(["KhaiIT | Dự án cá nhân", "KhaiIT | Personal projects"]);
  for (const [el, original] of strings) el.textContent = translate([original, el.dataset.en]);
  for (const [el, original] of labels) el.setAttribute("aria-label", translate([original, el.dataset.label]));
  all(".languages button").forEach(button => button.setAttribute("aria-pressed", button.lang === code));
  projectSearch.placeholder = translate(["Tìm dự án", "Find projects"]);
  one("#repo-search").placeholder = translate(["Tìm kho mã, ngôn ngữ…", "Search repositories or languages…"]);
  renderProjects();
  syncTheme();
  renderRepositories();
}

all(".languages button").forEach(button => button.addEventListener("click", () => {
  changeLanguage(button.lang);
  try { localStorage.setItem("khaiit-locale", language); } catch {}
}));
try { if (localStorage.getItem("khaiit-locale") === "en") language = "en"; } catch {}


all(".filters button").forEach(button => button.addEventListener("click", () => {
  filter = button.dataset.filter;
  all(".filters button").forEach(option => option.setAttribute("aria-pressed", option === button));
  renderProjects();
}));

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-index]");
  if (!button) return;
  const index = button.dataset.index;
  const project = projects[index];
  one(".detail .art").className = "art art-" + index;
  one("#detail-title").textContent = project.name;
  one(".detail .tags").innerHTML = tags(project);
  one(".detail p").textContent = translate(project.detail);
  one(".detail .actions").innerHTML = project.app
    ? `<a class="btn primary" href="${project.app}" target="_blank" rel="noopener noreferrer">${translate(["Mở ứng dụng", "Open application"])}</a>`
    : project.links.map(([repo, title]) =>
    `<a class="btn secondary" href="https://github.com/khaivn1996/${repo}" target="_blank" rel="noopener noreferrer">
      <svg aria-hidden="true"><use href="#git"/></svg>${title || translate(["Xem trên GitHub", "View on GitHub"])}
    </a>`).join("");
  dialog.showModal();
  dialog.scrollTop = 0;
});
one(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

function showMenu(open) {
  menu.setAttribute("aria-expanded", open);
  navigation.classList.toggle("opened", open);
}
menu.addEventListener("click", () => showMenu(!navigation.classList.contains("opened")));
document.addEventListener("click", event => { if (!menu.contains(event.target)) showMenu(false); });
document.addEventListener("focusin", event => {
  if (event.target !== menu && !navigation.contains(event.target)) showMenu(false);
});
document.addEventListener("keydown", event => {
  if (!navigation.classList.contains("opened")) return;
  if (event.key === "Escape") {
    showMenu(false);
    menu.focus();
  } else if (event.key === "Tab" && !event.shiftKey && event.target === menu) {
    event.preventDefault();
    anchors[0].focus();
  } else if (event.key === "Tab" && event.shiftKey && event.target === anchors[0]) {
    event.preventDefault();
    menu.focus();
  }
});
const anchors = [...all("nav a")];
const sections = anchors.map(anchor => one(anchor.hash));
let active = -1;
function updateNavigation() {
  const headerHeight = one("header").offsetHeight;
  const last = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const linked = anchors.findIndex(anchor => anchor.hash === location.hash);
  const endSection = linked > 0 && sections[linked].getBoundingClientRect().top >= headerHeight - 2
    ? linked : sections.length - 1;
  const current = last ? endSection : sections.reduce((previous, section, i) =>
    section.getBoundingClientRect().top <= headerHeight + 50 ? i : previous, 0);
  if (current === active) return;
  active = current;
  anchors.forEach((link, i) => {
    if (i === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateNavigation, {passive:true});
window.addEventListener("resize", updateNavigation);
window.addEventListener("hashchange", updateNavigation);
new ResizeObserver(updateNavigation).observe(document.body);
updateNavigation();

function syncTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  const action = dark ? ["Chuyển sang giao diện sáng", "Switch to light theme"]
    : ["Chuyển sang giao diện tối", "Switch to dark theme"];
  one("#theme").setAttribute("aria-label", translate(action));
  one("#theme").title = translate(action);
  one('meta[name="theme-color"]').content = dark ? "#090b16" : "#f6f9fe";
}

one("#theme").addEventListener("click", () => {
  preferredTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = preferredTheme;
  try { localStorage.setItem("khai-theme", preferredTheme); } catch {}
  syncTheme();
});
systemTheme.addEventListener("change", () => {
  if (preferredTheme) return;
  document.documentElement.dataset.theme = systemTheme.matches ? "dark" : "light";
  syncTheme();
});

const owner = "khaivn1996";
const repoList = one("#repo-list");
const repoStatus = one("#repo-status");
const moreRepos = one("#more-repos");
const repoSearch = one("#repo-search");
const repoType = one("#repo-type");
const refresh = one("#refresh");
let repositories = null;
let loading = false;
let loadError = false;
let expanded = false;

function renderRepositories() {
  const notice = loading ? translate(["Đang tải dữ liệu GitHub…", "Loading GitHub data…"])
    : loadError ? translate(["Chưa tải được dữ liệu. Hãy thử làm mới hoặc xem trên GitHub.", "Could not load data. Try refreshing or view on GitHub."]) : "";
  if (!repositories) {
    repoStatus.textContent = notice;
    return;
  }
  const type = repoType.value;
  const q = normalize(repoSearch.value.trim());
  const matches = repositories.filter(r =>
    (type === "all" || r.fork === (type === "fork")) &&
    normalize([r.name, r.description, r.language].join(" ")).includes(q)
  );
  const count = matches.length;
  const summary = count
    ? count + "/" + repositories.length + translate([" kho công khai", " public repositories"])
    : translate(["Không có kho mã phù hợp.", "No matching repositories."]);
  repoStatus.textContent = [notice, summary].filter(Boolean).join(" · ");
  const fragment = document.createDocumentFragment();
  for (const r of matches.slice(0, expanded ? count : 6)) {
    const item = document.createElement("article");
    const link = document.createElement("a");
    link.href = "https://github.com/" + owner + "/" + encodeURIComponent(r.name);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = r.name;
    item.append(link);
    if (r.description) {
      const description = document.createElement("p");
      description.textContent = r.description;
      item.append(description);
    }
    const meta = document.createElement("small");
    meta.textContent = [r.language, r.fork && "Fork", r.archived && translate(["Đã lưu trữ","Archived"]), "★ " + (r.stargazers_count || 0)].filter(Boolean).join(" · ");
    item.append(meta);
    fragment.append(item);
  }
  repoList.replaceChildren(fragment);
  moreRepos.hidden = count <= 6;
  moreRepos.setAttribute("aria-expanded", String(expanded));
  moreRepos.textContent = expanded ? translate(["Thu gọn", "Show less"])
    : translate(["Xem thêm " + (count - 6) + " kho", "Show " + (count - 6) + " more repositories"]);
}

async function loadRepositories() {
  if (loading) return;
  loading = true;
  loadError = false;
  refresh.disabled = true;
  renderRepositories();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const found = new Map();
    for (let page = 1; page <= 20; page++) {
      const url = 'https://api.github.com/users/' + owner + '/repos?type=owner&sort=updated&direction=desc&per_page=100&page=' + page;
      const response = await fetch(url, {headers:{Accept:"application/vnd.github+json"},signal:controller.signal});
      if (!response.ok) throw new Error("GitHub " + response.status);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid GitHub response");
      for (const r of data) {
        if (r?.private === false && r.owner?.login?.toLowerCase() === owner &&
            typeof r.name === "string" && typeof r.fork === "boolean") found.set(r.name,r);
      }
      if (data.length < 100) break;
      if (page === 20) throw new Error("Pagination limit");
    }
    repositories = [...found.values()];
  } catch {
    loadError = true;
  } finally {
    clearTimeout(timeout);
    loading = false;
    refresh.disabled = false;
    renderRepositories();
  }
}
repoSearch.addEventListener("input", () => { expanded = false; renderRepositories(); });
repoType.addEventListener("change", () => { expanded = false; renderRepositories(); });
refresh.addEventListener("click", loadRepositories);
moreRepos.addEventListener("click", () => {
  expanded = !expanded;
  renderRepositories();
  if (!expanded) one("#repositories").scrollIntoView();
});
one("#year").textContent = new Date().getFullYear();
changeLanguage(language);

// The first repository render can move the sections below it. Respect manual navigation while it loads.
const initialLayout = new AbortController();
const watch = {passive:true, signal:initialLayout.signal};
let pendingHash = location.hash;
const rootStyle = document.documentElement.style;
if (pendingHash === "#about" || pendingHash === "#contact") {
  rootStyle.scrollBehavior = "auto";
  rootStyle.overflowAnchor = "none";
}
function restoreScrolling() {
  rootStyle.removeProperty("scroll-behavior");
  rootStyle.removeProperty("overflow-anchor");
}
window.addEventListener("hashchange", () => { pendingHash = location.hash; }, watch);
for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) {
  window.addEventListener(type, () => {
    pendingHash = "";
    restoreScrolling();
  }, watch);
}
const pageLoaded = new Promise(resolve => window.addEventListener("load", resolve, {once:true}));
Promise.all([loadRepositories(), pageLoaded]).then(async () => {
  await document.fonts.ready;
  await new Promise(requestAnimationFrame);
  initialLayout.abort();
  if (pendingHash === "#about" || pendingHash === "#contact") {
    one(pendingHash).scrollIntoView({behavior:"instant"});
    updateNavigation();
  }
  restoreScrolling();
});
