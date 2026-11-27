function initializeCodeBlocks(): void {
  const blocks = document.querySelectorAll<HTMLElement>("[data-itw-code-block]:not([data-initialized])");

  for (const block of blocks) {
    const button = block.querySelector<HTMLButtonElement>("[data-copy-code]");
    const code = block.querySelector<HTMLElement>("[data-code-content]");
    const status = block.querySelector<HTMLElement>("[data-copy-status]");
    if (!button || !code || !status) continue;

    block.dataset.initialized = "true";
    button.addEventListener("click", async () => {
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard API is unavailable");
        await navigator.clipboard.writeText(code.textContent ?? "");
        status.textContent = "Kód je zkopírovaný.";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        status.textContent = "Kód je vybraný. Zkopíruj ho klávesovou zkratkou Ctrl+C.";
      }
    });
  }
}

initializeCodeBlocks();
