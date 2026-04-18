// ─── DATA ────────────────────────────────────────────────────────────────────

const days = [
    {
        name: "Mon", type: "Chest & Triceps", tags: ["workout"],
        workout: [
            "Bench press — 4 × 8–10",
            "Incline dumbbell press — 3 × 10–12",
            "Cable fly — 3 × 12–15",
            "Tricep pushdown — 3 × 12",
            "Overhead tricep extension — 3 × 10",
        ],
        meals: [
            "Oats with banana + honey",
            "Protein shake (mid-morning)",
            "Grilled chicken + brown rice + veggies",
            "Banana + rice cake (pre-workout)",
            "Salmon + sweet potato + salad",
        ],
        kcal: 2200,
    },
    {
        name: "Tue", type: "Back & Biceps", tags: ["workout"],
        workout: [
            "Deadlift — 4 × 6–8",
            "Pull-ups — 4 × max",
            "Seated cable row — 3 × 10–12",
            "Barbell curl — 3 × 10",
            "Hammer curl — 3 × 12",
        ],
        meals: [
            "Oats + scrambled eggs",
            "Protein shake (mid-morning)",
            "Ground turkey + pasta",
            "Rice cake + peanut butter (pre-workout)",
            "Lean beef stir-fry + veggies",
        ],
        kcal: 2200,
    },
    {
        name: "Wed", type: "legs & shoulders", tags: ["workout"],
        workout: [
            "Squats — 4 × 8–10",
            "Overhead press — 4 × 8–10",
            "Lateral raises — 3 × 12–15",
            "Leg extensions — 3 × 12",
            "Calf raises — 4 × 15",
        ],
        meals: [
            "Oats + mixed fruit",
            "Protein shake (mid-morning)",
            "Chicken breast + quinoa + broccoli",
            "Rice cake + peanut butter (pre-workout)",
            "Lean beef stir-fry + veggies",
        ],
        kcal: 1900,
    },
    {
        name: "Thu", type: "Chest & Triceps", tags: ["workout"],
        workout: [
            "Bench press — 4 × 8–10",
            "Incline dumbbell press — 3 × 10–12",
            "Cable fly — 3 × 12–15",
            "Tricep pushdown — 3 × 12",
            "Overhead tricep extension — 3 × 10",
        ],
        meals: [
            "Oats with banana + honey",
            "Protein shake (mid-morning)",
            "Grilled chicken + brown rice + veggies",
            "Banana + rice cake (pre-workout)",
            "Salmon + sweet potato + salad",
        ],
        kcal: 2200,
    },
    {
        name: "Fri", type: "Back & Biceps", tags: ["workout"],
        workout: [
            "Deadlift — 4 × 6–8",
            "Pull-ups — 4 × max",
            "Seated cable row — 3 × 10–12",
            "Barbell curl — 3 × 10",
            "Hammer curl — 3 × 12",
        ],
        meals: [
            "Oats + scrambled eggs",
            "Protein shake (mid-morning)",
            "Ground turkey + pasta",
            "Rice cake + peanut butter (pre-workout)",
            "Lean beef stir-fry + veggies",
        ],
        kcal: 2200,
    },
    {

        name: "Sat", type: "legs & shoulders", tags: ["workout"],
        workout: [
            "Squats — 4 × 8–10",
            "Overhead press — 4 × 8–10",
            "Lateral raises — 3 × 12–15",
            "Leg extensions — 3 × 12",
            "Calf raises — 4 × 15",
        ],
        meals: [
            "Oats + mixed fruit",
            "Protein shake (mid-morning)",
            "Chicken breast + quinoa + broccoli",
            "Rice cake + peanut butter (pre-workout)",
            "Lean beef stir-fry + veggies",
        ],
        kcal: 1900,
    },
    {
        name: "Sun", type: "Full Rest", tags: ["rest"],
        workout: ["30-min leisure walk", "Light full-body stretching"],
        meals: [
            "Pancakes + scrambled eggs",
            "Greek yogurt + berries",
            "Chicken sandwich + salad",
            "Fruit bowl (snack)",
            "Baked fish + steamed veggies",
        ],
        kcal: 1900,
    },
];

const workoutPlan = [
    {
        label: "Monday · Chest & Triceps",
        rows: [
            { title: "Bench press", sub: "Flat barbell", right: "4 × 8–10" },
            { title: "Incline dumbbell press", sub: "30° incline", right: "3 × 10–12" },
            { title: "Cable fly", sub: "Mid-chest", right: "3 × 12–15" },
            { title: "Tricep pushdown", sub: "Rope attachment", right: "3 × 12" },
            { title: "Overhead tricep extension", sub: "Dumbbell", right: "3 × 10" },
        ],
    },
    {
        label: "Tuesday · Back & Biceps",
        rows: [
            { title: "Deadlift", sub: "Conventional", right: "4 × 6–8" },
            { title: "Pull-ups", sub: "Bodyweight or assisted", right: "4 × max" },
            { title: "Seated cable row", sub: "Close grip", right: "3 × 10–12" },
            { title: "Barbell curl", sub: "Standing", right: "3 × 10" },
            { title: "Hammer curl", sub: "Alternating", right: "3 × 12" },
        ],
    },
    {
        label: "Thursday · Legs",
        rows: [
            { title: "Back squat", sub: "Barbell", right: "4 × 8" },
            { title: "Romanian deadlift", sub: "For hamstrings", right: "3 × 10" },
            { title: "Leg press", sub: "Machine", right: "3 × 12" },
            { title: "Leg curl", sub: "Machine", right: "3 × 12" },
            { title: "Calf raises", sub: "Standing machine", right: "4 × 15" },
        ],
    },
    {
        label: "Friday · Shoulders",
        rows: [
            { title: "Overhead press", sub: "Barbell seated", right: "4 × 8–10" },
            { title: "Lateral raises", sub: "Dumbbell", right: "4 × 15" },
            { title: "Face pulls", sub: "Cable, rear delt", right: "3 × 15" },
            { title: "Arnold press", sub: "Dumbbell", right: "3 × 10" },
            { title: "Shrugs", sub: "Barbell or dumbbell", right: "3 × 12" },
        ],
    },
    {
        label: "Saturday · Cardio & Core",
        rows: [
            { title: "Treadmill run", sub: "Moderate pace", right: "30 min" },
            { title: "Plank", sub: "3 sets", right: "60 sec each" },
            { title: "Bicycle crunches", sub: "Controlled reps", right: "3 × 20" },
            { title: "Hanging leg raises", sub: "From pull-up bar", right: "3 × 12" },
            { title: "Mountain climbers", sub: "Explosive pace", right: "3 × 30 sec" },
        ],
    },
];

const dietPlan = [
    {
        label: "Breakfast · ~500 kcal",
        rows: [
            { title: "Oats with banana", sub: "80g oats + 1 banana + 1 tbsp honey", right: "~350 kcal" },
            { title: "Greek yogurt", sub: "150g, full fat", right: "~150 kcal" },
        ],
    },
    {
        label: "Mid-morning snack · ~240 kcal",
        rows: [
            { title: "Protein shake", sub: "1 scoop whey + water", right: "~120 kcal" },
            { title: "Mixed nuts", sub: "Small handful (20g)", right: "~120 kcal" },
        ],
    },
    {
        label: "Lunch · ~650 kcal",
        rows: [
            { title: "Grilled chicken breast", sub: "200g, marinated", right: "~330 kcal" },
            { title: "Brown rice", sub: "150g cooked", right: "~195 kcal" },
            { title: "Stir-fried vegetables", sub: "Broccoli, peppers, zucchini", right: "~80 kcal" },
        ],
    },
    {
        label: "Pre-workout · ~200 kcal",
        rows: [
            { title: "Banana", sub: "1 medium, quick carbs", right: "~90 kcal" },
            { title: "Rice cake with peanut butter", sub: "2 cakes + 1 tbsp PB", right: "~150 kcal" },
        ],
    },
    {
        label: "Dinner · ~600 kcal",
        rows: [
            { title: "Salmon fillet", sub: "180g, baked or grilled", right: "~360 kcal" },
            { title: "Sweet potato", sub: "200g baked", right: "~180 kcal" },
            { title: "Garden salad", sub: "Greens, olive oil dressing", right: "~80 kcal" },
        ],
    },
];

// ─── STATE ────────────────────────────────────────────────────────────────────

let selectedDay = 0;
let checklistDay = 0;           // which day is active in checklist
let checklistState = {};        // { "dayIndex-type-itemIndex": true/false }

let calYear = new Date().getFullYear();
let calMonth = new Date().getMonth();  // 0-indexed
let calMarks = {};              // { "YYYY-MM-DD": "done" | "missed" }

// ─── HELPERS ─────────────────────────────────────────────────────────────────

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
const DAY_TYPES = ["rest", "workout", "workout", "rest", "workout", "workout", "cardio"]; // Sun-Sat

function dayTypeFromDate(date) {
    // 0=Sun,1=Mon...6=Sat
    const map = { 0: "rest", 1: "workout", 2: "workout", 3: "rest", 4: "workout", 5: "workout", 6: "cardio" };
    return map[date.getDay()];
}

function checkKey(dayIdx, type, itemIdx) {
    return `${dayIdx}-${type}-${itemIdx}`;
}

function calKey(y, m, d) {
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

// ─── OVERVIEW ────────────────────────────────────────────────────────────────

function renderGrid() {
    document.getElementById("dayGrid").innerHTML = days.map((d, i) => `
    <div class="day-card ${i === selectedDay ? "selected" : ""}" onclick="selectDay(${i})">
      <div class="day-label">${d.name}</div>
      <div class="day-type">${d.type}</div>
      ${d.tags.map(t => `<span class="tag ${t}">${t}</span>`).join("")}
      <div class="day-kcal">${d.kcal} kcal</div>
    </div>`).join("");
}

function renderDetail() {
    const d = days[selectedDay];
    document.getElementById("dayDetail").innerHTML = `
    <div class="detail-panel">
      <div class="detail-title">${d.name} — ${d.type}</div>
      <div class="detail-grid">
        <div class="detail-section">
          <div class="section-label">Workout</div>
          <ul class="plan-list">${d.workout.map(w => `<li>${w}</li>`).join("")}</ul>
        </div>
        <div class="detail-section">
          <div class="section-label">Meals</div>
          <ul class="plan-list">${d.meals.map(m => `<li>${m}</li>`).join("")}</ul>
        </div>
        <div class="detail-section">
          <div class="section-label">Daily target</div>
          <div class="macro-kcal">${d.kcal} kcal</div>
          <div class="macro-row"><span>Protein</span><span class="macro-val green">160g</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:75%"></div></div>
          <div class="macro-row"><span>Carbs</span><span class="macro-val amber">220g</span></div>
          <div class="progress-bar"><div class="progress-fill amber" style="width:60%"></div></div>
          <div class="macro-row"><span>Fat</span><span class="macro-val blue">65g</span></div>
          <div class="progress-bar"><div class="progress-fill blue" style="width:45%"></div></div>
        </div>
      </div>
    </div>`;
}

function selectDay(i) {
    selectedDay = i;
    renderGrid();
    renderDetail();
}

// ─── WORKOUT & DIET TABS ──────────────────────────────────────────────────────

function renderPlanRows(rows) {
    return rows.map(r => `
    <div class="plan-row">
      <div>
        <div class="plan-row-title">${r.title}</div>
        <div class="plan-row-sub">${r.sub}</div>
      </div>
      <div class="plan-row-right">${r.right}</div>
    </div>`).join("");
}

function renderPlanSection(s) {
    return `<div class="plan-section">
    <div class="plan-section-label">${s.label}</div>
    ${renderPlanRows(s.rows)}
  </div>`;
}

function renderWorkoutTab() {
    document.getElementById("workoutContent").innerHTML = workoutPlan.map(renderPlanSection).join("");
}

function renderDietTab() {
    document.getElementById("dietContent").innerHTML = dietPlan.map(renderPlanSection).join("");
}

// ─── DAILY CHECKLIST ─────────────────────────────────────────────────────────

function renderClDayTabs() {
    document.getElementById("clDayTabs").innerHTML = days.map((d, i) => `
    <button class="cl-day-btn ${i === checklistDay ? "active" : ""}"
            onclick="selectChecklistDay(${i})">${d.name}</button>`).join("");
}

function renderChecklistSection(containerId, items, type) {
    const container = document.getElementById(containerId);
    container.innerHTML = items.map((item, idx) => {
        const key = checkKey(checklistDay, type, idx);
        const done = !!checklistState[key];
        return `
      <div class="cl-item ${done ? "done" : ""}" id="cli-${key}" onclick="toggleCheck('${key}', '${containerId}')">
        <div class="cl-checkbox">
          <div class="cl-checkbox-tick"></div>
        </div>
        <span class="cl-text">${item}</span>
        <span class="cl-badge ${type}">${type}</span>
      </div>`;
    }).join("");
}

function renderChecklist() {
    const d = days[checklistDay];
    document.getElementById("checklistTitle").textContent = `${d.name} — ${d.type}`;
    renderClDayTabs();
    renderChecklistSection("workoutChecklist", d.workout, "workout");
    renderChecklistSection("mealChecklist", d.meals, "meal");
    updateChecklistProgress();
}

function toggleCheck(key, containerId) {
    checklistState[key] = !checklistState[key];
    const el = document.getElementById("cli-" + key);
    if (el) el.classList.toggle("done", checklistState[key]);
    updateChecklistProgress();
}

function updateChecklistProgress() {
    const d = days[checklistDay];
    const total = d.workout.length + d.meals.length;
    let done = 0;
    for (let i = 0; i < d.workout.length; i++) if (checklistState[checkKey(checklistDay, "workout", i)]) done++;
    for (let i = 0; i < d.meals.length; i++) if (checklistState[checkKey(checklistDay, "meal", i)]) done++;
    document.getElementById("checkDone").textContent = done;
    document.getElementById("checkTotal").textContent = total;
    document.getElementById("checkFill").style.width = total ? Math.round((done / total) * 100) + "%" : "0%";
}

function selectChecklistDay(i) {
    checklistDay = i;
    renderChecklist();
}

function resetChecklist() {
    const d = days[checklistDay];
    for (let i = 0; i < d.workout.length; i++) delete checklistState[checkKey(checklistDay, "workout", i)];
    for (let i = 0; i < d.meals.length; i++) delete checklistState[checkKey(checklistDay, "meal", i)];
    renderChecklist();
}

// ─── MONTHLY CALENDAR ─────────────────────────────────────────────────────────

function renderCalendar() {
    document.getElementById("calMonthTitle").textContent =
        `${MONTH_NAMES[calMonth]} ${calYear}`;

    const today = new Date();
    const firstDay = new Date(calYear, calMonth, 1).getDay(); // 0=Sun
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

    // day type repeating pattern Mon=workout,Tue=workout,Wed=rest,Thu=workout,Fri=workout,Sat=cardio,Sun=rest
    // map JS day (0=Sun) to our days array index (0=Mon)
    const typeByJSDay = { 0: "rest", 1: "workout", 2: "workout", 3: "rest", 4: "workout", 5: "workout", 6: "cardio" };

    let cells = "";

    // empty cells before first day
    for (let e = 0; e < firstDay; e++) {
        cells += `<div class="cal-cell empty"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(calYear, calMonth, day);
        const jsDay = date.getDay();
        const dtype = typeByJSDay[jsDay];
        const key = calKey(calYear, calMonth, day);
        const mark = calMarks[key];
        const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const isToday = date.toDateString() === today.toDateString();

        let classes = "cal-cell";
        if (isToday) classes += " today";
        if (isPast && !isToday) classes += " past";
        if (mark === "done") classes += " marked-done";
        if (mark === "missed") classes += " marked-missed";

        let statusHtml = "";
        if (mark === "done") statusHtml = `<div class="cal-status completed">✓</div>`;
        if (mark === "missed") statusHtml = `<div class="cal-status missed">✗</div>`;

        cells += `
      <div class="${classes}" onclick="toggleCalMark('${key}')">
        <div class="cal-cell-num">${day}</div>
        <div class="cal-cell-type">${dtype}</div>
        <span class="cal-dot ${dtype}"></span>
        ${statusHtml}
      </div>`;
    }

    document.getElementById("calGrid").innerHTML = cells;
    renderCalStats();
}

function toggleCalMark(key) {
    const current = calMarks[key];
    if (!current) calMarks[key] = "done";
    else if (current === "done") calMarks[key] = "missed";
    else delete calMarks[key];
    renderCalendar();
}

function changeMonth(dir) {
    calMonth += dir;
    if (calMonth > 11) { calMonth = 0; calYear++; }
    if (calMonth < 0) { calMonth = 11; calYear--; }
    renderCalendar();
}

function renderCalStats() {
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    let completed = 0, missed = 0, workoutDone = 0;
    const typeByJSDay = { 0: "rest", 1: "workout", 2: "workout", 3: "rest", 4: "workout", 5: "workout", 6: "cardio" };

    for (let day = 1; day <= daysInMonth; day++) {
        const key = calKey(calYear, calMonth, day);
        const mark = calMarks[key];
        const dtype = typeByJSDay[new Date(calYear, calMonth, day).getDay()];
        if (mark === "done") {
            completed++;
            if (dtype === "workout" || dtype === "cardio") workoutDone++;
        }
        if (mark === "missed") missed++;
    }

    const streak = calcStreak();

    document.getElementById("calStats").innerHTML = `
    <div class="cal-stat-card"><div class="cal-stat-num green">${completed}</div><div class="cal-stat-lbl">Days completed</div></div>
    <div class="cal-stat-card"><div class="cal-stat-num red">${missed}</div><div class="cal-stat-lbl">Days missed</div></div>
    <div class="cal-stat-card"><div class="cal-stat-num green">${workoutDone}</div><div class="cal-stat-lbl">Workouts done</div></div>
    <div class="cal-stat-card"><div class="cal-stat-num">${streak}</div><div class="cal-stat-lbl">Current streak 🔥</div></div>`;
}

function calcStreak() {
    const today = new Date();
    let streak = 0;
    for (let i = 0; i < 60; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const key = calKey(d.getFullYear(), d.getMonth(), d.getDate());
        if (calMarks[key] === "done") streak++;
        else if (i > 0) break;
    }
    return streak;
}

// ─── TAB SWITCHING ────────────────────────────────────────────────────────────

function switchTab(name, btn) {
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.getElementById(name).classList.add("active");
    btn.classList.add("active");
}

// ─── INIT ─────────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
    // Header date
    document.getElementById("headerDate").textContent =
        new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

    renderGrid();
    renderDetail();
    renderWorkoutTab();
    renderDietTab();
    renderChecklist();
    renderCalendar();

    // Default checklist day to today's weekday (Mon=0 in our array)
    const todayJS = new Date().getDay(); // 0=Sun
    checklistDay = todayJS === 0 ? 6 : todayJS - 1; // map to Mon=0
    renderChecklist();
});