
/* =====================================
   PAPUA MONTESSORI ACADEMY
   GRAND OPENING 2026
   ===================================== */

// 1. COUNTDOWN TIMER

document.addEventListener("DOMContentLoaded", function () {

  // Target: 19 December 2026, 15:00 WIT
  const eventDate = new Date(
    "2026-12-19T15:00:00+09:00"
  ).getTime();

  // Ambil elemen countdown dari HTML
  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  const messageElement = document.getElementById(
    "countdown-message"
  );

  // Fungsi memperbarui countdown
  function updateCountdown() {

    const now = new Date().getTime();
    const distance = eventDate - now;

    // Jika waktu acara sudah tiba
    if (distance <= 0) {

      if (daysElement) daysElement.textContent = "00";
      if (hoursElement) hoursElement.textContent = "00";
      if (minutesElement) minutesElement.textContent = "00";
      if (secondsElement) secondsElement.textContent = "00";

      if (messageElement) {
        messageElement.textContent =
          "Hari istimewa telah tiba!";
      }

      clearInterval(countdownInterval);
      return;
    }

    // Hitung hari, jam, menit, detik
    const days = Math.floor(
      distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
      (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
      (distance / 1000) % 60
    );

    // Tampilkan hasil
    if (daysElement) {
      daysElement.textContent = String(days).padStart(2, "0");
    }

    if (hoursElement) {
      hoursElement.textContent = String(hours).padStart(2, "0");
    }

    if (minutesElement) {
      minutesElement.textContent = String(minutes).padStart(2, "0");
    }

    if (secondsElement) {
      secondsElement.textContent = String(seconds).padStart(2, "0");
    }
  }

  // Jalankan langsung
  updateCountdown();

  // Perbarui setiap satu detik
  const countdownInterval = setInterval(
    updateCountdown,
    1000
  );

});


document.addEventListener("DOMContentLoaded", function () {
  const kehadiran = document.getElementById("kehadiran");
  const jumlahGroup = document.getElementById("jumlah-group");
  const jumlah = document.getElementById("jumlah");

  function updateGuestField() {
    if (kehadiran.value === "Hadir") {
      jumlahGroup.hidden = false;
      jumlah.required = true;
    } else {
      jumlahGroup.hidden = true;
      jumlah.required = false;
      jumlah.value = "";
    }
  }

  updateGuestField();

  kehadiran.addEventListener("change", updateGuestField);
});

