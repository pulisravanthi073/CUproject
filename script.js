// SIGNUP FORM (Demo)
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Account Created Successfully! ✅ (Frontend Demo)");
    window.location.href = "signin.html";
  });
}


// SIGNIN FORM (Demo)
const signinForm = document.getElementById("signinForm");

if (signinForm) {
  signinForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Login Successful ✅ (Frontend Demo)");
    window.location.href = "dashboard.html";
  });
}



/* -------------------------
   TASK MANAGER
-------------------------- */
const taskInput = document.getElementById("taskInput");
const taskPriority = document.getElementById("taskPriority");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearTasksBtn = document.getElementById("clearTasksBtn");

function createTask(taskName, priority) {
  const taskItem = document.createElement("div");
  taskItem.className = "task-item";

  taskItem.innerHTML = `
    <div class="task-left">
      <input type="checkbox" class="check" />
      <div>
        <div class="task-title">${taskName}</div>
        <div class="task-meta">Priority: ${priority}</div>
      </div>
    </div>

    <span class="priority">${priority}</span>
    <button class="del-btn">🗑️</button>
  `;

  // Delete task
  taskItem.querySelector(".del-btn").addEventListener("click", () => {
    taskItem.remove();
  });

  // Mark completed
  taskItem.querySelector(".check").addEventListener("change", (e) => {
    if (e.target.checked) {
      taskItem.style.opacity = "0.6";
      taskItem.style.textDecoration = "line-through";
    } else {
      taskItem.style.opacity = "1";
      taskItem.style.textDecoration = "none";
    }
  });

  taskList.appendChild(taskItem);
}

if (addTaskBtn) {
  addTaskBtn.addEventListener("click", () => {
    const name = taskInput.value.trim();
    const pr = taskPriority.value;

    if (name === "") {
      alert("Please enter a task name!");
      return;
    }

    createTask(name, pr);
    taskInput.value = "";
  });
}

if (clearTasksBtn) {
  clearTasksBtn.addEventListener("click", () => {
    taskList.innerHTML = "";
  });
}


/* -------------------------
   TIMER
-------------------------- */
let timerInterval = null;
let totalSeconds = 0;

const timerText = document.getElementById("timerText");
const startTimer = document.getElementById("startTimer");
const pauseTimer = document.getElementById("pauseTimer");
const resetTimer = document.getElementById("resetTimer");

function formatTime(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, "0");
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function updateTimerUI() {
  if (timerText) timerText.innerText = formatTime(totalSeconds);
}

if (startTimer) {
  startTimer.addEventListener("click", () => {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
      totalSeconds++;
      updateTimerUI();
    }, 1000);
  });
}

if (pauseTimer) {
  pauseTimer.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
  });
}

if (resetTimer) {
  resetTimer.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    totalSeconds = 0;
    updateTimerUI();
  });
}


/* -------------------------
   AI SCORE + BADGE (Demo)
-------------------------- */
const aiScore = document.getElementById("aiScore");
const aiFill = document.getElementById("aiFill");
const aiskillLevel = document.getElementById("skillLevel");

const badgeIcon = document.getElementById("badgeIcon");
const badgeName = document.getElementById("badgeName");
const badgeDesc = document.getElementById("badgeDesc");

const updateScoreBtn = document.getElementById("updateScoreBtn");

function setScore(score) {
  if (!aiScore || !aiFill) return;

  aiScore.innerText = score;
  aiFill.style.width = score + "%";

  // Badge Logic (Demo)
  if (score < 40) {
    skillLevel.innerText = "Beginner 🥉";
    badgeIcon.innerText = "🥉";
    badgeName.innerText = "Beginner";
    badgeDesc.innerText = "Start small and improve daily!";
  } else if (score < 70) {
    skillLevel.innerText = "Improving Performer 🥈";
    badgeIcon.innerText = "🥈";
    badgeName.innerText = "Improving";
    badgeDesc.innerText = "Good progress! Keep it consistent.";
  } else if (score < 90) {
    skillLevel.innerText = "Consistent Performer 🥈";
    badgeIcon.innerText = "🥈";
    badgeName.innerText = "Consistent Performer";
    badgeDesc.innerText = "You are doing great! Stay consistent.";
  } else {
    skillLevel.innerText = "Time Master 🥇";
    badgeIcon.innerText = "🥇";
    badgeName.innerText = "Time Master";
    badgeDesc.innerText = "Excellent! You manage time like a pro!";
  }
}

// Default score on load
setTimeout(() => setScore(76), 400);

// Update Score button
if (updateScoreBtn) {
  updateScoreBtn.addEventListener("click", () => {
    const randomScore = Math.floor(Math.random() * 101);
    setScore(randomScore);
  });
}


/* -------------------------
   ADD TASK PAGE (Advanced Demo)
   - Saves tasks in localStorage
   - Can generate schedule based on free time
-------------------------- */
const taskForm = document.getElementById("taskForm");
const savedTaskList = document.getElementById("savedTaskList");

const freeStart = document.getElementById("freeStart");
const freeEnd = document.getElementById("freeEnd");
const makeScheduleBtn = document.getElementById("makeScheduleBtn");
const scheduleOutput = document.getElementById("scheduleOutput");

function getTasks() {
  return JSON.parse(localStorage.getItem("skilltrack_tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("skilltrack_tasks", JSON.stringify(tasks));
}

/* Convert time */
function timeToMinutes(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function minutesToTime(mins) {
  let h = Math.floor(mins / 60);
  let m = mins % 60;

  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12;
  if (h === 0) h = 12;

  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ampm}`;
}

/* Priority order */
function priorityValue(p) {
  if (p === "High") return 1;
  if (p === "Medium") return 2;
  return 3;
}

function renderSavedTasks() {
  if (!savedTaskList) return;

  savedTaskList.innerHTML = "";
  const tasks = getTasks();

  if (tasks.length === 0) {
    savedTaskList.innerHTML = `<p style="opacity:0.7;">No tasks saved yet.</p>`;
    return;
  }

  tasks.forEach((t, index) => {
    const div = document.createElement("div");
    div.className = "task-item";

    div.innerHTML = `
      <div class="task-left">
        <div class="dot ${t.priority === "High" ? "orange" : t.priority === "Medium" ? "blue" : "green"}"></div>
        <div>
          <div class="task-title">${t.title}</div>
          <div class="task-meta">
            📅 ${t.date} • 📌 ${t.category} • ⏱️ ${t.time} mins • ${t.status}
          </div>
        </div>
      </div>

      <span class="priority">${t.priority}</span>
      <button class="del-btn" data-id="${index}">🗑️</button>
    `;

    savedTaskList.appendChild(div);
  });

  /* Delete buttons */
  document.querySelectorAll("#savedTaskList .del-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      const tasks = getTasks();
      tasks.splice(id, 1);
      saveTasks(tasks);
      renderSavedTasks();
    });
  });
}

/* Save task */
if (taskForm) {
  taskForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const task = {
      title: document.getElementById("taskTitle").value.trim(),
      priority: document.getElementById("taskPr").value,
      desc: document.getElementById("taskDesc").value.trim(),
      date: document.getElementById("taskDate").value,
      time: Number(document.getElementById("taskTime").value),
      category: document.getElementById("taskCat").value,
      status: document.getElementById("taskStatus").value,
    };

    if (!task.title) {
      alert("Enter task title!");
      return;
    }

    const tasks = getTasks();
    tasks.push(task); // keep order of adding
    saveTasks(tasks);

    alert("Task Saved Successfully ✅ (Demo)");
    taskForm.reset();
    renderSavedTasks();
  });

  renderSavedTasks();
}

/* -------------------------
   MAKE SCHEDULE (PROPER)
-------------------------- */
if (makeScheduleBtn) {
  makeScheduleBtn.addEventListener("click", () => {

    if (!freeStart.value || !freeEnd.value) {
      scheduleOutput.innerHTML = `<p style="color:orange;">⚠️ Please enter free start and end time.</p>`;
      return;
    }

    const tasks = getTasks();
    if (tasks.length === 0) {
      scheduleOutput.innerHTML = `<p style="color:orange;">⚠️ Add tasks first before scheduling.</p>`;
      return;
    }

    let startMins = timeToMinutes(freeStart.value);
    let endMins = timeToMinutes(freeEnd.value);

    if (startMins >= endMins) {
      scheduleOutput.innerHTML = `<p style="color:red;">❌ End time must be greater than start time.</p>`;
      return;
    }

    scheduleOutput.innerHTML = "";

    // ✅ Break time between tasks (you can change it)
    const BREAK_MIN = 5;

    // ✅ Sort: Priority first, then smaller tasks first
    const sorted = [...tasks].sort((a, b) => {
      const p1 = priorityValue(a.priority);
      const p2 = priorityValue(b.priority);

      if (p1 !== p2) return p1 - p2;

      // if same priority: shorter time first
      return a.time - b.time;
    });

    let current = startMins;
    let scheduledCount = 0;
    let notScheduled = [];

    sorted.forEach((task) => {
      let taskStart = current;
      let taskEnd = taskStart + task.time;

      // Check if task fits
      if (taskEnd <= endMins) {
        scheduledCount++;

        const div = document.createElement("div");
        div.className = "schedule-item";

        div.innerHTML = `
          <h4>✅ ${scheduledCount}. ${task.title} (${task.priority})</h4>
          <p>
            🕒 ${minutesToTime(taskStart)} - ${minutesToTime(taskEnd)}  
            | ⏱️ ${task.time} mins  
            | 📌 ${task.category}
          </p>
        `;

        scheduleOutput.appendChild(div);

        // move time forward
        current = taskEnd + BREAK_MIN;
      } else {
        notScheduled.push(task);
      }
    });

    // ✅ If all tasks finished early
    if (scheduledCount === 0) {
      scheduleOutput.innerHTML = `<p style="color:red;">❌ Not enough free time to schedule any task.</p>`;
    }

    // ✅ Show not scheduled tasks
    if (notScheduled.length > 0) {
      const warning = document.createElement("div");
      warning.className = "schedule-item";
      warning.innerHTML = `
        <h4>⚠️ Not Scheduled Tasks</h4>
        <p style="color:orange;">
          These tasks could not fit in your free time.
        </p>
      `;

      scheduleOutput.appendChild(warning);

      notScheduled.forEach((t) => {
        const div = document.createElement("div");
        div.className = "schedule-item";
        div.innerHTML = `
          <h4>❌ ${t.title} (${t.priority})</h4>
          <p>⏱️ ${t.time} mins | 📌 ${t.category}</p>
        `;
        scheduleOutput.appendChild(div);
      });
    }

  });
}


    let current = startMins;

    sorted.forEach((task) => {
      const taskEnd = current + task.time;

      if (taskEnd <= endMins) {
        const div = document.createElement("div");
        div.className = "schedule-item";
        div.innerHTML = `
          <h4>✅ ${task.title} (${task.priority})</h4>
          <p>🕒 ${minutesToTime(current)} - ${minutesToTime(taskEnd)} | ⏱️ ${task.time} mins</p>
        `;
        scheduleOutput.appendChild(div);
        current = taskEnd;
      } else {
        const div = document.createElement("div");
        div.className = "schedule-item";
        div.innerHTML = `
          <h4>⚠️ ${task.title} (${task.priority})</h4>
          <p style="color:orange;">Not enough free time left to schedule this task.</p>
        `;
        scheduleOutput.appendChild(div);
      }
    });
  });
}

const taskForm = document.getElementById("taskForm");
const savedTaskList = document.getElementById("savedTaskList");

function renderSavedTasks() {
  if (!savedTaskList) return;

  savedTaskList.innerHTML = "";
  const tasks = JSON.parse(localStorage.getItem("skilltrack_tasks")) || [];

  if (tasks.length === 0) {
    savedTaskList.innerHTML = `<p style="opacity:0.7;">No tasks saved yet.</p>`;
    return;
  }

  tasks.forEach((t, index) => {
    const div = document.createElement("div");
    div.className = "task-item";

    div.innerHTML = `
      <div class="task-left">
        <div class="dot ${t.priority === "High" ? "orange" : t.priority === "Medium" ? "blue" : "green"}"></div>
        <div>
          <div class="task-title">${t.title}</div>
          <div class="task-meta">
            ${t.date} • ${t.category} • ${t.time} mins • ${t.status}
          </div>
        </div>
      </div>

      <span class="priority">${t.priority}</span>
      <button class="del-btn" data-id="${index}">🗑️</button>
    `;

    savedTaskList.appendChild(div);
  });

  // delete buttons
  document.querySelectorAll(".del-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const tasks = JSON.parse(localStorage.getItem("skilltrack_tasks")) || [];
      tasks.splice(id, 1);
      localStorage.setItem("skilltrack_tasks", JSON.stringify(tasks));
      renderSavedTasks();
    });
  });
}

if (taskForm) {
  taskForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const task = {
      title: document.getElementById("taskTitle").value.trim(),
      priority: document.getElementById("taskPr").value,
      desc: document.getElementById("taskDesc").value.trim(),
      date: document.getElementById("taskDate").value,
      time: document.getElementById("taskTime").value,
      category: document.getElementById("taskCat").value,
      status: document.getElementById("taskStatus").value,
    };

    const tasks = JSON.parse(localStorage.getItem("skilltrack_tasks")) || [];
    tasks.unshift(task);

    localStorage.setItem("skilltrack_tasks", JSON.stringify(tasks));

    alert("Task Saved Successfully ✅ (Demo)");
    taskForm.reset();
    renderSavedTasks();
  });

  // Render on load
  renderSavedTasks();
}


/* -------------------------
   TIME TRACKER PAGE
-------------------------- */
const taskSelect = document.getElementById("taskSelect");
const bigTimer = document.getElementById("bigTimer");
const timerStatus = document.getElementById("timerStatus");

const tStart = document.getElementById("tStart");
const tPause = document.getElementById("tPause");
const tStop = document.getElementById("tStop");
const tReset = document.getElementById("tReset");

const sessionList = document.getElementById("sessionList");
const clearSessions = document.getElementById("clearSessions");
const todayFocus = document.getElementById("todayFocus");

let tInterval = null;
let tSeconds = 0;
let running = false;

function formatTime2(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, "0");
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function updateTimer() {
  if (bigTimer) bigTimer.innerText = formatTime2(tSeconds);
}

function loadTasksIntoDropdown() {
  if (!taskSelect) return;

  const tasks = JSON.parse(localStorage.getItem("skilltrack_tasks")) || [];
  taskSelect.innerHTML = `<option value="">-- Choose a task --</option>`;

  tasks.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t.title;
    opt.innerText = `${t.title} (${t.priority})`;
    taskSelect.appendChild(opt);
  });
}

function renderSessions() {
  if (!sessionList) return;

  sessionList.innerHTML = "";
  const sessions = JSON.parse(localStorage.getItem("skilltrack_sessions")) || [];

  if (sessions.length === 0) {
    sessionList.innerHTML = `<p style="opacity:0.7;">No sessions yet. Start focusing!</p>`;
    return;
  }

  sessions.forEach((s) => {
    const div = document.createElement("div");
    div.className = "session-item";
    div.innerHTML = `
      <h4>📌 ${s.task}</h4>
      <p>
        ⏳ Duration: <b>${s.duration}</b><br>
        📅 Date: ${s.date}<br>
        🕒 Time: ${s.time}
      </p>
    `;
    sessionList.appendChild(div);
  });
}

function updateTodayFocus() {
  if (!todayFocus) return;

  const sessions = JSON.parse(localStorage.getItem("skilltrack_sessions")) || [];
  const today = new Date().toISOString().split("T")[0];

  let total = 0;
  sessions.forEach((s) => {
    if (s.rawDate === today) {
      total += s.minutes;
    }
  });

  todayFocus.innerText = total + " mins";
}

function saveSession() {
  const taskName = taskSelect.value;

  if (!taskName) {
    alert("Please select a task first!");
    return false;
  }

  if (tSeconds < 10) {
    alert("Session too short! Focus at least 10 seconds 😄");
    return false;
  }

  const now = new Date();
  const session = {
    task: taskName,
    duration: formatTime2(tSeconds),
    minutes: Math.ceil(tSeconds / 60),
    date: now.toDateString(),
    time: now.toLocaleTimeString(),
    rawDate: now.toISOString().split("T")[0],
  };

  const sessions = JSON.parse(localStorage.getItem("skilltrack_sessions")) || [];
  sessions.unshift(session);

  localStorage.setItem("skilltrack_sessions", JSON.stringify(sessions));
  return true;
}

/* Timer Buttons */
if (tStart) {
  tStart.addEventListener("click", () => {
    if (!taskSelect.value) {
      alert("Select a task first!");
      return;
    }

    if (running) return;

    running = true;
    timerStatus.innerText = "Status: Running ✅";

    tInterval = setInterval(() => {
      tSeconds++;
      updateTimer();
    }, 1000);
  });
}

if (tPause) {
  tPause.addEventListener("click", () => {
    if (!running) return;
    running = false;

    clearInterval(tInterval);
    tInterval = null;
    timerStatus.innerText = "Status: Paused ⏸️";
  });
}

if (tStop) {
  tStop.addEventListener("click", () => {
    if (!running && tSeconds === 0) return;

    clearInterval(tInterval);
    tInterval = null;
    running = false;

    const ok = saveSession();
    if (ok) {
      timerStatus.innerText = "Status: Saved ✅";
      renderSessions();
      updateTodayFocus();
    }

    tSeconds = 0;
    updateTimer();
  });
}

if (tReset) {
  tReset.addEventListener("click", () => {
    clearInterval(tInterval);
    tInterval = null;
    running = false;

    tSeconds = 0;
    updateTimer();
    if (timerStatus) timerStatus.innerText = "Status: Ready";
  });
}

/* Clear sessions */
if (clearSessions) {
  clearSessions.addEventListener("click", () => {
    localStorage.removeItem("skilltrack_sessions");
    renderSessions();
    updateTodayFocus();
  });
}

/* On load */
if (taskSelect) {
  loadTasksIntoDropdown();
  renderSessions();
  updateTodayFocus();
  updateTimer();
}


/* -------------------------
   SKILL PREDICTION PAGE
   (UI-only demo logic)
-------------------------- */
const predictForm = document.getElementById("predictForm");
const scoreValue = document.getElementById("scoreValue");
const skillLevel = document.getElementById("skillLevel");
const skillDesc = document.getElementById("skillDesc");
const progFill = document.getElementById("progFill");
const progText = document.getElementById("progText");

function getLevel(score) {
  if (score >= 85) return "🔥 Excellent Time Manager";
  if (score >= 70) return "✅ Good & Consistent";
  if (score >= 50) return "🙂 Average (Needs Improvement)";
  return "⚠️ Poor (Start Tracking Daily)";
}

function getTips(score) {
  if (score >= 85) return "You are doing amazing! Maintain the streak and avoid burnout.";
  if (score >= 70) return "Good progress. Increase daily focus minutes and reduce distractions.";
  if (score >= 50) return "Try breaking tasks into small chunks + use the timer daily.";
  return "Start with 2 tasks/day + focus sessions. Consistency will improve score.";
}

if (predictForm) {
  predictForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const comp = Number(document.getElementById("comp").value);
    const focus = Number(document.getElementById("focus").value);
    const sessions = Number(document.getElementById("sessions").value);
    const streak = Number(document.getElementById("streak").value);

    // Demo scoring formula (frontend only)
    let score =
      comp * 0.4 +
      Math.min(focus / 10, 30) +
      Math.min(sessions * 2, 20) +
      Math.min(streak * 2, 10);

    score = Math.round(Math.min(score, 100));

    scoreValue.innerText = score;
    skillLevel.innerText = getLevel(score);
    skillDesc.innerText = getTips(score);

    progFill.style.width = score + "%";
    progText.innerText = score + "%";
  });
}


/* -------------------------
   DIGITAL BADGES PAGE
-------------------------- */
const badgeGrid = document.getElementById("badgeGrid");
const latestScore = document.getElementById("latestScore");

const badgeModal = document.getElementById("badgeModal");
const closeModal = document.getElementById("closeModal");
const mTitle = document.getElementById("mTitle");
const mDesc = document.getElementById("mDesc");

// Demo badge rules
const badges = [
  {
    name: "Starter",
    icon: "🌱",
    rule: "Unlock when score ≥ 40",
    minScore: 40,
    desc: "You started tracking your time and building habits. Great first step!",
  },
  {
    name: "Consistent",
    icon: "🔥",
    rule: "Unlock when score ≥ 60",
    minScore: 60,
    desc: "You are consistent and completing tasks regularly. Keep it going!",
  },
  {
    name: "Time Master",
    icon: "⏱️",
    rule: "Unlock when score ≥ 75",
    minScore: 75,
    desc: "You manage time well and stay focused for longer sessions.",
  },
  {
    name: "Elite Planner",
    icon: "📅",
    rule: "Unlock when score ≥ 85",
    minScore: 85,
    desc: "You plan ahead and execute tasks with discipline like a pro.",
  },
  {
    name: "Legend",
    icon: "🏆",
    rule: "Unlock when score ≥ 95",
    minScore: 95,
    desc: "Top level performance! You are among the best time managers.",
  },
  {
    name: "Daily Streak",
    icon: "📌",
    rule: "Unlock when score ≥ 70",
    minScore: 70,
    desc: "You maintain streak and daily focus habits. Strong discipline!",
  },
  {
    name: "Deep Focus",
    icon: "🧠",
    rule: "Unlock when score ≥ 80",
    minScore: 80,
    desc: "You can focus deeply and avoid distractions. Amazing work!",
  },
  {
    name: "Balanced",
    icon: "⚖️",
    rule: "Unlock when score ≥ 65",
    minScore: 65,
    desc: "You balance tasks and time efficiently without stress overload.",
  },
];

function getSavedScore() {
  // If you want: store score from prediction page later
  // For now: random demo if not present
  const saved = localStorage.getItem("skilltrack_latest_score");
  return saved ? Number(saved) : 55;
}

function renderBadges() {
  if (!badgeGrid) return;

  const score = getSavedScore();
  if (latestScore) latestScore.innerText = score;

  badgeGrid.innerHTML = "";

  badges.forEach((b) => {
    const unlocked = score >= b.minScore;

    const div = document.createElement("div");
    div.className = `badge-card ${unlocked ? "unlocked" : "locked"}`;

    div.innerHTML = `
      <div class="badge-top">
        <div class="badge-icon">${b.icon}</div>
        <div class="badge-lock">${unlocked ? "✅" : "🔒"}</div>
      </div>

      <div class="badge-name">${b.name}</div>
      <div class="badge-rule">${b.rule}</div>
    `;

    div.addEventListener("click", () => {
      openBadgeModal(b, unlocked);
    });

    badgeGrid.appendChild(div);
  });
}

function openBadgeModal(badge, unlocked) {
  if (!badgeModal) return;

  mTitle.innerText = `${badge.icon} ${badge.name}`;
  mDesc.innerText = unlocked
    ? badge.desc
    : `Locked! ${badge.rule}. Improve your score to unlock this badge.`;

  badgeModal.classList.add("show");
}

if (closeModal) {
  closeModal.addEventListener("click", () => {
    badgeModal.classList.remove("show");
  });
}

if (badgeModal) {
  badgeModal.addEventListener("click", (e) => {
    if (e.target === badgeModal) {
      badgeModal.classList.remove("show");
    }
  });
}

/* On load */
if (badgeGrid) {
  renderBadges();
}


/* -------------------------
   WEEKLY REPORT PAGE
-------------------------- */
const reportScore = document.getElementById("reportScore");
const miniFocus = document.getElementById("miniFocus");
const miniSessions = document.getElementById("miniSessions");
const miniTasks = document.getElementById("miniTasks");

const weekFocus = document.getElementById("weekFocus");
const weekSessions = document.getElementById("weekSessions");
const weekCompletion = document.getElementById("weekCompletion");

const badgeText = document.getElementById("badgeText");
const barChart = document.getElementById("barChart");
const taskTableBody = document.getElementById("taskTableBody");

function getLatestScoreReport() {
  const saved = localStorage.getItem("skilltrack_latest_score");
  return saved ? Number(saved) : 55;
}

function calcWeeklyData() {
  const sessions = JSON.parse(localStorage.getItem("skilltrack_sessions")) || [];
  const tasks = JSON.parse(localStorage.getItem("skilltrack_tasks")) || [];

  let totalFocus = 0;
  let totalSessions = sessions.length;

  sessions.forEach((s) => {
    totalFocus += s.minutes || 0;
  });

  // completion % from tasks
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const completion = tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);

  return {
    totalFocus,
    totalSessions,
    totalTasks: tasks.length,
    completion,
    tasks,
    sessions,
  };
}

function getBadgeFromScore(score) {
  if (score >= 95) return "🏆 Legend";
  if (score >= 85) return "📅 Elite Planner";
  if (score >= 75) return "⏱️ Time Master";
  if (score >= 60) return "🔥 Consistent";
  if (score >= 40) return "🌱 Starter";
  return "🔒 Not yet unlocked";
}

function renderBars(sessions) {
  if (!barChart) return;

  // Demo daily minutes (Mon-Sun)
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const mins = [0, 0, 0, 0, 0, 0, 0];

  // distribute sessions randomly by demo
  // (Later you can calculate real day by date)
  sessions.forEach((s, i) => {
    mins[i % 7] += s.minutes || 0;
  });

  const max = Math.max(...mins, 1);
  barChart.innerHTML = "";

  mins.forEach((m, idx) => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = (m / max) * 100 + "%";
    bar.innerHTML = `<span>${days[idx]}</span>`;
    barChart.appendChild(bar);
  });
}

function renderTaskTable(tasks) {
  if (!taskTableBody) return;

  taskTableBody.innerHTML = "";

  if (tasks.length === 0) {
    taskTableBody.innerHTML = `
      <tr>
        <td colspan="4" style="opacity:0.7;">No tasks added yet.</td>
      </tr>
    `;
    return;
  }

  tasks.slice(0, 8).forEach((t) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${t.title}</td>
      <td>${t.date}</td>
      <td>${t.priority}</td>
      <td>${t.status}</td>
    `;
    taskTableBody.appendChild(tr);
  });
}

/* On load */
if (reportScore) {
  const score = getLatestScoreReport();
  reportScore.innerText = score;

  const data = calcWeeklyData();

  // Mini stats
  miniFocus.innerText = data.totalFocus;
  miniSessions.innerText = data.totalSessions;
  miniTasks.innerText = data.totalTasks;

  // Summary
  weekFocus.innerText = data.totalFocus;
  weekSessions.innerText = data.totalSessions;
  weekCompletion.innerText = data.completion + "%";

  badgeText.innerText = getBadgeFromScore(score);

  renderBars(data.sessions);
  renderTaskTable(data.tasks);
}


