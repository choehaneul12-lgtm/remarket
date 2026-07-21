// =========================================================
// ReMarket landing page interactions
// =========================================================

// ---- Sample review data (replace with real API data later) ----
const REVIEWS = [
  { name: "김민준", stars: 5, text: "안전결제 덕분에 걱정 없이 거래했어요. 응답도 빠르고 좋았습니다." },
  { name: "이서연", stars: 5, text: "실시간 채팅으로 바로바로 소통할 수 있어서 편했어요!" },
  { name: "박지훈", stars: 4, text: "본인인증된 회원끼리만 거래해서 훨씬 믿음이 갔어요." },
];

function renderReviews() {
  const list = document.getElementById("reviewList");
  if (!list) return;

  list.innerHTML = REVIEWS.map((review) => `
    <li class="review-item">
      <div class="review-head">
        <span class="review-name">${escapeHtml(review.name)}</span>
        <span class="review-stars" aria-label="${review.stars}점">${"★".repeat(review.stars)}${"☆".repeat(5 - review.stars)}</span>
      </div>
      <p class="review-text">${escapeHtml(review.text)}</p>
    </li>
  `).join("");
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ---- Smooth scroll for data-scroll buttons ----
function initScrollButtons() {
  document.querySelectorAll("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.querySelector(btn.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

// ---- Subscribe / inquiry form ----
function initSubscribeForm() {
  const form = document.getElementById("subscribeForm");
  const msg = document.getElementById("formMsg");
  const input = document.getElementById("emailInput");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = input.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      msg.textContent = "올바른 이메일 주소를 입력해주세요.";
      msg.style.color = "#D64545";
      return;
    }

    msg.textContent = "문의가 접수되었습니다. 빠르게 연락드릴게요!";
    msg.style.color = "var(--purple-700)";
    form.reset();
  });
}

// ---- Download CTA ----
function initDownloadButton() {
  const btn = document.getElementById("downloadBtn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    // Replace with real App Store / Play Store links when available.
    alert("앱스토어 연결 예정입니다. 곧 만나요!");
  });
}

// ---- Mobile menu (placeholder toggle) ----
function initMenuButton() {
  const btn = document.getElementById("menuBtn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    btn.classList.toggle("is-open");
    // Extend here with a real nav drawer if the site grows more pages.
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderReviews();
  initScrollButtons();
  initSubscribeForm();
  initDownloadButton();
  initMenuButton();
});
