/* © 2026 @web-super-coder. All Rights Reserved.

      This game contains original content created by
      @web-super-coder, as well as certain AI-assisted
      materials.

      Original content is protected by applicable
      copyright laws. Third-party materials remain
      subject to their respective licenses and rights.
*/
let box = document.querySelector(".tshirtC")
    let count = document.querySelector(".clickCounts")
    let selectTSColor = document.getElementById("select1");
    let sparkles = document.querySelector(".sparkle")
    let selectEColor = document.getElementById("effectColor")
    let effect = document.getElementById("Effect")
    let totalClicks = Number(localStorage.getItem("totalClicks")) || 0;
    let selectAvt = document.getElementById("avatarSelect")
function addClicks(amount) {
    clicks += amount;
    totalClicks += amount;

    count.textContent = m(clicks, decSettings);

    saveClicks();
    saveTotalClicks();
}    
    function saveTotalClicks() {
    localStorage.setItem("totalClicks", totalClicks);
} 
    selectEColor.addEventListener("change", function() {
      let selectedColor = selectEColor.value;
      effect.src = `effects/beginner effects/${selectedColor}.gif`;
      saveEffectC()
      if(selectedColor=="green") {
        effect.style.opacity = 0.8;
      }
    });
    
      let saved = document.cookie
        .split("; ")
        .find(row => row.startsWith("clicks="));

      let clicks = Number(localStorage.getItem("clicks")) || 0;

      count.textContent = clicks;
      function saveClicks() {
        localStorage.setItem("clicks", clicks);
      }
function m(n, decimals = 2) {
    if (!Number.isFinite(Number(n))) return "0";

    decimals = Number(decimals);

    if (!Number.isFinite(decimals)) decimals = 2;

    decimals = Math.max(0, Math.min(100, Math.floor(decimals)));
    n = Number(n);

    decimals = Math.max(0, Math.min(100, Math.floor(Number(decimals) || 0)));

    const suffixes = ["", "k", "M", "B", "T", "Qa", "Qi", "SX", "SP", "Oc", "No", "Dc"];

    let tier = Math.floor(Math.log10(Math.abs(n)) / 3);
    tier = Math.max(0, Math.min(tier, suffixes.length - 1));

    let scaled = n / Math.pow(1000, tier);

    if (Math.abs(scaled) >= 999.995 && tier < suffixes.length - 1) {
        tier++;
        scaled = n / Math.pow(1000, tier);
    }

    return scaled.toFixed(decimals) + suffixes[tier];
}
    document.addEventListener("keydown", function(event) {
  if (event.code === "Space") {
    event.preventDefault();
    if (event.repeat) return;
    let amount = 1 + upgrades;
    addClicks(amount)
  }
});
    box.addEventListener("click", function() {
      let amount = 1 + upgrades;
      addClicks(amount)
    });
    box.addEventListener("click", function () {
      box.classList.remove("shake");
      void box.offsetWidth;
      box.classList.add("shake");
});
    document.addEventListener("keyup", function (event) {
      if(event.key === " "){
      box.classList.remove("shake");
      void box.offsetWidth;
      box.classList.add("shake");
      }
});
    box.addEventListener("animationend", function () {
      box.classList.remove("shake");
});
const amt = document.getElementById("amountBuy");
const price = document.querySelector(".price");
const buyB = document.getElementById("buyButton");
const upgradeNum = document.querySelector(".upgradeNum");
let priceMultiplier = Number(localStorage.getItem("priceMultiplier")) || 50;
let upgrades = Number(localStorage.getItem("upgrades")) || 0;

upgradeNum.textContent = m(upgrades,decSettings);
amt.addEventListener("input", function () {
  if (this.value === "") return;
  if (Number(this.value) > 1000000000) {
    this.value = "1000000000";
  } else if (Number(this.value) < 0) {
    this.value = "0";
  }
});
amt.addEventListener("keydown", function(event) {
  if (event.key === "e" || event.key === "E" || event.key === "+" || event.key === "-"|| event.key === "."|| event.key === ",") {
    event.preventDefault();
    decs.value = "";
  }
});
    let savedUpgrade = document.cookie
      .split("; ")
      .find(row => row.startsWith("upgrades="));
      upgradeNum.textContent = m(upgrades,decSettings);
      function saveUpgrades() {
        localStorage.setItem("upgrades", upgrades);
      }
amt.addEventListener("input", function () {
    const priceValue = Number(amt.value) * priceMultiplier;
    price.textContent = m(priceValue, decSettings);
});
buyB.addEventListener("click", function () {
  const amount = Number(amt.value);
    const priceValue = Math.floor(amount * priceMultiplier);
    if (!Number.isInteger(amount) || amount <= 0) {
        return;
    }
    if (clicks >= priceValue) {
        clicks -= priceValue;
        upgrades += amount;
        upgradeNum.textContent = m(upgrades,decSettings);;
        priceMultiplier *= 1.2;
        count.textContent = clicks;
        price.textContent = Math.floor(amount * priceMultiplier);
        localStorage.setItem("clicks", clicks);
        localStorage.setItem("upgrades", upgrades);
        localStorage.setItem("priceMultiplier", priceMultiplier);
    }
    else {
      
    }
});
  const buyMenu = document.getElementById("buyMenu");
  let rankTxt = document.getElementById("rankTxt")

/* download idea
            const downloadButton = document.getElementById("downloadB");
    <a download="">
      <button id="downloadB">download file</button>
    </a>
downloadButton.addEventListener("click", function () {
    // txt file 
    const saveData =
        "Clicker Game Save\n" +
        "Clicks: " + clicks + "\n" +
        "Upgrades: " + upgrades + "\n" +
        "Price Multiplier: " + priceMultiplier;

    const blob = new Blob(
        [saveData],
        { type: "text/plain;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "clicker-save.txt";

    link.click();

    URL.revokeObjectURL(url);
});
*/
/*other stuff*/
var Interval = window.setInterval(each, 50);
var decSettings = localStorage.getItem("decimalSettings") || 2;
function each(){
  count.textContent = m(clicks,decSettings);
  box.blur();
  updateRank();
  const windowWidth = window.matchMedia("(max-width: 600px)");
  if(!windowWidth.matches) {
  let shopButton = document.getElementById("shopButton");
  shopButton.style.display = "none";
}
else {
  let shopButton = document.getElementById("shopButton");
  shopButton.style.display = "block"
}
};
window.onload = each;
var decs = document.getElementById("deciSettings")
decs.addEventListener("keydown", function(event) {
  if (event.key === "e" || event.key === "E" || event.key === "+" || event.key === "-"|| event.key === "."|| event.key === ",") {
    event.preventDefault();
    amt.value = "";
  }
});
decs.addEventListener("input", function() {
    decSettings = Math.max(0, Math.min(50, Number(decs.value) || 0));

    localStorage.setItem("decimalSettings", decSettings);

    const priceValue = Number(amt.value) * priceMultiplier;

    price.textContent = m(priceValue, decSettings);
    upgradeNum.textContent = m(upgrades, decSettings);

    count.textContent = m(clicks, decSettings);

    updateACDisplay();
});
decs.addEventListener("input", function () {
  if (this.value === "") return;
  if (Number(this.value) > 50) {
    this.value = "50";
    decSettings = "50";
  } else if (Number(this.value) < 0) {
    this.value = "0";
  }
});


(() => {
    let lastSparkle = 0;

    const sparkleDelay = 3;
    const maxSparkles = 80;
    const sparkleLifetime = 2000;

    function createSparkle(x, y) {
        const sparkle = document.createElement("div");

        sparkle.className = "mouse-sparkle";

        const size = Math.random() * 15 + 10;

        Object.assign(sparkle.style, {
            position: "fixed",
            left: `${x}px`,
            top: `${y}px`,
            width: `${size}px`,
            height: `${size}px`,
            background: "radial-gradient(circle, #ffe605, transparent)",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: "99999",
            opacity: "1",
            transform: "scale(1)",
            transition: `opacity ${sparkleLifetime}ms ease-out, transform ${sparkleLifetime}ms ease-out`
        });

        document.body.appendChild(sparkle);

        // Guaranteed removal
        requestAnimationFrame(() => {
            sparkle.style.opacity = "0";
            sparkle.style.transform = "scale(0)";
        });

        setTimeout(() => {
            sparkle.remove();
        }, sparkleLifetime);

        // Limit the number of mouse sparkles
        const allSparkles = document.querySelectorAll(".mouse-sparkle");

        if (allSparkles.length > maxSparkles) {
            allSparkles[0].remove();
        }
    }

    document.addEventListener("mousemove", (e) => {
        const now = performance.now();

        if (now - lastSparkle < sparkleDelay) return;

        lastSparkle = now;

        createSparkle(
            e.clientX + (Math.random() * 12 - 0),
            e.clientY + (Math.random() * 12 - 0)
        );
    });
    window.addEventListener("focus", () => {
        lastSparkle = 0;
    });
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            lastSparkle = 0;
        }
    });
    document.addEventListener("mouseenter", () => {
        lastSparkle = 0;
    });
})();

let effectC = localStorage.getItem("effectColor") || "red";
selectEColor.value = effectC;
effect.src = `effects/beginner effects/${effectC}.gif`;
function saveEffectC() {
    effectC = selectEColor.value;
    localStorage.setItem("effectColor", effectC);
}

function rankT(amtClick,amtUpgrade,rank) {
  if(totalClicks >= amtClick) {
    if(upgrades >= amtUpgrade) {
      rankTxt.textContent = rank;
    }
  };
};
function updateRank() {
rankT(0,0,"Just Started")
rankT(100,1,"Played The Game Before")
rankT(1000,0,"Noob")
rankT(5000,0,"Beginner")
rankT(30000+0,0,"Pretty Mid")
rankT(50000,0,"Grinder")
rankT(100000,0,"SUPER Grinder")
rankT(200000,0,"ULTRA Grinder")
rankT(300000,0,"TRYHARD Grinder")
rankT(500000,0,"ULTRAMATE GRINDER")
rankT(1000000,0,"Have Some Aura")
rankT(5000000,0,"Kinda Pro")
rankT(7500000,0,"hmm")
rankT(10000000,0,"PRO")
rankT(15000000,0,"GREAT PRO")
rankT(20000000,0,"SUPER PRO")
rankT(30000000,0,"WOW PRO")
rankT(50000000,0,"ULTRA PRO")
rankT(100000000,0,"ULTRAMATE PRO")
rankT(120000000,0,"SUPER ULTRAMATE PRO")
rankT(150000000,0,"GLOBE PRO")
rankT(200000000,0,"WORLD PRO")
rankT(250000000,0,"Soon At Champions...")
rankT(300000000,0,"Rly Soon Champions")
rankT(400000000,0,"OMG ULTRAMATE PRO")
rankT(500000000,0,"CHAMPIONS")
rankT(750000000,0,"GLOBE CHAMPIONS")
rankT(1000000000,0,"WORLD CHAMPIONS")
rankT(1250000000,0,"SUPER CHAMPIONS")
rankT(1500000000,0,"ULTRA CHAMPIONS")
rankT(1750000000,0,"ULTRAMATE CHAMPIONS")
rankT(2000000000,0,"ULTRASUPER CHAMPIONS")
rankT(3500000000,0,"EPIC")
rankT(4500000000,0,"SUPER EPIC")
rankT(5500000000,0,"ULTRAMATE EPIC")
rankT(6000000000,0,"MYTHIC")
rankT(7000000000,0,"SUPER MYTHIC")
rankT(9000000000,0,"ULTRA MYTHIC")
rankT(10000000000,0,"!BILLION!")
rankT(12500000000,0,"ULTRAMATE MYTHIC")
rankT(17500000000,0,"LEGANDARY")
rankT(20000000000,0,"SUPER LEGANDARY")
rankT(25000000000,0,"ULTRA LEGANDARY")
rankT(30000000000,0,"ULTRAMATE LEGENDARY")
rankT(300000000000,0,"the next one will take a long time")
rankT(30000000000,0,"ULTRAMATE LEGENDARY")
rankT(50000000000,0,"RAREST CHAMPIONS")
rankT(60000000000,0,"Becoming a legend 7B")
rankT(70000000000,0,"LEGEND")
rankT(80000000000,0,"TRUE LEGEND")
rankT(90000000000,0,"SUPER LEGEND")
rankT(100000000000,0,"ULTRA LEGEND")
rankT(150000000000,0,"ULTRAMATE LEGEND")
rankT(200000000000,0,"NEVER ENDING LEGEND")
rankT(300000000000,0,"LEGEND AURA FOR U")
rankT(400000000000,0,"AURA KING/QUEEN")
rankT(450000000000,0,"AURA BILLIONARE")
rankT(500000000000,0,"U OWN A PLANET")
rankT(600000000000,0,"AURA SOLAR")
rankT(800000000000,0,"SOON 10B!!!")
rankT(1000000000000,0,"CRAZY PLAYER")
rankT(1500000000000,0,"NEVER ENDING RANK")
rankT(4000000000000,0,"TRUE NEVER ENDING")
rankT(9000000000000,0,"ez player")
rankT(10000000000000,0,"ALL AURA TRANSFER")
}
// saves 2
const shirtColors = ["red", "blue", "cyan", "green", "lime", "orange", "pink", "purple", "black", "white", "yellow"];
let tShirtColor = (localStorage.getItem("TShirtColor") || "red").toLowerCase();
if (!shirtColors.includes(tShirtColor)) tShirtColor = "red";
let avatarType = localStorage.getItem("avatarType") === "cat" ? "cat" : "character";

function getAvatarPath(color, type) {
    const requestedColor = (color || "red").toLowerCase();
    const safeColor = shirtColors.includes(requestedColor) ? requestedColor : "red";
    const safeType = type === "cat" ? "cat" : "character";
    const fileColor = safeType === "cat"
        ? safeColor
        : safeColor.charAt(0).toUpperCase() + safeColor.slice(1);
    return `Avatar/${safeType}/${fileColor}Sh.gif`;
}

selectTSColor.value = tShirtColor;
selectAvt.value = avatarType;

function saveTShirtC() {
    const selectedColor = selectTSColor.value.toLowerCase();
    tShirtColor = shirtColors.includes(selectedColor) ? selectedColor : "red";
    localStorage.setItem("TShirtColor", tShirtColor);
    box.src = getAvatarPath(tShirtColor, avatarType);
}

function saveAvatarType() {
    avatarType = selectAvt.value === "cat" ? "cat" : "character";
    localStorage.setItem("avatarType", avatarType);
    box.src = getAvatarPath(tShirtColor, avatarType);
}
selectTSColor.addEventListener("change", saveTShirtC);
selectAvt.addEventListener("change", saveAvatarType);
box.src = getAvatarPath(tShirtColor, avatarType);
//infoMenu
let infoBtn = document.getElementById("infoBtn");
let infoMenu = document.getElementById("infoMenu");
let closeInfoBtn = document.getElementById("closeInfoBtn");

infoBtn.addEventListener("click", function () {
    infoMenu.classList.toggle("show");
});

closeInfoBtn.addEventListener("click", function () {
    infoMenu.classList.remove("show");
});
let html = document.getElementsByTagName("html")[0];
let bgChoose1 = document.getElementById("bgColor1");
let bgChoose2 = document.getElementById("bgColor2");
let bgSave1 = localStorage.getItem("bgColor1") || "red";
let bgSave2 = localStorage.getItem("bgColor2") || "blue";
bgChoose1.value = bgSave1;
bgChoose2.value = bgSave2;
html.style.backgroundImage = `linear-gradient(270deg,${bgSave1}, ${bgSave2})`;
function changeColorBG() {
    let color1 = bgChoose1.value;
    let color2 = bgChoose2.value;
    html.style.backgroundImage = `linear-gradient(270deg,${color1}, ${color2})`;
    localStorage.setItem("bgColor1", color1);
    localStorage.setItem("bgColor2", color2);
}
window.changeColorBG = changeColorBG;
decs.value = decSettings
//open menu

let openMBtn = document.getElementById("settingsArrow");
let isAnimatingBMg = false;

openMBtn.addEventListener("click", function() {
    if(isAnimatingBMg) return;
    isAnimatingBMg = true;
    if(buyMenu.classList.contains("closed")) {
        buyMenu.classList.remove("closed");
        buyMenu.classList.add("openA");
        openMBtn.classList.remove("bounce2", "bounce2S");
        openMBtn.classList.add("bounce1");
        openMBtn.classList.add("bounce2S");
    } else if(buyMenu.classList.contains("open")) {
        buyMenu.classList.remove("open");
        buyMenu.classList.add("closedA");
        openMBtn.classList.remove("bounce1", "bounce1S");
        openMBtn.classList.add("bounce2");
        openMBtn.classList.add("bounce1S");
    } else {
        isAnimatingBMg = false;
    }
});

buyMenu.addEventListener("animationend", function(e) {
    if(e.target !== buyMenu) return;
    if(e.animationName === "openMenu") {
        buyMenu.classList.remove("openA");
        buyMenu.classList.add("open");
        isAnimatingBMg = false;
    }
    if(e.animationName === "closeMenu") {
        buyMenu.classList.remove("closedA");
        buyMenu.classList.add("closed");
        isAnimatingBMg = false;
    }
});

const amountAC = document.getElementById("amountAC");
const buyAC = document.getElementById("buyAC");

// Load saved data
let autoclickers =
    Number(localStorage.getItem("autoclickers")) || 0;

let acPriceMultiplier =
    Number(localStorage.getItem("acPriceMultiplier")) || 100;

// Display elements (create these in HTML below)
const acNumDisplay = document.getElementById("acNum");
const acPriceDisplay = document.getElementById("acPrice");

// Initial display
function updateACDisplay() {
    if (acNumDisplay) {
        acNumDisplay.textContent = m(autoclickers, decSettings);
    }

    if (acPriceDisplay) {
        if (!amountAC.value || Number(amountAC.value) === 0) {
          return;
        }
        const amount = Math.max(0, Number(amountAC.value) || 0);
        acPriceDisplay.textContent =
            m(Math.floor(amount * acPriceMultiplier), decSettings);
    }
}

// Save AutoClicker data
function saveAC() {
    localStorage.setItem("autoclickers", autoclickers);
    localStorage.setItem("acPriceMultiplier", acPriceMultiplier);
}

// Validate amount input
amountAC.addEventListener("input", function() {
    let value = Number(this.value);

    if (value > 1000000000) {
        this.value = "1000000000";
    }

    if (value < 0) {
        this.value = "0";
    }

    updateACDisplay();
});

// Prevent invalid number characters
amountAC.addEventListener("keydown", function(event) {
    if (
        ["e", "E", "+", "-", ".", ","].includes(event.key)
    ) {
        event.preventDefault();
    }
});

// Purchase AutoClickers
buyAC.addEventListener("click", function() {

    const amount = Number(amountAC.value);

    // Validate purchase amount
    if (
        !Number.isSafeInteger(amount) ||
        amount <= 0 ||
        amount > 1000000000
    ) {
        return;
    }

    const price = Math.floor(amount * acPriceMultiplier);

    // Prevent unsafe prices
    if (!Number.isSafeInteger(price) || price <= 0) {
        return;
    }

    // Check balance
    if (clicks < price) {
        return;
    }

    // Purchase
    clicks -= price;
    autoclickers += amount;

    // Increase next purchase price
    acPriceMultiplier *= 1.2;

    // Update game
    count.textContent = m(clicks, decSettings);

    saveClicks();
    saveAC();

    updateACDisplay();

    amountAC.value = "";
});
let isAfk = false;
let lastActivity = Date.now();

// Detect user activity
document.addEventListener("mousemove", () => lastActivity = Date.now());
document.addEventListener("keydown", () => lastActivity = Date.now());
document.addEventListener("click", () => lastActivity = Date.now());

// AFK detection
setInterval(function() {
    isAfk = Date.now() - lastActivity > 360000;
}, 2000);

// AutoClicker production
setInterval(function() {
    if (isAfk) return;

    if (autoclickers > 0) {
        addClicks(autoclickers);
    }
}, 1000);

updateACDisplay();
clicks = 10000000;
upgrades = 1000000;
saveUpgrades()
saveClicks()
autoclickers = 1000;
saveAC()
