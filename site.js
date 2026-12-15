const setting = document.querySelector("#benchmark-setting");
const tables = [...document.querySelectorAll("[data-setting]")];

function showBenchmark() {
  for (const table of tables) {
    table.hidden = table.dataset.setting !== setting.value;
  }
}

showBenchmark();
setting.addEventListener("change", showBenchmark);
document.querySelector(".table-controls").hidden = false;

const copyButton = document.querySelector("#copy-citation");
const copyStatus = document.querySelector("#copy-status");

if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector("#bibtex-text").textContent);
      copyButton.textContent = "Copied";
      copyStatus.textContent = "BibTeX copied to the clipboard.";
    } catch {
      copyButton.textContent = "Copy failed";
      copyStatus.textContent = "Select the BibTeX text to copy it manually.";
    }
  });
}
