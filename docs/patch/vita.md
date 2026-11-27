---
title: Plastic Memories English Patch PS Vita
description: The main download page for the Plastic Memories English Patch released by the Isla Execution Squad.
image: https://www.islaexecutionsquad.com/assets/images/vitadl.webp
keywords:
  - Isla Execution Squad
  - Plastic Memories
  - Visual Novel
  - PS Vita
  - Vita

hide:
  - toc
---
<style>
  h1 { font-weight: bold; font-family: "PirulenRegular", sans-serif; letter-spacing: 1px; text-align: center; }
</style>
<script>
// (the v1 release by its tag: newer releases hold only the PC patch)
fetch("https://api.github.com/repos/islaexecutionsquad/website/releases/tags/v1")
  .then(res => (res.ok ? res.json() : null))
  .then(rel => {
    const el = document.getElementById("vita");
    if (!el) return;
    const asset = rel && Array.isArray(rel.assets) ? rel.assets.find(a => a.name === "Vita.7z") : null;
    el.innerText = asset ? asset.download_count + " times" : "many times";
  })
  .catch(() => {
    const el = document.getElementById("vita");
    if (el) el.innerText = "many times";
  });
</script>
# PlayStation Vita Patch

<div class="patch-page">
  <div class="patch-hero">
    <div class="patch-hero-cover">
      <a href="https://github.com/IslaExecutionSquad/website/releases/download/v1/Vita.7z">
        <img src="/assets/images/vitadl.webp" alt="Plastic Memories PlayStation Vita English Patch" class="project-img">
      </a>
    </div>
    <div class="patch-hero-body">
      <div class="patch-meta">
        <span class="patch-badge">Latest · V1.0.1</span>
        <span class="patch-date">April 1st, 2025</span>
      </div>
      <h2 class="patch-hero-title">PlayStation Vita English Patch</h2>
      <ul class="patch-notes">
        <li>Unlocked previously unavailable DLC content.</li>
        <li>Changed how the patch archive is loaded.</li>
      </ul>
      <div class="patch-actions">
        <a href="https://github.com/IslaExecutionSquad/website/releases/download/v1/Vita.7z" class="md-button md-button--primary">Download v1.0.1</a>
        <a href="/install-guide/vita" class="md-button">Install Guide</a>
      </div>
      <p class="patch-stats">Downloaded <strong id="vita">many times</strong> since April 1st, 2025.</p>
    </div>
  </div>

  <div class="patch-card">
    <div class="patch-card-content">
      <div class="patch-meta">
        <span class="patch-badge patch-badge--muted">Legacy · V1.0.0</span>
        <span class="patch-date">December 23rd, 2022</span>
      </div>
      <h3 class="patch-card-title">Initial Release</h3>
      <ul class="patch-notes">
        <li>Original PlayStation Vita English patch release.</li>
      </ul>
    </div>
    <div class="patch-card-footer">
      <div class="patch-actions">
        <a href="https://drive.google.com/file/d/1PLPNwsTo-y_bxWUZx62l8e0xzMi2gVR0/view?usp=drive_link" class="md-button">Download v1.0.0</a>
      </div>
    </div>
  </div>

  <div class="patch-notice">
    <h2>Notice</h2>
    <ul>
      <li>This download is for the patch only. No downloads for the game are hosted on this website.</li>
      <li>Instructions to install the patch can be found <a href="/install-guide/vita">here</a>.</li>
      <li>Questions? Check our <a href="/install-guide/faq">FAQ section</a>, or ask in our <a href="https://discord.gg/A65RE2CMFn">Discord</a>!</li>
    </ul>
  </div>
</div>
