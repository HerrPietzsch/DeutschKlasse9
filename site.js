(() => {
  const button = document.querySelector("[data-menu-toggle]");
  const nav = document.getElementById("siteNav");
  if (!button || !nav) return;
  button.addEventListener("click", () => {
    const open = nav.hidden;
    nav.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  });

  const slides = Array.from(document.querySelectorAll("[data-slide]"));
  if (!slides.length) return;
  const icon = "data:image/webp;base64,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";
  const noteDialog = document.createElement("dialog");
  noteDialog.className = "slide-notepad";
  noteDialog.setAttribute("aria-label", "Foliennotizblock");
  noteDialog.innerHTML = `
    <div class="slide-notepad-head">
      <div><p>FOLIEN-NOTIZBLOCK</p><h2 data-note-title></h2></div>
      <button type="button" class="slide-notepad-close" data-note-close aria-label="Notizblock schließen">×</button>
    </div>
    <p class="slide-notepad-hefter" data-note-prompt hidden></p>
    <label class="slide-notepad-label" for="slideNoteArea">Deine Notizen</label>
    <textarea id="slideNoteArea" data-note-area placeholder="Fragen, Antworten, Textbelege oder Gedanken …"></textarea>
    <div class="slide-notepad-foot"><small>Wird automatisch in diesem Browser gespeichert.</small><button type="button" data-note-clear>Notiz leeren</button></div>`;
  document.body.append(noteDialog);
  const titleNode = noteDialog.querySelector("[data-note-title]");
  const promptNode = noteDialog.querySelector("[data-note-prompt]");
  const area = noteDialog.querySelector("[data-note-area]");
  let activeKey = "";
  const saveNote = () => {
    try {
      if (area.value.trim()) localStorage.setItem(activeKey, area.value);
      else localStorage.removeItem(activeKey);
    } catch (error) {}
  };
  slides.forEach((slide, index) => {
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "slide-notepad-trigger";
    trigger.setAttribute("aria-label", "Notizblock zu Folie " + (index + 1) + " öffnen");
    trigger.title = slide.dataset.notebookTask ? "Hefterauftrag und Notizblock" : "Notizblock öffnen";
    trigger.innerHTML = '<img src="' + icon + '" alt=""><span class="slide-notepad-sr">Notizblock öffnen</span>';
    if (slide.dataset.notebookTask) trigger.classList.add("is-hefter-task");
    slide.append(trigger);
    trigger.addEventListener("click", event => {
      event.stopPropagation();
      titleNode.textContent = slide.querySelector("h1, h2")?.textContent.trim() || ("Folie " + (index + 1));
      const prompt = slide.dataset.notebookTask || "";
      promptNode.hidden = !prompt;
      promptNode.textContent = prompt ? "HEFTERAUFTRAG · " + prompt + " Die ausführliche Schreibarbeit erledigst du im Hefter." : "";
      activeKey = "deutsch9-notiz:" + location.pathname + ":" + index;
      try { area.value = localStorage.getItem(activeKey) || ""; } catch (error) { area.value = ""; }
      noteDialog.showModal();
      area.focus();
    });
  });
  area.addEventListener("input", saveNote);
  noteDialog.querySelector("[data-note-close]").addEventListener("click", () => noteDialog.close());
  noteDialog.querySelector("[data-note-clear]").addEventListener("click", () => {
    area.value = "";
    try { localStorage.removeItem(activeKey); } catch (error) {}
    area.focus();
  });


  const deckControls = document.querySelector("[data-controls]");
  if (deckControls) {
    const toolboxButton = document.createElement("button");
    toolboxButton.type = "button";
    toolboxButton.className = "toolbox-toggle";
    toolboxButton.textContent = "🧰 Toolbox";
    toolboxButton.setAttribute("aria-expanded", "false");
    toolboxButton.setAttribute("aria-controls", "presentationToolbox");
    deckControls.insertBefore(toolboxButton, deckControls.querySelector("[data-exit]"));

    const toolbox = document.createElement("section");
    toolbox.className = "presentation-toolbox";
    toolbox.id = "presentationToolbox";
    toolbox.hidden = true;
    toolbox.setAttribute("aria-label", "Präsentationstoolbox");
    toolbox.innerHTML = '<header class="toolbox-head"><strong>Präsentationstoolbox</strong><button type="button" data-tool-close aria-label="Toolbox schließen">×</button></header>' +
      '<section class="toolbox-section"><h3>Uhr</h3><output class="toolbox-clock" data-live-clock>--:--:--</output></section>' +
      '<section class="toolbox-section"><h3>Timer</h3><div class="toolbox-row"><label for="toolTimerMinutes">Minuten</label><input id="toolTimerMinutes" data-timer-minutes type="number" min="1" max="120" value="5"></div><output class="toolbox-timer" data-timer-display>05:00</output><div class="toolbox-row"><button type="button" data-timer-start>Start</button><button type="button" data-timer-pause>Pause</button><button type="button" data-timer-reset>Zurücksetzen</button></div></section>' +
      '<section class="toolbox-section"><h3>Notizen</h3><p>Notizen werden der aktuellen Folie zugeordnet und in diesem Browser gespeichert.</p><button type="button" data-tool-notes>Notizen zur Folie öffnen</button></section>' +
      '<section class="toolbox-section"><h3>Glücksrad</h3><label for="toolWheelNames">Namenliste · ein Name pro Zeile</label><textarea id="toolWheelNames" data-wheel-names rows="4" placeholder="Namen hier eintragen"></textarea><div class="wheel-wrap"><canvas data-wheel-canvas width="300" height="300" aria-label="Glücksrad"></canvas><span class="wheel-pointer" aria-hidden="true">▼</span></div><button type="button" data-wheel-spin>Glücksrad drehen</button><output class="wheel-result" data-wheel-result aria-live="polite"></output><small>Zum Start und beim Ergebnis erklingt ein kurzer, spielerischer Ton.</small></section>';
    document.body.append(toolbox);

    const closeToolbox = () => { toolbox.hidden = true; toolboxButton.setAttribute("aria-expanded", "false"); };
    toolboxButton.addEventListener("click", () => {
      const open = toolbox.hidden;
      toolbox.hidden = !open;
      toolboxButton.setAttribute("aria-expanded", String(open));
    });
    toolbox.querySelector("[data-tool-close]").addEventListener("click", closeToolbox);
    toolbox.querySelector("[data-tool-notes]").addEventListener("click", () => {
      const activeSlide = slides.find(slide => slide.classList.contains("is-active")) || slides[0];
      const trigger = activeSlide && activeSlide.querySelector(".slide-notepad-trigger");
      if (trigger) trigger.click();
      else noteDialog.showModal();
    });

    const clock = toolbox.querySelector("[data-live-clock]");
    const clockTick = () => { clock.textContent = new Intl.DateTimeFormat("de-DE", { hour:"2-digit", minute:"2-digit", second:"2-digit" }).format(new Date()); };
    clockTick(); window.setInterval(clockTick, 1000);

    const minutesInput = toolbox.querySelector("[data-timer-minutes]");
    const timerDisplay = toolbox.querySelector("[data-timer-display]");
    let timerRemaining = 300;
    let timerInterval = null;
    const paintTimer = () => {
      const mm = String(Math.floor(timerRemaining / 60)).padStart(2, "0");
      const ss = String(timerRemaining % 60).padStart(2, "0");
      timerDisplay.textContent = mm + ":" + ss;
      timerDisplay.classList.toggle("is-finished", timerRemaining === 0);
    };
    const resetTimer = () => {
      window.clearInterval(timerInterval);
      timerInterval = null;
      timerRemaining = Math.max(1, Math.min(120, Number(minutesInput.value) || 5)) * 60;
      paintTimer();
    };
    minutesInput.addEventListener("change", resetTimer);
    toolbox.querySelector("[data-timer-start]").addEventListener("click", () => {
      if (timerInterval || timerRemaining <= 0) return;
      timerInterval = window.setInterval(() => {
        timerRemaining = Math.max(0, timerRemaining - 1);
        paintTimer();
        if (timerRemaining === 0) { window.clearInterval(timerInterval); timerInterval = null; playToolTone("finish"); }
      }, 1000);
    });
    toolbox.querySelector("[data-timer-pause]").addEventListener("click", () => { window.clearInterval(timerInterval); timerInterval = null; });
    toolbox.querySelector("[data-timer-reset]").addEventListener("click", resetTimer);
    paintTimer();

    const namesField = toolbox.querySelector("[data-wheel-names]");
    const canvas = toolbox.querySelector("[data-wheel-canvas]");
    const ctx = canvas.getContext("2d");
    const result = toolbox.querySelector("[data-wheel-result]");
    const spinButton = toolbox.querySelector("[data-wheel-spin]");
    const palette = ["#ffce00","#111111","#2bb9c2","#e9a23b","#7c62a3","#e66b6b","#5b8c5a","#4b78a8"];
    let wheelAngle = 0;
    let wheelBusy = false;
    const wheelNames = () => namesField.value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    const drawWheel = () => {
      const list = wheelNames();
      ctx.clearRect(0,0,300,300);
      if (!list.length) {
        ctx.beginPath(); ctx.arc(150,150,144,0,Math.PI*2); ctx.fillStyle="#eee"; ctx.fill();
        ctx.fillStyle="#111"; ctx.font="800 18px Montserrat, sans-serif"; ctx.textAlign="center"; ctx.fillText("Namen eintragen",150,156); return;
      }
      const arc = Math.PI*2/list.length;
      list.forEach((name,i) => {
        const start = -Math.PI/2 + i*arc;
        ctx.beginPath(); ctx.moveTo(150,150); ctx.arc(150,150,144,start,start+arc); ctx.closePath();
        ctx.fillStyle = palette[i%palette.length]; ctx.fill();
        ctx.strokeStyle="#fff"; ctx.lineWidth=2; ctx.stroke();
        ctx.save(); ctx.translate(150,150); ctx.rotate(start+arc/2);
        ctx.textAlign="right"; ctx.textBaseline="middle";
        ctx.fillStyle = palette[i%palette.length]==="#111111" ? "#fff" : "#111";
        ctx.font = "800 " + Math.max(9,Math.min(15,150/list.length)) + "px Montserrat, sans-serif";
        ctx.fillText(name.slice(0,20),130,0); ctx.restore();
      });
      ctx.beginPath(); ctx.arc(150,150,19,0,Math.PI*2); ctx.fillStyle="#fff"; ctx.fill(); ctx.strokeStyle="#111"; ctx.lineWidth=3; ctx.stroke();
    };
    namesField.addEventListener("input", drawWheel);
    drawWheel();
    spinButton.addEventListener("click", () => {
      const list = wheelNames();
      if (wheelBusy || !list.length) { if (!list.length) { result.textContent = "Trage zuerst Namen ein."; namesField.focus(); } return; }
      wheelBusy = true; result.textContent = ""; playToolTone("spin");
      const picked = Math.floor(Math.random()*list.length);
      const arc = Math.PI*2/list.length;
      const desired = -((picked+.5)*arc);
      const normalized = ((desired % (Math.PI*2)) + Math.PI*2) % (Math.PI*2);
      wheelAngle += Math.PI*2*6 + ((normalized - (wheelAngle % (Math.PI*2)) + Math.PI*2) % (Math.PI*2));
      canvas.style.transform = "rotate(" + wheelAngle + "rad)";
      canvas.style.transition = "transform 4.2s cubic-bezier(.12,.72,.15,1)";
      window.setTimeout(() => { result.textContent = "Ausgewählt: " + list[picked]; wheelBusy = false; playToolTone("winner"); }, 4300);
    });
  }

  function playToolTone(kind) {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const audio = new AudioContext();
      const notes = kind === "spin" ? [523,659,784] : kind === "finish" ? [784,659] : [659,784,1047,1318];
      notes.forEach((frequency,index) => {
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        const start = audio.currentTime + index * (kind === "spin" ? 0.12 : 0.15);
        gain.gain.setValueAtTime(.0001,start);
        gain.gain.exponentialRampToValueAtTime(.13,start+.025);
        gain.gain.exponentialRampToValueAtTime(.0001,start+.16);
        oscillator.connect(gain); gain.connect(audio.destination);
        oscillator.start(start); oscillator.stop(start+.17);
      });
      window.setTimeout(() => audio.close(), 1100);
    } catch (error) {}
  }

})();
