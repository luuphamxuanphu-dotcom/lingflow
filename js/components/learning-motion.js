const targets = [
  ".lf-home-section", ".lf-home-cta", ".lesson-card", ".exam-card",
  ".srs-summary", ".srs-deck-pills", ".writing-history-card",
  ".reading-vocab", "#reading-form", ".pronounce-progress", ".pronounce-groups",
  ".pronounce-studio", ".video-tile", ".video-recommendation-channel",
  ".video-exercises-details",
];

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const selector = targets.join(",");
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.dataset.lfMotion = "entered";
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.06 });

  function watch(element) {
    if (element.dataset.lfMotion) return;
    const bounds = element.getBoundingClientRect();
    // Keep the first screen and anything already above it available immediately.
    if (bounds.top < innerHeight - 12) return;
    element.dataset.lfMotion = "pending";
    observer.observe(element);
  }

  function watchWithin(element) {
    if (!(element instanceof Element)) return;
    if (element.matches(selector)) watch(element);
    element.querySelectorAll(selector).forEach(watch);
  }

  const app = document.getElementById("app");
  if (app) {
    watchWithin(app);
    new MutationObserver((changes) => {
      for (const change of changes) {
        for (const node of change.removedNodes) {
          if (!(node instanceof Element) || node.isConnected) continue;
          if (node.matches(selector)) observer.unobserve(node);
          node.querySelectorAll(selector).forEach((element) => observer.unobserve(element));
        }
        change.addedNodes.forEach(watchWithin);
      }
    }).observe(app, { childList: true, subtree: true });
  }
}
