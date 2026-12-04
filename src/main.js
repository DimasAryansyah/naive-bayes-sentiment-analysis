import "./style.css";

const menuButton = document.querySelector("#menuButton");
const mobileMenu = document.querySelector("#mobileMenu");

menuButton?.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("hidden");
  menuButton.setAttribute("aria-expanded", String(!isOpen));
});

const form = document.querySelector("#emotionForm");
const commentInput = document.querySelector("#comment");
const result = document.querySelector("#result");
const submitButton = document.querySelector("#submitButton");
const resultTitle = document.querySelector("#resultTitle");
const resultDescription = document.querySelector("#resultDescription");
const resultIcon = document.querySelector("#resultIcon");

const emotionInfo = {
  joy: {
    title: "JOY",
    description: "Komentar ini terdeteksi mengandung emosi kebahagiaan.",
    icon: "/img/joy.png",
    color: "bg-amber-50 text-amber-700",
  },
  anger: {
    title: "ANGER",
    description: "Komentar ini terdeteksi mengandung emosi kemarahan.",
    icon: "/img/anger.png",
    color: "bg-rose-50 text-rose-700",
  },
  fear: {
    title: "FEAR",
    description: "Komentar ini terdeteksi mengandung emosi ketakutan.",
    icon: "/img/fear.png",
    color: "bg-sky-50 text-sky-700",
  },
};

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const comment = commentInput.value.trim();

  if (!comment) {
    alert("Masukkan komentar terlebih dahulu.");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Menganalisis...";
  result.classList.add("hidden");

  try {
    const response = await fetch("/api/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ comment }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    const emotion = emotionInfo[data.emotion];

    if (!emotion) {
      throw new Error("Hasil emosi tidak dikenali.");
    }

    resultTitle.textContent = emotion.title;
    resultDescription.textContent = emotion.description;
    resultIcon.src = emotion.icon;
    result.className = `mt-6 rounded-2xl p-6 ${emotion.color}`;
    result.classList.remove("hidden");
  } catch (error) {
    console.error(error);
    alert("Gagal melakukan klasifikasi. Pastikan backend Flask aktif.");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Analisis Emosi";
  }
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
