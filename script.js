document.getElementById("host").textContent = location.hostname;

function tick() {
  document.getElementById("time").textContent = new Date().toLocaleTimeString();
}
tick();
setInterval(tick, 1000);

document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  document.getElementById("result").textContent =
    "Thanks " + name + ", your message was received (demo only, nothing is sent).";
  e.target.reset();
});