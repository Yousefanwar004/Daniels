document.addEventListener("DOMContentLoaded", function () {
  const counters = document.querySelectorAll("#counter .num");

  function animateCount(el, target, duration = 1500) {
    const start = 0;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // ease out cubic
      const value = Math.floor(start + (target - start) * ease);
      el.textContent = value.toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          counters.forEach(el => {
            const target = parseInt(el.getAttribute("data-target") || el.textContent.replace(/,/g, ""), 10);
            el.textContent = "0";
            animateCount(el, target, 2000);
          });
        }
      });
    }, { threshold: 0.5 });

    observer.observe(document.querySelector("#counter"));
  } else {
    // fallback: animate immediately
    counters.forEach(el => {
      const target = parseInt(el.textContent.replace(/,/g, ""), 10);
      el.textContent = "0";
      animateCount(el, target, 2000);
    });
  }
});
