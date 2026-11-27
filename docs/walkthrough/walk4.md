---
title: Isla Route
description: The Isla Route starts after choosing in love during the fireworks, leading to events where your choices earn points that unlock one of three endings, along with CGs, diary entries, and costumes.
image: https://www.islaexecutionsquad.com/assets/images/image22.webp
keywords:
  - Isla Execution Squad
  - Plastic Memories
  - Visual Novel
  - PS Vita
  - PlayStation Vita
---
<style>
  h1 { text-align: center; }
  h2 { text-align: center; }

  .schedule-stage {
    position: relative;
    width: 100%;
    max-width: 960px;
    aspect-ratio: 960 / 544;
    margin: 16px auto;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.25);
    user-select: none;
    background: #fff;
  }
  .schedule-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
  }
  .schedule-isla {
    position: absolute;
    left: 3.125%;
    top: 0%;
    width: 50.833%;
    height: auto;
    pointer-events: none;
  }
  .schedule-cal {
    position: absolute;
    left: 47.396%;
    top: 5.882%;
    width: 52.604%;
    height: auto;
    pointer-events: none;
  }
  .schedule-cursor {
    position: absolute;
    width: 6.458%;
    height: 11.949%;
    background-image: url('/assets/schedule/cursor_strip.webp');
    background-size: 700% 100%;
    background-repeat: no-repeat;
    pointer-events: none;
    animation: schedule-marching 0.35s steps(7) infinite;
    transition: left 0.22s cubic-bezier(0.22, 1, 0.36, 1), top 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .schedule-today {
    position: absolute;
    width: 5.729%;
    height: auto;
    pointer-events: none;
    transform-origin: 50% 85%;
    animation: schedule-today-bounce 1.63s ease-in-out infinite;
    transition: left 0.22s cubic-bezier(0.22, 1, 0.36, 1), top 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .schedule-hit {
    position: absolute;
    width: 6.458%;
    height: 11.949%;
    background: transparent;
    border: 0;
    padding: 0;
    cursor: pointer;
    border-radius: 4px;
  }
  .schedule-hit:hover {
    background: rgba(235, 92, 140, 0.14);
  }
  @keyframes schedule-marching {
    from { background-position: 0% 0; }
    to   { background-position: 116.6667% 0; }
  }
  @keyframes schedule-today-bounce {
    0%, 61%     { transform: scale(1, 1); }
    64.3%       { transform: scale(0.8, 1.2); }
    67.3%       { transform: scale(1.2, 0.8); }
    69.4%, 100% { transform: scale(1, 1); }
  }
</style>
# Isla Route

- Begins automatically after selecting the “in love” option during the fireworks scene.  
- After a few story segments, you get sent to Schedule Mode.
<div class="schedule-stage" id="scheduleStage" aria-label="Interactive animated Schedule Mode preview">
  <img src="/assets/schedule/bg.webp" class="schedule-bg" alt="">
  <img src="/assets/schedule/isla.webp" class="schedule-isla" alt="Isla">
  <img src="/assets/schedule/calendar.webp" class="schedule-cal" alt="Schedule Mode Calendar">
  <div class="schedule-cursor" id="scheduleCursor"></div>
  <img src="/assets/schedule/today.webp" class="schedule-today" id="scheduleToday" alt="Today">
</div>
<script>
(function () {
  var stage = document.getElementById("scheduleStage");
  var cursor = document.getElementById("scheduleCursor");
  var today = document.getElementById("scheduleToday");
  if (!stage || !cursor || !today) return;

  // Exact cell centers from pm_schedule.psb.m.json (in 960x544 stage coordinates)
  // calendar origin=(249,240) at (704,272); cursor origin=(32,36); today origin=(27,31) offset=(20,-32)
  var cols = [504, 573, 642, 711, 780, 850, 919];
  var rows = [157, 232, 307, 382, 457];

  function cellPos(day) {
    return { x: cols[day % 7], y: rows[Math.floor(day / 7)] };
  }

  function selectDay(day) {
    var p = cellPos(day);
    cursor.style.left = ((p.x - 32) / 960 * 100).toFixed(3) + "%";
    cursor.style.top  = ((p.y - 36) / 544 * 100).toFixed(3) + "%";
    today.style.left  = ((p.x - 7) / 960 * 100).toFixed(3) + "%";
    today.style.top   = ((p.y - 63) / 544 * 100).toFixed(3) + "%";
  }

  for (var d = 1; d <= 23; d++) {
    (function (dayNum) {
      var p = cellPos(dayNum);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "schedule-hit";
      btn.title = "Day " + dayNum;
      btn.setAttribute("aria-label", "Select Day " + dayNum);
      btn.style.left = ((p.x - 32) / 960 * 100).toFixed(3) + "%";
      btn.style.top  = ((p.y - 36) / 544 * 100).toFixed(3) + "%";
      btn.addEventListener("click", function () { selectDay(dayNum); });
      stage.appendChild(btn);
    })(d);
  }

  selectDay(1);
})();
</script>
- You are given 23 days to select from 69 different events you can do with Isla.  
- These events are split between Work, Rest, Date, and Story, shown below.
<div class="image-container">
<img src="/assets/images/image41.webp" style="width: auto;" alt="Route Flow">
</div>
- You begin with a few events available and chain unlock them as you go.  
- Events provide 0-3 choices.  
- The basic purpose of Schedule Mode is to collect Isla points from your choices which, when totalled, determine your ending.  
- There are three Isla endings, which have the following conditions:  
    - Bad Ending: 7 points or less  
    - Neutral Ending: 8 points or more  
    - True Ending: 21 points or more and true end point


- Other rewards from completing events include CGs, diary entries, and costumes.  
- CGs are unique full-screen pictures depicting different segments in events.  
- Each event has a unique follow-up diary entry written by Isla.  
- CGs and diary entries can be viewed from the EXTRA menu.  
- Costumes are utilized in the Interaction Mode explained below.