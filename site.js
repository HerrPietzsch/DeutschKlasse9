(() => {
  const menuButton = document.querySelector("[data-menu-toggle]");
  const nav = document.getElementById("siteNav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.hidden;
      nav.hidden = !open;
      menuButton.setAttribute("aria-expanded", String(open));
    });
  }

  const slides = Array.from(document.querySelectorAll("[data-slide]"));
  const controls = document.querySelector("[data-controls]");
  if (!slides.length || !controls) return;

  const noteDialog = document.createElement("dialog");
  noteDialog.className = "slide-notepad";
  noteDialog.setAttribute("aria-label", "Foliennotizen");
  noteDialog.innerHTML =
    '<div class="slide-notepad-head"><div><p>FOLIENNOTIZEN</p><h2 data-note-title></h2></div><button type="button" class="slide-notepad-close" data-note-close aria-label="Notizen schließen">×</button></div>' +
    '<p class="slide-notepad-hefter" data-note-prompt hidden></p>' +
    '<label class="slide-notepad-label" for="slideNoteArea">Deine Notizen</label>' +
    '<textarea id="slideNoteArea" data-note-area placeholder="Fragen, Antworten, Textbelege oder Gedanken …"></textarea>' +
    '<div class="slide-notepad-foot"><small>Wird automatisch in diesem Browser gespeichert.</small><button type="button" data-note-clear>Notizen löschen</button></div>';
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
  const openNotes = () => {
    const activeSlide = slides.find(slide => slide.classList.contains("is-active")) || slides[0];
    const index = Math.max(0, slides.indexOf(activeSlide));
    titleNode.textContent = activeSlide.querySelector("h1, h2")?.textContent.trim() || ("Folie " + (index + 1));
    const prompt = activeSlide.dataset.notebookTask || "";
    promptNode.hidden = !prompt;
    promptNode.textContent = prompt ? "HEFTERAUFTRAG · " + prompt + " Die ausführliche Schreibarbeit erledigst du im Hefter." : "";
    activeKey = "deutsch9-notiz:" + location.pathname + ":" + index;
    try { area.value = localStorage.getItem(activeKey) || ""; } catch (error) { area.value = ""; }
    noteDialog.showModal();
    area.focus();
  };
  area.addEventListener("input", saveNote);
  noteDialog.querySelector("[data-note-close]").addEventListener("click", () => noteDialog.close());
  noteDialog.querySelector("[data-note-clear]").addEventListener("click", () => {
    area.value = "";
    try { localStorage.removeItem(activeKey); } catch (error) {}
    area.focus();
  });

  const panel = document.createElement("aside");
  panel.className = "presentation-tool-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", "Präsentationswerkzeug");
  panel.innerHTML =
    '<header class="tool-panel-head"><strong data-panel-title></strong><button type="button" data-tool-close aria-label="Werkzeug schließen">×</button></header>' +
    '<section class="tool-panel-content" data-tool-content="clock" hidden><output class="toolbox-clock" data-live-clock>--:--:--</output><p>Aktuelle Uhrzeit</p></section>' +
    '<section class="tool-panel-content" data-tool-content="timer" hidden><div class="toolbox-row"><label for="toolTimerMinutes">Minuten</label><input id="toolTimerMinutes" data-timer-minutes type="number" min="1" max="120" value="5"></div><output class="toolbox-timer" data-timer-display>05:00</output><div class="toolbox-row"><button type="button" data-timer-start>Start</button><button type="button" data-timer-pause>Pause</button><button type="button" data-timer-reset>Zurücksetzen</button></div></section>' +
    '<section class="tool-panel-content" data-tool-content="wheel" hidden><label for="toolWheelNames">Namenliste · ein Name pro Zeile</label><textarea id="toolWheelNames" data-wheel-names rows="4" placeholder="Namen hier eintragen"></textarea><div class="wheel-wrap"><canvas data-wheel-canvas width="600" height="600" aria-label="Glücksrad"></canvas><span class="wheel-pointer" aria-hidden="true">▼</span></div><button type="button" data-wheel-spin>Glücksrad drehen</button><output class="wheel-result" data-wheel-result aria-live="polite"></output><small>Zum Start und beim Ergebnis erklingt ein kurzer, spielerischer Ton.</small></section>' +
    '<section class="tool-panel-content" data-tool-content="groups" hidden><label for="toolGroupNames">Namenliste · ein Name pro Zeile</label><textarea id="toolGroupNames" data-group-names rows="5" placeholder="Namen hier eintragen"></textarea><div class="toolbox-row"><label for="toolGroupCount">Anzahl der Gruppen</label><input id="toolGroupCount" data-group-count type="number" min="2" max="20" value="4"><button type="button" data-save-group-names>Namen speichern</button><button type="button" data-groups-generate>Gruppen bilden</button></div><p data-group-status aria-live="polite"></p><div class="group-results" data-group-results aria-live="polite"></div></section>';
  const toolStyle = document.createElement("style");
  toolStyle.textContent = `
    .presentation-tool-panel[data-open-tool="wheel"]{width:min(900px,calc(100vw - 32px))}
    .presentation-tool-panel[data-open-tool="groups"]{width:min(1000px,calc(100vw - 32px))}
    .wheel-wrap{position:relative;width:min(600px,78vw);margin:18px auto}
    .wheel-wrap canvas{display:block;width:100%;height:auto;aspect-ratio:1;border-radius:50%}
    .wheel-pointer{position:absolute;z-index:1;top:-10px;left:50%;transform:translateX(-50%);font-size:clamp(28px,4vw,48px);line-height:1;color:#ffce00;filter:drop-shadow(0 2px 2px #111)}
    .group-results{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,195px),1fr));gap:12px;margin-top:14px}
    .group-results article{padding:12px 16px;border:1px solid #444;border-top:4px solid #ffce00;background:#181818;color:#fff;overflow-wrap:anywhere;font:600 1.15rem/1.5 system-ui}
    .group-results h3{font-size:1.2rem;margin:0 0 .45rem;color:#ffce00}
    .toolbox-row [data-group-count]{width:90px}
    [data-group-status]{min-height:1.4em;font-weight:700;color:#236747}
  `;
  document.head.append(toolStyle);
  document.body.append(panel);
  const panelTitle = panel.querySelector("[data-panel-title]");
  const panelContents = Array.from(panel.querySelectorAll("[data-tool-content]"));
  const toolButtons = new Map();
  const closePanel = () => {
    panel.hidden = true;
    toolButtons.forEach(button => button.setAttribute("aria-expanded", "false"));
  };
  const openTool = (name, label, button) => {
    if (!panel.hidden && panel.dataset.openTool === name) { closePanel(); return; }
    panel.hidden = false;
    panel.dataset.openTool = name;
    panelTitle.textContent = name === "groups" ? "Gruppengenerator" : label;
    if (name === "groups") groupNamesField.value = namesField.value;
    panelContents.forEach(section => { section.hidden = section.dataset.toolContent !== name; });
    toolButtons.forEach(item => item.setAttribute("aria-expanded", String(item === button)));
  };
  panel.querySelector("[data-tool-close]").addEventListener("click", closePanel);

  const specs = [
    { name:"clock", label:"Uhr", icon:"◷" },
    { name:"timer", label:"Timer", icon:"⏱" },
    { name:"notes", label:"Notizen", icon:"✎" },
    { name:"wheel", label:"Glücksrad", icon:"◉" },
    { name:"groups", label:"Gruppen", icon:"▦" }
  ];
  const exitButton = controls.querySelector("[data-exit]");
  if (exitButton) { exitButton.textContent = "Beenden"; exitButton.setAttribute("aria-label", "Präsentation beenden"); }
  specs.forEach(spec => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tool-launch";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", spec.label);
    button.title = spec.label;
    button.innerHTML = '<span aria-hidden="true">' + spec.icon + '</span><span>' + spec.label + '</span>';
    controls.insertBefore(button, exitButton);
    toolButtons.set(spec.name, button);
    button.addEventListener("click", () => {
      if (spec.name === "notes") { closePanel(); openNotes(); }
      else openTool(spec.name, spec.label, button);
    });
  });

  const clock = panel.querySelector("[data-live-clock]");
  const clockTick = () => { clock.textContent = new Intl.DateTimeFormat("de-DE", { hour:"2-digit", minute:"2-digit", second:"2-digit" }).format(new Date()); };
  clockTick();
  window.setInterval(clockTick, 1000);

  const minutesInput = panel.querySelector("[data-timer-minutes]");
  const timerDisplay = panel.querySelector("[data-timer-display]");
  let timerRemaining = 300;
  let timerInterval = null;
  const paintTimer = () => {
    timerDisplay.textContent = String(Math.floor(timerRemaining / 60)).padStart(2, "0") + ":" + String(timerRemaining % 60).padStart(2, "0");
    timerDisplay.classList.toggle("is-finished", timerRemaining === 0);
  };
  const resetTimer = () => {
    window.clearInterval(timerInterval);
    timerInterval = null;
    timerRemaining = Math.max(1, Math.min(120, Number(minutesInput.value) || 5)) * 60;
    paintTimer();
  };
  minutesInput.addEventListener("change", resetTimer);
  panel.querySelector("[data-timer-start]").addEventListener("click", () => {
    if (timerInterval || timerRemaining <= 0) return;
    timerInterval = window.setInterval(() => {
      timerRemaining = Math.max(0, timerRemaining - 1);
      paintTimer();
      if (timerRemaining === 0) { window.clearInterval(timerInterval); timerInterval = null; playToolTone("finish"); }
    }, 1000);
  });
  panel.querySelector("[data-timer-pause]").addEventListener("click", () => { window.clearInterval(timerInterval); timerInterval = null; });
  panel.querySelector("[data-timer-reset]").addEventListener("click", resetTimer);
  paintTimer();

  const namesField = panel.querySelector("[data-wheel-names]");
  const groupNamesField = panel.querySelector("[data-group-names]");
  const groupCountField = panel.querySelector("[data-group-count]");
  const groupResults = panel.querySelector("[data-group-results]");
  const groupStatus = panel.querySelector("[data-group-status]");
  const groupNamesKey = "deutsch9-gruppen:" + location.pathname;
  try { groupNamesField.value = localStorage.getItem(groupNamesKey) || localStorage.getItem("deutsch9-rad:" + location.pathname) || ""; } catch (error) {}
  groupNamesField.addEventListener("input", () => {
    namesField.value = groupNamesField.value;
    namesField.dispatchEvent(new Event("input"));
    groupResults.replaceChildren(); groupStatus.textContent = "";
  });
  namesField.addEventListener("input", () => { groupNamesField.value = namesField.value; });
  panel.querySelector("[data-save-group-names]").addEventListener("click", () => {
    try { localStorage.setItem(groupNamesKey, groupNamesField.value); groupStatus.textContent = "Namenliste gespeichert."; }
    catch (error) { groupStatus.textContent = "Speichern ist in diesem Browser nicht verfügbar."; }
  });
  panel.querySelector("[data-groups-generate]").addEventListener("click", () => {
    if (!groupCountField.reportValidity()) return;
    const names = groupNamesField.value.split(/\\r?\\n/).map(name => name.trim()).filter(Boolean);
    if (names.length < 2) { groupStatus.textContent = "Trage mindestens zwei Namen ein."; return; }
    try { localStorage.setItem(groupNamesKey, groupNamesField.value); } catch (error) {}
    const count = Math.min(groupCountField.valueAsNumber, names.length);
    groupCountField.value = count;
    for (let i = names.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [names[i], names[j]] = [names[j], names[i]];
    }
    const cards = Array.from({length: count}, (_, index) => {
      const card = document.createElement("article");
      const heading = document.createElement("h3");
      heading.textContent = "Gruppe " + (index + 1);
      card.append(heading);
      return card;
    });
    names.forEach((name, index) => {
      const member = document.createElement("div");
      member.textContent = name;
      cards[index % count].append(member);
    });
    groupResults.replaceChildren(...cards);
    groupStatus.textContent = names.length + " Personen wurden auf " + count + " Gruppen verteilt.";
  });
  const canvas = panel.querySelector("[data-wheel-canvas]");
  const ctx = canvas.getContext("2d");
  const result = panel.querySelector("[data-wheel-result]");
  const spinButton = panel.querySelector("[data-wheel-spin]");
  const palette = ["#ffce00","#111111","#2bb9c2","#e9a23b","#7c62a3","#e66b6b","#5b8c5a","#4b78a8"];
  let wheelAngle = 0;
  let wheelBusy = false;
  try { namesField.value = localStorage.getItem("deutsch9-rad:" + location.pathname) || ""; } catch (error) {}
  const wheelNames = () => namesField.value.split(/\r?\n/).map(name => name.trim()).filter(Boolean);
  const drawWheel = () => {
    const list = wheelNames();
    ctx.clearRect(0,0,600,600);
    if (!list.length) {
      ctx.beginPath(); ctx.arc(300,300,288,0,Math.PI*2); ctx.fillStyle="#eee"; ctx.fill();
      ctx.fillStyle="#111"; ctx.font="800 18px Montserrat, sans-serif"; ctx.textAlign="center"; ctx.fillText("Namen eintragen",300,312); return;
    }
    const arc = Math.PI*2/list.length;
    list.forEach((name,index) => {
      const start = -Math.PI/2 + index*arc;
      ctx.beginPath(); ctx.moveTo(300,300); ctx.arc(300,300,288,start,start+arc); ctx.closePath();
      ctx.fillStyle = palette[index%palette.length]; ctx.fill();
      ctx.strokeStyle="#fff"; ctx.lineWidth=2; ctx.stroke();
      ctx.save(); ctx.translate(300,300); ctx.rotate(start+arc/2);
      ctx.textAlign="right"; ctx.textBaseline="middle";
      ctx.fillStyle = palette[index%palette.length]==="#111111" ? "#fff" : "#111";
      ctx.font = "800 " + Math.max(18,Math.min(30,300/list.length)) + "px Montserrat, sans-serif";
      ctx.fillText(name.slice(0,20),260,0); ctx.restore();
    });
    ctx.beginPath(); ctx.arc(300,300,38,0,Math.PI*2); ctx.fillStyle="#fff"; ctx.fill(); ctx.strokeStyle="#111"; ctx.lineWidth=3; ctx.stroke();
  };
  namesField.addEventListener("input", () => {
    try { localStorage.setItem("deutsch9-rad:" + location.pathname, namesField.value); } catch (error) {}
    drawWheel();
  });
  drawWheel();
  spinButton.addEventListener("click", () => {
    const list = wheelNames();
    if (wheelBusy || !list.length) { if (!list.length) { result.textContent = "Trage zuerst Namen ein."; namesField.focus(); } return; }
    wheelBusy = true; result.textContent = ""; playToolTone("spin");
    const picked = Math.floor(Math.random()*list.length);
    const arc = Math.PI*2/list.length;
    const targetAngle = ((-((picked+.5)*arc) % (Math.PI*2)) + Math.PI*2) % (Math.PI*2);
    wheelAngle += Math.PI*2*6 + ((targetAngle - (wheelAngle % (Math.PI*2)) + Math.PI*2) % (Math.PI*2));
    canvas.style.transition = "transform 4.2s cubic-bezier(.12,.72,.15,1)";
    canvas.style.transform = "rotate(" + wheelAngle + "rad)";
    window.setTimeout(() => { result.textContent = "Ausgewählt: " + list[picked]; wheelBusy = false; playToolTone("winner"); }, 4300);
  });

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

  const startButton = document.querySelector("[data-start]");
  const previousButton = controls.querySelector("[data-prev]");
  const nextButton = controls.querySelector("[data-next]");
  const exitPresentationButton = controls.querySelector("[data-exit]");
  const slideCount = controls.querySelector("[data-count]");
  let activeSlideIndex = 0;
  let presentationOpen = false;

  const showSlide = index => {
    activeSlideIndex = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeSlideIndex));
    if (slideCount) slideCount.textContent = (activeSlideIndex + 1) + " / " + slides.length;
    if (previousButton) previousButton.disabled = activeSlideIndex === 0;
    if (nextButton) nextButton.disabled = activeSlideIndex === slides.length - 1;
  };

  const enterPresentation = () => {
    presentationOpen = true;
    document.body.classList.add("presentation-active");
    controls.hidden = false;
    showSlide(activeSlideIndex);
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  };

  const leavePresentation = () => {
    presentationOpen = false;
    document.body.classList.remove("presentation-active");
    controls.hidden = true;
    slides.forEach(slide => slide.classList.remove("is-active"));
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    if (startButton) startButton.focus();
  };

  if (startButton) startButton.addEventListener("click", () => { activeSlideIndex = 0; enterPresentation(); });
  if (previousButton) previousButton.addEventListener("click", () => showSlide(activeSlideIndex - 1));
  if (nextButton) nextButton.addEventListener("click", () => showSlide(activeSlideIndex + 1));
  if (exitPresentationButton) exitPresentationButton.addEventListener("click", leavePresentation);
  document.addEventListener("keydown", event => {
    if (!presentationOpen || event.target.closest("input, textarea, select, [contenteditable=true]")) return;
    if (event.key === "Escape") { event.preventDefault(); leavePresentation(); }
    else if (event.key === "ArrowRight" || event.key === " " || event.key === "PageDown") { event.preventDefault(); showSlide(activeSlideIndex + 1); }
    else if (event.key === "ArrowLeft" || event.key === "PageUp") { event.preventDefault(); showSlide(activeSlideIndex - 1); }
  });

})();