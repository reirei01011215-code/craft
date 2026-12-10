const panel = document.getElementById("puzzlePanel");
const message = document.getElementById("message");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
let stage = 1;

const stageData = {
  1: {
    index: "第一の謎",
    eyebrow: "封印された書庫",
    title: "消えた文字を探せ",
    description: "古い書物には、規則を読み解くと現れる文字が隠されている。",
  },
  2: {
    index: "第二の謎",
    eyebrow: "時を刻む部屋",
    title: "時計の裏を読む",
    description: "懐中時計の文字盤は、五十音の並びを逆向きに示している。",
  },
  3: {
    index: "第三の謎",
    eyebrow: "記憶の最奥",
    title: "最後の扉",
    description: "残された手掛かりを結び、館からの脱出を果たせ。",
  },
};

function showMessage(text) {
  message.textContent = text;
  message.classList.add("show");
  clearTimeout(showMessage.timer);
  showMessage.timer = setTimeout(() => message.classList.remove("show"), 1800);
}

function renderStage() {
  const data = stageData[stage];
  document.getElementById("stageIndex").textContent = data.index;
  document.getElementById("eyebrow").textContent = data.eyebrow;
  document.getElementById("stageTitle").textContent = data.title;
  document.getElementById("stageDescription").textContent = data.description;
  progressText.textContent = `0${stage} / 03`;
  progressBar.style.width = `${stage * 33.333}%`;

  const template = document.getElementById(`stage${stage}`);
  panel.innerHTML = "";
  panel.appendChild(template.content.cloneNode(true));

  if (stage === 1 || stage === 2) setupChoice(stage);
  if (stage === 3) setupCode();
}

function setupChoice(currentStage) {
  const selector = currentStage === 1 ? ".seal" : ".kana";
  const choices = panel.querySelectorAll(selector);
  choices.forEach((choice) => {
    choice.addEventListener("click", () => {
      choices.forEach((item) => item.classList.remove("selected", "wrong"));
      choice.classList.add("selected");
      choice.setAttribute("aria-checked", "true");
      choices.forEach((item) => {
        if (item !== choice) item.setAttribute("aria-checked", "false");
      });

      if (choice.dataset.answer === "true") {
        showMessage(currentStage === 1 ? "正解。書庫の封印が解けた。" : "正解。時計の針が動き出した。");
        setTimeout(() => {
          stage++;
          renderStage();
        }, 900);
      } else {
        choice.classList.add("wrong");
        showMessage("規則と合っていない。よく見比べよう。");
      }
    });
  });
}

function setupCode() {
  const inputs = [...document.querySelectorAll("#codeInput input")];
  inputs.forEach((input, index) => {
    input.addEventListener("input", () => {
      input.value = input.value.replace(/\D/g, "").slice(-1);
      if (input.value && index < inputs.length - 1) inputs[index + 1].focus();
      if (inputs.every((field) => field.value)) checkCode(inputs);
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Backspace" && !input.value && index > 0) {
        inputs[index - 1].focus();
      }
    });
  });
  inputs[0].focus();
}

function checkCode(inputs) {
  const code = inputs.map((input) => input.value).join("");
  if (code === "3147") {
    progressBar.style.width = "100%";
    progressText.textContent = "03 / 03";
    showMessage("扉の鍵が開いた。");
    setTimeout(showEscape, 700);
  } else {
    inputs.forEach((input) => input.classList.add("wrong"));
    showMessage("この番号では扉は開かない。");
    setTimeout(() => inputs.forEach((input) => input.classList.remove("wrong")), 500);
  }
}

function showEscape() {
  const overlay = document.createElement("div");
  overlay.className = "escape-overlay";
  overlay.innerHTML = `
    <div class="escape-content">
      <div class="escape-seal">脱</div>
      <p class="eyebrow">ESCAPE COMPLETE</p>
      <h2>館から脱出した</h2>
      <p>すべての謎を解き、閉ざされた記憶を解放した。</p>
      <button class="restart">もう一度遊ぶ</button>
    </div>
  `;
  document.querySelector(".game-shell").appendChild(overlay);
  overlay.querySelector(".restart").addEventListener("click", () => {
    stage = 1;
    overlay.remove();
    renderStage();
  });
}

renderStage();
