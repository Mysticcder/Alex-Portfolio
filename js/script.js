// --- Glitter Cursor ---
const cursor = document.createElement("div");
cursor.classList.add("cursor");
document.body.appendChild(cursor);

document.addEventListener("mousemove", e => {
  cursor.style.left = e.pageX + "px";
  cursor.style.top = e.pageY + "px";
});

// --- Fade-in Sections on Scroll ---
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));

// --- Availability Badge Toggle (optional demo) ---
const availability = document.getElementById("availability");
if (availability) {
  let isAvailable = true;

  function updateAvailability() {
    availability.innerHTML = isAvailable
      ? '<span class="status available">✅ Available for Work</span>'
      : '<span class="status not-available">❌ Not Available</span>';
  }

  // Example: toggle every 15 seconds (you can remove this if you want manual control)
  setInterval(() => {
    isAvailable = !isAvailable;
    updateAvailability();
  }, 15000);

  updateAvailability();
}