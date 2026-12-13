document.querySelectorAll(".video-card").forEach(card => {
  const video = card.querySelector("video");
  video.addEventListener("play", () => {
    document.querySelectorAll(".video-card video").forEach(other => {
      if (other !== video) other.pause();
    });
  });
  card.querySelectorAll(".video-seek").forEach(button => {
    button.addEventListener("click", () => {
      video.currentTime = Number(button.dataset.seconds);
      video.scrollIntoView({block: "center"});
      video.play().catch(() => video.focus());
    });
  });
});
