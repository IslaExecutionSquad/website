---
title: Plastic Memories English Patch PC and Linux
description: The main download page for the Plastic Memories English Patch released by the Isla Execution Squad.
image: https://www.islaexecutionsquad.com/assets/images/steam_library_english.webp
keywords:
  - Isla Execution Squad
  - Plastic Memories
  - Visual Novel
  - PC
  - Linux

hide:
  - toc
---
<style>
  h1 { font-weight: bold; font-family: "PirulenRegular", sans-serif; letter-spacing: 1px; text-align: center; }
</style>
<script>
const releaseAsset = (repo, tag, name) =>
  fetch(`https://api.github.com/repos/${repo}/releases/tags/${tag}`)
    .then(res => (res.ok ? res.json() : null))
    .then(rel => {
      if (!rel || !Array.isArray(rel.assets)) return null;
      const a = rel.assets.find(asset => asset.name === name);
      return a ? a.download_count : null;
    })
    .catch(() => null);

releaseAsset("islaexecutionsquad/website", "v2", "PC.zip").then(count => {
  const el = document.getElementById("pc-v2");
  if (el && count !== null) el.innerText = count + " times";
});

releaseAsset("islaexecutionsquad/website", "v1", "PC.7z").then(count => {
  const el = document.getElementById("pc-v1");
  if (el && count !== null) el.innerText = count + " times";
});

fetch("https://api.github.com/repos/shaggythecat/PlaMemo-Manual-Files/releases")
  .then(res => (res.ok ? res.json() : null))
  .then(data => {
    const el = document.getElementById("lutris");
    if (!el) return;
    const assets = Array.isArray(data) && data[0] && Array.isArray(data[0].assets) ? data[0].assets : [];
    const asset = assets.find(a => a.name === "PC.7z");
    el.innerText = asset ? asset.download_count + " times" : "many times";
  })
  .catch(() => {
    const el = document.getElementById("lutris");
    if (el) el.innerText = "many times";
  });
</script>
# PC Patch

<div class="patch-page">
  <div class="patch-hero">
    <div class="patch-hero-cover">
      <a href="https://github.com/IslaExecutionSquad/website/releases/download/v2/PC.zip">
        <img src="/assets/images/steam_library_english.webp" alt="Plastic Memories PC English Patch" class="project-img">
      </a>
    </div>
    <div class="patch-hero-body">
      <div class="patch-meta">
        <span class="patch-badge">Latest · V2.0.0</span>
        <span class="patch-date">November 26th, 2026</span>
      </div>
      <h2 class="patch-hero-title">Windows (PC) English Patch</h2>
      <ul class="patch-notes">
        <li>Quality of life update — no codec pack, DirectX, or Visual C++ installs required.</li>
        <li>Extracts cleanly alongside your existing game files without overwriting anything.</li>
      </ul>
      <div class="patch-actions">
        <a href="https://github.com/IslaExecutionSquad/website/releases/download/v2/PC.zip" class="md-button md-button--primary">Download v2.0.0</a>
        <a href="/install-guide/PC" class="md-button">Install Guide</a>
      </div>
      <p class="patch-stats">Downloaded <strong id="pc-v2">many times</strong> since November 26th, 2026.</p>
    </div>
  </div>

  <div class="patch-grid">
    <div class="patch-card">
      <div class="patch-card-content">
        <div class="patch-meta">
          <span class="patch-badge patch-badge--muted">Linux / Steam Deck</span>
          <span class="patch-date">Lutris Installer</span>
        </div>
        <h3 class="patch-card-title">Install via Lutris</h3>
        <ul class="patch-notes">
          <li>Automated setup for Linux desktops and Steam Deck.</li>
          <li>Handles Wine configuration, fixes, and patch installation automatically.</li>
        </ul>
      </div>
      <div class="patch-card-footer">
        <div class="patch-actions">
          <a href="https://lutris.net/games/plastic-memories/" class="md-button md-button--primary">Install using Lutris</a>
          <a href="/install-guide/linux" class="md-button">Linux Guide</a>
        </div>
        <p class="patch-stats">Installed via Lutris <strong id="lutris">many times</strong> since January 6th, 2024.</p>
      </div>
    </div>

    <div class="patch-card">
      <div class="patch-card-content">
        <div class="patch-meta">
          <span class="patch-badge patch-badge--muted">Legacy · V1.0.0</span>
          <span class="patch-date">December 23rd, 2023</span>
        </div>
        <h3 class="patch-card-title">Previous Release (PC.7z)</h3>
        <ul class="patch-notes">
          <li>Initial Windows PC release archive.</li>
          <li>Legacy installation steps are at the end of the <a href="/install-guide/PC">PC install guide</a>.</li>
        </ul>
      </div>
      <div class="patch-card-footer">
        <div class="patch-actions">
          <a href="https://github.com/IslaExecutionSquad/website/releases/download/v1/PC.7z" class="md-button">Download v1.0.0</a>
        </div>
        <p class="patch-stats">Downloaded <strong id="pc-v1">many times</strong> since April 1st, 2025.</p>
      </div>
    </div>
  </div>

  <div class="patch-notice">
    <h2>Notice</h2>
    <ul>
      <li>This download is for the patch only. No downloads for the game are hosted on this website.</li>
      <li>Questions? Check our <a href="/install-guide/faq">FAQ section</a>, or ask in our <a href="https://discord.gg/A65RE2CMFn">Discord</a>!</li>
      <li>Do not download pre-patched versions of the game — several sites distribute the game pre-patched, and we cannot confirm whether their files are safe.</li>
    </ul>
  </div>
</div>
