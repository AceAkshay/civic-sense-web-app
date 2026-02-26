// ================= NAVIGATION =================
function showSection(id) {
    document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// ================= SCORE SYSTEM =================
let points = parseInt(localStorage.getItem("points")) || 0;
updateDashboard();

function addPoints(p) {
    points += p;
    localStorage.setItem("points", points);
    updateDashboard();
}

function updateDashboard() {
    document.getElementById("points").textContent = points;
    document.getElementById("badges").textContent = Math.floor(points / 100);
}

// ================= GAMES =================

// 🚦 Traffic Game
function trafficGame() {
    const area = document.getElementById("gameArea");
    area.innerHTML = `
        <h3>Click ONLY when light turns GREEN!</h3>
        <div id="light" style="width:120px;height:120px;border-radius:50%;background:red;margin:20px auto;"></div>
        <button id="btn">Wait...</button>
        <p id="result"></p>
    `;

    const light = document.getElementById("light");
    const btn = document.getElementById("btn");
    const result = document.getElementById("result");

    let ready = false;
    let timer = setTimeout(() => {
        light.style.background = "green";
        btn.textContent = "CLICK!";
        ready = true;
    }, 3000);

    btn.onclick = () => {
        if (ready) {
            addPoints(20);
            result.innerHTML = "✅ You Win! +20 Points";
            result.style.color = "green";
        } else {
            clearTimeout(timer);
            result.innerHTML = "❌ Too Early! You Lose!";
            result.style.color = "red";
        }
        btn.disabled = true;
        area.innerHTML += `<br><button onclick="trafficGame()">Play Again</button>`;
    };
}

// 🗑 Clean City
function cleanGame() {
    const area = document.getElementById("gameArea");
    area.innerHTML = `
        <h3>Drag trash into bin</h3>
        <div style="display:flex;justify-content:center;gap:40px;">
            <div id="trash" draggable="true" style="font-size:60px;">🍌</div>
            <div id="bin" style="font-size:80px;">🗑️</div>
        </div>
        <p id="result"></p>
    `;

    const trash = document.getElementById("trash");
    const bin = document.getElementById("bin");
    const result = document.getElementById("result");

    trash.addEventListener("dragstart", () => trash.style.opacity = "0.5");
    bin.addEventListener("dragover", e => e.preventDefault());

    bin.addEventListener("drop", () => {
        trash.remove();
        addPoints(15);
        result.innerHTML = "🌟 Clean City! +15 Points";
        result.style.color = "green";
        area.innerHTML += `<br><button onclick="cleanGame()">Play Again</button>`;
    });
}

// 🚰 Save Water
function waterGame() {
    let clicks = 0;
    const area = document.getElementById("gameArea");

    area.innerHTML = `
        <h3>Click 5 times to stop leak!</h3>
        <button id="tap" style="font-size:40px;">🚰</button>
        <p id="count">0 / 5</p>
        <p id="result"></p>
    `;

    const tap = document.getElementById("tap");
    const count = document.getElementById("count");
    const result = document.getElementById("result");

    tap.onclick = () => {
        clicks++;
        count.textContent = clicks + " / 5";
        if (clicks === 5) {
            addPoints(15);
            tap.disabled = true;
            result.innerHTML = "💧 Leak Fixed! +15 Points";
            result.style.color = "green";
            area.innerHTML += `<br><button onclick="waterGame()">Play Again</button>`;
        }
    };
}

// 🪖 Helmet
function helmetGame() {
    const area = document.getElementById("gameArea");
    area.innerHTML = `
        <h3>Should rider wear helmet?</h3>
        <button onclick="helmetAnswer(true)">Yes</button>
        <button onclick="helmetAnswer(false)">No</button>
        <p id="result"></p>
    `;
}

function helmetAnswer(correct) {
    const result = document.getElementById("result");
    if (correct) {
        addPoints(15);
        result.innerHTML = "✅ Correct! +15 Points";
        result.style.color = "green";
    } else {
        result.innerHTML = "❌ Wrong!";
        result.style.color = "red";
    }
}

// ♻ Recycle
function recycleGame() {
    const area = document.getElementById("gameArea");
    area.innerHTML = `
        <h3>Where does plastic bottle go?</h3>
        <button onclick="recycleAnswer(true)">Recycle Bin</button>
        <button onclick="recycleAnswer(false)">Road</button>
        <p id="result"></p>
    `;
}

function recycleAnswer(correct) {
    const result = document.getElementById("result");
    if (correct) {
        addPoints(15);
        result.innerHTML = "🌍 Correct Recycling! +15 Points";
        result.style.color = "green";
    } else {
        result.innerHTML = "❌ Wrong Choice!";
        result.style.color = "red";
    }
}

// ================= QUIZ =================
const quizData = [
    { q: "What should you do at red light?", a: ["Stop", "Go"], c: 0 },
    { q: "Should we throw garbage on road?", a: ["No", "Yes"], c: 0 },
    { q: "Is saving water important?", a: ["Yes", "No"], c: 0 }
];

while (quizData.length < 50) {
    quizData.push(...quizData.slice(0, 3));
}

let current = 0;

function startQuiz() {
    showSection("quiz");
    current = 0;
    showQuestion();
}

function showQuestion() {
    if (current >= quizData.length) {
        document.getElementById("quizScore").textContent = "Quiz Completed!";
        return;
    }

    const q = quizData[current];
    document.getElementById("question").textContent = q.q;

    const options = document.getElementById("options");
    options.innerHTML = "";

    q.a.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => {
            if (i === q.c) addPoints(10);
            current++;
            showQuestion();
        };
        options.appendChild(btn);
    });
}

// ================= LESSONS =================
const categories = [
    "Cleanliness","Traffic Rules","Respect","Environment",
    "School Behavior","Public Places","Digital Etiquette",
    "Safety Rules","Community Help","National Responsibility"
];

function generateLessons() {
    const container = document.getElementById("lessonContainer");
    categories.forEach(cat => {
        for (let i = 1; i <= 10; i++) {
            const div = document.createElement("div");
            div.className = "card";
            div.innerHTML = `📘 ${cat} - Lesson ${i}`;
            container.appendChild(div);
        }
    });
}
generateLessons();

// ================= CERTIFICATE =================
function downloadCertificate() {
    const content = `CiviKids Certificate\n\nPoints: ${points}\nYou are a Civic Hero!`;
    const blob = new Blob([content], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "CiviKids_Certificate.txt";
    a.click();
}