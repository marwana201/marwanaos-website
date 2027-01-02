/* MarwanaOS — Four Interaction Pillars: micro-demos.
 * Vanilla pointer events (mouse + touch), no loops, no dependencies.
 * Demos are decorative: meaning lives in the text. Honors
 * prefers-reduced-motion — motion is skipped, states stay truthful. */
(function () {
  "use strict";
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)");

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  /* 02 SPRINGS — drag the bead off the hairline; release -> spring home */
  function initSpring(stage) {
    var bead = stage.querySelector(".demo-spring-bead");
    if (!bead) return;
    var track = stage.querySelector(".demo-spring-track");
    var range = function () {
      return Math.max(10, (track ? track.clientWidth : stage.clientWidth) / 2 - 16);
    };
    var startX = null;
    bead._dx = 0;
    bead.addEventListener("pointerdown", function (e) {
      startX = e.clientX - bead._dx;
      bead.setPointerCapture(e.pointerId);
      bead.classList.remove("settling");
      bead.style.transition = "none";
    });
    bead.addEventListener("pointermove", function (e) {
      if (startX === null) return;
      var dx = clamp(e.clientX - startX, -range(), range());
      bead._dx = dx;
      bead.style.transform = "translateX(" + dx + "px)";
    });
    function release() {
      if (startX === null) return;
      startX = null;
      bead._dx = 0;
      bead.classList.add("settling");
      bead.style.transform = "";
      bead.style.transition = "";
    }
    bead.addEventListener("pointerup", release);
    bead.addEventListener("pointercancel", release);
    // Tap without drag -> small hop that springs back (invites the try)
    bead.addEventListener("click", function () {
      if (RM.matches || bead._moved) return;
      bead.classList.add("settling");
      bead.style.transform = "translateX(-26px)";
      setTimeout(function () {
        bead.style.transform = "";
        setTimeout(function () { bead.classList.remove("settling"); }, 850);
      }, 60);
    });
    bead.addEventListener("pointermove", function () { bead._moved = true; }, { once: true });
    bead.addEventListener("pointerdown", function () { bead._moved = false; });
  }

  /* 03 RUBBER BAND — pill resists past soft bounds, springs back */
  function initBand(stage) {
    var pill = stage.querySelector(".demo-band-pill");
    var band = stage.querySelector(".demo-band");
    if (!pill || !band) return;
    var soft = 0.35; // fraction of half-width that resists
    function limits() {
      var w = band.clientWidth, pw = pill.offsetWidth;
      return { min: -w / 2 + pw / 2 + 4, max: w / 2 - pw / 2 - 4 };
    }
    var startX = null, base = 0, w = 0;
    function rubber(x) {
      var L = limits(), c = (L.min + L.max) / 2;
      if (x < L.min) return L.min + (x - L.min) * (1 - soft) * 0.5;
      if (x > L.max) return L.max + (x - L.max) * (1 - soft) * 0.5;
      return x;
    }
    pill.addEventListener("pointerdown", function (e) {
      startX = e.clientX; base = pill._x || 0;
      pill.setPointerCapture(e.pointerId);
      pill.classList.add("dragging");
      pill.classList.remove("settling");
      pill.style.transition = "none";
    });
    pill.addEventListener("pointermove", function (e) {
      if (startX === null) return;
      var L = limits();
      var x = clamp(base + (e.clientX - startX), L.min - 46, L.max + 46);
      var shown = RM.matches ? clamp(x, L.min, L.max) : rubber(x);
      pill._x = shown;
      // subtle width cue = elastic stretch
      var stretch = Math.min(14, Math.abs(x - shown) * 0.5);
      pill.style.transform = "translateX(" + shown + "px)";
      pill.style.width = (40 + stretch) + "px";
    });
    function release() {
      if (startX === null) return;
      startX = null;
      pill._x = 0;
      pill.classList.remove("dragging");
      pill.classList.add("settling");
      pill.style.transform = "";
      pill.style.width = "";
      setTimeout(function () { pill.classList.remove("settling"); }, 750);
    }
    pill.addEventListener("pointerup", release);
    pill.addEventListener("pointercancel", release);
  }

  /* 04 DIRECT MANIPULATION — grab the tile, move it, it stays */
  function initChip(stage) {
    var chip = stage.querySelector(".demo-chip");
    if (!chip) return;
    var startX = null, startY = null, bx = 0, by = 0;
    function bounds() {
      var r = stage.getBoundingClientRect();
      return { w: r.width, h: r.height };
    }
    chip.addEventListener("pointerdown", function (e) {
      startX = e.clientX; startY = e.clientY;
      bx = chip._x || 0; by = chip._y || 0;
      chip.setPointerCapture(e.pointerId);
      chip.classList.add("dragging");
    });
    chip.addEventListener("pointermove", function (e) {
      if (startX === null) return;
      var b = bounds();
      var nx = clamp(bx + (e.clientX - startX), -b.w / 2 + 30, b.w / 2 - 30);
      var ny = clamp(by + (e.clientY - startY), -b.h / 2 + 20, b.h / 2 - 20);
      chip._x = nx; chip._y = ny;
      chip.style.transition = "none";
      chip.style.transform = "translate(" + nx + "px," + ny + "px)";
      chip.classList.remove("hint");
    });
    function release() {
      startX = null; startY = null;
      if (chip.classList) chip.classList.remove("dragging");
    }
    chip.addEventListener("pointerup", release);
    chip.addEventListener("pointercancel", release);
    chip.addEventListener("dblclick", function () {
      chip._x = 0; chip._y = 0;
      chip.style.transition = RM.matches ? "none" : "transform .5s cubic-bezier(.3,1.4,.45,1)";
      chip.style.transform = "";
      setTimeout(function () { chip.style.transition = ""; }, 550);
    });
  }

  /* 01 PRESS — pure CSS :active covers pointer+keyboard; JS only adds
     a pressed class for pointer users so the glow shows too. */
  function initPress(stage) {
    var key = stage.querySelector(".demo-press");
    if (!key) return;
    key.addEventListener("pointerdown", function () { key.classList.add("pressed"); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
      key.addEventListener(ev, function () { key.classList.remove("pressed"); });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var stages = document.querySelectorAll(".pillar-stage");
    stages.forEach(function (stage) {
      if (stage.querySelector(".demo-press")) initPress(stage);
      if (stage.querySelector(".demo-spring-bead")) initSpring(stage);
      if (stage.querySelector(".demo-band-pill")) initBand(stage);
      if (stage.querySelector(".demo-chip")) initChip(stage);
    });
  });
})();
