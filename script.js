const state = {
  format: "12",
  timezone: "local",
  theme: "dark",
}

function getTimeParts(date, timeZone) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: state.format === "12",
  })

  const parts = formatter.formatToParts(date)

  const hour = parts.find((part) => part.type === "hour")?.value ?? "00"
  const minute = parts.find((part) => part.type === "minute")?.value ?? "00"
  const second = parts.find((part) => part.type === "second")?.value ?? "00"
  const period = parts.find((part) => part.type === "dayPeriod")?.value ?? ""

  return {
    time: `${hour}:${minute}:${second}`,
    period,
  }
}

function getCurrentDate(date, timeZone) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone,
  }).format(date)
}

function updateClock() {
  const now = new Date()
  const timeZone = state.timezone === "local" ? undefined : state.timezone
  const { time, period } = getTimeParts(now, timeZone)

  document.getElementById("time").textContent = time
  document.getElementById("period").textContent = state.format === "12" ? period : ""
  document.getElementById("date").textContent = getCurrentDate(now, timeZone)
}

function setTheme(theme) {
  state.theme = theme
  document.body.setAttribute("data-theme", theme)
  const button = document.getElementById("themeToggle")
  button.textContent = theme === "dark" ? "Light mode" : "Dark mode"
}

function setFormat(format) {
  state.format = format

  document.querySelectorAll(".format-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.format === format)
  })

  updateClock()
}

function initializeClock() {
  const select = document.getElementById("timezoneSelect")
  const themeToggle = document.getElementById("themeToggle")

  select.addEventListener("change", (event) => {
    state.timezone = event.target.value
    updateClock()
  })

  themeToggle.addEventListener("click", () => {
    setTheme(state.theme === "dark" ? "light" : "dark")
  })

  document.querySelectorAll(".format-btn").forEach((button) => {
    button.addEventListener("click", () => setFormat(button.dataset.format))
  })

  setTheme(state.theme)
  setFormat(state.format)
  updateClock()
  setInterval(updateClock, 1000)
}

document.addEventListener("DOMContentLoaded", initializeClock)
