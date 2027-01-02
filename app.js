const STORAGE_KEY = "pulseplantr-state-v1";
const createId = () =>
  globalThis.crypto?.randomUUID?.() || `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const clone = (value) => JSON.parse(JSON.stringify(value));
const dayOrder = [
  "Pazartesi",
  "Sali",
  "Carsamba",
  "Persembe",
  "Cuma",
  "Cumartesi",
  "Pazar",
];

const dayLabels = {
  Pazartesi: "Pazartesi",
  Sali: "Salı",
  Carsamba: "Çarşamba",
  Persembe: "Perşembe",
  Cuma: "Cuma",
  Cumartesi: "Cumartesi",
  Pazar: "Pazar",
};

const statusLabels = {
  brief: "Brief",
  production: "Prodüksiyon",
  editing: "Kurgu",
  scheduled: "Planlandı",
  done: "Tamamlandı",
};

const dailyRecommendations = {
  Pazartesi: {
    title: "Haftayı çözüm odaklı bir Reels ile açın",
    description:
      "İlk 2 saniyede acıyı gösterin, 20-30 saniyede net çözüm sunun, kaydetmeye uygun mini yapı kurun.",
    format: "Reels / 20-30 sn",
    signal: "Kaydetme + DM paylaşımı",
    creative: "“3 hata / 3 düzeltme” veya “bunu yapıyorsan dur” kurgusu",
    workflow: [
      "Sabah hook ve kapak onayını netleştir",
      "Öğlene kadar çekim dosyalarını topla",
      "Akşam CTA: kaydet ve ekibe gönder",
    ],
  },
  Sali: {
    title: "Uzmanlık gösteren carousel günü",
    description:
      "Slayt 1 doğrudan sonuç vaat etmeli; kalan slaytlar hızlı ve paylaşılabilir rehber gibi ilerlemeli.",
    format: "Carousel / 6-8 slayt",
    signal: "Kaydetme + profil ziyareti",
    creative: "“Hâlâ yapılan 5 hata” veya “ekrana screenshot al” kartı",
    workflow: [
      "Başlıkta sayı ve net sonuç kullan",
      "Son slaytta yorum tetikleyen soru ekle",
      "Story ile carousel'e trafik yönlendir",
    ],
  },
  Carsamba: {
    title: "Topluluk tepkisi alan yorum odaklı içerik",
    description:
      "Yorum üretmeye uygun ikili karşılaştırmalar veya deneyim isteyen formatlar haftanın ortasında iyi çalışır.",
    format: "Story Seti + Feed post",
    signal: "Yorum + cevap zinciri",
    creative: "Anket, before/after, topluluk görüşü isteme",
    workflow: [
      "Story'de anket aç",
      "Akşam feed post ile sonuçları bağla",
      "İlk 30 dakikada yorum cevapla",
    ],
  },
  Persembe: {
    title: "DM ile gönderilecek pratik kısa video",
    description:
      "İzleyen kişinin bir arkadaşına yollamak isteyeceği kadar net, hızlı ve gündelik dile yakın içerik üretin.",
    format: "Reels / 15-20 sn",
    signal: "DM gönderimi + izlenme süresi",
    creative: "“Bu videoyu ekibine yolla” veya “bunu gören editör arkadaşına gönder”",
    workflow: [
      "İlk sahnede problem cümlesi kullan",
      "Altyazıları büyük ve okunaklı tut",
      "CTA'yı doğrudan DM tetikleyici yaz",
    ],
  },
  Cuma: {
    title: "Hafta kapanışında daha kişisel, yüz gösteren içerik",
    description:
      "İnsan yüzü, ekip içi sahneler ve samimi çıkarımlar hafta sonu öncesi topluluk bağını güçlendirir.",
    format: "Reels veya konuşmalı selfie",
    signal: "Takip + ilişki güçlendirme",
    creative: "Haftanın öğrenimi, ekip arkası, mini itiraf formatı",
    workflow: [
      "Kurucudan veya ekipten biri yüz göstersin",
      "Hazır şablon yerine doğal konuşma tercih et",
      "Yorumlarda hafta sonu konusu aç",
    ],
  },
  Cumartesi: {
    title: "Daha hafif ama yüksek paylaşım potansiyelli içerik",
    description:
      "Mizah, relatable anlar veya hızlı hack içerikleri hafta sonu akışında daha iyi tutunabilir.",
    format: "Meme tarzı carousel veya kısa Reels",
    signal: "Paylaşım + tekrar izleme",
    creative: "Ajans/marka/creator içi tanıdık sahne",
    workflow: [
      "Trend sesi varsa orijinal dokunuş ekle",
      "Marka tonundan kopmadan mizah üret",
      "Story'de yeniden dolaşıma sok",
    ],
  },
  Pazar: {
    title: "Yeni haftayı besleyecek hazırlık ve insight günü",
    description:
      "Tam yayın baskısı yerine, gelecek hafta için fikir çıkaran soru, yorum derleme ve içerik notlama yapılmalı.",
    format: "Story soru kutusu + planlama",
    signal: "Araştırma + topluluk içgörüsü",
    creative: "Takipçiden soru toplama, haftaya ne görmek isterdi teması",
    workflow: [
      "Soru kutusundan içerik hammaddesi topla",
      "En iyi yorumları haftaya karta çevir",
      "Pazartesi hook listesini hazırla",
    ],
  },
};

const ideaBank = [
  {
    title: "Kaydetmelik Seri",
    signal: "Save",
    body: "Eğitici mini seriler, Türk kullanıcıların ekran görüntüsü veya kaydetme davranışına daha uygun çalışır.",
    bullets: [
      "Her bölüm tek cümle fayda söylesin",
      "Kapakta net problem kullan",
      "Son karede tekrar referans ver",
    ],
  },
  {
    title: "DM Tetikleyici",
    signal: "Share",
    body: "Arkadaşa gönderilecek kadar spesifik acı noktası veya ekip içi tanıdık anlar daha fazla paylaşım getirir.",
    bullets: [
      "“Bunu X arkadaşına gönder” CTA'sı",
      "Meslek içi mizah veya ekip senaryosu",
      "Kısa, net, içerden dil",
    ],
  },
  {
    title: "Yüz Gösteren Güven",
    signal: "Trust",
    body: "Türkiye pazarında uzman yüzü, samimi anlatım ve yorum cevapları güveni hızlandırır.",
    bullets: [
      "Kurucu veya ekipten gerçek kişi",
      "Doğal konuşma tonu",
      "Yorumlara video cevap planı",
    ],
  },
  {
    title: "Story Köprüsü",
    signal: "Retention",
    body: "Feed ve Reels içeriklerini Story ile desteklemek, ana içeriğin ömrünü uzatır.",
    bullets: [
      "Anket ile merak oluştur",
      "Yeni post'a sticker ile trafik ver",
      "Soru kutusunu içerik brief'ine çevir",
    ],
  },
  {
    title: "SEO Başlık Mantığı",
    signal: "Search",
    body: "Instagram içi keşif ve arama görünürlüğü için jargon yerine net sorgu cümlesi kullanın.",
    bullets: [
      "Başlıkta sonuç odaklı ifade",
      "İlk satırda ana problem",
      "Alt yazıda Türkçe aranabilir kelimeler",
    ],
  },
  {
    title: "Orijinalite Kuralı",
    signal: "Original",
    body: "Tekrar yüklenen, watermark'lı veya zayıf remiks içerikler yerine özgün yorum katılmış üretim daha sürdürülebilir.",
    bullets: [
      "Trendin aynısını değil yorumunu yap",
      "Kendi çekimini veya ekranını kullan",
      "Başka platform watermark'ından kaçın",
    ],
  },
];

const defaultState = {
  members: [
    { id: "m1", name: "Üye 1", role: "İçerik Stratejisti" },
    { id: "m2", name: "Üye 2", role: "Video Editörü" },
    { id: "m3", name: "Üye 3", role: "Topluluk Yöneticisi" },
  ],
  tasks: [
    {
      id: createId(),
      day: "Pazartesi",
      title: "Hook hatalarını düzelten kısa Reels",
      format: "Reels",
      owner: "Üye 1",
      status: "production",
      goal: "İlk 2 saniyede tutmak ve kaydetme almak",
      note: "A/B iki farklı açılış kaydı al. CTA: 'ekibine gönder'.",
    },
    {
      id: createId(),
      day: "Sali",
      title: "Markaların yaptığı 5 carousel hatası",
      format: "Carousel",
      owner: "Üye 2",
      status: "brief",
      goal: "Kaydetme ve profil ziyareti artırmak",
      note: "Kapak cümlesi daha sert olabilir. Son karede soru sor.",
    },
    {
      id: createId(),
      day: "Persembe",
      title: "Editöre gönderilecek 15 sn pratik video",
      format: "Reels",
      owner: "Üye 3",
      status: "scheduled",
      goal: "DM paylaşımı tetiklemek",
      note: "Büyük altyazı ve tek problem tek çözüm kurgusu.",
    },
    {
      id: createId(),
      day: "Cuma",
      title: "Haftanın öğrenimi: yüz gösteren samimi konuşma",
      format: "Reels",
      owner: "Üye 1",
      status: "editing",
      goal: "Topluluk güveni ve yorum",
      note: "Daha doğal çekim seç. Ofis arkası sahne ekle.",
    },
  ],
  dailyLists: {
    Pazartesi: {
      needs: ["Kapak metni", "Hook alternatifleri"],
      buys: ["Tripod adaptörü", "Yaka mikrofonu pili"],
    },
    Sali: {
      needs: ["Carousel kapak taslağı"],
      buys: ["Referans ekran kaydı için stok görsel"],
    },
    Carsamba: {
      needs: ["Anket soruları", "Yorum cevap planı"],
      buys: [],
    },
    Persembe: {
      needs: ["Büyük altyazı şablonu"],
      buys: ["Telefon standı"],
    },
    Cuma: {
      needs: ["Konuşma akışı"],
      buys: [],
    },
    Cumartesi: {
      needs: ["Trend ses listesi"],
      buys: [],
    },
    Pazar: {
      needs: ["Gelecek hafta için açılış fikirleri"],
      buys: ["Kahve", "Not kartları"],
    },
  },
};

let unreadablePlan = false;
let state = loadState();
let selectedDay = getTodayKey();

const plannerGrid = document.getElementById("plannerGrid");
const ownerFilter = document.getElementById("ownerFilter");
const statusFilter = document.getElementById("statusFilter");
const taskOwnerSelect = document.getElementById("taskOwnerSelect");
const taskDaySelect = document.getElementById("taskDaySelect");
const taskForm = document.getElementById("taskForm");
const memberStack = document.getElementById("memberStack");
const memberModal = document.getElementById("memberModal");
const memberForm = document.getElementById("memberForm");
const ideaGrid = document.getElementById("ideaGrid");
const taskCardTemplate = document.getElementById("taskCardTemplate");
const calendarStrip = document.getElementById("calendarStrip");
const todoList = document.getElementById("todoList");
const needList = document.getElementById("needList");
const buyList = document.getElementById("buyList");

init();

function init() {
  populateDaySelects();
  syncOwnerOptions();
  renderIdeaBank();
  bindEvents();
  render();
  registerServiceWorker();
}

// Validate every collection before replacing either the open plan or its saved copy.
function parsePlan(text) {
  const raw = JSON.parse(text);
  const record = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const present = (value) => typeof value === "string" && value.trim().length > 0;
  const requireValid = (valid) => {
    if (!valid) throw new Error("Invalid plan");
  };

  requireValid(record(raw) && Array.isArray(raw.members) && raw.members.length && Array.isArray(raw.tasks));
  const members = raw.members.map(({ id, name, role }) => {
    requireValid([id, name, role].every(present));
    return { id, name, role };
  });
  const owners = new Set(members.map((member) => member.name));
  const tasks = raw.tasks.map(({ id, day, title, format, owner, status, goal, note }) => {
    requireValid([id, title, format, owner, status].every(present));
    requireValid(dayOrder.includes(day) && Object.hasOwn(statusLabels, status) && owners.has(owner));
    requireValid(typeof goal === "string" && typeof note === "string");
    return { id, day, title, format, owner, status, goal, note };
  });
  for (const collection of [members, tasks]) {
    requireValid(new Set(collection.map((item) => item.id)).size === collection.length);
  }

  // Older plans may lack shopping lists. Do not mix demo entries into a real plan.
  const lists = raw.dailyLists === undefined ? {} : raw.dailyLists;
  requireValid(record(lists) && Object.keys(lists).every((day) => dayOrder.includes(day)));
  const dailyLists = {};
  for (const day of dayOrder) {
    const list = lists[day] === undefined ? {} : lists[day];
    requireValid(record(list));
    const { needs = [], buys = [] } = list;
    requireValid([needs, buys].every((items) => Array.isArray(items) && items.every(present)));
    dailyLists[day] = { needs, buys };
  }
  return { members, tasks, dailyLists };
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === null ? clone(defaultState) : parsePlan(saved);
  } catch {
    unreadablePlan = true;
    alert("Kayıtlı plan okunamadı. Örnek plan açıldı. Önceki kaydın üzerine yazmadan önce onayınız istenecek.");
    return clone(defaultState);
  }
}

function saveState(plan = state) {
  if (unreadablePlan && !confirm("Okunamayan eski kayıt değiştirilecek. Devam edilsin mi?")) return false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    unreadablePlan = false;
    return true;
  } catch {
    alert("Tarayıcıya kaydedilemedi. Mevcut planı JSON olarak dışa aktarın ve depolama alanını kontrol edin.");
    return false;
  }
}

function replacePlan(plan) {
  if (!saveState(plan)) return;
  state = plan;
  taskForm.reset();
  taskDaySelect.value = selectedDay;
  syncOwnerOptions();
  statusFilter.value = "all";
  render();
}

function bindEvents() {
  ownerFilter.addEventListener("change", renderPlanner);
  statusFilter.addEventListener("change", renderPlanner);

  document.querySelectorAll(".quick-add-button").forEach((button) => {
    button.addEventListener("click", () => openQuickAdd(button.dataset.listType));
  });

  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => setActiveView(button.dataset.view));
  });

  document.querySelectorAll("[data-scroll-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.scrollTarget;
      const targetView = document.querySelector(`.view#${targetId}`) ? targetId : "dashboard";
      setActiveView(targetView);
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(taskForm);
    const task = {
      id: createId(),
      title: formData.get("title").toString().trim(),
      day: formData.get("day").toString(),
      format: formData.get("format").toString(),
      owner: formData.get("owner").toString(),
      status: formData.get("status").toString(),
      goal: buildGoalText(formData.get("day").toString(), formData.get("format").toString()),
      note: formData.get("note").toString().trim() || "Not eklenmedi.",
    };

    if (!task.title) return alert("Görev başlığı girin.");
    state.tasks.unshift(task);
    saveState();
    ownerFilter.value = "all";
    statusFilter.value = "all";
    selectedDay = task.day;
    taskForm.reset();
    taskDaySelect.value = selectedDay;
    render();
    setActiveView("planner");
  });

  document.getElementById("openMemberModal").addEventListener("click", () => {
    if (typeof memberModal.showModal === "function") {
      memberModal.showModal();
      return;
    }
    memberModal.setAttribute("open", "open");
  });
  document.getElementById("closeMemberModal").addEventListener("click", closeMemberModal);

  memberForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(memberForm);
    const name = formData.get("name").toString().trim();
    const role = formData.get("role").toString().trim();
    if (!name || !role) return alert("Üye adı ve görevini girin.");
    if (name === "all" || state.members.some((member) => member.name === name)) {
      return alert("Görevleri ayırt edebilmek için farklı bir üye adı seçin.");
    }
    state.members.push({ id: createId(), name, role });
    saveState();
    syncOwnerOptions();
    render();
    closeMemberModal();
    memberForm.reset();
  });

  document.getElementById("exportButton").addEventListener("click", exportState);
  document.getElementById("importInput").addEventListener("change", importState);
  document.getElementById("resetButton").addEventListener("click", resetDemo);
}

function setActiveView(viewName) {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("is-active", view.id === viewName);
  });

  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === viewName);
  });
}

function populateDaySelects() {
  const options = dayOrder
    .map((day) => `<option value="${day}">${dayLabels[day]}</option>`)
    .join("");
  taskDaySelect.innerHTML = options;
  taskDaySelect.value = selectedDay;
}

function syncOwnerOptions() {
  const options = () => state.members.map(({ name, role }) => new Option(name + " · " + role, name));
  ownerFilter.replaceChildren(new Option("Tüm ekip", "all"), ...options());
  taskOwnerSelect.replaceChildren(...options());
}

function render() {
  renderMembers();
  renderDashboard();
  renderPlanner();
}

function renderMembers() {
  if (!memberStack) return;
  memberStack.innerHTML = "";
  state.members.forEach((member) => {
    const pill = document.createElement("span");
    pill.className = "member-pill";
    pill.textContent = `${member.name} · ${member.role}`;
    memberStack.appendChild(pill);
  });
}

function renderDashboard() {
  const dayData = dailyRecommendations[selectedDay];
  const dayTasks = getTasksByDay(selectedDay);
  const dayLists = getDayLists(selectedDay);
  const pendingTaskCount = dayTasks.filter((task) => task.status !== "done").length;
  const completedTaskCount = dayTasks.filter((task) => task.status === "done").length;

  document.getElementById("focusTitle").textContent = dayLabels[selectedDay];
  document.getElementById("focusDescription").textContent = dayData.description;
  document.getElementById("activeTaskCount").textContent = pendingTaskCount.toString();
  document.getElementById("needCount").textContent = dayLists.needs.length.toString();
  document.getElementById("shoppingCount").textContent = dayLists.buys.length.toString();
  document.getElementById("completedTaskCount").textContent = completedTaskCount.toString();
  document.getElementById("dailyAngleTitle").textContent = dayLabels[selectedDay];
  document.getElementById("dailyAngleText").textContent = dayData.workflow.join(" • ");

  renderCalendarStrip();
  renderStackList(todoList, dayTasks, "todo");
  renderStackList(needList, dayLists.needs, "need");
  renderStackList(buyList, dayLists.buys, "buy");
}

function renderPlanner() {
  const owner = ownerFilter.value || "all";
  const status = statusFilter.value || "all";
  const filteredTasks = state.tasks
    .filter((task) => (owner === "all" ? true : task.owner === owner))
    .filter((task) => (status === "all" ? true : task.status === status))
    .sort((a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day));

  plannerGrid.innerHTML = "";

  filteredTasks.forEach((task) => {
    const fragment = taskCardTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".task-card");
    fragment.querySelector(".task-card__day").textContent = dayLabels[task.day];
    fragment.querySelector(".task-card__title").textContent = task.title;
    fragment.querySelector(".status-pill").textContent = statusLabels[task.status];
    fragment.querySelector(".status-pill").dataset.status = task.status;
    fragment.querySelector(".format-pill").textContent = task.format;
    fragment.querySelector(".task-card__owner").textContent = task.owner;
    fragment.querySelector(".task-card__goal").textContent = task.goal;
    fragment.querySelector(".task-card__note").textContent = task.note;

    const statusSelect = fragment.querySelector(".task-status-select");
    statusSelect.value = task.status;
    statusSelect.addEventListener("change", (event) => {
      task.status = event.target.value;
      saveState();
      render();
    });

    fragment.querySelector(".task-note-button").addEventListener("click", () => {
      const nextNote = prompt("Görev notunu düzenle", task.note);
      if (nextNote === null) return;
      task.note = nextNote.trim() || "Not eklenmedi.";
      saveState();
      renderPlanner();
    });

    card.dataset.taskId = task.id;
    plannerGrid.appendChild(fragment);
  });

  if (!filteredTasks.length) {
    plannerGrid.innerHTML = `
      <article class="panel-card">
        <p class="eyebrow">Boş görünüm</p>
        <h2>Bu filtreyle eşleşen görev yok.</h2>
        <p class="task-card__note">Farklı kişi/durum seçebilir veya yeni görev oluşturabilirsiniz.</p>
      </article>
    `;
  }
}

function renderIdeaBank() {
  ideaGrid.innerHTML = "";
  ideaBank.forEach((idea) => {
    const card = document.createElement("article");
    card.className = "idea-card";
    card.innerHTML = `
      <div class="idea-card__top">
        <strong>${idea.title}</strong>
        <span class="format-pill">${idea.signal}</span>
      </div>
      <p>${idea.body}</p>
      <ul>${idea.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
    `;
    ideaGrid.appendChild(card);
  });
}

function renderCalendarStrip() {
  calendarStrip.innerHTML = "";

  dayOrder.forEach((day, index) => {
    const button = document.createElement("button");
    button.className = `calendar-day${day === selectedDay ? " is-active" : ""}`;
    button.type = "button";
    button.setAttribute("aria-pressed", String(day === selectedDay));
    button.innerHTML = `
      <span class="calendar-day__name">${dayLabels[day]}</span>
      <strong class="calendar-day__number">${String(index + 1).padStart(2, "0")}</strong>
      <span class="calendar-day__meta">${getTasksByDay(day).length} not</span>
    `;
    button.addEventListener("click", () => {
      selectedDay = day;
      taskDaySelect.value = day;
      renderDashboard();
      calendarStrip.children[index]?.focus({ preventScroll: true });
    });
    calendarStrip.appendChild(button);
  });
}

function renderStackList(container, items, type) {
  container.innerHTML = "";

  if (!items.length) {
    container.innerHTML = `<div class="stack-empty">Henüz bir kayıt yok.</div>`;
    return;
  }

  items.forEach((item, index) => {
    const task = type === "todo";
    const row = document.createElement("article");
    row.className = "stack-item";
    const description = document.createElement("div");
    description.className = "stack-item__text";
    description.textContent = task ? item.title : item;
    if (task) {
      const meta = document.createElement("span");
      meta.className = "stack-item__meta";
      meta.textContent = [item.format, item.owner, statusLabels[item.status]].join(" · ");
      description.appendChild(meta);
    }
    const remove = document.createElement("button");
    remove.className = "stack-item__remove";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", (task ? item.title : item) + " öğesini kaldır");
    remove.addEventListener("click", () => {
      if (task) removeTask(item.id);
      else removeListItem(type, index);
    });
    row.append(description, remove);
    container.appendChild(row);
  });
}

function getTasksByDay(day) {
  return state.tasks
    .filter((task) => task.day === day)
    .sort((a, b) => Number(a.status === "done") - Number(b.status === "done"));
}

function getDayLists(day) {
  state.dailyLists[day] ||= { needs: [], buys: [] };
  return state.dailyLists[day];
}

function openQuickAdd(type) {
  const labels = {
    todo: "görev",
    need: "ihtiyaç",
    buy: "alışveriş maddesi",
  };
  const value = prompt(`${dayLabels[selectedDay]} için ${labels[type]} ekle`);
  if (value === null) return;

  const text = value.trim();
  if (!text) return;

  if (type === "todo") {
    state.tasks.unshift({
      id: createId(),
      title: text,
      day: selectedDay,
      format: "Reels",
      owner: state.members[0]?.name || "Ekip",
      status: "brief",
      goal: buildGoalText(selectedDay, "Reels"),
      note: "Takvim ekranından eklendi.",
    });
  }

  if (type === "need") {
    getDayLists(selectedDay).needs.unshift(text);
  }

  if (type === "buy") {
    getDayLists(selectedDay).buys.unshift(text);
  }

  saveState();
  render();
}

function removeTask(taskId) {
  if (!confirm("Görev ve notları silinsin mi?")) return;
  state.tasks = state.tasks.filter((task) => task.id !== taskId);
  saveState();
  render();
}

function removeListItem(type, index) {
  const key = type === "need" ? "needs" : "buys";
  state.dailyLists[selectedDay][key].splice(index, 1);
  saveState();
  renderDashboard();
}

function buildGoalText(day, format) {
  const signal = dailyRecommendations[day]?.signal || "İçerik hedefi";
  return `${format} ile ${signal.toLowerCase()} odaklı bir yayın hedefleniyor.`;
}

function getTodayKey() {
  const todayIndex = new Date().getDay();
  const map = ["Pazar", "Pazartesi", "Sali", "Carsamba", "Persembe", "Cuma", "Cumartesi"];
  return map[todayIndex];
}

function exportState() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "pulseplantr-" + new Date().toISOString().slice(0, 10) + ".json";
  link.click();
  URL.revokeObjectURL(url);
}

async function importState(event) {
  const input = event.target;
  const [file] = input.files;
  if (!file) return;
  input.value = "";
  let plan;
  try {
    if (!file.size || file.size > 12 * 1024 * 1024) throw new Error("Invalid plan size");
    plan = parsePlan(await file.text());
  } catch {
    alert("Dosya okunamadı veya geçerli bir plan içermiyor. Mevcut planınız değişmedi.");
    return;
  }
  const summary = plan.members.length + " üye ve " + plan.tasks.length + " görev";
  if (confirm(summary + " içeren bu dosya, mevcut plan ve listelerin yerini alacak. Devam edilsin mi?")) {
    replacePlan(plan);
  }
}

function resetDemo() {
  if (confirm("Tüm görevler, ekip ve listeler örnek verilerle değiştirilsin mi? Bu işlem geri alınamaz.")) {
    replacePlan(clone(defaultState));
  }
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
}

function closeMemberModal() {
  if (typeof memberModal.close === "function") {
    memberModal.close();
    return;
  }
  memberModal.removeAttribute("open");
}
