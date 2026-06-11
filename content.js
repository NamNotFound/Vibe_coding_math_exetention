/**
 * content.js - Content Script for MathNote AI Solver
 * Runs in the context of web pages to detect text selection events.
 */

let floatingButton = null;

/**
 * Check if extension context is still valid.
 * Returns false if extension was reloaded/updated and the old context is gone.
 */
function isExtensionContextValid() {
  try {
    return !!(chrome && chrome.runtime && chrome.runtime.id);
  } catch (e) {
    return false;
  }
}

/**
 * Remove all listeners if extension context is gone,
 * to avoid repeated "Extension context invalidated" errors.
 */
function cleanupIfInvalid() {
  if (!isExtensionContextValid()) {
    document.removeEventListener("mouseup", handleMouseUp);
    document.removeEventListener("mousedown", handleMouseDown);
    removeFloatingButton();
    console.log("[MathNote] Extension context expired. Reload page (F5) to use again.");
    return true;
  }
  return false;
}

// Listen for mouse-up to detect selected text
document.addEventListener("mouseup", handleMouseUp);

// Listen for mouse-down to hide button on outside click
document.addEventListener("mousedown", handleMouseDown);

function handleMouseUp(event) {
  if (cleanupIfInvalid()) return;

  // Ignore if user clicks the floating button itself
  if (floatingButton && floatingButton.contains(event.target)) return;

  const selection = window.getSelection();
  const selectedText = selection.toString().trim();

  if (selectedText.length > 0) {
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    showFloatingButton(rect, selectedText);
  } else {
    removeFloatingButton();
  }
}

function handleMouseDown(event) {
  if (floatingButton && !floatingButton.contains(event.target)) {
    setTimeout(() => removeFloatingButton(), 100);
  }
}

/**
 * Display floating button near the selected text region
 */
function showFloatingButton(rect, text) {
  if (!floatingButton) {
    floatingButton = document.createElement("button");
    floatingButton.id = "mathnote-floating-btn";
    document.body.appendChild(floatingButton);
  }

  floatingButton.className = "";
  floatingButton.innerHTML = `
    <span class="btn-icon">∑</span>
    <span class="btn-text">Solve with AI</span>
  `;

  const btnWidth  = 130;
  const btnHeight = 35;

  let left = rect.left + window.scrollX + (rect.width / 2) - (btnWidth / 2);
  let top  = rect.top  + window.scrollY - btnHeight - 8;

  if (left < 10) left = 10;
  if (left + btnWidth > window.innerWidth + window.scrollX - 10) {
    left = window.innerWidth + window.scrollX - btnWidth - 10;
  }
  if (top < window.scrollY + 10) {
    top = rect.bottom + window.scrollY + 8;
  }

  floatingButton.style.left = `${left}px`;
  floatingButton.style.top  = `${top}px`;

  floatingButton.onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleButtonClick(text);
  };
}

/**
 * Handle click on the "Solve with AI" floating button
 */
function handleButtonClick(text) {
  if (!floatingButton) return;
  if (cleanupIfInvalid()) return;

  try {
    chrome.runtime.sendMessage(
      { action: "OPEN_SOLVER_WINDOW", problem: text },
      (response) => {
        if (chrome.runtime.lastError) {
          showErrorState("Reload page (F5)");
          return;
        }
        if (response && response.status === "error") {
          showErrorState(response.message || "Error");
          return;
        }
      }
    );

    floatingButton.classList.add("success");
    floatingButton.innerHTML = `
      <span class="btn-icon">✓</span>
      <span class="btn-text">Opening solver...</span>
    `;

    setTimeout(() => removeFloatingButton(), 2000);

  } catch (err) {
    showErrorState("Reload page (F5)");
  }
}

function showErrorState(msg) {
  if (!floatingButton) return;
  floatingButton.style.background = "linear-gradient(135deg, #ef4444, #dc2626)";
  floatingButton.innerHTML = `
    <span class="btn-icon">⚠</span>
    <span class="btn-text">${msg}</span>
  `;
  setTimeout(() => removeFloatingButton(), 3000);
}

function removeFloatingButton() {
  try {
    if (floatingButton && document.body.contains(floatingButton)) {
      document.body.removeChild(floatingButton);
    }
  } catch (e) { /* ignore */ }
  floatingButton = null;
}
