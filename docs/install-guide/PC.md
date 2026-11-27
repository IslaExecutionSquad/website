---
description: Plastic Memories PC Install Guide
image: https://www.islaexecutionsquad.com/assets/images/steam_library_no_logo.webp
keywords:
  - Isla Execution Squad
  - Plastic Memories
---
<style>
  h1 { text-align: center; }
  h2 { text-align: center; }
</style>
Prerequisites:  
PC Conversion of the Game (For legal reasons a download link is not included in this manual.)  
A graphics card with Vulkan support (most cards from 2012 or newer).

1. Download **PC.zip** from the [PC patch page](/patch/pc).
2. Extract the contents of PC.zip into the PC Conversion's folder: the one that contains the **windata** folder.
    - Windows can open .zip files on its own: right click PC.zip, select "Extract All...", and choose the PC Conversion's folder.
    - This adds **PlaMemo.exe** and an **eng** folder. No game files are replaced, so the original "Plastic Memories.exe" still runs the Japanese game.
3. Run **PlaMemo.exe**.
4. The game boots to the MAGES logo with English text. Saves, settings and trophies are kept in a **save** folder next to PlaMemo.exe.

    <div class="image-container">
    <img src="/assets/images/image19.webp" style="width: 800px;" alt="MAGES logo">
    </div>

    <span class="c27"> 
    Your game should boot to this logo.
    </span>

!!! tip ""
    The port's own settings (upscaling, render resolution, frame rate, sharp text, controls, Discord status, the trophy list and more) are in Config > **ADDONS**.

!!! note ""
    Movies and their English subtitles play without a codec pack, and DirectX or Visual C++ installs are no longer needed.  
    If PlaMemo.exe says it can't find the game data, check that the **windata** and **eng** folders sit next to it.

??? note "Version 1 install instructions and video tutorial (outdated)"
    These instructions are for the version 1 patch, **PC.7z**, which is still available on the [PC patch page](/patch/pc).

    Prerequisites:  
    K-Lite Codec Pack Basic to play video files, found [here](https://codecguide.com/download_k-lite_codec_pack_basic.htm).

    1. Replace the old Plastic Memories.exe with the new modified Plastic Memories.exe  
    2. Copy the windata folder into the same folder that contains the Plastic Memories.exe you just replaced. If you are asked to replace any files, do so.  
    3. Run the game. If you get an error saying d3dx9_43.dll or XINPUT1_3.dll was not found, install the legacy DirectX SDK, found [here](https://www.microsoft.com/en-us/download/details.aspx?id=35). The game will fail to launch and show a black screen if [Cyrillic](https://en.wikipedia.org/wiki/Cyrillic_script) characters are in the file path.  
    4. The three indications that you’ve correctly installed the patch are the window title being Plastic Memories English Patch, English system loading text, and the game booting to the MAGES logo.

    <div class="video-embed">
      <button type="button" class="yt-facade" aria-label="Play Version 1 PC installation video tutorial" onclick="var f=document.createElement('iframe');f.src='https://www.youtube.com/embed/rpSlt2uJkfw?autoplay=1';f.title=this.getAttribute('aria-label');f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;this.replaceWith(f);">
        <img src="https://i.ytimg.com/vi/rpSlt2uJkfw/maxresdefault.jpg" alt="Version 1 PC installation video tutorial">
        <span class="yt-play" aria-hidden="true"></span>
      </button>
    </div>

    In this video the PC port is incorrectly shown and referred to as “Plamemo.7z”, the name of the file currently is “PC Port.7z”.
