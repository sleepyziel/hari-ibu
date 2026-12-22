/* =========================================
   PENGATURAN PERSONAL (ubah bagian ini saja)
========================================= */

const CONFIG = {
  // Nama panggilan Ibu, tampil di "Selamat Hari Ibu, ...!"
  // Kosongkan ("") kalau tidak mau ada nama.
  recipient: "Bunda",

  // Kode rahasia untuk membuka kejutan (misal tanggal ulang tahun Ibu: DDMMYY)
  secretCode: "180982",

  codeHint: "Petunjuk: Special Date ♡",

  songTitle: "Bertaut",

  songArtist: "Nadin Amizah",

  letterGreeting: "Untuk Bunda tersayang,",

  letterText: `Selamat Hari Ibu Bundaa! ♡

Mungkin aku ga selalu bisa nunjukin rasa sayangku lewat kata-kata atau sikap yang baik setiap harinya. aku juga bener-bener minta maaf, karna masih sering bikin Bunda khawatir, kesal, bahkan kecewa. Tapi aku harap Bunda tau kalo aku selalu bersyukur punya Bunda dalam hidupku.

makasih ya ndaa udah selalu berusaha memberikan yang terbaik, bahkan untuk hal-hal yang mungkin ga pernah aku sadari. makasih banngett untuk setiap doa, perhatian, pengorbanan, dan hal-hal kecil yang selama ini Bunda lakukan tanpa banyak diminta.

Aku tau, mungkin ga semua hal berjalan mudah, dan aku juga tau menjadi seorang ibu bukanlah hal yang sederhana. Maaf kalo selama ini masih banyak hal yang belum bisa aku pahami dari sudut pandang Bunda.

Aku mungkin belum bisa balas semua yang udah Bunda kasih, tapi aku berharap suatu hari nanti bisa membuat Bunda merasa bahwa semua usaha dan perjuangan Bunda selama ini nggak sia-sia.

Semoga Bunda selalu sehat, bahagia, dan diberi banyak hal baik dalam hidup. Jangan lupa untuk sesekali memikirkan diri sendiri juga ya ndaa. Bunda juga pantas mendapatkan banyak kebahagiaan, bukan cuma sibuk memberikan kebahagiaan untuk orang lain. besok saat aku dah sukses, giliran aku yang memberikan banyak kebahagiaan untuk bunda

I love you, ndaaa, Selamat Hari Ibu. 🤍`,

  signature: "— anakmu yang selalu menyayangimu ♡"
};


/* =========================================
   NAVIGASI HALAMAN
========================================= */

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* =========================================
   KODE RAHASIA
========================================= */

const passwordInput = document.getElementById("passwordInput");
const unlockButton = document.getElementById("unlockButton");
const errorMessage = document.getElementById("errorMessage");

document.getElementById("codeHint").textContent = CONFIG.codeHint;

function unlockPage() {
  const enteredCode = passwordInput.value.trim();

  if (enteredCode === CONFIG.secretCode) {
    errorMessage.textContent = "";
    showPage("envelopePage");
  } else {
    errorMessage.textContent = "Hmm, belum tepat. Coba lagi ya, Bu ♡";
    passwordInput.value = "";
    passwordInput.focus();
  }
}

unlockButton.addEventListener("click", unlockPage);

passwordInput.addEventListener("keydown", event => {
  if (event.key === "Enter") unlockPage();
});


/* =========================================
   AMPLOP
========================================= */

const envelopeButton = document.getElementById("openEnvelope");

let envelopeOpened = false;

envelopeButton.addEventListener("click", () => {
  if (envelopeOpened) return;

  envelopeOpened = true;
  envelopeButton.classList.add("opened");

  window.setTimeout(() => {
    showPage("bouquetPage");
    document.getElementById("bouquetScene").classList.add("blooming");
    document.getElementById("bloomCaption").textContent =
      "khusus buat bunda ♡";
  }, 1150);
});


/* =========================================
   GAMBAR BUNGA (fallback kalau file belum ada)
========================================= */

const flowerImage = document.getElementById("flowerImage");
const flowerFallback = document.getElementById("flowerFallback");

flowerImage.addEventListener("error", () => {
  flowerImage.style.display = "none";
  flowerFallback.style.display = "block";
});


/* =========================================
   LAGU (TANPA PAUSE)
========================================= */

const momSong = document.getElementById("momSong");
const playSongButton = document.getElementById("playSongButton");
const vinylRecord = document.getElementById("vinylRecord");
const songMessage = document.getElementById("songMessage");
const musicStatus = document.getElementById("musicStatus");

document.getElementById("songTitle").textContent = CONFIG.songTitle;
document.getElementById("songArtist").textContent = CONFIG.songArtist;

momSong.loop = true;
momSong.volume = 0.5;

let songStarted = false;

playSongButton.addEventListener("click", async () => {
  // Lagu hanya bisa diputar, tidak bisa di-pause
  if (songStarted) return;

  try {
    await momSong.play();

    songStarted = true;

    playSongButton.textContent = "♫ Sedang Diputar";
    playSongButton.disabled = true;
    playSongButton.classList.add("is-playing");

    vinylRecord.classList.add("playing");
    songMessage.textContent = "Sedang diputar, khusus untuk Ibu ♡";
    musicStatus.textContent = "♫ sedang diputar";

  } catch (error) {
    songMessage.textContent =
      "Lagu tidak bisa diputar. Cek file audionya ya ♡";
  }
});

document.getElementById("toSong").addEventListener("click", () => {
  showPage("songPage");
});


/* =========================================
   LAGU → UCAPAN → SURAT
========================================= */

const headingName = CONFIG.recipient ? ", " + CONFIG.recipient : "";
document.getElementById("recipientHeading").textContent = headingName;

document.getElementById("toGreeting").addEventListener("click", () => {
  showPage("greetingPage");
});

document.getElementById("toLetter").addEventListener("click", () => {
  showPage("letterPage");

  document.getElementById("letterDear").textContent = CONFIG.letterGreeting;
  document.getElementById("letterSignature").textContent = CONFIG.signature;

  typeLetter();
});


/* =========================================
   ANIMASI KETIK SURAT (BISA DI-SCROLL)
========================================= */

const letterPaper = document.getElementById("letterPaper");

let typingInterval;
let userScrolledLetter = false;

// Kalau pembaca menggulir sendiri, hentikan auto-scroll
["wheel", "touchstart", "mousedown"].forEach(evt => {
  letterPaper.addEventListener(evt, () => {
    userScrolledLetter = true;
  }, { passive: true });
});

function typeLetter() {
  const letterElement = document.getElementById("typedLetter");

  clearInterval(typingInterval);

  letterElement.textContent = "";
  letterPaper.scrollTop = 0;
  userScrolledLetter = false;

  let index = 0;

  typingInterval = window.setInterval(() => {
    if (index < CONFIG.letterText.length) {
      letterElement.textContent += CONFIG.letterText.charAt(index);
      index++;

      if (!userScrolledLetter) {
        letterPaper.scrollTop = letterPaper.scrollHeight;
      }
    } else {
      clearInterval(typingInterval);
    }
  }, 35);
}


/* =========================================
   SURAT → PENUTUP
========================================= */

document.getElementById("toFinal").addEventListener("click", () => {
  showPage("finalPage");
});


/* =========================================
   ULANGI DARI AWAL
========================================= */

document.getElementById("restartButton").addEventListener("click", () => {
  momSong.pause();
  momSong.currentTime = 0;

  songStarted = false;

  playSongButton.textContent = "▶ Putar Lagu";
  playSongButton.disabled = false;
  playSongButton.classList.remove("is-playing");

  vinylRecord.classList.remove("playing");
  musicStatus.textContent = "♡ musik menunggu";

  envelopeOpened = false;
  envelopeButton.classList.remove("opened");

  document.getElementById("bouquetScene").classList.remove("blooming");

  clearInterval(typingInterval);

  passwordInput.value = "";

  showPage("opening");
});