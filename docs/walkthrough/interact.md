---
title: Interaction Mode
description: A short guide to Plastic Memories Interaction Mode and a lost demo.
image: https://www.islaexecutionsquad.com/assets/images/image12.webp
keywords:
  - Isla Execution Squad
  - Plastic Memories
  - Visual Novel
  - PS Vita
  - PlayStation Vita
  - Unity Demo
---
<style>
  h1 { text-align: center; }
  h2 { text-align: center; }

        .content {
            padding: 12px 0 20px;
        }
        .game-container {
            width: 100%;
            max-width: 1120px;
            margin: 0 auto;
            position: relative;
        }
        .game-frame {
            display: block;
            width: 100%;
            aspect-ratio: 16 / 9;
            height: auto;
            border: 0;
            border-radius: 10px 10px 0 0;
            background: #000;
            box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
        }
        .costume-ribbon {
            background: rgba(20, 22, 30, 0.92);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-top: 0;
            border-radius: 0 0 10px 10px;
            padding: 8px 10px;
            box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
        }
        .costume-strip {
            display: flex;
            align-items: center;
            gap: 6px;
            overflow-x: auto;
            padding: 3px 2px 4px;
            scrollbar-width: thin;
            scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
        }
        .costume-tile {
            flex: 1 0 50px;
            max-width: 66px;
            aspect-ratio: 1 / 1;
            padding: 3px;
            border-radius: 9px;
            border: 2px solid rgba(255, 255, 255, 0.18);
            background: #fff;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease, opacity 0.14s ease;
        }
        .costume-tile img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: contain;
            pointer-events: none;
            border-radius: 6px;
            margin: 0 !important;
        }
        .costume-tile:hover:not(:disabled) {
            transform: translateY(-2px);
            border-color: #ff8aa5;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35);
        }
        .costume-tile.active {
            border-color: #ff5f87;
            box-shadow: 0 0 0 2px rgba(255, 95, 135, 0.35), 0 4px 12px rgba(0, 0, 0, 0.4);
        }
        .costume-tile:disabled {
            opacity: 0.6;
            cursor: wait;
        }
</style>

# Interaction Mode[^1]
<div class="content">
    <div class="game-container">
        <iframe id="interactFrame" class="game-frame" src="/walkthrough/interact/game.html" title="Plastic Memories Interaction Mode Web Demo" allow="fullscreen; autoplay" allowfullscreen></iframe>
        <div class="costume-ribbon" aria-label="Isla outfit selector">
            <div id="ribbonCostumeStrip" class="costume-strip"></div>
        </div>
    </div>
</div>
<script>
(function () {
    var COSTUMES = [
        { id: "aa", name: "Winter Work Outfit" },
        { id: "ab", name: "Summer Work Outfit" },
        { id: "ac", name: "Ribbon Blouse Set" },
        { id: "ad", name: "Cardigan Set" },
        { id: "ae", name: "T-shirt Set" },
        { id: "af", name: "Dress" },
        { id: "ag", name: "Yukata" },
        { id: "ah", name: "Bikini" },
        { id: "ai", name: "Nurse Costume" },
        { id: "aj", name: "Training Outfit" },
        { id: "ak", name: "Button-up Shirt" },
        { id: "al", name: "Bunny Costume" },
        { id: "am", name: "Waitress Costume" },
        { id: "an", name: "Cheongsam" },
        { id: "ao", name: "Tennis Outfit" }
    ];
    var frame = document.getElementById("interactFrame");
    var strip = document.getElementById("ribbonCostumeStrip");
    if (!frame || !strip) return;

    var tiles = {};
    COSTUMES.forEach(function (c, i) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "costume-tile" + (i === 0 ? " active" : "");
        btn.title = c.name;
        btn.setAttribute("aria-label", c.name);
        var img = document.createElement("img");
        img.src = "/walkthrough/interact/icons/" + c.id + ".webp";
        img.alt = c.name;
        btn.appendChild(img);
        btn.addEventListener("click", function () {
            if (frame.contentWindow) {
                frame.contentWindow.postMessage({ type: "set-outfit", id: c.id }, "*");
            }
        });
        strip.appendChild(btn);
        tiles[c.id] = btn;
    });

    window.addEventListener("message", function (e) {
        var msg = e.data;
        if (!msg || msg.type !== "outfit-state") return;
        Object.keys(tiles).forEach(function (k) {
            tiles[k].classList.toggle("active", k === msg.id);
            tiles[k].disabled = !!msg.busy;
        });
    });
})();
</script>
<!-- ??? tip "Interaction Mode Demo"
    Cool huh? This is unplayable on the offical website for the Plastic Memories Visual Novel. If you found this you get a cookie. Let us know in our Discord what you think! -->

- Interaction Mode is accessed following each event.  
- Interaction Mode can be exited by holding the Circle (B) button, Z key, or Cross on PS Vita.
- Interaction Mode allows the player to utilize various elements to get different reactions out of Isla.  
- Using the D-pad’s up or down buttons moves the camera focus in the desired direction, while the Square and Triangle buttons zoom in and out respectively.  
- Pressing the Right Bumper or clicking the shirt icon takes the player to a menu that outlines currently unlocked costumes, and allows them to select from whichever one they please.  
- Interaction Mode has three main elements: Emotion, Touching, and Costumes.  
- Each of these elements combine to generate Isla’s reactions.  
  

### Emotion

- Isla has three emotions she can express:  
    - Cold: Stone-faced. Isla wears this expression when the player has gained 7 points or less.  
    - Happy: A gentle smile. Isla wears this expression when the player has gained between 8 and 20 points.  
    - Overjoyed: Blushing cheeks, usually with her arms held up excitedly. Isla wears this expression when the player has gained 21 or more points.  
- These expressions are soft point counters, and the only indication the game gives the player for what ending they will currently get.

<div class="steam-container">
    <div class="game-content2">
        <div class="game-item2">
            <img src="/assets/images/image13.webp" style="width: 213px;" class="game-image">
        </div>
        <div class="game-item2">
            <img src="/assets/images/image6.webp" style="width: 200px;" class="game-image">
        </div>
        <div class="game-item2">
            <img src="/assets/images/image14.webp" style="width: 200px;" class="game-image">
        </div>
    </div>
</div>
<br>

<!-- ![Cold](/assets/images/image13.webp)
![Happy](/assets/images/image6.webp)
![Overjoyed](/assets/images/image14.webp) -->

### Touching

- By using the touchscreen or clicking the mouse, the player can touch Isla. Touches include taps and holds.

<div class="steam-container">
    <div class="game-content2">
        <div class="game-item2">
            <img src="/assets/images/image7.webp" style="width: 200px;" class="game-image">
        </div>
        <div class="game-item2">
            <img src="/assets/images/image11.webp" style="width: 380px;" class="game-image">
        </div>
    </div>
</div>
<br>

- Isla has five areas that react uniquely to being touched: head, body, legs, left arm, and right arm.  
- Some reactions are universal, and will occur regardless of emotion, area, or touch type. These include:

    - “Hmph.”  
    - “Ehehe.”  
    - “Uwah, you surprised me!”  
    - “Do you… want to hold hands?”  
    - “Geez, don’t tease me like that.”  
    - “Mhm!”  
    - “Wooh!”  
    - “Sure, I’ll pour some tea.”  
    - “Hm?”  
    - “What is it?”


- Isla’s emotion combines with the area touched to create unique reactions.  
    - Cold: Four unique reactions per area, 20 total.  
    - Happy: Five unique reactions per area, 25 total.  
    - Overjoyed: Six unique reactions per area, 30 total.  
- Unique reactions are generally split between tap and hold reactions.  
- Reactions are randomized with each touch, so it may take several tap/hold cycles in each given area to generate all unique responses.

### Costumes

- Accessed with the Right Bumper or clicking on the shirt icon.  
- There are 15 total costumes, with 13 acting as rewards for specific event completions.  
- Some are simply cosmetic, but there are several costumes that can elicit unique reactions.  
- The costumes with unique lines are:  

    - Yukata  
    - Bikini  
    - Nurse Costume  
    - Bunny Costume  
    - Waitress Costume  
    - Cheongsam  
    - Tennis Outfit

- Each of these costumes provide two unique reactions with either touch type, in any area, as long as Isla’s emotion is Happy or Overjoyed.  
- As with other unique reactions, they are entirely random, so it may take several touches to find them.

[^1]: The Interaction Mode demo used on this page was found on [MAGES' official website](https://game.mages.co.jp/plastic-memories/system/) for the game, however the demo is non-functional there due to some files being misnamed.<br>
    - Translated into English by Isla Execution Squad. It uses WebGL Unity 5.4.0f.<br>
    - The demo can be experienced outside of this page [here](/walkthrough/interact/game.html).