
// ── Category sidebar navigation ──
var catPages = {
  "0": "./what.html",
  "1": "./about.html",
  "2": "./why.html",
  "3": "./effects.html",
  "4": "./instead.html"
};

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".about-cat-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = this.dataset.cat;
      var target = catPages[cat];
      if (target && !window.location.pathname.endsWith(target.replace("./", ""))) {
        window.location.href = target;
      }
    });
  });
});

// language change js
let currentLang = sessionStorage.getItem("lang");
if (!currentLang) {
    val("English");
} else {
    val(currentLang);
}

function val(selectedLang) {
    sessionStorage.setItem("lang", selectedLang);

    let English = document.getElementById("en");
    let Hindi = document.getElementById("hi");
    let Gujrati = document.getElementById("gu");

    if (selectedLang === "English") {

        document.getElementById("body");
        $(".english").show();
        $(".hindi, .gujrati").hide();

        English.checked = true;
        Hindi.checked = false;
        Gujrati.checked = false;
    }

    if (selectedLang === "Hindi") {
        document.getElementById("body");
        $(".hindi").show();
        $(".english, .gujrati").hide();
        English.checked = false;
        Hindi.checked = true;
        Gujrati.checked = false;
    }

    if (selectedLang === "Gujrati") {
        document.getElementById("body");
        $(".gujrati").show();
        $(".english, .hindi").hide();
        English.checked = false;
        Hindi.checked = false;
        Gujrati.checked = true;
    }

}

// ---------- Shared UI sounds (same set as Types of Guru Vandan) ----------
// One Audio object per sound, reused (currentTime reset) so a quick repeat
// click restarts the sound instead of overlapping it.
function playSound(audio) {
    try {
        audio.currentTime = 0;
        var promise = audio.play();
        if (promise !== undefined) promise.catch(function () {});
    } catch (e) {}
}

// Navigating on the same tick as the click kills the page (and its Audio)
// before playback starts, so wait a moment before leaving.
function playSoundThenNavigate(audio, href, delayMs) {
    playSound(audio);
    setTimeout(function () {
        audio.pause();
        window.location.href = href;
    }, delayMs || 120);
}

// Language toggle: only on a real click of the E/H/G radio, never on the
// programmatic val() calls that re-apply the stored language.
var langAudio = {
    English: new Audio("./assets/audio/Eng.mpeg"),
    Hindi: new Audio("./assets/audio/Hin.mpeg"),
    Gujrati: new Audio("./assets/audio/Guj.mpeg")
};
document.querySelectorAll('#language input[type="radio"]').forEach(function (input) {
    input.addEventListener("click", function () {
        var audio = langAudio[input.value];
        if (audio) playSound(audio);
    });
});

// Home / back buttons.
var popAudio = new Audio("./assets/audio/pop.mp3");
document.querySelectorAll(".home-btn, .what-home-btn, .types-home-btn, .home-btn-1, .back-btn, .page-back-btn").forEach(function (el) {
    el.addEventListener("click", function (event) {
        var href = el.getAttribute("href");
        if (href) {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.which === 2) return;
            event.preventDefault();
            playSoundThenNavigate(popAudio, href);
        } else {
            playSound(popAudio);
        }
    });
});

// Slider prev / next arrows.
var swiperAudio = new Audio("./assets/audio/swiper.mp3");
document.querySelectorAll(".what-prev, .what-next, .types-prev, .types-next").forEach(function (btn) {
    btn.addEventListener("click", function () {
        playSound(swiperAudio);
    });
});

// Subpoints (speech bubbles, side-panel tabs). Only the first second of
// topic.mp3 is heard.
var topicAudio = new Audio("./assets/audio/topic.mp3");
var topicTimer;
function playTopicSound() {
    playSound(topicAudio);
    clearTimeout(topicTimer);
    topicTimer = setTimeout(function () {
        topicAudio.pause();
    }, 1000);
}
function goWithTopicSound(href) {
    playTopicSound();
    setTimeout(function () {
        window.location.href = href;
    }, 1000);
}

// Head character on the menu page (state 1 -> 2).
var transitionAudio = new Audio("./assets/audio/transistion-click.mp3");

// Pranam link on the last slide: sound, then navigate.
document.querySelectorAll(".pranam-link").forEach(function (el) {
    el.addEventListener("click", function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.which === 2) return;
        event.preventDefault();
        playSoundThenNavigate(swiperAudio, el.getAttribute("href"));
    });
});
