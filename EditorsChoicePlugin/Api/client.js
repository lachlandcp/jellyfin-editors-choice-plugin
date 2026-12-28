const container = `
<div class="verticalSection section-1 editorsChoiceContainer">
  <div class="splide cardScalable">
    <div class="editorsChoiceScrollButtonsContainer">
      <div class="emby-scrollbuttons splide__arrows">
        <button type="button" is="paper-icon-button-light" data-ripple="false" data-direction="left" title="Previous"
          class="emby-scrollbuttons-button paper-icon-button-light splide__arrow splide__arrow--prev">
          <span class="material-icons chevron_left" aria-hidden="true"></span>
        </button>

        <button class="editorsChoicePlayPause splide__toggle emby-scrollbuttons-button paper-icon-button-light" type="button">
          <span class="splide__toggle__play material-icons play_arrow" aria-hidden="true"></span>
          <span class="splide__toggle__pause material-icons pause" aria-hidden="true"></span>
        </button>

        <button type="button" is="paper-icon-button-light" data-ripple="false" data-direction="right" title="Next"
          class="emby-scrollbuttons-button paper-icon-button-light splide__arrow splide__arrow--next">
          <span class="material-icons chevron_right" aria-hidden="true"></span>
        </button>
      </div>
    </div>

    <div class="splide__track">
      <div is="emby-itemscontainer" class="editorsChoiceItemsContainer splide__list animatedScrollX"></div>
    </div>
  </div>
</div>

<style>
  /* ===== Layout / spacing ===== */
  .homeSectionsContainer.editorsChoiceAdded { padding-top: 0 !important; }

  .homeSectionsContainer .editorsChoiceContainer {
    padding-left: max(env(safe-area-inset-left), 3.3%);
    padding-right: max(env(safe-area-inset-right), 3.3%);
    margin-bottom: 1.8em;
  }

  .editorsChoiceContainer .sectionTitle-cards { padding-bottom: 0.35em; }
  .editorsChoiceItemsContainer { column-gap: normal !important; }

  @media screen and (max-width: 1600px) {
    .homeSectionsContainer.editorsChoiceAdded { margin-top: 30px; }
  }

  /* ===== Controls ===== */
  .editorsChoiceScrollButtonsContainer,
  .editorsChoicePlayPauseContainer {
    position: absolute;
    z-index: 99;
    right: 0.15em;
    mix-blend-mode: difference;
  }

  .editorsChoiceScrollButtonsContainer { width: 7em; }
  .editorsChoicePlayPauseContainer { width: 4em; display: none; bottom: 0.83em; }

  .editorsChoiceScrollButtonsContainer > .splide__arrows,
  .editorsChoicePlayPauseContainer > .splide__toggle {
    float: right;
  }

  @media screen and (max-width: 500px) {
    .editorsChoiceScrollButtonsContainer,
    .editorsChoicePlayPauseContainer { display: none; }
  }

  .splide__track { border-radius: 0.2em; }

  .splide__arrow,
  .splide__toggle {
    position: relative;
    display: inline-block;
    opacity: 1;
    top: auto;
    transform: none;
    width: auto;
    height: auto;
    padding: .556em;
    background: transparent;
  }

  .splide__arrow--next { right: auto; }
  .splide__arrow--prev { left: auto; }

  .splide__toggle.is-active .splide__toggle__play,
  .emby-scrollbuttons-button > .splide__toggle__pause {
    display: none;
  }

  /* ===== Banner ===== */
  .editorsChoiceItemBanner {
    width: 100%;
    height: 360px;
    flex: none;
    background-size: cover;
    background-position-x: center;
    cursor: pointer;
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    background-position-y: 52%;
  }

  .editorsChoiceItemBanner:nth-child(odd) { background-position-y: 48%; }

  @keyframes banner {
    0% { background-position-y: 52%; }
    100% { background-position-y: 48%; }
  }

  .editorsChoiceItemBanner.is-visible {
    animation: banner 10s infinite alternate both;
  }

  .editorsChoiceItemBanner:nth-child(odd).is-visible {
    animation-direction: alternate-reverse;
  }

  .editorsChoiceItemBanner > div {
    width: 100%;
    height: 100%;
    padding: 30px;
    box-sizing: border-box;
    background: linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 60%, rgba(0,0,0,0) 100%);
  }

  /* ===== Content ===== */
  .editorsChoiceItemLogo {
    display: block;
    max-width: 300px;
    max-height: calc(50% - 45px);
  }

  .editorsChoiceItemTitle {
    max-width: 100%;
    margin: 0 60px 0 0;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .editorsChoiceItemOverview {
    white-space: normal;
    width: 650px;
    min-width: 40%;
    max-width: 100%;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
    overflow: hidden;
  }

  .layout-tv .editorsChoiceItemOverview {
    min-width: 55%;
    -webkit-line-clamp: 2;
  }

  .editorsChoiceItemButton {
    width: fit-content !important;
    display: inline-block !important;
    position: absolute;
    margin: 0 !important;
    bottom: 30px;
  }

  .editorsChoiceItemRating { display: block !important; margin-top: 1em; }

  .starIcon {
    color: #f2b01e;
    font-size: 1.4em;
    margin-right: 0.125em;
    vertical-align: bottom;
  }

  @media screen and (max-width: 500px) {
    .editorsChoiceItemLogo {
      max-width: 100%;
      max-height: 100px;
      height: auto;
      filter: drop-shadow(3px 3px 15px black);
    }
  }

  /* ===== Hero mode ===== */
  .editorsChoiceHeroMode .editorsChoiceContainer { padding: 0 !important; }
  #homeTab.editorsChoiceHeroMode { transform: translateY(-120px); }

  .editorsChoiceHeroMode .splide.cardScalable {
    border-radius: unset !important;
    border: 0 !important;
    background: transparent;
    box-shadow: none !important;
    margin-bottom: -170px;
  }

  .editorsChoiceHeroMode .editorsChoiceHeight-360 .splide.cardScalable {
    margin-bottom: -75px;
  }

  .editorsChoiceHeroMode .editorsChoiceHeight-400 .splide.cardScalable {
    margin-bottom: -105px;
  }

  .editorsChoiceHeroMode .editorsChoiceHeight-500 .splide.cardScalable {
    margin-bottom: -150px;
  }


  /* The hero image sits in .editorsChoiceBackdrop, so animating the banner itself only burns CPU. */
  .editorsChoiceHeroMode .editorsChoiceItemBanner { background-position-y: 15% !important; animation: none; }
  .editorsChoiceHeroMode .editorsChoiceScrollButtonsContainer { margin-right: max(env(safe-area-inset-left), 3.3%); }
  .editorsChoiceHeroMode .editorsChoiceScrollButtonsContainer .emby-scrollbuttons { padding-top: 120px; }

  .editorsChoiceHeroMode  .editorsChoiceBackdropCenter {
      background-position: center;
  }

  .editorsChoiceHeroMode .editorsChoiceBackdropTop {
      background-position: top;
  }

  .editorsChoiceHeroMode .editorsChoiceBackdropBottom {
      background-position: bottom;
  }

  .editorsChoiceHeroMode .editorsChoiceItemBanner .editorsChoiceBackdrop {
    position: absolute;
    inset: 0;
    z-index: 0;
    background-size: cover;

    background-repeat: no-repeat;
    mask-image: linear-gradient(
      to bottom,
      rgba(0,0,0,1) 40%,
      rgba(0,0,0,0.9) 55%,
      rgba(0,0,0,0.4) 70%,
      rgba(0,0,0,0) 100%
    );
  }

  .editorsChoiceHeroMode .editorsChoiceItemButton {
    width: fit-content !important;
    display: inline-flex !important;
    position: relative;
    margin: 0 !important;
    bottom: unset !important;
  }

  .editorsChoiceHeroMode .editorsChoiceItemBanner .editorsChoiceBackdrop::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
      135deg,
      rgba(0,0,0,0.95) 0%,
      rgba(0,0,0,0.85) 15%,
      rgba(0,0,0,0.55) 30%,
      rgba(0,0,0,0.25) 50%,
      rgba(0,0,0,0.08) 65%,
      rgba(0,0,0,0) 80%
    );
  }

  .editorsChoiceHeroMode .editorsChoiceItemBanner .editorsChoiceContent {
    position: relative;
    z-index: 2;
    height: 100%;
    padding: 90px max(env(safe-area-inset-right), 3.3%) 0;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: none !important;
  }
</style>
`;

const GUID = "70bb2ec1-f19e-46b5-b49a-942e6b96ebae";
const HOME_CONTAINER_SELECTOR = "#indexPage:not(.hide) #homeTab.is-active .homeSectionsContainer";
const EDITORS_CHOICE_ADDED_CLASS = "editorsChoiceAdded";
const EDITORS_CHOICE_LOADING_CLASS = "editorsChoiceLoading";
const initializingContainers = new WeakSet();
const initializedContainers = new WeakSet();
// Every distinct size is resized and cached separately on the server, so stick to a few common ones.
const BACKDROP_WIDTHS = [1280, 1920, 2560, 3840];

/* ===== Utils ===== */
function shuffle(input) {
    const array = input.slice(); // don't mutate original
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function getLocalizedString(key) {
    const localization = {
        watchButton: {
            en: "Watch",
            fr: "Regarder",
            es: "Ver",
            de: "Ansehen",
            it: "Guarda",
            pt: "Assistir",
            zh: "观看",
            ja: "見る",
            ru: "Смотреть",
        },
    };

    const lang = (navigator.language || "en").slice(0, 2);
    return (localization[key] && (localization[key][lang] || localization[key].en)) || "";
}

function getBaseUrl() {
    let baseUrl = Emby.Page.baseUrl() + "/";
    if (window.location.href.includes("/index.html")) baseUrl += "index.html";
    return baseUrl;
}

function buildRating(item) {
    const rating = typeof item.community_rating === "number" ? Number(item.community_rating.toFixed(1)) : 0;
    if (rating === 0) return "";
    return `<div class="editorsChoiceItemRating starRatingContainer">
            <span class="material-icons starIcon star"></span>${rating}
          </div>`;
}

// Same tag Jellyfin puts on its own posters. It makes the image cacheable and changes with the image.
function buildImageUrl(item, type, tag, resizeParams) {
    const params = [resizeParams, tag && `tag=${tag}`].filter(Boolean).join("&");
    return `../Items/${item.id}/Images/${type}/0${params && `?${params}`}`;
}

// Images start out as data attributes. createImageLoader() swaps them in when they are needed.
function buildLogoOrTitle(item, reduceImageSizes) {
    if (!item.hasLogo) return `<h1 class="editorsChoiceItemTitle">${item.name}</h1>`;
    const logoUrl = buildImageUrl(item, "Logo", item.logoTag, reduceImageSizes ? "width=300&quality=90" : "");
    return `<img class="editorsChoiceItemLogo" data-editorschoice-logo="${logoUrl}" alt="${item.name}"/>`;
}

function buildBackdropAttribute(item, reduceImageSizes) {
    const url = buildImageUrl(item, "Backdrop", item.backdropTag, reduceImageSizes ? buildBackdropSizeParams() : "");
    return `data-editorschoice-backdrop="${url}"`;
}

function buildOverview(item) {
    const overview = (item && typeof item.overview === "string") ? item.overview : "";
    return overview ? `<p class="editorsChoiceItemOverview">${overview}</p>` : "";
}

function buildBackdropSizeParams() {
    const screenWidth = Math.max(window.screen.width, window.screen.height);
    const width = BACKDROP_WIDTHS.find((w) => w >= screenWidth) || BACKDROP_WIDTHS[BACKDROP_WIDTHS.length - 1];
    // Jellyfin encodes at quality 100 unless told otherwise, which is often larger than the original file.
    return `maxWidth=${width}&quality=80`;
}

let splideLoading = null;

function ensureSplideLoaded() {
    if (window.Splide) return Promise.resolve();
    if (splideLoading) return splideLoading;

    splideLoading = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.type = "text/javascript";
        s.src = "https://cdn.jsdelivr.net/npm/@splidejs/splide@4.1.4/dist/js/splide.min.js";
        s.setAttribute("data-editorschoice-splide", "1");
        s.addEventListener("load", resolve, { once: true });
        s.addEventListener("error", (e) => {
            // Allow another attempt the next time the home page is shown.
            s.remove();
            splideLoading = null;
            reject(e);
        }, { once: true });
        document.head.appendChild(s);

        if (!document.querySelector('link[data-editorschoice-splide="1"]')) {
            const l = document.createElement("link");
            l.rel = "stylesheet";
            l.href = "https://cdn.jsdelivr.net/npm/@splidejs/splide@4.1.4/dist/css/splide.min.css";
            l.setAttribute("data-editorschoice-splide", "1");
            document.head.appendChild(l);
        }
    });

    return splideLoading;
}

/* ===== Image loading ===== */
function loadImage(url, priority) {
    return new Promise((resolve) => {
        const image = new Image();
        image.fetchPriority = priority;
        image.onload = image.onerror = resolve;
        image.src = url;
    });
}

// Loads the slide on screen first, then the slides on either side of it, one at a time.
function createImageLoader(splide) {
    const loading = new Map();

    function loadSlide(index, priority) {
        if (!loading.has(index)) loading.set(index, startLoading(index, priority));
        return loading.get(index);
    }

    function startLoading(index, priority) {
        // In loop mode Splide clones slides, and the clones need their images too.
        const slides = splide.Components.Slides.get()
            .filter((slide) => (slide.isClone ? slide.slideIndex : slide.index) === index)
            .map((slide) => slide.slide);

        const show = (attribute, apply) => {
            const elements = slides.flatMap((slide) => [slide, ...slide.querySelectorAll(`[${attribute}]`)])
                .filter((element) => element.hasAttribute(attribute));
            if (!elements.length) return;

            const url = elements[0].getAttribute(attribute);
            return loadImage(url, priority).then(() => elements.forEach((element) => apply(element, url)));
        };

        return Promise.all([
            show("data-editorschoice-backdrop", (element, url) => { element.style.backgroundImage = `url('${url}')`; }),
            show("data-editorschoice-logo", (element, url) => { element.src = url; }),
        ]);
    }

    return async function loadAround(index) {
        const neighbours = [index + 1, index - 1].map((i) => (i + splide.length) % splide.length);

        await loadSlide(index, "high");
        for (const neighbour of neighbours) {
            if (splide.index !== index) return; // the user moved on, let that slide go first
            await loadSlide(neighbour, "low");
        }
    };
}

// Without this, autoplay keeps running and loading images behind other pages.
function pauseAutoplayWhileHidden(splide) {
    const autoplay = splide.Components.Autoplay;
    let visible = true;
    let resume = false;

    function suspend() {
        resume = true;
        autoplay.pause();
    }

    // Splide restarts autoplay by itself when the pointer leaves the slider.
    splide.on("autoplay:play", () => {
        if (!visible) suspend();
    });

    new IntersectionObserver((entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        if (!visible && !autoplay.isPaused()) {
            suspend();
        } else if (visible && resume) {
            resume = false;
            autoplay.play();
        }
    }).observe(splide.root);
}

/* ===== Render ===== */
function renderHeroSlide(item, data, baseUrl) {
    const rating = buildRating(item);
    const logoOrTitle = buildLogoOrTitle(item, data.reduceImageSizes);
    const overview = buildOverview(item);

    let button = "";

    if(data.showPlayButton) {
        let buttonString = getLocalizedString("watchButton");
        // Check if Custom Text is set.
        if (data.playButtonText) {
            buttonString = data.playButtonText;
        }
        button = `<button is="emby-button" class="editorsChoiceItemButton raised button-submit emby-button">
                    <span>${buttonString}</span>
                  </button>`;
    }

    const extraClass = data.heroBackdropPosition === "center" ? "editorsChoiceBackdropCenter" :
        data.heroBackdropPosition === "top" ? "editorsChoiceBackdropTop" :
        data.heroBackdropPosition === "bottom" ? "editorsChoiceBackdropBottom" : "";

    return `
  <a href="${baseUrl}#/details?id=${item.id}"
     onclick="Emby.Page.showItem('${item.id}'); return false;"
     class="editorsChoiceItemBanner splide__slide">
    <div class="editorsChoiceBackdrop ${extraClass}" ${buildBackdropAttribute(item, data.reduceImageSizes)}></div>
    <div class="editorsChoiceContent">
      ${logoOrTitle}
      ${rating}
      ${overview}
      ${button}
    </div>
  </a>`;
}

function renderNormalSlide(item, data, baseUrl) {
    const rating = buildRating(item);
    const logoOrTitle = buildLogoOrTitle(item, data.reduceImageSizes);
    const overview = buildOverview(item);

    let button = "";
    if(data.showPlayButton) {
        let buttonString = getLocalizedString("watchButton");
        // Check if Custom Text is set.
        if (data.playButtonText) {
            buttonString = data.playButtonText;
        }
        button = `<button is="emby-button" class="editorsChoiceItemButton raised button-submit emby-button">
                    <span>${buttonString}</span>
                  </button>`;
    }

    return `<a href="${baseUrl}#/details?id=${item.id}"
                 onclick="Emby.Page.showItem('${item.id}'); return false;"
                 class="editorsChoiceItemBanner splide__slide"
                 ${buildBackdropAttribute(item, data.reduceImageSizes)}>
                <div>
                  ${logoOrTitle}
                  ${rating}
                  ${overview}
                  ${button}
                </div>
              </a>`;
}

/* ===== Main setup ===== */
async function fetchFavourites() {
    const response = await ApiClient.fetch({ url: ApiClient.getUrl("/EditorsChoice/favourites"), type: "GET" });
    return response.json();
}

function setup() {
    console.log("Attempting creation of editors choice slider.");

    // Claim each container synchronously. setup() can be scheduled again while
    // Splide or the favourites are loading, so waiting before setting this
    // marker can render the same slider multiple times.
    const containers = Array.from(document.querySelectorAll(HOME_CONTAINER_SELECTOR)).filter((element) => {
        if (element.querySelector(":scope > .editorsChoiceContainer")) {
            initializedContainers.add(element);
            element.classList.add(EDITORS_CHOICE_ADDED_CLASS);
            return false;
        }

        if (initializingContainers.has(element) || initializedContainers.has(element)) return false;
        if (element.classList.contains(EDITORS_CHOICE_LOADING_CLASS)) return false;

        initializingContainers.add(element);
        element.classList.add(EDITORS_CHOICE_LOADING_CLASS);
        return true;
    });
    if (!containers.length) return;

    const splideReady = ensureSplideLoaded();

    for (const elem of containers) {
        console.log("Fetching favourites data from API...");
        let containerElem;

        Promise.all([fetchFavourites(), splideReady])
            .then(([data]) => {
                if (!elem.isConnected || !elem.matches(HOME_CONTAINER_SELECTOR)) return;

                const existingContainer = elem.querySelector(":scope > .editorsChoiceContainer");
                if (existingContainer) {
                    initializedContainers.add(elem);
                    elem.classList.add(EDITORS_CHOICE_ADDED_CLASS);
                    return;
                }

                if (data.hideOnTvLayout && document.documentElement.classList.contains("layout-tv")) {
                    console.log("Editors Choice: hidden on TV layout by configuration.");
                    initializedContainers.add(elem);
                    elem.classList.add(EDITORS_CHOICE_ADDED_CLASS);
                    return;
                }

                const favourites = shuffle(data.favourites || []);
                const template = document.createElement("template");
                template.innerHTML = container.trim();
                const content = template.content.cloneNode(true);
                containerElem = content.querySelector(".editorsChoiceContainer");
                const containerId = `editorsChoice-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

                containerElem.id = containerId;
                containerElem.classList.add(`editorsChoiceHeight-${data.bannerHeight}`);
                elem.prepend(content);

                // TV focus workaround
                let focusResolved = false;
                containerElem.querySelectorAll(".emby-scrollbuttons button").forEach((button) => {
                    button.addEventListener("focus", () => {
                        if (focusResolved || !document.documentElement.classList.contains("layout-tv")) return;
                        document.querySelector('[is="emby-tabs"] .emby-button')?.focus();
                        focusResolved = true;
                    });
                });

                const homeTab = elem.closest("#homeTab");
                if (homeTab) homeTab.classList.toggle("editorsChoiceHeroMode", !!data.useHeroLayout);

                if ("heading" in data && data.heading && !data.useHeroLayout) {
                    containerElem.insertAdjacentHTML("afterbegin", `<h2 class="sectionTitle sectionTitle-cards">${data.heading}</h2>`);
                }

                const baseUrl = getBaseUrl();
                const list = containerElem.querySelector(".editorsChoiceItemsContainer");

                for (const item of favourites) {
                    const html = data.useHeroLayout
                        ? renderHeroSlide(item, data, baseUrl)
                        : renderNormalSlide(item, data, baseUrl);

                    list.insertAdjacentHTML("beforeend", html);
                }

                // Toggle slider controls independently from their behaviour.
                const playPauseBtn = containerElem.querySelector(".editorsChoicePlayPause");
                if (playPauseBtn) playPauseBtn.style.display = data.autoplay && data.showAutoplayButton ? "" : "none";
                containerElem.querySelectorAll(".splide__arrow").forEach((arrow) => {
                    arrow.style.display = data.showNavigationArrows ? "" : "none";
                });

                const splide = new Splide(containerElem.querySelector(".splide"), {
                    type: data.transitionEffect ?? "loop",
                    autoplay: !!data.autoplay,
                    rewind: true,
                    interval: data.autoplayInterval,
                    pagination: false,
                    arrows: !!data.showNavigationArrows,
                    keyboard: true,
                    height: `${data.bannerHeight + (data.useHeroLayout ? 180 : 0)}px`, // Add 80px to the banner image height in hero mode to compensate for navbar overlay
                });
                splide.mount();

                if (splide.length > 0) {
                    const loadAround = createImageLoader(splide);
                    splide.on("move", loadAround);
                    loadAround(splide.index);
                }
                if (data.autoplay) pauseAutoplayWhileHidden(splide);

                initializedContainers.add(elem);
                elem.classList.add(EDITORS_CHOICE_ADDED_CLASS);
            })
            .catch((e) => {
                containerElem?.remove();
                initializedContainers.delete(elem);
                elem.classList.remove(EDITORS_CHOICE_ADDED_CLASS);
                console.warn("Editors Choice: failed to fetch/render.", e);
            })
            .finally(() => {
                initializingContainers.delete(elem);
                elem.classList.remove(EDITORS_CHOICE_LOADING_CLASS);
            });
    }
}

let setupScheduled = false;

function scheduleSetup() {
    if (setupScheduled) return;

    setupScheduled = true;
    window.requestAnimationFrame(() => {
        setupScheduled = false;
        setup();
    });
}

function nodeContainsHomeContainer(node) {
    if (!(node instanceof Element)) return false;

    return node.matches(HOME_CONTAINER_SELECTOR)
        || !!node.querySelector(HOME_CONTAINER_SELECTOR)
        || !!node.closest(HOME_CONTAINER_SELECTOR);
}

function initializeEditorsChoice() {
    // Jellyfin 12 mounts the legacy home tab as a nested React subtree. Observe
    // the React root when available and fall back to body for older web clients.
    const target = document.getElementById("reactRoot") || document.body;
    if (!target) {
        console.warn("Editors Choice: page root not found.");
        return;
    }

    const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            if (mutation.type === "attributes") {
                const element = mutation.target;
                if (element instanceof Element && element.matches("#indexPage, #homeTab")) {
                    scheduleSetup();
                    return;
                }
            }

            for (const node of mutation.addedNodes) {
                if (nodeContainsHomeContainer(node)) {
                    scheduleSetup();
                    return;
                }
            }
        }
    });

    observer.observe(target, {
        attributes: true,
        attributeFilter: ["class"],
        childList: true,
        subtree: true,
    });

    // Fetch Splide while Jellyfin is still building the page. setup() handles a failure.
    ensureSplideLoaded().catch(() => {});

    // The script can be loaded after the home tab has already mounted.
    scheduleSetup();

    // Remind user that their favourites will be public when they add a new favourite.
    document.body.addEventListener("click", (event) => {
        const ratingButton = event.target.closest?.('[is="emby-ratingbutton"]');
        if (!ratingButton || ratingButton.classList.contains("ratingbutton-withrating")) return;

        ApiClient.getPluginConfiguration(GUID).then((data) => {
            if (ApiClient.getCurrentUserId() === data.EditorUserId) {
                Dashboard.confirm("You are the featured items editor! Your favourites will be displayed on the home page for all users, if enabled.");
            }
        });
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeEditorsChoice, { once: true });
} else {
    initializeEditorsChoice();
}
