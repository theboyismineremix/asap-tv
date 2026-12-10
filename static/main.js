/* ==========================================================
0. SISTEM ANIMASI PASCA-PEMBAYARAN DONASI (PAKET 1 - 4)
   ========================================================== */
var DIR = "/static/";
var animasiTimers = [];
var splashInterval = null;

function resetAnimasi() {
  for (var i = 0; i < animasiTimers.length; i++) clearTimeout(animasiTimers[i]);
  animasiTimers = [];
  if (splashInterval) {
    clearInterval(splashInterval);
    splashInterval = null;
  }
}

function buatConfetti(containerId, warnaList, bentukDaun) {
  var box = document.getElementById(containerId);
  if (!box) return;
  var html = "";
  for (var i = 0; i < 26; i++) {
    var left = Math.round((i * 37) % 98) + 1;
    var dur = (2.2 + (i % 5) * 0.35).toFixed(2);
    var delay = ((i % 7) * 0.22).toFixed(2);
    var warna = warnaList[i % warnaList.length];
    var cls = bentukDaun && i % 2 === 0 ? "confetti-piece daun" : "confetti-piece";
    html += '<span class="' + cls + '" style="left:' + left + "%;background:" + warna + ";--dur:" + dur + "s;--delay:" + delay + 's"></span>';
  }
  box.innerHTML = html;
}

var tombolTutupAnimasi = document.getElementById("tombol-tutup");
if (tombolTutupAnimasi) {
  tombolTutupAnimasi.addEventListener("click", function () {
    resetAnimasi();
    var overlay = document.getElementById("animasi");
    if (overlay) overlay.hidden = true;
  });
}

/* ==================== PAKET 1: AIR PEMADAM (< Rp 50.000) ==================== */
function mainkanPaket1(nama, nominal) {
  resetAnimasi();
  document.getElementById("judul-animasi").textContent = "Terima Kasih, " + nama + "!";
  document.getElementById("sapaan").textContent = "Paket Air Pemadam • Rp " + nominal.toLocaleString("id-ID");
  document.getElementById("pesan-animasi").textContent = "Api karhutla di tengah hutan mengancam tanaman kecil...";
  document.getElementById("tombol-tutup").textContent = "Lewati";

  var p = document.getElementById("panggung");
  p.style.background = "linear-gradient(180deg, #fff3e6, #ffd9b3)";
  p.innerHTML =
    '<div id="sub" class="flow-subtitle">1. Api di Tengah Mengancam Tanaman</div>' +
    '<div id="bar" class="flow-bar"></div>' +
    '<div id="tanaman" class="actor state-gemetar" style="left:20%"><div class="actor-body">' +
      '<img id="img-tanaman" class="sprite" src="' + DIR + 'pemadam_tanaman_takut_2.png" onerror="this.onerror=null;this.src=\'' + DIR + 'hijau_takut_1.png\';" alt="Tanaman">' +
      '<img id="blush" class="fx-blush" src="' + DIR + 'ini_blush_nya.png" alt="Blush">' +
    '</div></div>' +
    '<div id="api" class="actor state-tengil" style="left:50%;z-index:5"><div class="actor-body">' +
      '<img class="fx-flame kiri aktif" src="' + DIR + 'api_1.png" alt="Api 1">' +
      '<img class="fx-flame kanan aktif" src="' + DIR + 'api_2.png" alt="Api 2">' +
      '<img id="img-api" class="sprite" src="' + DIR + 'pemadam_api_ngebuli .png" onerror="this.onerror=null;this.src=\'' + DIR + 'pemadam_api_ngebuli.png\';" alt="Api">' +
    '</div></div>' +
    '<div id="air" class="actor" style="left:115%;opacity:0;z-index:6"><div class="actor-body">' +
      '<img id="img-air" class="sprite scale-air" src="' + DIR + 'pemadam_air_marah.png" alt="Air">' +
      '<img id="sp1" class="fx-splash" src="' + DIR + 'cipratan_air_1.png" alt="Cipratan 1">' +
      '<img id="sp2" class="fx-splash-2" src="' + DIR + 'cipratan_air_2.png" alt="Cipratan 2">' +
    '</div></div>';

  document.getElementById("animasi").hidden = false;
  requestAnimationFrame(function () { document.getElementById("bar").style.width = "30%"; });

  animasiTimers.push(setTimeout(function () {
    document.getElementById("sub").textContent = "2. Air Pemadam Menyemprot Api di Tengah!";
    document.getElementById("pesan-animasi").textContent = "Semprotan air deras menghantam api hingga mengecil dan padam!";
    document.getElementById("bar").style.width = "68%";

    var air = document.getElementById("air");
    air.style.opacity = "1";
    air.style.left = "77%";
    air.classList.add("state-terjang");

    document.getElementById("sp1").classList.add("menyerang");
    document.getElementById("sp2").classList.add("menyerang");

    var tog = false;
    splashInterval = setInterval(function () {
      tog = !tog;
      document.getElementById("sp1").src = DIR + (tog ? "cipratan_air_2.png" : "cipratan_air_1.png");
      document.getElementById("sp2").src = DIR + (tog ? "cipratan_air_1.png" : "cipratan_air_2.png");
    }, 200);

    document.getElementById("img-api").src = DIR + "pemadam_api_takut_kena_air.png";
    var api = document.getElementById("api");
    api.classList.remove("state-tengil");
    api.classList.add("state-kalah");
    api.style.transform = "translate(-50%, 6px) scale(.78)";

    var imgTan = document.getElementById("img-tanaman");
    imgTan.onerror = function () { this.onerror = null; this.src = DIR + "pemadam_taneman_ini_yangblush.png"; };
    imgTan.src = DIR + "pemadam_tanaman_ini_yangblush.png";
    document.getElementById("blush").classList.add("aktif");
  }, 1700));

  animasiTimers.push(setTimeout(function () {
    document.getElementById("sub").textContent = "3. Api Padam, Tanaman Selamat!";
    document.getElementById("pesan-animasi").textContent = "Terima kasih " + nama + ", air pemadammu menyelamatkan hutan!";
    document.getElementById("bar").style.width = "100%";
    document.getElementById("tombol-tutup").textContent = "Selesai";

    if (splashInterval) { clearInterval(splashInterval); splashInterval = null; }
    document.getElementById("sp1").classList.remove("menyerang");
    document.getElementById("sp2").classList.remove("menyerang");
    var fl = document.querySelectorAll(".fx-flame");
    for (var i = 0; i < fl.length; i++) fl[i].classList.remove("aktif");

    var api = document.getElementById("api");
    api.style.opacity = "0";
    api.style.transform = "translate(-50%, 28px) scale(.25)";

    var air = document.getElementById("air");
    air.classList.remove("state-terjang");
    air.classList.add("state-lega");
    air.style.left = "63%";
    var imgAir = document.getElementById("img-air");
    imgAir.onerror = function () { this.onerror = null; this.src = DIR + "pemadam_air_senyum.png"; };
    imgAir.src = DIR + "pemadam_air_senyum .png";

    var tan = document.getElementById("tanaman");
    tan.classList.remove("state-gemetar");
    tan.classList.add("state-lega");
    tan.style.left = "35%";

    p.style.background = "linear-gradient(180deg, #f3f7f4, #d7e8de)";
  }, 3900));
}

/* ==================== PAKET 2: NAPAS SEHAT (Rp 50.000 - Rp 99.999) ==================== */
function mainkanPaket2(nama, nominal) {
  resetAnimasi();
  document.getElementById("judul-animasi").textContent = "Terima Kasih, " + nama + "!";
  document.getElementById("sapaan").textContent = "Paket Napas Sehat • Rp " + nominal.toLocaleString("id-ID");
  document.getElementById("pesan-animasi").textContent = "Kepulan asap karhutla membuat Air pusing dan sesak...";
  document.getElementById("tombol-tutup").textContent = "Lewati";

  var p = document.getElementById("panggung");
  p.style.background = "linear-gradient(180deg, #5d514c, #8c7b72)";
  p.innerHTML =
    '<div id="sub" class="flow-subtitle">1. Asap Tebal Membuat Air Pusing</div>' +
    '<div id="bar" class="flow-bar"></div>' +
    '<div id="tanaman" class="actor state-gemetar" style="left:26%;z-index:7"><div class="actor-body">' +
      '<img id="img-tanaman" class="sprite" src="' + DIR + 'masker_taneman_khawatir .png" onerror="this.onerror=null;this.src=\'' + DIR + 'masker_tanaman_khawatir.png\';" alt="Tanaman">' +
      '<img id="tangan" class="fx-tangan-masker" style="z-index:10" src="' + DIR + 'masker_tangan_tanaman_nyodorin_masker.png" alt="Tangan Masker">' +
    '</div></div>' +
    '<div id="air" class="actor state-gemetar" style="left:72%;z-index:5"><div class="actor-body">' +
      '<img id="img-air" class="sprite scale-air" src="' + DIR + 'masker_air_pusing_kena_asep .png" onerror="this.onerror=null;this.src=\'' + DIR + 'masker_air_pusing_kena_asep.png\';" alt="Air">' +
    '</div></div>' +
    '<div class="smoke-layer">' +
      '<img id="s1" class="smoke-item s1 tebal" src="' + DIR + 'asep_1.png" alt="Asap 1">' +
      '<img id="s2" class="smoke-item s2 tebal" src="' + DIR + 'asep_2.png" alt="Asap 2">' +
      '<img id="s3" class="smoke-item s3 tebal" src="' + DIR + 'asep_3.png" alt="Asap 3">' +
    '</div>';

  document.getElementById("animasi").hidden = false;
  requestAnimationFrame(function () { document.getElementById("bar").style.width = "30%"; });

  animasiTimers.push(setTimeout(function () {
    document.getElementById("sub").textContent = "2. Tanaman Memberikan Masker Pelindung";
    document.getElementById("pesan-animasi").textContent = "Donasimu menghadirkan masker pelindung untuk udara bersih!";
    document.getElementById("bar").style.width = "68%";

    var tan = document.getElementById("tanaman");
    tan.classList.remove("state-gemetar");
    tan.style.left = "33%";
    document.getElementById("air").style.left = "67%";

    var imgTan = document.getElementById("img-tanaman");
    imgTan.onerror = function () { this.onerror = null; this.src = DIR + "masker_tanaman_marah_air_pusing.png"; };
    imgTan.src = DIR + "masker_taneman_marah_air_pusing .png";
    document.getElementById("tangan").classList.add("sodorkan");

    document.getElementById("s1").classList.replace("tebal", "menipis");
    document.getElementById("s2").classList.replace("tebal", "menipis");
  }, 1900));

  animasiTimers.push(setTimeout(function () {
    document.getElementById("sub").textContent = "3. Terlindungi Masker & Udara Kembali Segar!";
    document.getElementById("pesan-animasi").textContent = "Terima kasih " + nama + ", kontribusimu menjaga napas sehat hutan kita!";
    document.getElementById("bar").style.width = "100%";
    document.getElementById("tombol-tutup").textContent = "Selesai";

    var t = document.getElementById("tangan");
    t.classList.remove("sodorkan");
    t.classList.add("lepas");

    var air = document.getElementById("air");
    air.classList.remove("state-gemetar");
    air.classList.add("state-lega");
    air.style.left = "66%";

    var imgAir = document.getElementById("img-air");
    imgAir.onerror = function () { this.onerror = null; this.src = DIR + "pemadam_air_senyum .png"; };
    imgAir.src = DIR + "air_masker.png";
    imgAir.style.transform = "translateY(22px) scale(1.38)";
    imgAir.style.transformOrigin = "bottom center";

    var tan = document.getElementById("tanaman");
    tan.classList.add("state-lega");
    tan.style.left = "34%";
    var imgTan = document.getElementById("img-tanaman");
    imgTan.onerror = function () { this.onerror = null; this.src = DIR + "masker_tanaman_senyum.png"; };
    imgTan.src = DIR + "masker_taneman_senyum.png";

    document.getElementById("s1").classList.replace("menipis", "hilang");
    document.getElementById("s2").classList.replace("menipis", "hilang");
    document.getElementById("s3").classList.replace("tebal", "hilang");

    p.style.background = "linear-gradient(180deg, #f3f7f4, #d7e8de)";
  }, 4000));
}

/* ==================== PAKET 3: BIBIT POHON (CAHAYA + PLOT TWIST + CONFETTI) ==================== */
function mainkanPaket3(nama, nominal) {
  resetAnimasi();
  document.getElementById("judul-animasi").textContent = "Terima Kasih, " + nama + "!";
  document.getElementById("sapaan").textContent = "Paket Bibit Pohon • Rp " + nominal.toLocaleString("id-ID");
  document.getElementById("pesan-animasi").textContent = "Air menyiram bibit tanaman segar di bukit hutan...";
  document.getElementById("tombol-tutup").textContent = "Lewati";

  var p = document.getElementById("panggung");
  p.style.background = "linear-gradient(180deg, #dff2ff 0%, #eef9f2 65%)";
  p.innerHTML =
    '<div id="sub" class="flow-subtitle">1. Tanaman Disiram Air</div>' +
    '<div id="bar" class="flow-bar"></div>' +
    '<div id="sun3" class="bg-sunburst"></div>' +
    '<div id="hill3" class="bg-hill"></div>' +
    '<div id="ring3" class="fx-ring"></div>' +
    '<div id="flash3" class="fx-flash"></div>' +
    '<div id="conf3" class="confetti-layer"></div>' +
    '<div id="tanaman" class="actor" style="left:33%;z-index:6"><div class="actor-body">' +
      '<img id="img-tanaman" class="sprite" src="' + DIR + 'bibit_taneman_unggul_senyum.png" alt="Tanaman Disiram">' +
      '<img id="sp1" class="fx-siram-atas aktif" src="' + DIR + 'cipratan_air_1.png" alt="Siram 1">' +
      '<img id="sp2" class="fx-siram-atas-2 aktif" src="' + DIR + 'cipratan_air_2.png" alt="Siram 2">' +
    '</div></div>' +
    '<div id="air" class="actor" style="left:67%;z-index:5"><div class="actor-body">' +
      '<img id="img-air" class="sprite" src="' + DIR + 'bibit_air_unggul_senyum.png" alt="Air Senyum">' +
    '</div></div>';

  var tog = false;
  splashInterval = setInterval(function () {
    tog = !tog;
    var s1 = document.getElementById("sp1");
    var s2 = document.getElementById("sp2");
    if (s1 && s2) {
      s1.src = DIR + (tog ? "cipratan_air_2.png" : "cipratan_air_1.png");
      s2.src = DIR + (tog ? "cipratan_air_1.png" : "cipratan_air_2.png");
    }
  }, 750);

  document.getElementById("animasi").hidden = false;
  requestAnimationFrame(function () { document.getElementById("bar").style.width = "30%"; });

  animasiTimers.push(setTimeout(function () {
    document.getElementById("sub").textContent = "2. Tanaman Mulai Bereaksi...";
    document.getElementById("pesan-animasi").textContent = "Cahaya hangat & nutrisi air membuat bibit mulai berkilau!";
    document.getElementById("bar").style.width = "68%";

    if (splashInterval) { clearInterval(splashInterval); splashInterval = null; }
    document.getElementById("sp1").classList.remove("aktif");
    document.getElementById("sp2").classList.remove("aktif");

    document.getElementById("sun3").classList.add("aktif");
    p.style.background = "linear-gradient(180deg, #fff5cc 0%, #dff7e6 68%)";

    var tan = document.getElementById("tanaman");
    tan.classList.add("state-bereaksi");
    document.getElementById("img-tanaman").classList.add("tanaman-bereaksi");
  }, 2200));

  animasiTimers.push(setTimeout(function () {
    document.getElementById("sub").textContent = "3. PLOT TWIST! Tanaman Tumbuh Raksasa!";
    document.getElementById("pesan-animasi").textContent = "Terima kasih " + nama + ", bibitmu langsung tumbuh raksasa sampai Air melongo!";
    document.getElementById("bar").style.width = "100%";
    document.getElementById("tombol-tutup").textContent = "Selesai";

    document.getElementById("flash3").classList.add("ledak");
    document.getElementById("ring3").classList.add("aktif");
    document.getElementById("hill3").classList.add("subur");
    buatConfetti("conf3", ["#28a768", "#52d681", "#ffd166", "#ff8c42", "#4cc9f0"], true);

    var tan = document.getElementById("tanaman");
    tan.classList.remove("state-bereaksi");
    tan.classList.add("state-lega");
    tan.style.left = "34%";

    var imgTan = document.getElementById("img-tanaman");
    imgTan.classList.remove("tanaman-bereaksi");
    imgTan.src = DIR + "bibit_taneman_tumbuh.png";
    imgTan.classList.add("tanaman-tumbuh-besar");

    var air = document.getElementById("air");
    air.classList.add("state-gemetar");
    air.style.left = "69%";
    var imgAir = document.getElementById("img-air");
    imgAir.src = DIR + "bibit_air_aduh_gawat_wak.png";
    imgAir.classList.add("air-kaget-kecil");

    p.style.background = "linear-gradient(180deg, #ccf0ff 0%, #d4f8e1 65%)";
  }, 4400));
}

/* ==================== PAKET 4: PAKET RELAWAN (SPOTLIGHT + PARTIKEL + CONFETTI) ==================== */
function mainkanPaket4(nama, nominal) {
  resetAnimasi();
  document.getElementById("judul-animasi").textContent = "Terima Kasih, " + nama + "!";
  document.getElementById("sapaan").textContent = "Paket Relawan • Rp " + nominal.toLocaleString("id-ID");
  document.getElementById("pesan-animasi").textContent = "Tim relawan pemadam hutan berdiri bersiap di panggung kehormatan...";
  document.getElementById("tombol-tutup").textContent = "Lewati";

  var sparks = "";
  for (var s = 0; s < 14; s++) {
    var sl = (s * 7 + 5) % 92;
    var sd = (2.4 + (s % 4) * 0.4).toFixed(2);
    var sdel = ((s % 5) * 0.35).toFixed(2);
    sparks += '<span class="spark-float" style="left:' + sl + "%;--dur:" + sd + "s;--delay:" + sdel + 's"></span>';
  }

  var p = document.getElementById("panggung");
  p.style.background = "linear-gradient(180deg, #1d2b25 0%, #36493e 68%, #4d3b2b 100%)";
  p.innerHTML =
    '<div id="sub" class="flow-subtitle">1. Tim Pemadam Relawan Bersiap</div>' +
    '<div id="bar" class="flow-bar"></div>' +
    '<div id="sp-air" class="bg-spotlight s-air"></div>' +
    '<div id="sp-api" class="bg-spotlight s-api"></div>' +
    '<div id="sp-tan" class="bg-spotlight s-tan"></div>' +
    sparks +
    '<div id="floor4" class="bg-stage-floor"></div>' +
    '<div id="conf4" class="confetti-layer"></div>' +
    '<div id="rel-air" class="actor relawan-trio relawan-diam" style="left:21%;z-index:5"><div class="actor-body">' +
      '<img class="sprite" src="' + DIR + 'relawan_air_shap.png" alt="Relawan Air">' +
      '<img id="sal-air" class="fx-salut" src="' + DIR + 'tangan_air_salut.png" alt="Salut Air">' +
    '</div></div>' +
    '<div id="rel-api" class="actor relawan-trio relawan-diam" style="left:50%;z-index:6"><div class="actor-body">' +
      '<img class="sprite" src="' + DIR + 'relawan_api_shap.png" alt="Relawan Api">' +
      '<img id="sal-api" class="fx-salut" src="' + DIR + 'tangan_api_salut.png" alt="Salut Api">' +
    '</div></div>' +
    '<div id="rel-tan" class="actor relawan-trio relawan-diam" style="left:79%;z-index:5"><div class="actor-body">' +
      '<img class="sprite" src="' + DIR + 'relawan_tanaman_shap.png" alt="Relawan Tanaman">' +
      '<img id="sal-tan" class="fx-salut" src="' + DIR + 'tangan_tanaman_salut.png" alt="Salut Tanaman">' +
    '</div></div>';

  document.getElementById("animasi").hidden = false;
  requestAnimationFrame(function () { document.getElementById("bar").style.width = "35%"; });

  animasiTimers.push(setTimeout(function () {
    document.getElementById("sub").textContent = "2. Apresiasi Hormat untuk Orang Baik!";
    document.getElementById("pesan-animasi").textContent = "Terima kasih " + nama + ", seluruh tim relawan memberi hormat atas dukunganmu!";
    document.getElementById("bar").style.width = "100%";
    document.getElementById("tombol-tutup").textContent = "Selesai";

    document.getElementById("sp-air").classList.add("heroik");
    document.getElementById("sp-api").classList.add("heroik");
    document.getElementById("sp-tan").classList.add("heroik");
    document.getElementById("floor4").classList.add("heroik");
    buatConfetti("conf4", ["#ff6a00", "#ffd166", "#28a768", "#4cc9f0", "#ffffff"], false);

    var rAir = document.getElementById("rel-air");
    var rApi = document.getElementById("rel-api");
    var rTan = document.getElementById("rel-tan");
    rAir.classList.remove("relawan-diam");
    rApi.classList.remove("relawan-diam");
    rTan.classList.remove("relawan-diam");
    rAir.classList.add("state-lega");
    rApi.classList.add("state-lega");
    rTan.classList.add("state-lega");

    document.getElementById("sal-air").classList.add("aktif");
    document.getElementById("sal-api").classList.add("aktif");
    document.getElementById("sal-tan").classList.add("aktif");

    p.style.background = "linear-gradient(180deg, #1b4332 0%, #2d6a4f 62%, #40916c 100%)";
  }, 2100));
}

function jalankanAnimasiDonasi(nama, nominal) {
  if (!document.getElementById("animasi") || !document.getElementById("panggung")) return;
  if (nominal < 50000) {
    mainkanPaket1(nama, nominal);
  } else if (nominal < 100000) {
    mainkanPaket2(nama, nominal);
  } else if (nominal < 250000) {
    mainkanPaket3(nama, nominal);
  } else {
    mainkanPaket4(nama, nominal);
  }
}

/* ==========================================================
1. KONTROL TV RETRO (BRIGHTNESS & VOLUME KNOBS)
   ========================================================== */
const video = document.getElementById("tvVideo");
const tvOsd = document.getElementById("tvOsd");
const knobBrightness = document.getElementById("knobBrightness");
const knobVolume = document.getElementById("knobVolume");
const audioToggleBtn = document.getElementById("audioToggleBtn");
const heroSection = document.getElementById("home");
const bgMusicAudio = document.getElementById("bgMusicAudio");

const bodyEl = document.body;
const iconMuted = bodyEl.getAttribute("data-icon-muted");
const iconSound = bodyEl.getAttribute("data-icon-sound");

let brightnessLevel = 60;
let volumeLevel = 0;
let lastActiveVolume = 70;
let osdTimeout;

let isHeroInView = true;
let isBgmUnlocked = false;
let bgmFadeRaf = null;
const BGM_TARGET_VOLUME = 0.45;

function showOsd(label, level) {
  const filled = Math.round(level / 10);
  const bar = "▮".repeat(filled) + "▯".repeat(10 - filled);
  tvOsd.innerHTML = label + " " + level + "%<br>" + bar;
  tvOsd.classList.add("show");
  clearTimeout(osdTimeout);
  osdTimeout = setTimeout(function () {
    tvOsd.classList.remove("show");
  }, 1500);
}

function applyBrightness(level, notify) {
  if (notify === undefined) notify = true;
  brightnessLevel = Math.max(0, Math.min(100, Math.round(level)));
  const deg = -135 + (brightnessLevel / 100) * 270;
  knobBrightness.style.transform = "rotate(" + deg + "deg)";

  const videoBright = (0.45 + (brightnessLevel / 100) * 1.4).toFixed(2);
  video.style.filter = "brightness(" + videoBright + ") contrast(1.1) saturate(1.06)";

  if (notify) showOsd("BRIGHTNESS", brightnessLevel);
}

function syncAudioZones() {
  if (isHeroInView) {
    cancelAnimationFrame(bgmFadeRaf);
    if (bgMusicAudio) {
      bgMusicAudio.volume = 0;
      bgMusicAudio.pause();
    }

    if (video) {
      if (volumeLevel > 0) {
        video.volume = volumeLevel / 100;
        video.muted = false;
        video.play().catch(function () { });
        audioToggleBtn.innerHTML = iconSound + "<span>Suara TV (" + volumeLevel + "%)</span>";
      } else {
        video.muted = true;
        audioToggleBtn.innerHTML = iconMuted + "<span>Nyalakan Suara TV</span>";
      }
    }
    return;
  }

  if (video) {
    video.muted = true;
    video.volume = 0;
    if (volumeLevel > 0) {
      audioToggleBtn.innerHTML = iconMuted + "<span>Suara TV (Dijeda)</span>";
    }
  }

  if (bgMusicAudio) {
    if (bgMusicAudio.paused) {
      bgMusicAudio.volume = 0;
      bgMusicAudio.play().then(function () {
        isBgmUnlocked = true;
        fadeBgMusicIn();
      }).catch(function () { });
    } else {
      fadeBgMusicIn();
    }
  }
}

function fadeBgMusicIn() {
  if (!bgMusicAudio || isHeroInView) return;
  cancelAnimationFrame(bgmFadeRaf);

  function step() {
    if (isHeroInView) {
      bgMusicAudio.volume = 0;
      bgMusicAudio.pause();
      return;
    }
    const diff = BGM_TARGET_VOLUME - bgMusicAudio.volume;
    if (Math.abs(diff) <= 0.02) {
      bgMusicAudio.volume = BGM_TARGET_VOLUME;
      return;
    }
    bgMusicAudio.volume = Math.min(BGM_TARGET_VOLUME, bgMusicAudio.volume + diff * 0.15);
    bgmFadeRaf = requestAnimationFrame(step);
  }

  bgmFadeRaf = requestAnimationFrame(step);
}

function handleFirstUserGesture() {
  if (!bgMusicAudio) return;

  if (!isBgmUnlocked) {
    bgMusicAudio.volume = 0;
    bgMusicAudio.play().then(function () {
      isBgmUnlocked = true;
      if (isHeroInView) {
        bgMusicAudio.pause();
      } else {
        fadeBgMusicIn();
      }
    }).catch(function () { });
  } else if (!isHeroInView && bgMusicAudio.paused) {
    bgMusicAudio.volume = 0;
    bgMusicAudio.play().then(function () {
      fadeBgMusicIn();
    }).catch(function () { });
  }
}

["pointerdown", "click", "touchstart", "keydown"].forEach(function (evtName) {
  window.addEventListener(evtName, handleFirstUserGesture, { passive: true });
});

function applyVolume(level, notify) {
  if (notify === undefined) notify = true;
  volumeLevel = Math.max(0, Math.min(100, Math.round(level)));
  const deg = -135 + (volumeLevel / 100) * 270;
  knobVolume.style.transform = "rotate(" + deg + "deg)";

  if (volumeLevel > 0) {
    lastActiveVolume = volumeLevel;
  }

  syncAudioZones();
  if (notify) showOsd("VOLUME", volumeLevel);
}

function setupKnobControl(knobEl, getLevel, setLevel) {
  let isDragging = false;
  let startY = 0;
  let startLevel = 0;
  let moved = false;

  function onStart(clientY) {
    isDragging = true;
    moved = false;
    startY = clientY;
    startLevel = getLevel();
  }

  function onMove(clientY) {
    if (!isDragging) return;
    const deltaY = startY - clientY;
    if (Math.abs(deltaY) > 3) moved = true;
    const newLevel = startLevel + deltaY * 0.85;
    setLevel(newLevel, true);
  }

  function onEnd() {
    if (!isDragging) return;
    isDragging = false;
    if (!moved) {
      const next = getLevel() >= 100 ? 0 : getLevel() + 20;
      setLevel(next, true);
    }
  }

  knobEl.addEventListener("mousedown", function (e) {
    e.preventDefault();
    onStart(e.clientY);
  });

  window.addEventListener("mousemove", function (e) {
    onMove(e.clientY);
  });

  window.addEventListener("mouseup", onEnd);

  knobEl.addEventListener("touchstart", function (e) {
    e.preventDefault();
    onStart(e.touches[0].clientY);
  }, { passive: false });

  window.addEventListener("touchmove", function (e) {
    if (isDragging) onMove(e.touches[0].clientY);
  }, { passive: true });

  window.addEventListener("touchend", onEnd);

  knobEl.addEventListener("wheel", function (e) {
    e.preventDefault();
    const step = e.deltaY < 0 ? 6 : -6;
    setLevel(getLevel() + step, true);
  }, { passive: false });
}

setupKnobControl(knobBrightness, function () { return brightnessLevel; }, applyBrightness);
setupKnobControl(knobVolume, function () { return volumeLevel; }, applyVolume);

function toggleAudio() {
  if (video.muted || volumeLevel === 0) {
    applyVolume(lastActiveVolume, true);
  } else {
    applyVolume(0, true);
  }
}

applyBrightness(60, false);
applyVolume(0, false);

/* ==========================================================
2. INTERAKSI HOVER & TAP PADA KEPALA MASKOT
   ========================================================== */
const progressStage = document.getElementById("progressStage");
const mascotHeadTrigger = document.getElementById("mascotHeadTrigger");
let talkTouchTimer;

if (mascotHeadTrigger && progressStage) {
  mascotHeadTrigger.addEventListener("mouseenter", function () {
    progressStage.classList.add("is-talking");
  });

  mascotHeadTrigger.addEventListener("mouseleave", function () {
    progressStage.classList.remove("is-talking");
  });

  mascotHeadTrigger.addEventListener("click", function () {
    progressStage.classList.add("is-talking");
    clearTimeout(talkTouchTimer);
    talkTouchTimer = setTimeout(function () {
      progressStage.classList.remove("is-talking");
    }, 2800);
  });
}

/* ==========================================================
3. SCROLL REVEAL + COUNT-UP ANGKA SECTION 3 (1X SAAT MUNCUL)
   ========================================================== */
const whyCareSection = document.getElementById("kenapa-peduli");
const countUpElements = document.querySelectorAll(".count-up-num");
let hasCountedUp = false;

function formatIndonesianNumber(num, formatType) {
  if (formatType === "dot") {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  return num.toString();
}

function startCountUpAnimation() {
  if (hasCountedUp) return;
  hasCountedUp = true;

  countUpElements.forEach(function (el, idx) {
    const target = parseInt(el.getAttribute("data-target"), 10) || 0;
    const formatType = el.getAttribute("data-format") || "plain";
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1400 + idx * 120;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const currentVal = Math.round(eased * target);

      el.textContent = formatIndonesianNumber(currentVal, formatType) + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = formatIndonesianNumber(target, formatType) + suffix;
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

if (whyCareSection && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          whyCareSection.classList.add("is-visible");
          startCountUpAnimation();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  sectionObserver.observe(whyCareSection);
} else if (whyCareSection) {
  whyCareSection.classList.add("is-visible");
  startCountUpAnimation();
}

/* ==========================================================
4. SLIDER PAKET BANTUAN + LOGIC TERPOPULER
   ========================================================== */
const packagesTrack = document.getElementById("packagesTrack");
const pkgPrevBtn = document.getElementById("pkgPrevBtn");
const pkgNextBtn = document.getElementById("pkgNextBtn");
const packagesDots = document.getElementById("packagesDots");
const selectedPackageStatus = document.getElementById("selectedPackageStatus");

let currentSlideIndex = 0;

function getPackageCards() {
  return Array.from(packagesTrack ? packagesTrack.querySelectorAll(".package-card") : []);
}

function sortAndMarkPopularPackage() {
  if (!packagesTrack) return;
  const cards = getPackageCards();
  if (!cards.length) return;

  cards.sort(function (a, b) {
    const donA = parseInt(a.getAttribute("data-donations"), 10) || 0;
    const donB = parseInt(b.getAttribute("data-donations"), 10) || 0;
    return donB - donA;
  });

  cards.forEach(function (card, index) {
    const existingBadge = card.querySelector(".popular-badge");
    if (existingBadge) existingBadge.remove();

    if (index === 0) {
      const badge = document.createElement("span");
      badge.className = "popular-badge";
      badge.textContent = "Terpopuler";
      card.prepend(badge);
    }

    packagesTrack.appendChild(card);
  });

  currentSlideIndex = 0;
  packagesTrack.scrollLeft = 0;
  renderSliderDots();
  updateSliderControls();
}

function getStepWidth() {
  const cards = getPackageCards();
  if (!cards.length || !packagesTrack) return 320;
  if (cards.length > 1) {
    const diff = cards[1].offsetLeft - cards[0].offsetLeft;
    if (diff > 0) return diff;
  }
  const trackGap = parseFloat(window.getComputedStyle(packagesTrack).gap) || 20;
  return cards[0].offsetWidth + trackGap;
}

function getMaxScrollSteps() {
  const cards = getPackageCards();
  if (!packagesTrack || !cards.length) return 1;
  const maxScrollLeft = packagesTrack.scrollWidth - packagesTrack.clientWidth;
  if (maxScrollLeft <= 5) return 1;
  return Math.max(1, Math.ceil(maxScrollLeft / getStepWidth()) + 1);
}

function goToSlide(index) {
  if (!packagesTrack) return;
  const totalSteps = getMaxScrollSteps();
  currentSlideIndex = Math.max(0, Math.min(totalSteps - 1, index));

  const prevSnap = packagesTrack.style.scrollSnapType;
  packagesTrack.style.scrollSnapType = "none";

  packagesTrack.scrollTo({
    left: currentSlideIndex * getStepWidth(),
    behavior: "smooth"
  });

  setTimeout(function () {
    packagesTrack.style.scrollSnapType = prevSnap;
    updateSliderControls();
  }, 380);

  updateSliderControls();
}

function renderSliderDots() {
  if (!packagesDots) return;
  const steps = getMaxScrollSteps();
  packagesDots.innerHTML = "";
  for (let i = 0; i < steps; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot" + (i === currentSlideIndex ? " active" : "");
    dot.setAttribute("aria-label", "Slide " + (i + 1));
    dot.addEventListener("click", function () {
      goToSlide(i);
    });
    packagesDots.appendChild(dot);
  }
}

function updateSliderControls() {
  if (!packagesTrack) return;
  const maxScrollLeft = packagesTrack.scrollWidth - packagesTrack.clientWidth;
  const currentScroll = packagesTrack.scrollLeft;

  if (pkgPrevBtn) pkgPrevBtn.disabled = currentScroll <= 4 && currentSlideIndex <= 0;
  if (pkgNextBtn) pkgNextBtn.disabled = maxScrollLeft <= 4 || currentScroll >= maxScrollLeft - 4;

  if (packagesDots) {
    const dots = packagesDots.querySelectorAll(".slider-dot");
    dots.forEach(function (dot, idx) {
      dot.classList.toggle("active", idx === currentSlideIndex);
    });
  }
}

if (pkgPrevBtn && packagesTrack) {
  pkgPrevBtn.addEventListener("click", function (e) {
    e.preventDefault();
    goToSlide(currentSlideIndex - 1);
  });
}

if (pkgNextBtn && packagesTrack) {
  pkgNextBtn.addEventListener("click", function (e) {
    e.preventDefault();
    goToSlide(currentSlideIndex + 1);
  });
}

if (packagesTrack) {
  let scrollRaf;
  packagesTrack.addEventListener("scroll", function () {
    cancelAnimationFrame(scrollRaf);
    scrollRaf = requestAnimationFrame(function () {
      const step = getStepWidth();
      if (step > 0) {
        currentSlideIndex = Math.round(packagesTrack.scrollLeft / step);
      }
      updateSliderControls();
    });
  }, { passive: true });
}

window.addEventListener("resize", function () {
  renderSliderDots();
  updateSliderControls();
});

function selectPackageCard(card) {
  const cards = getPackageCards();
  cards.forEach(function (c) {
    c.classList.remove("is-selected");
  });
  card.classList.add("is-selected");

  const pkgName = card.getAttribute("data-package");
  const pkgAmount = parseInt(card.getAttribute("data-amount"), 10) || 0;
  const formattedAmount = "Rp " + formatIndonesianNumber(pkgAmount, "dot");

  if (selectedPackageStatus) {
    selectedPackageStatus.innerHTML =
      "Paket dipilih: <strong>" + pkgName + " (" + formattedAmount + ")</strong>";
    selectedPackageStatus.classList.add("show");
  }

  window.dispatchEvent(new CustomEvent("packageSelected", {
    detail: { name: pkgName, amount: pkgAmount, scrollToForm: true }
  }));
}

getPackageCards().forEach(function (card) {
  card.addEventListener("click", function () {
    selectPackageCard(card);
  });
});

sortAndMarkPopularPackage();

/* ==========================================================
5. LOGIC FORM DONASI, PEMBAYARAN (VA & QRIS) & SQLITE LIVE SYNC
   ========================================================== */
const donationForm = document.getElementById("donationForm");
const donationAmountInput = document.getElementById("donationAmount");
const nominalPillButtons = Array.from(document.querySelectorAll(".nominal-pill-btn"));
const formPackageBadge = document.getElementById("formPackageBadge");
const donorNameInput = document.getElementById("donorName");
const isAnonCheckbox = document.getElementById("isAnonCheckbox");
const paymentMethodSelect = document.getElementById("paymentMethod");
const donorMessageInput = document.getElementById("donorMessage");
const totalDonationDisplay = document.getElementById("totalDonationDisplay");
const formErrorMsg = document.getElementById("formErrorMsg");
const donorsFeedList = document.getElementById("donorsFeedList");
const packageAssetsStore = document.getElementById("packageAssetsStore");

const paymentModalBackdrop = document.getElementById("paymentModalBackdrop");
const confirmPaymentBtn = document.getElementById("confirmPaymentBtn");
const modalDonorName = document.getElementById("modalDonorName");
const modalTotalAmount = document.getElementById("modalTotalAmount");
const modalVaSection = document.getElementById("modalVaSection");
const modalVaLabel = document.getElementById("modalVaLabel");
const modalVaNumber = document.getElementById("modalVaNumber");
const modalQrisSection = document.getElementById("modalQrisSection");
const modalQrContainer = document.getElementById("modalQrContainer");

let currentSelectedPackage = "Napas Sehat";
let pendingDonation = null;

const initProgressBar = document.getElementById("progressBarFill");
if (initProgressBar) {
  initProgressBar.style.width = (initProgressBar.getAttribute("data-percent") || 0) + "%";
}

function inferPackageByAmount(amount) {
  if (amount >= 250000) return "Paket Relawan";
  if (amount >= 100000) return "Bibit Pohon";
  if (amount >= 50000) return "Napas Sehat";
  return "Air Pemadam";
}

function getPackageAvatarConfig(pkgName) {
  if (pkgName === "Paket Relawan") {
    return {
      themeClass: "pkg-orange",
      png: packageAssetsStore.getAttribute("data-img-relawan-png"),
      jpg: packageAssetsStore.getAttribute("data-img-relawan-jpg"),
      svg: '<svg style="display:none;" viewBox="0 0 80 80" fill="none"><path d="M40 10 C45 20, 52 24, 52 31 C64 28, 66 42, 65 53 C64 67, 53 75, 40 75 C27 75, 16 67, 15 53 C14 41, 19 28, 28 20 C31 23, 35 16, 40 10 Z" fill="#FF5825"/></svg>'
    };
  }
  if (pkgName === "Bibit Pohon") {
    return {
      themeClass: "pkg-tosca",
      png: packageAssetsStore.getAttribute("data-img-pohon-png"),
      jpg: packageAssetsStore.getAttribute("data-img-pohon-jpg"),
      svg: '<svg style="display:none;" viewBox="0 0 80 80" fill="none"><path d="M40 19 C56 35, 64 47, 64 56 C64 68, 53 75, 40 75 C27 75, 16 68, 16 56 C16 47, 24 35, 40 19 Z" fill="#1EC27B"/></svg>'
    };
  }
  if (pkgName === "Napas Sehat") {
    return {
      themeClass: "pkg-leaf",
      png: packageAssetsStore.getAttribute("data-img-napas-png"),
      jpg: packageAssetsStore.getAttribute("data-img-napas-jpg"),
      svg: '<svg style="display:none;" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="48" r="14" fill="#FBBF24"/><path d="M40 48 C34 28, 16 24, 10 32 C16 44, 30 50, 40 48 Z" fill="#22C55E"/><path d="M40 48 C46 26, 64 22, 70 30 C64 44, 50 50, 40 48 Z" fill="#16A34A"/></svg>'
    };
  }
  return {
    themeClass: "pkg-blue",
    png: packageAssetsStore.getAttribute("data-img-pemadam-png"),
    jpg: packageAssetsStore.getAttribute("data-img-pemadam-jpg"),
    svg: '<svg style="display:none;" viewBox="0 0 80 80" fill="none"><path d="M40 12 C44 22, 64 38, 64 54 C64 67, 53 75, 40 75 C27 75, 16 67, 16 54 C16 38, 36 22, 40 12 Z" fill="#3875FF"/></svg>'
  };
}

function syncFormAmount(amount, explicitPkgName) {
  const cleanAmount = Math.max(0, parseInt(amount, 10) || 0);
  donationAmountInput.value = cleanAmount > 0 ? cleanAmount : "";
  totalDonationDisplay.textContent = "Rp " + formatIndonesianNumber(cleanAmount, "dot");

  let matchedPkg = explicitPkgName || "";
  nominalPillButtons.forEach(function (btn) {
    const pillVal = parseInt(btn.getAttribute("data-nominal"), 10);
    const isMatch = pillVal === cleanAmount;
    btn.classList.toggle("active", isMatch);
    if (isMatch && !matchedPkg) {
      matchedPkg = btn.getAttribute("data-pkg");
    }
  });

  currentSelectedPackage = matchedPkg || inferPackageByAmount(cleanAmount);
  if (formPackageBadge) {
    formPackageBadge.textContent = "Paket: " + currentSelectedPackage;
  }
  formErrorMsg.classList.remove("show");
}

nominalPillButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const val = parseInt(btn.getAttribute("data-nominal"), 10) || 0;
    const pkg = btn.getAttribute("data-pkg");
    syncFormAmount(val, pkg);
  });
});

donationAmountInput.addEventListener("input", function () {
  const digitsOnly = donationAmountInput.value.replace(/\D/g, "");
  const numericVal = parseInt(digitsOnly, 10) || 0;
  syncFormAmount(numericVal, null);
});

window.addEventListener("packageSelected", function (e) {
  if (!e.detail) return;
  syncFormAmount(e.detail.amount, e.detail.name);
  if (e.detail.scrollToForm) {
    const formSection = document.getElementById("form-donasi");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});

isAnonCheckbox.addEventListener("change", function () {
  if (isAnonCheckbox.checked) {
    donorNameInput.disabled = true;
    donorNameInput.dataset.prevName = donorNameInput.value;
    donorNameInput.value = "Hamba Allah";
  } else {
    donorNameInput.disabled = false;
    donorNameInput.value = donorNameInput.dataset.prevName || "";
  }
});

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function prependDonorToFeed(donor) {
  if (!donorsFeedList) return;
  const avatarCfg = getPackageAvatarConfig(donor.pkgName);
  const formattedRp = "Rp " + formatIndonesianNumber(donor.amount, "dot");
  const timeText = donor.time || "baru saja";

  const itemEl = document.createElement("div");
  itemEl.className = "donor-feed-item is-new";
  itemEl.innerHTML =
    '<div class="donor-item-left">' +
    '  <div class="donor-pkg-avatar ' + avatarCfg.themeClass + '" title="Paket ' + escapeHtml(donor.pkgName) + '">' +
    '    <img src="' + avatarCfg.png + '" data-fallback="' + avatarCfg.jpg + '" alt="' + escapeHtml(donor.pkgName) + '"' +
    '      onerror="if (!this.dataset.triedFallback) { this.dataset.triedFallback = \'1\'; this.src = this.dataset.fallback; } else { this.style.display=\'none\'; this.nextElementSibling.style.display=\'block\'; }">' +
    avatarCfg.svg +
    '  </div>' +
    '  <div class="donor-meta">' +
    '    <div class="donor-title-line">' +
    escapeHtml(donor.name) + ' <span class="donor-amount ' + avatarCfg.themeClass + '">' + formattedRp + '</span>' +
    '    </div>' +
    '    <p class="donor-comment-text">' + escapeHtml(donor.message) + '</p>' +
    '  </div>' +
    '</div>' +
    '<span class="donor-time">' + escapeHtml(timeText) + '</span>';

  donorsFeedList.prepend(itemEl);
}

function applyServerStats(stats) {
  if (!stats) return;
  const collectedEl = document.getElementById("collectedAmountText");
  const fillEl = document.getElementById("progressBarFill");
  const percentEl = document.getElementById("progressPercentText");
  const donorsEl = document.getElementById("donorsCountText");

  if (collectedEl) {
    collectedEl.setAttribute("data-amount", stats.total);
    collectedEl.textContent = "Rp " + formatIndonesianNumber(stats.total, "dot");
  }
  if (fillEl) {
    fillEl.setAttribute("data-percent", stats.persen);
    fillEl.style.width = stats.persen + "%";
  }
  if (percentEl) percentEl.textContent = stats.persen + "% tercapai";
  if (donorsEl) {
    donorsEl.setAttribute("data-donors", stats.jumlah);
    donorsEl.textContent = stats.jumlah + " donatur";
  }

  if (stats.paket_counts) {
    getPackageCards().forEach(function (card) {
      const pkg = card.getAttribute("data-package");
      if (stats.paket_counts[pkg] !== undefined) {
        card.setAttribute("data-donations", stats.paket_counts[pkg]);
      }
    });
    sortAndMarkPopularPackage();
  }
}

function generateRandomVaNumber() {
  let digits = "";
  for (let i = 0; i < 14; i++) {
    digits += i === 0 ? Math.floor(1 + Math.random() * 9) : Math.floor(Math.random() * 10);
  }
  return digits;
}

function generateQrCodeSvg() {
  const size = 9;
  let rects = "";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const isTopLeft = r < 3 && c < 3;
      const isTopRight = r < 3 && c >= size - 3;
      const isBottomLeft = r >= size - 3 && c < 3;
      const isFinderBorder =
        (isTopLeft && (r === 0 || r === 2 || c === 0 || c === 2)) ||
        (isTopRight && (r === 0 || r === 2 || c === size - 3 || c === size - 1)) ||
        (isBottomLeft && (r === size - 3 || r === size - 1 || c === 0 || c === 2));
      const isFinderCenter =
        (r === 1 && c === 1) ||
        (r === 1 && c === size - 2) ||
        (r === size - 2 && c === 1);
      const isRandomData = !isTopLeft && !isTopRight && !isBottomLeft && Math.random() > 0.48;

      if (isFinderBorder || isFinderCenter || isRandomData) {
        rects += '<rect x="' + (c * 10) + '" y="' + (r * 10) + '" width="8.6" height="8.6" rx="1" fill="#05070c"/>';
      }
    }
  }
  return '<svg viewBox="0 0 88.6 88.6" xmlns="http://www.w3.org/2000/svg">' + rects + '</svg>';
}

donationForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const rawDigits = donationAmountInput.value.replace(/\D/g, "");
  const amount = parseInt(rawDigits, 10) || 0;

  if (amount < 10000) {
    formErrorMsg.classList.add("show");
    donationAmountInput.focus();
    return;
  }

  formErrorMsg.classList.remove("show");

  const rawName = donorNameInput.value.trim();
  const finalName = isAnonCheckbox.checked || !rawName ? "Hamba Allah" : rawName;
  const rawMsg = donorMessageInput.value.trim();
  const finalMsg = rawMsg || "Semoga hutan Kalimantan lekas pulih dan api segera padam 🙏";
  const method = paymentMethodSelect.value;

  pendingDonation = {
    name: finalName,
    amount: amount,
    pkgName: currentSelectedPackage,
    method: method,
    message: finalMsg
  };

  modalDonorName.textContent = pendingDonation.name;
  modalTotalAmount.textContent = "Rp " + formatIndonesianNumber(pendingDonation.amount, "dot");

  if (method.toLowerCase().includes("qris")) {
    modalVaSection.hidden = true;
    modalQrisSection.hidden = false;
    modalQrContainer.innerHTML = generateQrCodeSvg();
  } else {
    modalQrisSection.hidden = true;
    modalVaSection.hidden = false;
    modalVaLabel.textContent = "Nomor " + method;
    modalVaNumber.textContent = generateRandomVaNumber();
  }

  paymentModalBackdrop.classList.add("open");
});

function closePaymentModal() {
  paymentModalBackdrop.classList.remove("open");
}

paymentModalBackdrop.addEventListener("click", function (e) {
  if (e.target === paymentModalBackdrop) closePaymentModal();
});

confirmPaymentBtn.addEventListener("click", async function () {
  if (!pendingDonation) return;

  const donasiUntukAnimasi = {
    name: pendingDonation.name,
    amount: pendingDonation.amount
  };

  confirmPaymentBtn.disabled = true;
  confirmPaymentBtn.textContent = "Menyimpan...";

  try {
    const res = await fetch("/api/donasi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pendingDonation)
    });
    const result = await res.json();

    if (res.ok && result.ok) {
      const emptyMsg = document.getElementById("emptyDonorsMsg");
      if (emptyMsg) emptyMsg.remove();

      prependDonorToFeed(result.donor);
      applyServerStats(result.stats);

      donorMessageInput.value = "";
      pendingDonation = null;
      closePaymentModal();

      jalankanAnimasiDonasi(donasiUntukAnimasi.name, donasiUntukAnimasi.amount);
    } else {
      alert(result.error || "Gagal menyimpan donasi.");
    }
  } catch (err) {
    alert("Koneksi ke server terputus. Pastikan Flask berjalan.");
  } finally {
    confirmPaymentBtn.disabled = false;
    confirmPaymentBtn.textContent = "Selesai";
  }
});

/* ==========================================================
6. FLOATING GLASS NAVBAR (MUNCUL SAAT SCROLL & ACTIVE LINK)
   ========================================================== */
const floatingNavbar = document.getElementById("floatingNavbar");
const navLinks = Array.from(document.querySelectorAll(".glass-nav-link"));

function updateFloatingNavbar() {
  const heroHeight = heroSection ? heroSection.offsetHeight : window.innerHeight;
  const nowInHero = window.scrollY < heroHeight * 0.55;

  if (nowInHero !== isHeroInView) {
    isHeroInView = nowInHero;
    syncAudioZones();
  }

  if (floatingNavbar) {
    if (!isHeroInView) {
      floatingNavbar.classList.add("is-visible");
    } else {
      floatingNavbar.classList.remove("is-visible");
    }
  }

  const packagesSection = document.getElementById("pilih-paket");
  const minigameSection = document.getElementById("minigame");
  const scrollPos = window.scrollY + 220;

  let activeId = "home";
  if (minigameSection && scrollPos >= minigameSection.offsetTop) {
    activeId = "minigame";
  } else if (packagesSection && scrollPos >= packagesSection.offsetTop) {
    activeId = "pilih-paket";
  }

  navLinks.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("data-nav-target") === activeId);
  });
}

window.addEventListener("scroll", updateFloatingNavbar, { passive: true });
updateFloatingNavbar();

navLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    const targetId = link.getAttribute("data-nav-target");
    if (targetId === "minigame" && !document.getElementById("minigame")) {
      e.preventDefault();
      navLinks.forEach(function (item) {
        item.classList.toggle("active", item === link);
      });
    }
  });
});

/* ==========================================================
7. FLOATING CHATBOT WIDGET (STREAK)
   ========================================================== */
document.addEventListener("DOMContentLoaded", function () {
  const apisiToggleBtn = document.getElementById("apisiToggleBtn");
  const apisiCloseBtn = document.getElementById("apisiCloseBtn");
  const apisiChatBox = document.getElementById("apisiChatBox");
  const apisiChatForm = document.getElementById("apisiChatForm");
  const apisiChatInput = document.getElementById("apisiChatInput");
  const apisiSendBtn = document.getElementById("apisiSendBtn");
  const apisiMessages = document.getElementById("apisiMessages");
  const apisiChipBtns = document.querySelectorAll(".apisi-chip-btn");

  if (!apisiToggleBtn || !apisiChatBox) return;

  function toggleApisiChat(forceState) {
    const willOpen = forceState !== undefined ? forceState : !apisiChatBox.classList.contains("open");
    apisiChatBox.classList.toggle("open", willOpen);
    apisiChatBox.setAttribute("aria-hidden", String(!willOpen));
    if (willOpen && apisiChatInput) {
      setTimeout(function () {
        apisiChatInput.focus();
      }, 150);
    }
  }

  apisiToggleBtn.addEventListener("click", function () {
    toggleApisiChat();
  });

  if (apisiCloseBtn) {
    apisiCloseBtn.addEventListener("click", function () {
      toggleApisiChat(false);
    });
  }

  function appendChatBubble(text, senderClass) {
    if (!apisiMessages) return null;
    const bubble = document.createElement("div");
    bubble.className = "apisi-msg " + senderClass;
    bubble.textContent = text;
    apisiMessages.appendChild(bubble);
    apisiMessages.scrollTop = apisiMessages.scrollHeight;
    return bubble;
  }

  async function sendMessageToApisi(messageText) {
    const cleanText = messageText.trim();
    if (!cleanText) return;

    appendChatBubble(cleanText, "user");
    apisiChatInput.value = "";
    apisiSendBtn.disabled = true;

    const typingBubble = appendChatBubble("Streak sedang mengetik...", "bot typing");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: cleanText })
      });
      const data = await res.json();
      if (typingBubble) typingBubble.remove();
      appendChatBubble(data.reply || "Maaf, tidak ada respons.", "bot");
    } catch (err) {
      if (typingBubble) typingBubble.remove();
      appendChatBubble("Gagal terhubung ke server. Pastikan Flask sedang berjalan.", "bot");
    } finally {
      apisiSendBtn.disabled = false;
      apisiChatInput.focus();
    }
  }

  if (apisiChatForm) {
    apisiChatForm.addEventListener("submit", function (e) {
      e.preventDefault();
      sendMessageToApisi(apisiChatInput.value);
    });
  }

  apisiChipBtns.forEach(function (chip) {
    chip.addEventListener("click", function () {
      const promptText = chip.getAttribute("data-prompt");
      if (promptText) sendMessageToApisi(promptText);
    });
  });
});

/* ==========================================================
8. ECO MINIGAME (FOREST GUARDIAN, REBORN, FOREST PATROL)
   ========================================================== */
(function initEcoMinigame() {
  const canvas = document.getElementById("gameCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const FONT_FAMILY = "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif";

  const assetCandidates = {
    treeHappy: [
      DIR + "bibit_taneman_unggul_senyum.png",
      DIR + "masker_taneman_senyum.png",
      DIR + "relawan_tanaman_shap.png"
    ],
    treeScared: [
      DIR + "pemadam_tanaman_takut_2.png",
      DIR + "hijau_takut_1.png",
      DIR + "masker_taneman_khawatir .png"
    ],
    treeBlush: [
      DIR + "pemadam_taneman_ini_yangblush.png",
      DIR + "masker_taneman_senyum.png"
    ],
    treeGrow: [
      DIR + "bibit_taneman_tumbuh.png",
      DIR + "masker_taneman_senyum.png"
    ],
    waterHero: [
      DIR + "relawan_air_shap.png",
      DIR + "pemadam_air_marah.png",
      DIR + "pemadam_air_senyum .png"
    ],
    fire1: [DIR + "api_1.png"],
    fire2: [DIR + "api_2.png"],
    fireBully: [
      DIR + "pemadam_api_ngebuli .png",
      DIR + "api_1.png"
    ],
    fireScared: [
      DIR + "pemadam_api_takut_kena_air.png",
      DIR + "api_2.png"
    ],
    smoke1: [DIR + "asep_1.png"],
    smoke2: [DIR + "asep_2.png"],
    smoke3: [DIR + "asep_3.png"],
    splash1: [DIR + "cipratan_air_1.png"],
    splash2: [DIR + "cipratan_air_2.png"],
    splash3: [DIR + "cipratan_air_1.png"],
    splash4: [DIR + "cipratan_air_2.png"]
  };

  const images = {};
  for (const k in assetCandidates) {
    const list = assetCandidates[k];
    const img = new Image();
    let idx = 0;
    img.onerror = function () {
      idx++;
      if (idx < list.length) {
        img.src = list[idx];
      }
    };
    img.src = list[0];
    images[k] = img;
  }

  let mode = "guardian";
  let isGameStarted = false;
  let score = 0;
  let timeLeft = 60;
  let frameCount = 0;
  let spawnTimer = 0;
  let shakeTime = 0;
  let gameState = "story";
  let storyIndex = 0;
  let bossDefeated = false;

  let trees = [];
  let guardians = [];
  let hazards = [];
  let waterShots = [];
  let splashes = [];
  let clashWaves = [];
  let particles = [];
  let floatingTexts = [];

  const fireBoss = {
    x: 705,
    y: 225,
    size: 165,
    hp: 100,
    maxHp: 100,
    attackFlash: 0,
    hurtFlash: 0
  };

  const guardianStories = [
    {
      speaker: "NARATOR HUTAN",
      sprite: "treeHappy",
      text: "Hutan rimba kita hidup damai bersama Taneman dan para Relawan Air..."
    },
    {
      speaker: "RAJA API (VILLAIN)",
      sprite: "fire1",
      text: "Tiba-tiba Raja Api raksasa muncul di timur hutan dan melempar bara Api & Asep!"
    },
    {
      speaker: "RELAWAN AIR",
      sprite: "waterHero",
      text: "Lindungi Taneman selama 60 detik, lalu kita lancarkan serangan balasan!"
    }
  ];

  let rebornPhase = "opening";
  let rebornTimer = 0;
  let clashPos = 48;
  let totalClicks = 0;
  let waterPunchAnim = 0;
  let endCooldown = 0;

  /* ==================== VARIABEL KHUSUS MINIGAME 3 (FOREST PATROL) ==================== */
  const PATROL_TARGET = 100;
  const PATROL_TIME = 90;
  const patrolKeys = {};
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
  const patrolActBtn = { x: 720, y: 375, r: 44 };
  const patrolTouch = { joy: null, act: false };
  let patrolBtns = [];
  let patrolBest = 0;
  try {
    patrolBest = Number(localStorage.getItem("fgPatrolBest")) || 0;
  } catch (e) {
    patrolBest = 0;
  }

  let patrolState = "menu";
  let patrolPlayer = { x: 400, y: 240 };
  let patrolMissions = [];
  let patrolPts = 0;
  let patrolHp = 100;
  let patrolTime = PATROL_TIME;
  let patrolSpawnT = 1;
  let patrolSaved = 0;
  let patrolFires = 0;
  let patrolFact = "";
  let patrolFactT = 0;

  const patrolBgTrees = Array.from({ length: 16 }, function (_, idx) {
    return {
      x: 65 + (idx % 6) * 135 + (Math.random() * 34 - 17),
      y: 95 + Math.floor(idx / 6) * 125 + (Math.random() * 24 - 12),
      size: 52 + Math.random() * 14,
      phase: idx * 0.8
    };
  });

  const patrolRocks = [
    { x: 145, y: 175, rx: 18, ry: 11 },
    { x: 640, y: 160, rx: 22, ry: 13 },
    { x: 290, y: 365, rx: 20, ry: 12 },
    { x: 560, y: 345, rx: 16, ry: 10 }
  ];

  const patrolFacts = [
    "Hutan menyerap karbon dioksida dan membantu menjaga iklim tetap sejuk.",
    "Satu pohon besar bisa menjadi rumah bagi banyak burung dan satwa hutan.",
    "Sebagian besar kebakaran hutan disebabkan oleh kelalaian manusia.",
    "Taneman muda butuh perlindungan dari asap dan api agar tumbuh subur.",
    "Akar pohon menahan tanah sehingga mencegah longsor dan banjir bandang."
  ];

  const modeConfigs = {
    guardian: {
      tag: "MODE 1 · FOREST GUARDIAN",
      desc: "Forest Guardian — Hentikan serangan Api & Asep dari Raja Api di kanan!",
      sub: "Klik cepat pada Api atau Asep sebelum membakar hutan",
      hint: "Klik cepat pada Api atau Asep sebelum membakar dan menghilangkan Taneman!"
    },
    reborn: {
      tag: "MODE 2 · REBORN THE FOREST",
      desc: "Reborn The Forest — Spam Klik untuk bantu Relawan Air mendorong Api keluar hutan!",
      sub: "Klik layar atau tekan SPASI bertubi-tubi untuk mendorong kobaran api",
      hint: "Spam klik layar (atau tekan SPASI) secepat mungkin untuk mendorong Api keluar arena!"
    },
    patrol: {
      tag: "MODE 3 · FOREST PATROL",
      desc: "Forest Patrol — Patroli lembah rimba, padamkan Api & selamatkan Taneman!",
      sub: isTouchDevice
        ? "Geser kiri layar untuk jalan, dekati misi lalu tahan tombol AKSI!"
        : "Gerak: WASD / Panah  |  Dekati misi lalu tahan SPASI atau E sampai bar penuh!",
      hint: isTouchDevice
        ? "Geser kiri layar untuk jalan, dekati misi lalu tahan tombol AKSI!"
        : "Gerak: WASD / Panah  |  Dekati misi lalu tahan SPASI atau E sampai bar penuh!"
    }
  };

  function showStartOverlay() {
    isGameStarted = false;
    const overlay = document.getElementById("gameStartOverlay");
    const cfg = modeConfigs[mode];
    if (overlay && cfg) {
      document.getElementById("overlayModeTag").textContent = cfg.tag;
      document.getElementById("overlayModeSub").textContent = cfg.sub;
      overlay.classList.remove("is-hidden");
    }
  }

  window.beginMinigame = function () {
    isGameStarted = true;
    const overlay = document.getElementById("gameStartOverlay");
    if (overlay) {
      overlay.classList.add("is-hidden");
    }
    if (mode === "patrol" && patrolState === "menu") {
      startPatrolPlay();
    }
  };

  window.selectMinigameMode = function (m) {
    mode = m;
    const btnG = document.getElementById("btnGuardian");
    const btnR = document.getElementById("btnReborn");
    const btnP = document.getElementById("btnPatrol");
    if (btnG) btnG.classList.toggle("active", mode === "guardian");
    if (btnR) btnR.classList.toggle("active", mode === "reborn");
    if (btnP) btnP.classList.toggle("active", mode === "patrol");

    const cfg = modeConfigs[mode];
    if (cfg) {
      document.getElementById("modeDesc").textContent = cfg.desc;
      document.getElementById("hintText").textContent = cfg.hint;
    }

    resetGame(true);
  };

  window.restartMinigame = function () {
    resetGame(false);
    window.beginMinigame();
  };

  window.switchMode = window.selectMinigameMode;
  window.resetGame = window.restartMinigame;

  function initPatrolMatch() {
    patrolPlayer = { x: 400, y: 240 };
    patrolMissions = [];
    patrolPts = 0;
    patrolHp = 100;
    patrolTime = PATROL_TIME;
    patrolSpawnT = 1;
    patrolSaved = 0;
    patrolFires = 0;
    patrolFact = "";
    patrolFactT = 0;
    patrolTouch.joy = null;
    patrolTouch.act = false;
  }

  function startPatrolPlay() {
    initPatrolMatch();
    patrolState = "play";
    updateHUD();
  }

  function resetGame(requireClickToStart) {
    score = 0;
    timeLeft = 60;
    frameCount = 0;
    spawnTimer = 0;
    shakeTime = 0;
    bossDefeated = false;
    endCooldown = 0;
    fireBoss.hp = 100;
    fireBoss.attackFlash = 0;
    fireBoss.hurtFlash = 0;

    trees = [];
    guardians = [];
    hazards = [];
    waterShots = [];
    splashes = [];
    clashWaves = [];
    particles = [];
    floatingTexts = [];

    if (mode === "guardian") {
      storyIndex = 0;
      gameState = "story";
      for (let i = 0; i < 8; i++) {
        trees.push({
          x: 95 + (i % 4) * 145,
          y: 120 + Math.floor(i / 4) * 210,
          size: 74,
          phase: i * 0.9,
          burning: false
        });
      }
      for (let i = 0; i < 5; i++) {
        guardians.push({
          x: 135 + i * 100,
          y: 225 + (i % 2 === 0 ? -32 : 32),
          size: 64,
          phase: i * 1.2
        });
      }
    } else if (mode === "reborn") {
      gameState = "playing";
      rebornPhase = "opening";
      rebornTimer = 0;
      clashPos = 48;
      totalClicks = 0;
      waterPunchAnim = 0;
      const treeCoords = [
        { x: 95, y: 155 },
        { x: 165, y: 215 },
        { x: 90, y: 310 },
        { x: 175, y: 345 }
      ];
      for (let i = 0; i < treeCoords.length; i++) {
        trees.push({
          x: treeCoords[i].x,
          y: treeCoords[i].y,
          size: 78,
          phase: i * 1.1,
          burning: false
        });
      }
    } else {
      patrolState = "menu";
      initPatrolMatch();
    }

    updateHUD();
    if (requireClickToStart !== false) {
      showStartOverlay();
    }
  }

  function updateHUD() {
    const lblTime = document.querySelector(".minigame-hud .hud-item:nth-child(1) .hud-label");
    const lblScore = document.querySelector(".minigame-hud .hud-item:nth-child(2) .hud-label");
    const lblHealth = document.querySelector(".minigame-hud .hud-item:nth-child(3) .hud-label");
    const lblAnimals = document.querySelector(".minigame-hud .hud-item:nth-child(4) .hud-label");

    if (mode === "guardian") {
      if (lblTime) lblTime.textContent = "Waktu";
      if (lblScore) lblScore.textContent = "Poin";
      if (lblHealth) lblHealth.textContent = "Taneman Tersisa";
      if (lblAnimals) lblAnimals.textContent = "Penjaga Air";

      document.getElementById("hudTime").textContent = Math.ceil(timeLeft) + "s";
      document.getElementById("hudScore").textContent = score;
      document.getElementById("hudHealth").textContent = trees.length + "/8";
      document.getElementById("hudAnimals").textContent = guardians.length;
    } else if (mode === "reborn") {
      if (lblTime) lblTime.textContent = "Status";
      if (lblScore) lblScore.textContent = "Dorongan";
      if (lblHealth) lblHealth.textContent = "Batas Api";
      if (lblAnimals) lblAnimals.textContent = "Relawan Air";

      document.getElementById("hudTime").textContent = rebornPhase === "battle" ? "SPAM!" : "-";
      document.getElementById("hudScore").textContent = totalClicks + " Klik";
      document.getElementById("hudHealth").textContent = Math.round(clashPos) + "%";
      document.getElementById("hudAnimals").textContent = rebornPhase === "opening" ? "0" : "1";
    } else {
      if (lblTime) lblTime.textContent = "Waktu";
      if (lblScore) lblScore.textContent = "Poin";
      if (lblHealth) lblHealth.textContent = "Hutan";
      if (lblAnimals) lblAnimals.textContent = "Relawan";

      document.getElementById("hudTime").textContent = Math.ceil(Math.max(0, patrolTime)) + "s";
      document.getElementById("hudScore").textContent = patrolPts + "/" + PATROL_TARGET;
      document.getElementById("hudHealth").textContent = Math.round(Math.max(0, patrolHp)) + "%";
      document.getElementById("hudAnimals").textContent = "1";
    }
  }

  function spawnParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 3.5;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        size: 3 + Math.random() * 4,
        color: color,
        life: 25 + Math.random() * 15
      });
    }
  }

  function addFloatingText(x, y, text, color) {
    floatingTexts.push({ x: x, y: y, text: text, color: color, life: 42 });
  }

  function triggerRebornPush() {
    if (!isGameStarted || mode !== "reborn") return;
    if (rebornPhase === "victory" || rebornPhase === "gameover") {
      if (endCooldown <= 0) window.restartMinigame();
      return;
    }
    if (rebornPhase !== "battle") return;

    totalClicks++;
    clashPos = Math.min(100, clashPos + 3.4);
    waterPunchAnim = 10;
    shakeTime = 5;

    const clashX = 240 + (clashPos / 100) * 440;
    splashes.push({
      x: clashX + 10,
      y: 255 + (Math.random() * 36 - 18),
      size: 88,
      frame: 0
    });
    clashWaves.push({
      x: clashX,
      y: 255,
      r: 18,
      maxR: 115,
      alpha: 0.9
    });
    spawnParticles(clashX, 255, "#38bdf8", 10);
    spawnParticles(clashX + 12, 255, "#e0f2fe", 6);

    if (totalClicks % 4 === 0) {
      addFloatingText(clashX - 30, 170, "DORONG!", "#38bdf8");
    }

    if (clashPos >= 100) {
      clashPos = 100;
      rebornPhase = "victory";
      endCooldown = 75;
      shakeTime = 20;
      clashWaves.push({ x: 450, y: 240, r: 20, maxR: 420, alpha: 1 });
      splashes.push({ x: 700, y: 255, size: 185, frame: 0 });
      spawnParticles(700, 255, "#38bdf8", 40);
      spawnParticles(400, 220, "#2ecc71", 30);
    }
    updateHUD();
  }

  function startCounterAttack() {
    gameState = "counterattack";
    hazards = [];
    for (let i = 0; i < trees.length; i++) {
      trees[i].burning = false;
    }
    if (guardians.length === 0) {
      guardians.push({ x: 350, y: 225, size: 68, phase: 0 });
    }
    addFloatingText(400, 140, "WAKTU HABIS! SERANGAN BALASAN AIR!", "#38bdf8");
  }

  canvas.addEventListener("click", function (e) {
    if (!isGameStarted) {
      window.beginMinigame();
      return;
    }

    const r = canvas.getBoundingClientRect();
    const cx = (e.clientX - r.left) * (canvas.width / r.width);
    const cy = (e.clientY - r.top) * (canvas.height / r.height);

    if (mode === "patrol") {
      const b = patrolBtns.find(function (btn) {
        return cx >= btn.x && cx <= btn.x + btn.w && cy >= btn.y && cy <= btn.y + btn.h;
      });
      if (b) b.fn();
      return;
    }

    if (mode === "reborn") {
      triggerRebornPush();
      return;
    }

    if (gameState === "story") {
      storyIndex++;
      if (storyIndex >= guardianStories.length) {
        gameState = "playing";
      }
      return;
    }

    if (gameState === "gameover" || gameState === "victory") {
      window.restartMinigame();
      return;
    }

    if (mode === "guardian" && gameState === "playing") {
      for (let i = hazards.length - 1; i >= 0; i--) {
        const h = hazards[i];
        if (Math.hypot(cx - h.x, cy - h.y) <= 48) {
          if (h.targetTree) h.targetTree.burning = false;
          hazards.splice(i, 1);
          splashes.push({ x: h.x, y: h.y, size: 84, frame: 0 });
          spawnParticles(h.x, h.y, "#38bdf8", 12);
          score += 15;
          addFloatingText(h.x, h.y - 16, "+15 Padam!", "#22c55e");
          updateHUD();
          return;
        }
      }
    }
  });

  window.addEventListener("keydown", function (e) {
    const k = e.key.toLowerCase();
    patrolKeys[k] = true;

    if (!isGameStarted) return;

    if (mode === "reborn" && e.code === "Space") {
      e.preventDefault();
      triggerRebornPush();
    } else if (mode === "patrol") {
      if ([" ", "arrowup", "arrowdown", "arrowleft", "arrowright"].indexOf(k) !== -1) {
        e.preventDefault();
      }
      if (k === "enter") {
        if (patrolState === "help") patrolState = "menu";
        else if (patrolState !== "play") startPatrolPlay();
      }
      if (k === "h" && patrolState === "menu") patrolState = "help";
      if (k === "m" && (patrolState === "win" || patrolState === "lose")) patrolState = "menu";
    }
  });

  window.addEventListener("keyup", function (e) {
    patrolKeys[e.key.toLowerCase()] = false;
  });

  function handlePatrolTouches(e) {
    if (!isGameStarted || mode !== "patrol" || patrolState !== "play") return;
    e.preventDefault();
    const r = canvas.getBoundingClientRect();
    patrolTouch.act = false;
    let joyFound = false;
    for (let i = 0; i < e.touches.length; i++) {
      const t = e.touches[i];
      const x = (t.clientX - r.left) * (canvas.width / r.width);
      const y = (t.clientY - r.top) * (canvas.height / r.height);
      if (Math.hypot(x - patrolActBtn.x, y - patrolActBtn.y) < patrolActBtn.r + 12) {
        patrolTouch.act = true;
        continue;
      }
      if (patrolTouch.joy && t.identifier === patrolTouch.joy.id) {
        patrolTouch.joy.x = x;
        patrolTouch.joy.y = y;
        joyFound = true;
      } else if (!patrolTouch.joy && x < canvas.width * 0.6) {
        patrolTouch.joy = { id: t.identifier, ox: x, oy: y, x: x, y: y };
        joyFound = true;
      }
    }
    if (!joyFound) patrolTouch.joy = null;
  }

  ["touchstart", "touchmove", "touchend", "touchcancel"].forEach(function (ev) {
    canvas.addEventListener(ev, handlePatrolTouches, { passive: false });
  });

  function drawSprite(key, x, y, size, scaleX, scaleY, fallbackColor, label) {
    const img = images[key];
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scaleX || 1, scaleY || 1);

    if (img && img.complete && img.naturalWidth > 0) {
      const asp = img.naturalWidth / img.naturalHeight;
      const w = asp >= 1 ? size : size * asp;
      const h = asp >= 1 ? size / asp : size;
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
    } else {
      ctx.fillStyle = fallbackColor;
      ctx.beginPath();
      ctx.arc(0, 0, size / 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 11px " + FONT_FAMILY;
      ctx.textAlign = "center";
      ctx.fillText(label, 0, 4);
    }
    ctx.restore();
  }

  function drawRoundedBox(x, y, w, h, r) {
    ctx.beginPath();
    if (w <= 0 || h <= 0) return;
    const radius = Math.min(r, w / 2, h / 2);
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  /* ==================== FUNGSI-FUNGSI MINIGAME 3 (FOREST PATROL) ==================== */
  function drawValleyPatrolBg(dangerLevel) {
    const valleyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    valleyGrad.addColorStop(0, "#123524");
    valleyGrad.addColorStop(0.35, "#1d4d32");
    valleyGrad.addColorStop(1, "#265934");
    ctx.fillStyle = valleyGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#0e291c";
    ctx.beginPath();
    ctx.moveTo(0, 105);
    ctx.lineTo(130, 48);
    ctx.lineTo(270, 95);
    ctx.lineTo(420, 42);
    ctx.lineTo(580, 92);
    ctx.lineTo(710, 50);
    ctx.lineTo(800, 88);
    ctx.lineTo(800, 120);
    ctx.lineTo(0, 120);
    ctx.closePath();
    ctx.fill();

    const mistGrad = ctx.createLinearGradient(0, 72, 0, 130);
    mistGrad.addColorStop(0, "rgba(209, 250, 229, 0.14)");
    mistGrad.addColorStop(1, "rgba(209, 250, 229, 0)");
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, 72, canvas.width, 58);

    ctx.strokeStyle = "rgba(161, 136, 103, 0.32)";
    ctx.lineWidth = 44;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(40, 360);
    ctx.bezierCurveTo(240, 330, 320, 175, 510, 210);
    ctx.bezierCurveTo(640, 235, 690, 340, 770, 310);
    ctx.stroke();

    ctx.strokeStyle = "rgba(194, 168, 132, 0.22)";
    ctx.lineWidth = 22;
    ctx.stroke();

    for (let i = 0; i < patrolRocks.length; i++) {
      const rk = patrolRocks[i];
      ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
      ctx.beginPath();
      ctx.ellipse(rk.x + 2, rk.y + 4, rk.rx, rk.ry, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#4b5563";
      ctx.beginPath();
      ctx.ellipse(rk.x, rk.y, rk.rx, rk.ry, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#6b7280";
      ctx.beginPath();
      ctx.ellipse(rk.x - 4, rk.y - 3, rk.rx * 0.55, rk.ry * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(74, 222, 128, 0.08)";
    for (let gx = 55; gx < 780; gx += 120) {
      for (let gy = 110; gy < 420; gy += 110) {
        ctx.beginPath();
        ctx.ellipse(gx, gy, 30, 11, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (dangerLevel > 0) {
      const heatOverlay = ctx.createRadialGradient(400, 240, 80, 400, 240, 500);
      heatOverlay.addColorStop(0, "rgba(255, 69, 0, " + (dangerLevel * 0.28) + ")");
      heatOverlay.addColorStop(1, "rgba(180, 25, 0, " + (dangerLevel * 0.18) + ")");
      ctx.fillStyle = heatOverlay;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }

  function spawnPatrolMission() {
    for (let i = 0; i < 12; i++) {
      const x = 60 + Math.random() * (canvas.width - 120);
      const y = 95 + Math.random() * (canvas.height - 145);
      if (Math.hypot(x - patrolPlayer.x, y - patrolPlayer.y) < 110) continue;
      const isFire = Math.random() < 0.5;
      patrolMissions.push({
        type: isFire ? "fire" : "plant",
        x: x,
        y: y,
        prog: 0
      });
      return;
    }
  }

  function updatePatrol(dt) {
    let dx = (patrolKeys.arrowright || patrolKeys.d ? 1 : 0) - (patrolKeys.arrowleft || patrolKeys.a ? 1 : 0);
    let dy = (patrolKeys.arrowdown || patrolKeys.s ? 1 : 0) - (patrolKeys.arrowup || patrolKeys.w ? 1 : 0);
    if (dx && dy) {
      dx *= 0.707;
      dy *= 0.707;
    }
    if (patrolTouch.joy) {
      const jx = patrolTouch.joy.x - patrolTouch.joy.ox;
      const jy = patrolTouch.joy.y - patrolTouch.joy.oy;
      const d = Math.hypot(jx, jy);
      if (d > 8) {
        dx = jx / Math.max(d, 40);
        dy = jy / Math.max(d, 40);
      }
    }
    patrolPlayer.x = Math.max(28, Math.min(canvas.width - 28, patrolPlayer.x + dx * 210 * dt));
    patrolPlayer.y = Math.max(68, Math.min(canvas.height - 28, patrolPlayer.y + dy * 210 * dt));

    patrolTime -= dt;
    patrolSpawnT -= dt;
    patrolFactT -= dt;

    if (patrolSpawnT <= 0 && patrolMissions.length < 5) {
      spawnPatrolMission();
      patrolSpawnT = Math.max(1.8, 3.8 - (PATROL_TIME - patrolTime) / 45);
    }

    const act = patrolKeys[" "] || patrolKeys.e || patrolTouch.act;
    let busy = false;

    for (let i = 0; i < patrolMissions.length; i++) {
      const m = patrolMissions[i];
      const near = Math.hypot(m.x - patrolPlayer.x, m.y - patrolPlayer.y) < 52;
      if (act && near && !busy) {
        m.prog += dt;
        busy = true;
        if (frameCount % 6 === 0) {
          spawnParticles(m.x, m.y, "#38bdf8", 2);
        }
      } else {
        m.prog = Math.max(0, m.prog - dt * 0.5);
      }
      patrolHp -= (m.type === "fire" ? 2.1 : 1.1) * dt;
    }

    patrolMissions = patrolMissions.filter(function (m) {
      const need = m.type === "fire" ? 1.4 : 1.0;
      if (m.prog < need) return true;
      if (m.type === "fire") {
        patrolPts += 8;
        patrolFires++;
        splashes.push({ x: m.x, y: m.y, size: 78, frame: 0 });
        addFloatingText(m.x, m.y - 18, "+8 Api Padam!", "#38bdf8");
      } else {
        patrolPts += 10;
        patrolSaved++;
        spawnParticles(m.x, m.y, "#2ecc71", 12);
        addFloatingText(m.x, m.y - 18, "+10 Taneman Aman!", "#2ecc71");
      }
      patrolHp = Math.min(100, patrolHp + 6);
      patrolFact = patrolFacts[Math.floor(Math.random() * patrolFacts.length)];
      patrolFactT = 4;
      return false;
    });

    updateHUD();

    if (patrolPts >= PATROL_TARGET) {
      endPatrol("win");
    } else if (patrolHp <= 0 || patrolTime <= 0) {
      endPatrol("lose");
    }
  }

  function endPatrol(result) {
    patrolState = result;
    patrolHp = Math.max(0, patrolHp);
    endCooldown = 60;
    if (patrolPts > patrolBest) {
      patrolBest = patrolPts;
      try {
        localStorage.setItem("fgPatrolBest", String(patrolBest));
      } catch (e) {}
    }
  }

  function patrolText(s, x, y, size, col, al, bold) {
    ctx.font = (bold ? "bold " : "") + size + "px " + FONT_FAMILY;
    ctx.fillStyle = col;
    ctx.textAlign = al || "center";
    ctx.textBaseline = "middle";
    ctx.fillText(s, x, y);
  }

  function patrolButton(label, x, y, w, h, fn) {
    ctx.fillStyle = "#ff6a00";
    drawRoundedBox(x, y, w, h, 10);
    ctx.fill();
    patrolText(label, x + w / 2, y + h / 2, 18, "#0b0b0b", "center", true);
    patrolBtns.push({ x: x, y: y, w: w, h: h, fn: fn });
  }

  function drawPatrolScene() {
    const danger = patrolState === "play" ? Math.max(0, (100 - patrolHp) / 100) : 0;
    drawValleyPatrolBg(danger);

    for (let i = 0; i < patrolBgTrees.length; i++) {
      const t = patrolBgTrees[i];
      const sway = Math.sin(frameCount * 0.04 + t.phase) * 0.03;
      ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
      ctx.beginPath();
      ctx.ellipse(t.x, t.y + t.size * 0.4, t.size * 0.3, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      drawSprite("treeGrow", t.x, t.y, t.size, 1 + sway, 1 - sway, "#27ae60", "POHON");
    }
  }

  function drawPatrolMode() {
    patrolBtns = [];
    const hint = function (s) {
      return isTouchDevice ? "" : " (" + s + ")";
    };

    if (patrolState === "play") {
      drawPatrolScene();

      for (let i = 0; i < patrolMissions.length; i++) {
        const m = patrolMissions[i];
        const pulse = 1 + Math.sin(frameCount * 0.15 + i) * 0.06;

        if (m.type === "plant") {
          const warnGlow = ctx.createRadialGradient(m.x, m.y, 6, m.x, m.y, 44);
          warnGlow.addColorStop(0, "rgba(255, 80, 0, 0.4)");
          warnGlow.addColorStop(1, "rgba(255, 80, 0, 0)");
          ctx.fillStyle = warnGlow;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 44, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = "#ff4d4d";
          ctx.lineWidth = 3;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.arc(m.x, m.y, 32, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          drawSprite("treeScared", m.x, m.y, 62, pulse, pulse, "#2ecc71", "TANEMAN");

          const sKey = Math.floor(frameCount / 9) % 2 === 0 ? "smoke1" : "smoke2";
          ctx.save();
          ctx.globalAlpha = 0.72;
          drawSprite(sKey, m.x + 12, m.y - 18, 42, 1, 1, "#777777", "ASEP");
          ctx.restore();

          const fSmall = Math.floor(frameCount / 7) % 2 === 0 ? "fire1" : "fire2";
          drawSprite(fSmall, m.x - 10, m.y + 12, 30, 1, 1, "#ff4500", "API");

          patrolText("TOLONG!", m.x, m.y + 35, 11, "#fde047", "center", true);
        } else {
          const fKey = Math.floor(frameCount / 8) % 2 === 0 ? "fire1" : "fire2";
          drawSprite(fKey, m.x, m.y, 62, pulse, pulse, "#ff4500", "API");
        }

        if (m.prog > 0) {
          const need = m.type === "fire" ? 1.4 : 1.0;
          ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
          ctx.fillRect(m.x - 24, m.y - 42, 48, 7);
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(m.x - 24, m.y - 42, 48 * Math.min(1, m.prog / need), 7);
        }
      }

      const pBob = Math.sin(frameCount * 0.14) * 3;
      ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
      ctx.beginPath();
      ctx.ellipse(patrolPlayer.x, patrolPlayer.y + 28, 20, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      drawSprite("waterHero", patrolPlayer.x, patrolPlayer.y + pBob, 66, 1, 1, "#38bdf8", "RELAWAN");

      ctx.fillStyle = "#0b160e";
      ctx.fillRect(0, 0, canvas.width, 42);
      patrolText("Poin: " + patrolPts + "/" + PATROL_TARGET, 16, 21, 16, "#ffffff", "left", true);
      patrolText("Waktu: " + Math.ceil(Math.max(0, patrolTime)) + "s", 400, 21, 16, "#ffffff", "center", true);

      ctx.fillStyle = "#333333";
      ctx.fillRect(625, 13, 155, 16);
      ctx.fillStyle = patrolHp > 50 ? "#2ecc71" : patrolHp > 25 ? "#ff9f1c" : "#ff3b30";
      ctx.fillRect(625, 13, (155 * Math.max(0, patrolHp)) / 100, 16);
      patrolText("Hutan", 616, 21, 13, "#ffffff", "right", false);

      if (patrolFactT > 0) {
        ctx.fillStyle = "rgba(11, 22, 14, 0.85)";
        drawRoundedBox(40, 50, 720, 32, 8);
        ctx.fill();
        patrolText("Fakta Hutan: " + patrolFact, 400, 66, 13, "#a7f3d0", "center", false);
      }

      if (isTouchDevice) {
        ctx.fillStyle = patrolTouch.act ? "rgba(255, 106, 0, 0.9)" : "rgba(255, 106, 0, 0.65)";
        ctx.beginPath();
        ctx.arc(patrolActBtn.x, patrolActBtn.y, patrolActBtn.r, 0, Math.PI * 2);
        ctx.fill();
        patrolText("AKSI", patrolActBtn.x, patrolActBtn.y, 18, "#0b0b0b", "center", true);

        if (patrolTouch.joy) {
          const j = patrolTouch.joy;
          const jx = j.x - j.ox;
          const jy = j.y - j.oy;
          const d = Math.hypot(jx, jy);
          const k = d > 40 ? 40 / d : 1;
          ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(j.ox, j.oy, 40, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
          ctx.beginPath();
          ctx.arc(j.ox + jx * k, j.oy + jy * k, 18, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (patrolState === "menu") {
      drawPatrolScene();
      ctx.fillStyle = "rgba(11, 11, 11, 0.74)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawSprite("waterHero", 400, 92, 74, 1, 1, "#38bdf8", "RELAWAN");
      patrolText("FOREST PATROL", 400, 152, 38, "#ff6a00", "center", true);
      patrolText("Patroli lembah hutan, selamatkan Taneman, dan padamkan kobaran Api.", 400, 190, 16, "#e2e8f0", "center", false);
      patrolText("Skor Tertinggi: " + patrolBest, 400, 222, 15, "#2ecc71", "center", true);

      patrolButton("Mulai Patroli" + hint("Enter"), 280, 255, 240, 46, startPatrolPlay);
      patrolButton("Cara Bermain" + hint("H"), 280, 315, 240, 46, function () {
        patrolState = "help";
      });
    } else if (patrolState === "help") {
      drawPatrolScene();
      ctx.fillStyle = "rgba(11, 11, 11, 0.86)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      patrolText("CARA BERMAIN FOREST PATROL", 400, 58, 28, "#ff6a00", "center", true);
      const rules = [
        isTouchDevice ? "Gerak: geser jari di sisi kiri layar" : "Gerak: tombol WASD atau Panah",
        isTouchDevice
          ? "Dekati misi lalu tahan tombol AKSI sampai bar biru penuh"
          : "Dekati misi lalu tahan SPASI atau E sampai bar biru penuh",
        "Kobaran Api: padamkan dengan air (+8 poin)",
        "Taneman Terbakar (lingkaran merah): selamatkan (+10 poin)",
        "Misi yang dibiarkan akan menurunkan kesehatan Hutan",
        "Menang: capai " + PATROL_TARGET + " poin sebelum waktu " + PATROL_TIME + " detik habis"
      ];
      for (let i = 0; i < rules.length; i++) {
        patrolText(rules[i], 400, 115 + i * 38, 16, "#ffffff", "center", false);
      }
      patrolButton("Kembali" + hint("Enter"), 290, 372, 220, 44, function () {
        patrolState = "menu";
      });
    } else {
      if (endCooldown > 0) endCooldown--;
      const win = patrolState === "win";
      drawPatrolScene();
      ctx.fillStyle = "rgba(11, 11, 11, 0.85)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawSprite(win ? "treeBlush" : "fire1", 400, 88, 76, 1, 1, win ? "#2ecc71" : "#ff4500", "HASIL");
      patrolText(
        win ? "HUTAN BERHASIL DISELAMATKAN!" : "HUTAN RUSAK TERBAKAR...",
        400,
        150,
        32,
        win ? "#2ecc71" : "#ff4d4d",
        "center",
        true
      );
      patrolText("Skor: " + patrolPts + "   |   Terbaik: " + patrolBest, 400, 195, 18, "#ffffff", "center", false);
      patrolText("Taneman Diselamatkan: " + patrolSaved, 400, 232, 16, "#a7f3d0", "center", false);
      patrolText("Api Dipadamkan: " + patrolFires, 400, 262, 16, "#bae6fd", "center", false);

      if (endCooldown <= 0) {
        patrolButton("Main Lagi" + hint("Enter"), 280, 305, 240, 44, startPatrolPlay);
        patrolButton("Menu Utama" + hint("M"), 280, 362, 240, 44, function () {
          patrolState = "menu";
        });
      }
    }
  }

  /* ==================== MINIGAME 2 (REBORN THE FOREST) ==================== */
  function drawRebornArenaBg(splitX, isPeaceful) {
    const safeSplit = Math.max(0, Math.min(canvas.width, Number(splitX) || 450));

    const greenGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    greenGrad.addColorStop(0, "#0b2e19");
    greenGrad.addColorStop(0.55, "#16522d");
    greenGrad.addColorStop(1, "#1a3c1d");
    ctx.fillStyle = greenGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(10, 34, 19, 0.55)";
    for (let gx = 45; gx < 760; gx += 105) {
      ctx.fillRect(gx - 10, 40, 20, 360);
      ctx.beginPath();
      ctx.arc(gx, 55, 52, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#194a28";
    ctx.fillRect(0, 385, canvas.width, 65);

    if (!isPeaceful && safeSplit < canvas.width) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(safeSplit, 0);
      ctx.lineTo(canvas.width, 0);
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(Math.max(0, safeSplit - 24), canvas.height);
      ctx.closePath();
      ctx.clip();

      const scorchGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      scorchGrad.addColorStop(0, "#1c0904");
      scorchGrad.addColorStop(0.55, "#4a1406");
      scorchGrad.addColorStop(1, "#290c05");
      ctx.fillStyle = scorchGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#140704";
      ctx.strokeStyle = "#140704";
      ctx.lineWidth = 6;
      for (let bx = 260; bx < 780; bx += 110) {
        ctx.fillRect(bx - 9, 65, 18, 330);
        ctx.beginPath();
        ctx.moveTo(bx, 140);
        ctx.lineTo(bx - 28, 105);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(bx, 180);
        ctx.lineTo(bx + 26, 145);
        ctx.stroke();
      }

      ctx.fillStyle = "#1f0d08";
      ctx.fillRect(0, 385, canvas.width, 65);
      ctx.strokeStyle = "rgba(255, 106, 0, 0.45)";
      ctx.lineWidth = 2;
      for (let cx = 250; cx < 780; cx += 65) {
        ctx.beginPath();
        ctx.moveTo(cx, 398);
        ctx.lineTo(cx + 22, 418);
        ctx.lineTo(cx + 8, 438);
        ctx.stroke();
      }

      const span = Math.max(60, canvas.width - safeSplit);
      for (let i = 0; i < 16; i++) {
        const ex = safeSplit + ((i * 53 + frameCount * 1.4) % span);
        const ey = 410 - ((frameCount * 1.8 + i * 31) % 360);
        ctx.fillStyle = "rgba(255, 120, 30, 0.55)";
        ctx.beginPath();
        ctx.arc(ex, ey, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      const borderGlow = ctx.createLinearGradient(safeSplit - 35, 0, safeSplit + 35, 0);
      borderGlow.addColorStop(0, "rgba(56, 189, 248, 0)");
      borderGlow.addColorStop(0.45, "rgba(56, 189, 248, 0.35)");
      borderGlow.addColorStop(0.55, "rgba(255, 106, 0, 0.35)");
      borderGlow.addColorStop(1, "rgba(255, 106, 0, 0)");
      ctx.fillStyle = borderGlow;
      ctx.fillRect(safeSplit - 35, 0, 70, canvas.height);
    }
  }

  function updateAndDrawReborn() {
    rebornTimer++;

    let fireX = 720;
    let waterX = 390;
    let waterY = 260;
    let clashPoint = 240 + (clashPos / 100) * 440;

    if (rebornPhase === "opening") {
      if (rebornTimer < 65) {
        fireX = 880;
        clashPoint = 850;
      } else {
        const slide = Math.min(1, (rebornTimer - 65) / 55);
        fireX = 860 - slide * 370;
        clashPoint = fireX - 45;
        if (rebornTimer % 4 === 0) spawnParticles(fireX - 20, 260, "#ff4500", 2);
      }
    } else if (rebornPhase === "entrance") {
      const drop = Math.min(1, rebornTimer / 35);
      fireX = 490;
      waterX = 280 + drop * 115;
      waterY = 120 + drop * 140 - Math.sin(drop * Math.PI) * 55;
      clashPoint = 445;
    } else if (rebornPhase === "battle") {
      const firePushForce = 0.145 + (clashPos / 100) * 0.065;
      clashPos = Math.max(0, clashPos - firePushForce);
      updateHUD();

      clashPoint = 240 + (clashPos / 100) * 440;
      if (waterPunchAnim > 0) waterPunchAnim--;
      waterX = clashPoint - 56 + (waterPunchAnim > 0 ? 14 : 0);
      fireX = clashPoint + 64;

      if (frameCount % 4 === 0) {
        spawnParticles(clashPoint, 255 + (Math.random() * 46 - 23), "#ff6a00", 2);
        spawnParticles(clashPoint - 8, 255 + (Math.random() * 46 - 23), "#38bdf8", 2);
        spawnParticles(clashPoint, 235 + (Math.random() * 40 - 20), "#f8fafc", 1);
      }

      if (clashPos <= 0) {
        clashPos = 0;
        rebornPhase = "gameover";
        endCooldown = 75;
        shakeTime = 18;
        updateHUD();
      }
    } else if (rebornPhase === "victory") {
      waterX = 415;
      clashPoint = 850;
    }

    const isPeaceful = (rebornPhase === "opening" && rebornTimer < 65) || rebornPhase === "victory";
    drawRebornArenaBg(clashPoint, isPeaceful);

    ctx.strokeStyle = "rgba(255, 77, 77, 0.5)";
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(235, 70);
    ctx.lineTo(235, 420);
    ctx.stroke();
    ctx.setLineDash([]);

    const isFireAttacking = !isPeaceful && rebornPhase !== "gameover";
    for (let i = 0; i < trees.length; i++) {
      const t = trees[i];
      const bounce = Math.sin(frameCount * 0.06 + t.phase);
      const jitterX = (isFireAttacking && clashPos < 45) ? Math.sin(frameCount * 0.65 + t.phase) * 3.5 : 0;

      let tSprite = "treeHappy";
      if (rebornPhase === "victory") tSprite = "treeBlush";
      else if (isFireAttacking) tSprite = "treeScared";

      ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
      ctx.beginPath();
      ctx.ellipse(t.x + jitterX, t.y + t.size * 0.42, t.size * 0.34, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      drawSprite(tSprite, t.x + jitterX, t.y + bounce * 2, t.size, 1 + bounce * 0.04, 1 - bounce * 0.04, "#27ae60", "TANEMAN");
    }

    if (rebornPhase === "battle" || rebornPhase === "entrance") {
      const streamGrad = ctx.createLinearGradient(waterX + 20, 255, clashPoint, 255);
      streamGrad.addColorStop(0, "rgba(14, 165, 233, 0.15)");
      streamGrad.addColorStop(0.6, "rgba(56, 189, 248, 0.65)");
      streamGrad.addColorStop(1, "rgba(224, 242, 254, 0.9)");

      ctx.fillStyle = streamGrad;
      ctx.beginPath();
      ctx.moveTo(waterX + 22, 242);
      ctx.lineTo(clashPoint, 215 + Math.sin(frameCount * 0.4) * 8);
      ctx.lineTo(clashPoint, 295 - Math.sin(frameCount * 0.4) * 8);
      ctx.lineTo(waterX + 22, 268);
      ctx.closePath();
      ctx.fill();

      const coreR = 26 + Math.sin(frameCount * 0.45) * 6 + (waterPunchAnim > 0 ? 12 : 0);
      const clashCore = ctx.createRadialGradient(clashPoint, 255, 3, clashPoint, 255, coreR * 1.8);
      clashCore.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      clashCore.addColorStop(0.45, "rgba(125, 211, 252, 0.7)");
      clashCore.addColorStop(0.75, "rgba(251, 146, 60, 0.45)");
      clashCore.addColorStop(1, "rgba(255, 106, 0, 0)");
      ctx.fillStyle = clashCore;
      ctx.beginPath();
      ctx.arc(clashPoint, 255, coreR * 1.8, 0, Math.PI * 2);
      ctx.fill();

      const steamIdx = Math.floor(frameCount / 8) % 3;
      const steamKey = steamIdx === 0 ? "smoke1" : (steamIdx === 1 ? "smoke2" : "smoke3");
      ctx.save();
      ctx.globalAlpha = 0.52;
      drawSprite(steamKey, clashPoint, 182 - (frameCount % 20), 68, 1.1, 1.1, "#e2e8f0", "UAP");
      ctx.restore();
    }

    if (rebornPhase === "opening") {
      ctx.fillStyle = "rgba(11, 11, 11, 0.75)";
      ctx.fillRect(210, 20, 380, 34);
      ctx.fillStyle = rebornTimer < 65 ? "#2ecc71" : "#ff4d4d";
      ctx.font = "bold 14px " + FONT_FAMILY;
      ctx.textAlign = "center";
      ctx.fillText(
        rebornTimer < 65 ? "HUTAN YANG HIJAU DAN DAMAI..." : "BAHAYA! KOBARAN API MENYERANG HUTAN!",
        400,
        42
      );

      if (rebornTimer >= 135) {
        rebornPhase = "entrance";
        rebornTimer = 0;
        shakeTime = 12;
        clashWaves.push({ x: 405, y: 260, r: 15, maxR: 160, alpha: 0.95 });
        splashes.push({ x: 405, y: 260, size: 145, frame: 0 });
        spawnParticles(405, 260, "#38bdf8", 26);
      }
    } else if (rebornPhase === "entrance") {
      ctx.fillStyle = "rgba(11, 11, 11, 0.78)";
      ctx.fillRect(200, 20, 400, 34);
      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 14px " + FONT_FAMILY;
      ctx.textAlign = "center";
      ctx.fillText("RELAWAN AIR MUNCUL! BANTU DORONG API!", 400, 42);

      if (rebornTimer >= 55) {
        rebornPhase = "battle";
        updateHUD();
      }
    }

    if (rebornPhase !== "victory" && rebornPhase !== "gameover") {
      const fireBob = Math.sin(frameCount * 0.15) * 6;
      const fireScale = 1.05 + Math.sin(frameCount * 0.2) * 0.06;

      const fAura = ctx.createRadialGradient(fireX, 255, 15, fireX, 255, 115);
      fAura.addColorStop(0, "rgba(255, 69, 0, 0.48)");
      fAura.addColorStop(1, "rgba(255, 69, 0, 0)");
      ctx.fillStyle = fAura;
      ctx.beginPath();
      ctx.arc(fireX, 255, 115, 0, Math.PI * 2);
      ctx.fill();

      let fSprite = Math.floor(frameCount / 7) % 2 === 0 ? "fire1" : "fire2";
      if (rebornPhase === "battle") {
        if (clashPos < 34) fSprite = "fireBully";
        else if (clashPos > 68) fSprite = "fireScared";
      }

      drawSprite(fSprite, fireX, 255 + fireBob, 150, fireScale, fireScale, "#e74c3c", "API");

      const miniFire = Math.floor(frameCount / 6) % 2 === 0 ? "fire2" : "fire1";
      drawSprite(miniFire, fireX + 55, 200 - fireBob, 85, 1, 1, "#ff4500", "API");
      drawSprite(miniFire, fireX + 50, 315 + fireBob, 90, 1, 1, "#ff4500", "API");
    }

    if (rebornPhase !== "opening" && rebornPhase !== "gameover") {
      const wBob = Math.sin(frameCount * 0.12) * 4;
      const wScaleX = waterPunchAnim > 0 ? 1.18 : 1;
      const wScaleY = waterPunchAnim > 0 ? 0.9 : 1;

      const wAura = ctx.createRadialGradient(waterX, waterY, 12, waterX, waterY, 85);
      wAura.addColorStop(0, "rgba(56, 189, 248, 0.35)");
      wAura.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = wAura;
      ctx.beginPath();
      ctx.arc(waterX, waterY, 85, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
      ctx.beginPath();
      ctx.ellipse(waterX, waterY + 52, 34, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      drawSprite("waterHero", waterX, waterY + wBob, 125, wScaleX, wScaleY, "#38bdf8", "RELAWAN AIR");
    }

    if (rebornPhase === "battle") {
      const barX = 170;
      const barY = 22;
      const barW = 460;
      const barH = 22;

      ctx.fillStyle = "#c0392b";
      ctx.fillRect(barX, barY, barW, barH);

      ctx.fillStyle = "#0ea5e9";
      ctx.fillRect(barX, barY, barW * (clashPos / 100), barH);

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.strokeRect(barX, barY, barW, barH);
      ctx.beginPath();
      ctx.moveTo(barX + barW / 2, barY - 4);
      ctx.lineTo(barX + barW / 2, barY + barH + 4);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 12px " + FONT_FAMILY;
      ctx.textAlign = "left";
      ctx.fillText("AIR", barX + 8, barY + 15);
      ctx.textAlign = "right";
      ctx.fillText("API", barX + barW - 8, barY + 15);

      const pulse = 1 + Math.sin(frameCount * 0.25) * 0.04;
      ctx.save();
      ctx.translate(400, 412);
      ctx.scale(pulse, pulse);
      ctx.fillStyle = "#ff6a00";
      drawRoundedBox(-155, -20, 310, 40, 20);
      ctx.fill();
      ctx.fillStyle = "#0b0b0b";
      ctx.font = "bold 16px " + FONT_FAMILY;
      ctx.textAlign = "center";
      ctx.fillText("SPAM KLIK / SPASI SEKARANG!", 0, 6);
      ctx.restore();
    }

    if (rebornPhase === "victory") {
      if (endCooldown > 0) endCooldown--;
      ctx.fillStyle = "rgba(11, 26, 15, 0.84)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawSprite("treeBlush", 275, 125, 86, 1, 1, "#2ecc71", "TANEMAN");
      drawSprite("waterHero", 525, 125, 92, 1, 1, "#38bdf8", "AIR");

      ctx.fillStyle = "#2ecc71";
      ctx.font = "bold 30px " + FONT_FAMILY;
      ctx.textAlign = "center";
      ctx.fillText("API PADAM! HUTAN KEMBALI HIJAU!", 400, 198);

      ctx.fillStyle = "#ff6a00";
      ctx.font = "italic bold 20px " + FONT_FAMILY;
      ctx.fillText('"One Click, One Step to Save the Forest."', 400, 236);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "15px " + FONT_FAMILY;
      ctx.fillText(
        "Setiap tindakan kecil dan kepedulianmu mampu mencegah kebakaran hutan.",
        400,
        272
      );

      ctx.fillStyle = "#94a3b8";
      ctx.font = "14px " + FONT_FAMILY;
      ctx.fillText(
        endCooldown > 0
          ? "Total Dorongan: " + totalClicks + " Klik"
          : "Total Dorongan: " + totalClicks + " Klik  |  Klik layar untuk main lagi",
        400,
        312
      );
    }

    if (rebornPhase === "gameover") {
      if (endCooldown > 0) endCooldown--;
      const inferno = ctx.createLinearGradient(0, 0, 0, canvas.height);
      inferno.addColorStop(0, "rgba(25, 5, 0, 0.92)");
      inferno.addColorStop(0.55, "rgba(150, 25, 0, 0.92)");
      inferno.addColorStop(1, "rgba(255, 85, 0, 0.96)");
      ctx.fillStyle = inferno;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const fireAnim = Math.floor(frameCount / 7) % 2 === 0 ? "fire1" : "fire2";
      for (let fx = 35; fx <= 785; fx += 75) {
        const waveY = Math.sin(frameCount * 0.1 + fx) * 8;
        drawSprite(fireAnim, fx, 395 - waveY, 120, 1.05, 1.15, "#ff4500", "API");
      }

      drawSprite("fireBully", 400, 135, 140, 1, 1, "#ff2e2e", "API");

      ctx.fillStyle = "#ff4d4d";
      ctx.font = "bold 28px " + FONT_FAMILY;
      ctx.textAlign = "center";
      ctx.fillText("API MENGUASAI HUTAN!", 400, 235);

      ctx.fillStyle = "#ffe5d9";
      ctx.font = "16px " + FONT_FAMILY;
      ctx.fillText("Kobaran api terlalu kuat! Klik lebih cepat untuk membantu Air.", 400, 268);

      ctx.fillStyle = "#ffcc00";
      ctx.font = "bold 15px " + FONT_FAMILY;
      ctx.fillText(endCooldown > 0 ? "Tunggu sebentar..." : "Klik layar untuk coba lagi!", 400, 306);
    }
  }

  let lastTimestamp = 0;

  function loop(ts) {
    const dt = Math.min(0.05, ((ts || 0) - lastTimestamp) / 1000 || 0.016);
    lastTimestamp = ts || 0;

    if (isGameStarted) {
      frameCount++;
    }
    ctx.save();

    if (shakeTime > 0 && isGameStarted) {
      shakeTime--;
      ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!isGameStarted) {
      if (mode === "patrol") {
        drawPatrolScene();
        drawSprite("waterHero", 400, 240, 66, 1, 1, "#38bdf8", "RELAWAN");
      } else {
        ctx.fillStyle = "#122116";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < trees.length; i++) {
          const t = trees[i];
          drawSprite("treeHappy", t.x, t.y, t.size, 1, 1, "#16a34a", "TANEMAN");
        }
        for (let i = 0; i < guardians.length; i++) {
          const g = guardians[i];
          drawSprite("waterHero", g.x, g.y, g.size, 1, 1, "#3875ff", "AIR");
        }
      }
      ctx.restore();
      requestAnimationFrame(loop);
      return;
    }

    if (mode === "patrol") {
      if (patrolState === "play") updatePatrol(dt);
      drawPatrolMode();
    } else if (mode === "reborn") {
      updateAndDrawReborn();
    } else {
      ctx.fillStyle = "#122116";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "rgba(34, 197, 94, 0.06)";
      for (let gx = 40; gx < 800; gx += 120) {
        for (let gy = 40; gy < 450; gy += 110) {
          ctx.beginPath();
          ctx.ellipse(gx, gy, 32, 14, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < trees.length; i++) {
        const t = trees[i];
        const bounce = Math.sin(frameCount * 0.06 + t.phase);
        const sx = 1 + bounce * 0.04;
        const sy = 1 - bounce * 0.04;
        const jitterX = t.burning ? Math.sin(frameCount * 0.6) * 3 : 0;

        let spriteKey = "treeHappy";
        if (gameState === "counterattack" || gameState === "victory") spriteKey = "treeBlush";
        else if (t.burning || hazards.length > 0) spriteKey = "treeScared";

        drawSprite(spriteKey, t.x + jitterX, t.y + bounce * 2, t.size, sx, sy, "#16a34a", "TANEMAN");
      }

      for (let i = 0; i < guardians.length; i++) {
        const g = guardians[i];
        if (gameState === "counterattack") {
          const targetFormX = 480;
          const targetFormY = guardians.length === 1 ? 225 : 95 + (i * (260 / (guardians.length - 1)));
          g.x += (targetFormX - g.x) * 0.08;
          g.y += (targetFormY - g.y) * 0.08;
        }
        const bob = Math.sin(frameCount * 0.07 + g.phase) * 4;
        const scaleBoost = gameState === "counterattack" ? 1.12 : 1;
        drawSprite("waterHero", g.x, g.y + bob, g.size * scaleBoost, 1, 1, "#3875ff", "AIR");
      }

      if (gameState !== "victory" && gameState !== "gameover") {
        const hpRatio = Math.max(0, fireBoss.hp / fireBoss.maxHp);
        const bossHoverY = fireBoss.y + Math.sin(frameCount * 0.05) * 14;
        const hurtShakeX = fireBoss.hurtFlash > 0 ? (Math.random() - 0.5) * 16 : 0;
        const bossScale = (0.45 + hpRatio * 0.55) * (1 + Math.sin(frameCount * 0.12) * 0.05 + (fireBoss.attackFlash > 0 ? 0.12 : 0));

        if (fireBoss.attackFlash > 0) fireBoss.attackFlash--;
        if (fireBoss.hurtFlash > 0) fireBoss.hurtFlash--;

        if (hpRatio > 0) {
          if (frameCount % 6 === 0) {
            spawnParticles(
              fireBoss.x + (Math.random() * 70 - 35),
              bossHoverY + (Math.random() * 60 - 30),
              "#ff5825",
              1
            );
          }

          const bossSprite = Math.floor(frameCount / 10) % 2 === 0 ? "fire1" : "fire2";
          ctx.save();
          ctx.globalAlpha = Math.max(0.2, hpRatio);
          drawSprite(bossSprite, fireBoss.x + hurtShakeX, bossHoverY, fireBoss.size, bossScale, bossScale, "#e63900", "RAJA API");
          ctx.restore();
        }

        if (gameState === "counterattack") {
          ctx.fillStyle = "#1e222a";
          drawRoundedBox(fireBoss.x - 55, bossHoverY - 102, 110, 10, 5);
          ctx.fill();
          ctx.fillStyle = "#e63900";
          drawRoundedBox(fireBoss.x - 55, bossHoverY - 102, 110 * hpRatio, 10, 5);
          ctx.fill();
        }

        ctx.fillStyle = "#ffffff";
        ctx.font = "700 13px " + FONT_FAMILY;
        ctx.textAlign = "center";
        ctx.fillText("RAJA API", fireBoss.x, bossHoverY + 92);
      }

      if (gameState === "playing") {
        timeLeft -= 1 / 60;
        if (timeLeft <= 0) {
          timeLeft = 0;
          updateHUD();
          if (trees.length > 0) startCounterAttack();
          else gameState = "gameover";
        } else {
          updateHUD();
        }

        spawnTimer++;
        const spawnDelay = Math.max(55, 115 - Math.floor((60 - timeLeft) * 0.9));
        if (spawnTimer >= spawnDelay && trees.length > 0 && gameState === "playing") {
          spawnTimer = 0;
          fireBoss.attackFlash = 14;

          const availableTrees = trees.filter(function (t) { return !t.burning; });
          const target = availableTrees.length > 0
            ? availableTrees[Math.floor(Math.random() * availableTrees.length)]
            : trees[Math.floor(Math.random() * trees.length)];

          target.burning = true;
          const isSmoke = Math.random() < 0.35;
          hazards.push({
            kind: isSmoke ? "smoke" : "fire",
            targetTree: target,
            x: fireBoss.x - 40,
            y: fireBoss.y,
            targetX: target.x + (Math.random() * 22 - 11),
            targetY: target.y + (Math.random() * 18 - 9),
            baseSize: 64,
            life: 250,
            maxLife: 250
          });
        }

        for (let i = hazards.length - 1; i >= 0; i--) {
          const h = hazards[i];
          h.life--;
          h.x += (h.targetX - h.x) * 0.08;
          h.y += (h.targetY - h.y) * 0.08;

          const progress = 1 - (h.life / h.maxLife);
          const currentSize = h.baseSize + progress * 24;

          ctx.strokeStyle = progress > 0.6 ? "#ef4444" : "rgba(255, 255, 255, 0.75)";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(h.x, h.y, 38, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (h.life / h.maxLife));
          ctx.stroke();

          let animSprite = "fire1";
          if (h.kind === "fire") {
            animSprite = Math.floor(frameCount / 8) % 2 === 0 ? "fire1" : "fire2";
            if (frameCount % 12 === 0) spawnParticles(h.x, h.y - 10, "#ff5825", 1);
          } else {
            const sIdx = Math.floor(frameCount / 10) % 3;
            animSprite = sIdx === 0 ? "smoke1" : (sIdx === 1 ? "smoke2" : "smoke3");
          }

          const pulse = 1 + Math.sin(frameCount * 0.25) * 0.07;
          drawSprite(animSprite, h.x, h.y, currentSize, pulse, pulse, "#e63900", h.kind.toUpperCase());

          if (h.life <= 0) {
            hazards.splice(i, 1);
            shakeTime = 14;
            spawnParticles(h.x, h.y, "#ef4444", 18);
            addFloatingText(h.x, h.y - 15, "TANEMAN HANGUS!", "#ef4444");

            if (h.targetTree) {
              const tIdx = trees.indexOf(h.targetTree);
              if (tIdx !== -1) trees.splice(tIdx, 1);
            }

            if (trees.length === 0) {
              guardians = [];
              gameState = "gameover";
            } else if (guardians.length > Math.ceil(trees.length * 0.6)) {
              guardians.pop();
            }
            updateHUD();
          }
        }
      }

      if (gameState === "counterattack") {
        ctx.fillStyle = "rgba(17, 19, 23, 0.85)";
        drawRoundedBox(180, 18, 440, 36, 18);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 14px " + FONT_FAMILY;
        ctx.textAlign = "center";
        ctx.fillText("SERANGAN BALASAN! RELAWAN AIR MENYERBU RAJA API!", 400, 41);

        if (frameCount % 14 === 0 && !bossDefeated) {
          const shooter = guardians[Math.floor(Math.random() * guardians.length)];
          waterShots.push({
            x: shooter.x + 25,
            y: shooter.y,
            vx: 11,
            vy: (fireBoss.y - shooter.y) * 0.045
          });
        }

        for (let i = waterShots.length - 1; i >= 0; i--) {
          const ws = waterShots[i];
          ws.x += ws.vx;
          ws.y += ws.vy;
          spawnParticles(ws.x, ws.y, "#38bdf8", 1);
          drawSprite("splash2", ws.x, ws.y, 54, 1, 1, "#38bdf8", "AIR");

          if (ws.x >= fireBoss.x - 35) {
            waterShots.splice(i, 1);
            if (!bossDefeated) {
              fireBoss.hp = Math.max(0, fireBoss.hp - 12);
              fireBoss.hurtFlash = 8;
              shakeTime = 6;
              splashes.push({
                x: fireBoss.x + (Math.random() * 50 - 25),
                y: fireBoss.y + (Math.random() * 60 - 30),
                size: 95,
                frame: 0
              });
              spawnParticles(fireBoss.x, fireBoss.y, "#38bdf8", 12);
              score += 20;
              updateHUD();
              addFloatingText(
                fireBoss.x - 20,
                fireBoss.y - 45 + (Math.random() * 40 - 20),
                "BYUR! -12 HP",
                "#38bdf8"
              );

              if (fireBoss.hp <= 0) {
                bossDefeated = true;
                waterShots = [];
                shakeTime = 20;
                splashes.push({ x: fireBoss.x, y: fireBoss.y, size: 170, frame: 0 });
                spawnParticles(fireBoss.x, fireBoss.y, "#38bdf8", 35);
                score += trees.length * 25;
                updateHUD();
                setTimeout(function () {
                  if (gameState === "counterattack") gameState = "victory";
                }, 700);
              }
            }
          }
        }
      }

      if (gameState === "story") {
        const currentStory = guardianStories[storyIndex];
        ctx.fillStyle = "rgba(7, 8, 10, 0.84)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#111317";
        drawRoundedBox(110, 115, 580, 220, 16);
        ctx.fill();

        drawSprite(currentStory.sprite, 200, 225, 110, 1, 1, "#149e63", "KARAKTER");

        ctx.fillStyle = "#1ec27b";
        ctx.font = "800 15px " + FONT_FAMILY;
        ctx.textAlign = "left";
        ctx.fillText(currentStory.speaker + " (" + (storyIndex + 1) + "/3)", 280, 165);

        ctx.fillStyle = "#ffffff";
        ctx.font = "500 16px " + FONT_FAMILY;
        wrapText(ctx, currentStory.text, 280, 200, 380, 24);

        ctx.fillStyle = "#b0b7c3";
        ctx.font = "600 13px " + FONT_FAMILY;
        ctx.fillText("Klik di mana saja untuk lanjut...", 280, 305);
      }

      if (gameState === "gameover") {
        ctx.fillStyle = "rgba(7, 8, 10, 0.9)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const fireAnim = Math.floor(frameCount / 7) % 2 === 0 ? "fire1" : "fire2";
        const smokeIdx = Math.floor(frameCount / 9) % 3;
        const smokeAnim = smokeIdx === 0 ? "smoke1" : (smokeIdx === 1 ? "smoke2" : "smoke3");

        for (let fx = 35; fx <= 785; fx += 75) {
          const waveY = Math.sin(frameCount * 0.1 + fx) * 8;
          drawSprite(smokeAnim, fx, 335 + waveY, 95, 1, 1, "#555555", "ASEP");
          drawSprite(fireAnim, fx, 395 - waveY, 120, 1.05, 1.15, "#e63900", "API");
        }

        const villainPulse = 1 + Math.sin(frameCount * 0.12) * 0.06;
        drawSprite(fireAnim, 400, 130, 145, villainPulse, villainPulse, "#e63900", "RAJA API");

        ctx.fillStyle = "#ffffff";
        ctx.font = "800 30px " + FONT_FAMILY;
        ctx.textAlign = "center";
        ctx.fillText("HUTAN JADI LAUTAN API!", 400, 232);

        ctx.fillStyle = "#b0b7c3";
        ctx.font = "500 16px " + FONT_FAMILY;
        ctx.fillText("Raja Api menang dan melahap seluruh rimba hingga tak tersisa...", 400, 264);

        ctx.fillStyle = "#ffffff";
        ctx.font = "700 16px " + FONT_FAMILY;
        ctx.fillText("Skor Akhir: " + score, 400, 294);

        ctx.fillStyle = "#1ec27b";
        ctx.font = "700 15px " + FONT_FAMILY;
        ctx.fillText("Klik layar untuk bangkit dan coba lagi!", 400, 326);
      }

      if (gameState === "victory") {
        ctx.fillStyle = "rgba(7, 8, 10, 0.86)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#ffffff";
        ctx.font = "800 28px " + FONT_FAMILY;
        ctx.textAlign = "center";
        ctx.fillText("SERANGAN BALASAN BERHASIL! RAJA API KALAH!", 400, 195);

        ctx.fillStyle = "#b0b7c3";
        ctx.font = "600 17px " + FONT_FAMILY;
        ctx.fillText("Skor Akhir: " + score + "  ·  Taneman Tersisa: " + trees.length + "/8", 400, 235);

        ctx.fillStyle = "#1ec27b";
        ctx.font = "700 15px " + FONT_FAMILY;
        ctx.fillText("Klik layar untuk bermain lagi", 400, 275);
      }
    }

    for (let i = clashWaves.length - 1; i >= 0; i--) {
      const cw = clashWaves[i];
      cw.r += (cw.maxR - cw.r) * 0.16;
      cw.alpha -= 0.045;
      if (cw.alpha <= 0) {
        clashWaves.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.strokeStyle = "rgba(125, 211, 252, " + cw.alpha + ")";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cw.x, cw.y, cw.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = splashes.length - 1; i >= 0; i--) {
      const sp = splashes[i];
      sp.frame++;
      const frameNum = Math.min(4, Math.floor(sp.frame / 4) + 1);
      drawSprite("splash" + frameNum, sp.x, sp.y, sp.size, 1, 1, "#38bdf8", "BYUR");
      if (sp.frame >= 16) splashes.splice(i, 1);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const ft = floatingTexts[i];
      ft.y -= 0.9;
      ft.life--;
      ctx.fillStyle = ft.color;
      ctx.font = "700 15px " + FONT_FAMILY;
      ctx.textAlign = "center";
      ctx.fillText(ft.text, ft.x, ft.y);
      if (ft.life <= 0) floatingTexts.splice(i, 1);
    }

    ctx.restore();
    requestAnimationFrame(loop);
  }

  function wrapText(context, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + " ";
      if (context.measureText(testLine).width > maxWidth && n > 0) {
        context.fillText(line, x, y);
        line = words[n] + " ";
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    context.fillText(line, x, y);
  }

  resetGame(true);
  requestAnimationFrame(loop);
})();