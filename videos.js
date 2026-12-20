// the project videos are still until you hover them (the css does the blur)

const gridVideos = document.querySelectorAll(".video-grid video");

// some videos start with a white frame, data-still="8" in the html means
// "use the picture 8 seconds in as the still"
gridVideos.forEach((video) => {
  if (video.dataset.still) video.currentTime = Number(video.dataset.still);
});

// play() can be interrupted by a quick pause(), that's fine so ignore it
const playVideo = (video) => video.play().catch(() => {});

if (window.matchMedia("(hover: hover)").matches) {
  gridVideos.forEach((video) => {
    video.addEventListener("mouseenter", () => playVideo(video));
    video.addEventListener("mouseleave", () => video.pause());
  });
} else if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // phones can't hover, so play the videos that are on the screen
  const gridObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) playVideo(entry.target);
        else entry.target.pause();
      });
    },
    { threshold: 0.6 },
  );
  gridVideos.forEach((video) => gridObserver.observe(video));
}
