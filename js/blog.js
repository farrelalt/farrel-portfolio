// blog.js : menambahkan tombol "Salin" pada setiap blok kode
document.querySelectorAll(".code-block").forEach((block) => {
  const code = block.querySelector("code");
  if (!code) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-btn";
  button.textContent = "Salin";

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.innerText);
      button.textContent = "Tersalin";
    } catch {
      button.textContent = "Gagal menyalin";
    }
    setTimeout(() => (button.textContent = "Salin"), 1800);
  });

  block.appendChild(button);
});