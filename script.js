document.addEventListener("DOMContentLoaded", () => {
  // 1. 捲動進場動畫 (Animate.css)
  const revealElements = document.querySelectorAll(".reveal-up");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.classList.add("animate__animated", "animate__fadeInUp");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((el) => observer.observe(el));

  // 2. YouTube 影片框防呆：尚未填入 src 時顯示清爽海洋漸層框，填入網址後自動顯示播放器
  document.querySelectorAll(".youtube-slot").forEach((slot) => {
    const iframe = slot.querySelector("iframe");
    if (!iframe || !iframe.getAttribute("src")) {
      const num = slot.getAttribute("data-youtube-slot") || "";
      slot.innerHTML = `
        <div class="youtube-placeholder">
          <i class="bi bi-play-circle-fill fs-1 text-ocean mb-2"></i>
          <span>YouTube 影片區塊 ${num}（貼入官網 embed 網址即可播放）</span>
        </div>
      `;
    }
  });
});