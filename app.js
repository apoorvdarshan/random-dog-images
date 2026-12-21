const clickSound = document.getElementById("clickSound");

let btn = document.querySelector("#showBtn");
let downloadBtn = document.querySelector("#downloadBtn");
let url = "https://dog.ceo/api/breeds/image/random";

btn.addEventListener("click", async () => {
  clickSound.play(); // 🔊 Play sound on show
  let link = await getImage();
  let img = document.querySelector("#result");
  img.setAttribute("src", link);
  downloadBtn.setAttribute("href", link);
  downloadBtn.classList.add("show");
});

downloadBtn.addEventListener("click", () => {
  clickSound.play(); // 🔊 Play sound on download
});

document.querySelectorAll(".social-click").forEach((icon) => {
  icon.addEventListener("click", () => {
    clickSound.play(); // 🔊 Play sound on social icons
  });
});

async function getImage() {
  try {
    let res = await axios.get(url);
    return res.data.message;
  } catch (e) {
    console.log("error - ", e);
    return "No Image found";
  }
}

// Public visitor count from visits.apoorvdarshan.com, shown in the footer.
// Runs only on the deployed site and counts this browser at most once a day
// (UTC); if the count can't be loaded, nothing is shown.
const VISITS_URL = "https://visits.apoorvdarshan.com/v1/random-dog-images";
const VISIT_DAY_KEY = "random-dog-images:visit-day";

function loadVisits(onCount) {
  if (
    location.protocol !== "https:" ||
    /^(localhost|127\.|\[::1\])/.test(location.hostname)
  ) {
    return;
  }
  const today = new Date().toISOString().slice(0, 10);
  let counted;
  try {
    counted = localStorage.getItem(VISIT_DAY_KEY) === today;
  } catch (e) {
    // Storage blocked: only read the count, so this browser can't inflate it.
    counted = true;
  }
  fetch(VISITS_URL, {
    method: counted ? "GET" : "POST",
    headers: { Accept: "application/json" },
  })
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => {
      if (!data || typeof data.visits !== "number" || !(data.visits > 0)) return;
      try {
        localStorage.setItem(VISIT_DAY_KEY, today);
      } catch (e) {
        // Storage blocked: still show the count.
      }
      onCount(data.visits);
    })
    .catch(() => {});
}

function formatVisits(n) {
  return (
    new Intl.NumberFormat("en-US").format(n) +
    (n === 1 ? " visitor" : " visitors")
  );
}

loadVisits((visits) => {
  const visitCount = document.getElementById("visitCount");
  if (!visitCount) return;
  visitCount.textContent = formatVisits(visits);
  visitCount.classList.add("loaded");
});
