const projects = [
  {
    name: "KhaiRC", featured: true, category: "android iot", tags: ["Kotlin", "ESP32-S3", "C++"], keywords: "Smart Home Ecosystem Jetpack Compose Material 3 WOL IR",
    summary: ["Điều khiển quạt, máy lạnh và ổ cắm từ một ứng dụng Android.", "Control fans, air conditioners and power outlets from one Android app."],
    problem: [
      "Quạt, máy lạnh và ổ cắm dùng các bộ điều khiển khác nhau. Mình muốn gom chúng vào một ứng dụng.",
      "I wanted one Android app to control the fans, air conditioners and power outlets at home."
    ],
    detail: [
      "Ứng dụng viết bằng Kotlin gửi lệnh hồng ngoại từ điện thoại hoặc qua hub ESP32-S3. KhaiRC cũng hỗ trợ Tuya Cloud và đánh thức máy tính qua mạng nội bộ.",
      "The Kotlin app sends infrared commands directly or through an ESP32-S3 hub. It also supports Tuya Cloud and Wake-on-LAN."
    ],
    result: [
      "Trên LAN và 4G, KhaiRC bật tắt ổ cắm MiLife 10A và đọc lại đúng trạng thái. Với hồng ngoại một chiều, ứng dụng chỉ ước tính trạng thái.",
      "On both LAN and 4G, KhaiRC switched a MiLife 10A outlet on and off and confirmed its state. For one-way infrared devices, it can only estimate the state."
    ],
    evidence: {url: "https://github.com/khaivn1996/KhaiRC/blob/bb52041a07e77aa4a2f34f7b90145c1674ea9f20/docs/HUB_HTTPS_ANDROID_STAGE1.md", label: ["Biên bản thử nghiệm", "Test report"]},
    links: [["KhaiRC", "Android"], ["KhaiRC-ESP32-Hub", "ESP32 Hub"]]
  },
  {
    name: "Real-Time Translator", featured: true, category: "ai desktop", tags: ["Python", "Ollama", "Whisper"],
    summary: ["Dịch âm thanh trên máy tính thành phụ đề tiếng Việt theo thời gian thực.", "Turn PC audio into live Vietnamese subtitles."],
    problem: [
      "Video và cuộc họp trực tuyến không phải lúc nào cũng có phụ đề tiếng Việt.",
      "Videos and online meetings don’t always come with Vietnamese subtitles."
    ],
    detail: [
      "Đây là bản fork từ dự án của HaiHoang-AI. Ứng dụng thu âm thanh Windows qua WASAPI, nhận dạng lời nói bằng Whisper rồi dịch bằng Ollama trên máy hoặc qua API Gemini.",
      "The app is a fork of HaiHoang-AI’s project. It captures Windows audio via WASAPI, transcribes speech with Whisper and translates locally with Ollama or via the Gemini API."
    ],
    result: [
      "Người xem có thể đọc phụ đề trực tiếp, bật thuyết minh tiếng Việt và xuất bản dịch ở ba định dạng để xem lại.",
      "Viewers can read live subtitles, turn on Vietnamese voice-over and export the translation in three formats for later use."
    ],
    links: [["Real-Time-Translator"]]
  },
  {
    name: "KWallet", featured: true, category: "web", keywords: "full-stack", tags: ["Vue 3", "NestJS", "SQLite"],
    summary: ["Theo dõi thu chi theo từng ví và xem báo cáo tài chính cá nhân.", "Track income and spending across wallets and review personal finance reports."],
    problem: [
      "Khi dùng nhiều ví, mình muốn biết mỗi tháng còn dư bao nhiêu và chi nhiều nhất cho việc gì.",
      "With several wallets, I wanted to see how much I had left each month and where most of my money went."
    ],
    detail: [
      "Máy chủ NestJS dùng Prisma để đọc giao dịch từ SQLite, tính tổng theo tháng và xếp hạng chi tiêu theo nhóm. Vue 3 và TypeScript hiển thị báo cáo.",
      "Vue 3 and TypeScript display the report. A NestJS API reads transactions from SQLite via Prisma, totals income and expenses by month and ranks spending categories."
    ],
    result: [
      "Với 4 giao dịch mẫu, hàm lập báo cáo tính đúng 3 triệu đồng thu, 1 triệu đồng chi và 2 triệu đồng còn dư. Ăn uống đứng đầu với 750.000 đồng.",
      "With four sample transactions, the report function returned ₫3 million in income, ₫1 million in expenses and ₫2 million left. Food ranked first at ₫750,000."
    ],
    evidence: {url: "https://github.com/khaivn1996/qlct_be/blob/46e7e0436f3e17f9e87acbe30ea6d94a2d0d805b/src/report/report.service.ts", label: ["Mã lập báo cáo", "Report code"]},
    links: [["qlct_fe", "Frontend"], ["qlct_be", "Backend"]]
  },
  {
    name: "Hi75C Pro RGB", category: "desktop iot", keywords: "Hi75C Pro Artemis Native RGB", tags: ["C#", ".NET", "USB HID"],
    summary: ["Điều chỉnh đèn RGB của từng phím trên bàn phím LEOBOG Hi75C Pro.", "Customize the RGB lighting of each key on a LEOBOG Hi75C Pro keyboard."],
    problem: [
      "Để đèn sáng theo từng phím vừa nhấn, Artemis cần biết vị trí mỗi LED và liên tục gửi màu cho bàn phím.",
      "To light up individual keys as you type, Artemis needs a map of the LEDs and a continuous stream of color updates."
    ],
    detail: [
      "Plugin C# ánh xạ 80 LED sang bố cục phím của Artemis RGB, gửi màu qua USB HID và khôi phục hiệu ứng khi cắm lại cáp.",
      "The C# plugin maps 80 LEDs to keys in the Artemis RGB app, sends colors over USB HID and restores the effect when the cable is reconnected."
    ],
    result: [
      "Trên Windows, bàn phím duy trì khoảng 20 khung hình/giây qua USB có dây. Plugin chưa hỗ trợ Bluetooth và kết nối 2,4 GHz.",
      "Wired USB tests on Windows sustained about 20 frames per second with animated effects. Bluetooth and 2.4 GHz wireless are unsupported."
    ],
    evidence: {url: "https://github.com/khaivn1996/Hi75CProArtemisNativeRGB/blob/9d241a9b5911158620833c4452605398e73fe171/README.md#status", label: ["Kết quả thử nghiệm", "Test results"]},
    links: [["Hi75CProArtemisNativeRGB"]]
  },
  {
    name: "SRT AI Translator", category: "ai automation", tags: ["Python", "Gemini API", "Pydantic"],
    summary: ["Dịch phụ đề SRT với bảng thuật ngữ riêng cho từng bộ phim.", "Translate SRT subtitles using a glossary for each film."],
    problem: [
      "Tên nhân vật cần nhất quán suốt bộ phim. Nếu mất mạng, mình muốn tiếp tục từ đoạn đang dịch.",
      "Character names can drift between batches of subtitles, and a lost connection can interrupt a long translation."
    ],
    detail: [
      "Python gửi từng nhóm phụ đề cho Gemini. Mỗi phim có bảng thuật ngữ, quy tắc chỉnh sửa và bộ nhớ đệm riêng để tiếp tục từ phần đã lưu.",
      "Python batches subtitles for Gemini. Each film has its own glossary, overrides and cache so a run can resume from its last checkpoint."
    ],
    result: [
      "Khi đọc và ghi lại 100 mục SRT với bản dịch mẫu, công cụ giữ nguyên cả 100 số thứ tự và khoảng thời gian hiển thị.",
      "In an offline test with 100 sample translations, the SRT reader and writer preserved every cue number and its start and end times."
    ],
    evidence: {url: "https://github.com/khaivn1996/srt-ai-translator/blob/f4c6d023ff4e046c65c53c7ca21fb79441b324de/srt_core.py", label: ["Mã xử lý SRT", "SRT code"]},
    links: [["srt-ai-translator"]]
  },
  {
    name: "KhaiUSAGE", category: "desktop", tags: [".NET", "WPF", "Windows 11"],
    summary: ["Xem hạn mức Claude Code ngay trên thanh tác vụ Windows 11.", "See Claude Code usage limits directly on the Windows 11 taskbar."],
    problem: [
      "Khi đang lập trình, mình muốn xem hạn mức Claude Code mà không phải rời cửa sổ đang làm việc.",
      "I wanted to check my Claude Code limits without leaving the editor."
    ],
    detail: [
      "Trình thu thập cục bộ nhận dữ liệu từ Claude Code. Ứng dụng WPF hiển thị mức sử dụng theo khung 5 giờ và theo tuần trên thanh tác vụ Windows 11.",
      "A local collector receives usage data from Claude Code. The WPF app displays five-hour and weekly usage on the Windows 11 taskbar."
    ],
    result: [
      "Bản 1.0.0 vượt qua cả 673 bài kiểm thử tự động. Trên máy thật, số liệu trong khay hệ thống và trên thanh tác vụ cập nhật khi mở phiên Claude Code mới.",
      "Version 1.0.0 passed all 673 automated tests. On a Windows PC, the tray and taskbar readings updated after a new Claude Code session started."
    ],
    evidence: {url: "https://github.com/khaivn1996/Kusage/blob/7a4e52855f75774666532726ce949bd559cd2a53/docs/reports/PHASE4-REPORT.md", label: ["Báo cáo bản 1.0.0", "Version 1.0.0 report"]},
    links: [["Kusage"]]
  },
  {
    name: "KhaiRC ESP32 Hub", category: "iot web", tags: ["C++", "ESP32-S3", "PlatformIO"],
    summary: ["Bộ điều khiển hồng ngoại qua Wi-Fi cho các thiết bị trong nhà.", "A Wi-Fi hub for infrared control of home appliances."],
    problem: [
      "Làm sao bật máy lạnh Toshiba khi điện thoại không có bộ phát hồng ngoại?",
      "How can a phone without an infrared transmitter control a Toshiba air conditioner?"
    ],
    detail: [
      "Firmware C++ trên ESP32-S3 nhận lệnh qua Wi-Fi rồi phát hồng ngoại. Hub hỗ trợ ứng dụng Android, giao diện web, REST API và cập nhật firmware qua mạng (OTA).",
      "The ESP32-S3 receives commands over Wi-Fi from Android or a web interface. Its C++ firmware converts them to infrared signals. The hub also supports a REST API and over-the-air firmware updates."
    ],
    result: [
      "Với firmware 1.0.0, KhaiRC điều khiển được máy lạnh Toshiba qua HTTPS trên LAN. Khi thử qua 4G, ứng dụng kết nối được với hub và bật tắt được ổ cắm MiLife.",
      "With firmware 1.0.0, the app controlled a Toshiba unit over HTTPS on the LAN. The 4G test confirmed hub connectivity and control of a MiLife outlet."
    ],
    evidence: {url: "https://github.com/khaivn1996/KhaiRC/blob/bb52041a07e77aa4a2f34f7b90145c1674ea9f20/docs/HUB_HTTPS_ANDROID_STAGE1.md", label: ["Biên bản thử nghiệm", "Test report"]},
    links: [["KhaiRC-ESP32-Hub", "Firmware"], ["KhaiRC", "Android"]]
  },
  {
    name: "SPX Label Studio", category: "web automation", tags: ["JavaScript", "SVG", "Web Bluetooth"],
    summary: ["Tạo và in nhãn vận đơn SPX 50 × 30 mm ngay trên trình duyệt.", "Create and print 50 × 30 mm SPX shipping labels in your browser."],
    problem: [
      "Tem vận đơn chỉ rộng 50 mm. Nếu mã quá dài, các vạch có thể quá mảnh để máy in nhiệt tái hiện rõ.",
      "A shipping label is only 50 mm wide. A long tracking number can make the bars too narrow for a thermal printer."
    ],
    detail: [
      "JavaScript vẽ mã vạch CODE128 bằng SVG và căn theo điểm in ở 203 DPI. Bạn có thể lưu PNG, in từ trình duyệt hoặc gửi tem qua Web Bluetooth.",
      "JavaScript draws a CODE128 barcode in SVG and aligns the bars to whole printer dots at 203 DPI. Users can save a PNG, print in the browser or send the label via Web Bluetooth."
    ],
    result: [
      "Với mã mẫu 15 ký tự, bản xem trước trên tem 50 × 30 mm hiển thị mã vạch rộng 41,8 mm. Vạch hẹp nhất rộng 0,25 mm.",
      "For a 15-character sample, the 50 × 30 mm label preview showed a 41.8 mm barcode with a module width of 0.25 mm."
    ],
    app: "https://spx.khaiit96.cv/"
  },
  {
    name: "KTimer", category: "web", tags: ["HTML", "JavaScript", "Canvas API"],
    summary: ["Giữ đồng hồ nổi trên màn hình khi chuyển sang cửa sổ khác.", "Keep a clock visible while you switch between windows."],
    problem: [
      "Mình cần theo dõi giờ đến từng giây khi chuyển qua lại giữa nhiều cửa sổ.",
      "I wanted to keep an eye on the seconds while switching between windows."
    ],
    detail: [
      "JavaScript lấy giờ Vĩnh Long từ Time.is, kiểm tra định dạng 24 giờ rồi vẽ lên Canvas. Trình duyệt truyền hình ảnh này vào cửa sổ Picture-in-Picture.",
      "JavaScript reads the time in Vĩnh Long from Time.is, validates the 24-hour format and draws it on a canvas. The browser streams that canvas to a Picture-in-Picture window."
    ],
    result: [
      "Trên trình duyệt hỗ trợ Picture-in-Picture, đồng hồ nổi hiển thị giờ, phút và giây ngay cả khi người dùng chuyển sang ứng dụng khác.",
      "In browsers with Picture-in-Picture support, the floating clock shows hours, minutes and seconds even when another app is in front."
    ],
    links: [["KTimer"]]
  },
  {
    name: "QLNS", category: "web", tags: ["PHP", "Bootstrap"],
    summary: ["Ứng dụng quản lý nhân sự trên nền web, viết bằng PHP.", "A web-based human resource management application built with PHP."],
    problem: [
      "Khi chấm công, mình cần đối chiếu hồ sơ nhân viên với đơn vị và chức vụ trên cùng một hệ thống.",
      "Looking up a staff record or recording attendance gets harder when employee, department and job details are scattered."
    ],
    detail: [
      "Đây là một trong những dự án web đầu tiên của mình. PHP xử lý dữ liệu, Bootstrap hiển thị biểu mẫu và AJAX cập nhật danh sách nhân viên.",
      "I used PHP for data processing, Bootstrap for the forms and AJAX to update the employee list."
    ],
    result: [
      "Người dùng có thể quản lý hồ sơ theo đơn vị, ghi nhận ngày công và xuất danh mục bằng cấp ra Excel với hai cột mã và tên.",
      "Users can manage records by department, track attendance and export qualifications to Excel with a code and name for each entry."
    ],
    links: [["QLNS"]]
  },
  {
    name: "HRM Workspace Rules", category: "ai automation", tags: ["Markdown", "AGENTS.md", "Roo Code"],
    summary: ["Tập hợp hướng dẫn và quy trình dùng AI khi phát triển phần mềm HRM.", "Reusable instructions and workflows for AI-assisted HRM development."],
    problem: [
      "Mình muốn trợ lý AI áp dụng cùng quy tắc khi sửa giao diện và mã máy chủ của hệ thống nhân sự.",
      "I wanted my AI coding assistant to follow the same rules when switching between the HR system’s frontend and backend."
    ],
    detail: [
      "Một kho riêng lưu hướng dẫn trong AGENTS.md, cấu hình Roo Code và các quy trình kiểm thử, gỡ lỗi, rà soát mã.",
      "I keep AGENTS.md instructions, Roo Code settings and reusable workflows for testing, debugging and code review in a dedicated repository."
    ],
    result: [
      "Hai kho mã ứng dụng dùng chung một bộ hướng dẫn. Mỗi lần thay đổi quy trình, mình chỉ cần cập nhật ở một nơi và có thể xem lại lịch sử bằng Git.",
      "The two repositories share one set of instructions. I can update a workflow in one place and review its history in Git."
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
const searchTerms = value => normalize(value).split(/[\s_\-‐‑–—]+/).filter(Boolean);
const categoryLabels = new Map([...all(".filters button")].map(button => [button.dataset.filter, button.textContent]));
const searchableProjects = projects.map(project => ({
  keywords: normalize([project.name, project.category, project.keywords, ...project.tags,
    ...[project.name, ...project.tags].map(value => searchTerms(value).join("")),
    ...project.category.split(" ").map(category => categoryLabels.get(category)),
    ...(project.links || []).flat()].join(" ")),
  description: normalize([...project.summary, ...project.problem, ...project.detail, ...project.result].join(" "))
}));

function renderProjects() {
  const terms = searchTerms(projectSearch.value);
  grid.innerHTML = projects.map((project, index) => {
    const categories = project.category.split(" ");
    if (filter !== "all" && !categories.includes(filter)) return "";
    if (terms.includes("ai") && !categories.includes("ai")) return "";
    const {keywords, description} = searchableProjects[index];
    // Match technologies independently, but keep phrases in the descriptions together.
    const phrase = terms.filter(term => !keywords.includes(term)).join(" ");
    if (!description.includes(phrase)) return "";
    const action = translate(["Chi tiết dự án", "Project details"]);
    const badge = project.featured
      ? `<span class="featured" id="featured-${index}"><svg class="pixel" aria-hidden="true"><use href="#star"/></svg>${translate(["Nổi bật", "Featured"])}</span>`
      : "";
    return `<article class="card">
      <div class="art art-${index}">${badge}</div>
      <div class="card-body">
        <h3><button type="button" data-index="${index}" aria-haspopup="dialog" aria-label="${action} · ${project.name}"${project.featured ? ` aria-describedby="featured-${index}"` : ""}>${project.name}<span class="plus" aria-hidden="true"></span></button></h3>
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

const projectHashes = projects.map(project => "#project/" + project.name.toLowerCase().replace(/\s+/g, "-"));
const copyLink = one("#copy-link");
const linkField = one("#project-link");

function syncProject() {
  const index = projectHashes.indexOf(location.hash);
  if (index === -1) {
    if (dialog.open) dialog.close();
    if (location.hash.startsWith("#project/")) {
      history.replaceState(null, "", "#projects");
      one("#projects").scrollIntoView({behavior:"instant"});
    }
    return;
  }
  const project = projects[index];
  one(".detail .art").className = "art art-" + index;
  one("#detail-title").textContent = project.name;
  one(".detail .tags").innerHTML = tags(project);
  one("#detail-summary").textContent = translate(project.problem);
  one("#detail-method").textContent = translate(project.detail);
  one("#detail-result").textContent = translate(project.result);
  const evidence = one("#detail-evidence");
  evidence.hidden = !project.evidence;
  if (project.evidence) {
    evidence.href = project.evidence.url;
    evidence.textContent = translate(project.evidence.label);
  } else {
    evidence.removeAttribute("href");
    evidence.textContent = "";
  }
  one(".detail .actions").innerHTML = project.app
    ? `<a class="btn primary" href="${project.app}" target="_blank" rel="noopener noreferrer">${translate(["Mở ứng dụng", "Open application"])}</a>`
    : project.links.map(([repo, title]) =>
    `<a class="btn secondary" href="https://github.com/khaivn1996/${repo}" target="_blank" rel="noopener noreferrer">
      <svg aria-hidden="true"><use href="#git"/></svg>${title || translate(["Xem trên GitHub", "View on GitHub"])}
    </a>`).join("");
  linkField.hidden = true;
  linkField.value = new URL(projectHashes[index], one('link[rel="canonical"]').href).href;
  one("#copy-label").textContent = translate(["Sao chép liên kết", "Copy link"]);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-index]");
  if (!button) return;
  const hash = projectHashes[button.dataset.index];
  history.pushState({project:hash}, "", hash);
  syncProject();
});
window.addEventListener("hashchange", syncProject);
one(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => {
  const index = projectHashes.indexOf(location.hash);
  if (dialog.open || index === -1) return;
  const target = grid.querySelector('[data-index="' + index + '"]') || projectSearch;
  if (history.state?.project === location.hash) {
    // Restoring a fragment can reset focus after the native dialog has returned it.
    window.addEventListener("hashchange", () => {
      if (document.activeElement === document.body) target.focus();
    }, {once:true});
    history.back();
  } else {
    history.replaceState(null, "", "#projects");
    target.focus({preventScroll:true});
    one("#projects").scrollIntoView({behavior:"instant"});
    if (target.getBoundingClientRect().bottom > window.innerHeight) {
      target.scrollIntoView({block:"center", behavior:"instant"});
    }
  }
});
copyLink.addEventListener("click", async () => {
  const url = linkField.value;
  try {
    await navigator.clipboard.writeText(url);
    if (linkField.value !== url || !dialog.open) return;
    linkField.hidden = true;
    one("#copy-label").textContent = translate(["Đã sao chép", "Link copied"]);
  } catch {
    if (linkField.value !== url || !dialog.open) return;
    one("#copy-label").textContent = translate(["Sao chép thủ công", "Copy manually"]);
    linkField.hidden = false;
    linkField.focus();
    linkField.select();
  }
});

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
const repoNotes = new Map([
  ["ai-group-chat", ["So sánh và tổng hợp câu trả lời từ nhiều trợ lý AI.", "Compare and summarize replies from multiple AI assistants."]],
  ["khaivn1996", ["Hồ sơ GitHub và các dự án của KhaiIT.", "KhaiIT’s GitHub profile and projects."]],
  ["kalo", ["Giao diện chat thử nghiệm bằng Rust với dữ liệu mẫu.", "A Rust chat interface prototype with sample data."]],
  ["gemini-default-ai-phone", ["Mở Gemini bằng giọng nói hoặc phím trợ lý trên Android.", "Launch Gemini by voice or with the Android assistant button."]],
  ["noti-keeper", ["Duy trì kết nối FCM để giảm độ trễ thông báo trên Android.", "Keep FCM connected to reduce Android notification delays."]],
  ["uboot-ipq60xx-build", ["Mã nguồn và công cụ biên dịch U-Boot cho IPQ60xx.", "U-Boot source and build tools for IPQ60xx."]],
  ["LiBwrt-6.x", ["Firmware cho bộ định tuyến dựa trên OpenWrt.", "Router firmware based on OpenWrt."]],
  ["sbadmin", ["Giao diện quản trị SB Admin 2 của Start Bootstrap.", "The SB Admin 2 dashboard theme by Start Bootstrap."]],
  ["qlct_fe", ["Giao diện quản lý thu chi KWallet bằng Vue.", "KWallet’s expense tracking interface in Vue."]],
  ["qlct_be", ["API quản lý thu chi của KWallet bằng NestJS.", "KWallet’s expense tracking API built with NestJS."]]
]);
const featuredRepos = new Map();
for (const project of projects) {
  for (const [name] of project.links || []) {
    if (featuredRepos.has(name) && name !== project.links[0][0]) continue;
    featuredRepos.set(name, project);
  }
}
const fallbackRepos = [...featuredRepos.keys()].map(name => ({name, fork:name === "Real-Time-Translator"}));

function repoDescription(repo) {
  const note = repoNotes.get(repo.name);
  if (note) return translate(note);
  const project = featuredRepos.get(repo.name);
  return repo.description || (project ? translate(project.summary) : "");
}

let repositories = null;
let loading = false;
let loadError = false;
let expanded = false;

function renderRepositories() {
  const notice = loading ? translate(["Đang tải dữ liệu GitHub…", "Loading GitHub data…"])
    : loadError ? translate(["Chưa thể cập nhật từ GitHub", "Could not refresh from GitHub"]) : "";
  if (!repositories) {
    repoStatus.textContent = notice;
    return;
  }
  const type = repoType.value;
  const terms = searchTerms(repoSearch.value);
  const matches = repositories.filter(r => {
    if (type !== "all" && r.fork !== (type === "fork")) return false;
    const project = featuredRepos.get(r.name);
    const text = normalize([r.name, r.description, repoDescription(r), r.language, project?.name,
      ...(project?.tags || []), ...(repoNotes.get(r.name) || [])].join(" "));
    const isAI = project?.category.split(" ").includes("ai") || /\bai\b/.test(text.replace(/_/g, " "));
    return terms.every(term => term === "ai" ? isAI : text.includes(term));
  });
  const count = matches.length;
  const summary = count
    ? count + "/" + repositories.length + translate([" kho công khai", " public repositories"])
    : translate(["Không có kho mã phù hợp.", "No matching repositories."]);
  const source = repositories === fallbackRepos
    ? translate(["Danh sách dự phòng từ các dự án", "Backup list from portfolio projects"])
    : loadError ? translate(["Dữ liệu từ lần tải thành công gần nhất", "Last successful results"]) : "";
  repoStatus.textContent = [notice, source, summary].filter(Boolean).join(" · ");
  const dateFormat = new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en-GB", {day:"2-digit",month:"2-digit",year:"numeric"});
  const fragment = document.createDocumentFragment();
  for (const r of matches.slice(0, expanded ? count : 6)) {
    const item = document.createElement("article");
    const link = document.createElement("a");
    link.href = "https://github.com/" + owner + "/" + encodeURIComponent(r.name);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = r.name;
    item.append(link);
    const summaryText = repoDescription(r);
    if (summaryText) {
      const description = document.createElement("p");
      description.textContent = summaryText;
      item.append(description);
    }
    const meta = document.createElement("small");
    const date = Date.parse(r.pushed_at || r.updated_at);
    const updated = Number.isFinite(date) && translate(["Cập nhật ", "Updated "]) + dateFormat.format(date);
    meta.textContent = [r.language, r.fork && "Fork", r.archived && translate(["Đã lưu trữ","Archived"]),
      r.stargazers_count > 0 && "★ " + r.stargazers_count, updated].filter(Boolean).join(" · ");
    if (meta.textContent) item.append(meta);
    fragment.append(item);
  }
  repoList.replaceChildren(fragment);
  moreRepos.hidden = count <= 6;
  moreRepos.setAttribute("aria-expanded", String(expanded));
  moreRepos.textContent = moreRepos.hidden ? "" : expanded ? translate(["Thu gọn", "Show less"])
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
    if (!repositories) repositories = fallbackRepos;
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
syncProject();

// The first repository render can move the sections below it. Respect manual navigation while it loads.
const initialLayout = new AbortController();
const watch = {passive:true, signal:initialLayout.signal};
let pendingHash = location.hash;
const rootStyle = document.documentElement.style;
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
