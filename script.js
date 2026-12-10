const weddingFilms = [];

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const year = document.querySelector("#current-year");
const filmGrid = document.querySelector("#film-grid");
const filmCount = document.querySelector("#film-count");

function getYoutubeVideoId(videoUrl) {
  try {
    const url = new URL(videoUrl);
    const hostname = url.hostname.replace(/^www\./, "");
    let videoId = null;

    if (hostname === "youtu.be") {
      videoId = url.pathname.slice(1).split("/")[0];
    } else if (hostname === "youtube.com" || hostname === "m.youtube.com") {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v");
      } else {
        videoId = url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];
      }
    }

    return videoId && /^[\w-]{11}$/.test(videoId) ? videoId : null;
  } catch {
    return null;
  }
}

function renderWeddingFilms() {
  if (!filmGrid || !filmCount) {
    return;
  }

  filmCount.textContent = `${String(weddingFilms.length).padStart(2, "0")} FILMS`;

  if (weddingFilms.length === 0) {
    return;
  }

  filmGrid.replaceChildren();

  weddingFilms.forEach((film) => {
    const videoId = getYoutubeVideoId(film.youtubeUrl);
    const card = document.createElement("article");
    card.className = "film-video-card";

    if (!videoId) {
      const message = document.createElement("p");
      message.className = "film-video-error";
      message.textContent = `The YouTube link for “${film.title}” could not be displayed.`;
      card.append(message);
      filmGrid.append(card);
      return;
    }

    const video = document.createElement("iframe");
    video.className = "film-video";
    video.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
    video.title = `${film.title} — Lambo Films`;
    video.loading = "lazy";
    video.referrerPolicy = "strict-origin-when-cross-origin";
    video.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    video.allowFullscreen = true;

    const caption = document.createElement("div");
    caption.className = "film-video-caption";

    if (film.label) {
      const label = document.createElement("span");
      label.textContent = film.label;
      caption.append(label);
    }

    const title = document.createElement("h3");
    title.textContent = film.title;
    caption.append(title);
    card.append(video, caption);
    filmGrid.append(card);
  });
}

renderWeddingFilms();

if (year) {
  year.textContent = String(new Date().getFullYear());
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
      navigation.querySelectorAll("details[open]").forEach((dropdown) => {
        dropdown.removeAttribute("open");
      });
    }
  });
}
