// Two things wait on accounts. Paste the values here and they switch themselves on.
const FORMSPREE_ID = "";  // the last part of the form's address: https://formspree.io/f/<this>
const CAL_LINK = "";      // the booking page, for example https://cal.com/<name>/20min

// Theme: dark until the button is pressed, then remembers the choice.
// The first paint is handled by the small script in each page's <head>.
const root = document.documentElement;
const button = document.querySelector(".theme");
function show(theme) {
  root.dataset.theme = theme;
  button.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}
function saved() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}
show(saved() || "dark");
button.addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  show(theme);
  try { localStorage.setItem("theme", theme); } catch { /* private window */ }
});

const booking = document.querySelector("#booking");
if (booking && CAL_LINK) {
  booking.href = CAL_LINK;
  booking.hidden = false;
}

// Contact form: Formspree when there is an ID, otherwise it opens an email with the message filled in.
const form = document.querySelector("#contact-form");
if (form) {
  const status = form.querySelector(".status");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(form);
    if (!FORMSPREE_ID) {
      const body = data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email");
      location.href = "mailto:bhushan123misal@gmail.com?subject=" + encodeURIComponent(data.get("topic") + ", from " + data.get("name"))
        + "&body=" + encodeURIComponent(body);
      status.textContent = "Opening your email app. If nothing happens, write to bhushan123misal@gmail.com.";
      return;
    }
    const send = form.querySelector("button");
    send.disabled = true;
    status.textContent = "Sending…";
    try {
      const reply = await fetch("https://formspree.io/f/" + FORMSPREE_ID,
        {method: "POST", body: data, headers: {Accept: "application/json"}});
      if (!reply.ok) throw new Error(reply.status);
      form.reset();
      status.textContent = "Thanks, your message is sent. I'll reply by email.";
    } catch {
      status.textContent = "That didn't send. Please write to bhushan123misal@gmail.com instead.";
    } finally {
      send.disabled = false;
    }
  });
}
