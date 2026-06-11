/**
 * background.js - Service Worker for MathNote AI Solver
 * Runs in the background and manages the extension lifecycle.
 */

// Listen for extension install event
chrome.runtime.onInstalled.addListener(() => {
  console.log("[MathNote] Extension installed successfully.");

  // Set default config into chrome.storage.local if not already set
  chrome.storage.local.get(["classLevel", "lang"], (result) => {
    const updates = {};
    if (!result.classLevel) updates.classLevel = "General";
    if (!result.lang)       updates.lang = "en";

    if (Object.keys(updates).length > 0) {
      chrome.storage.local.set(updates, () => {
        console.log("[MathNote] Default config initialized:", updates);
      });
    }
  });
});

// Track open solver window ID to avoid duplicates
let solverWindowId = null;

/**
 * Listen for messages from Content Script or Popup
 */
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "OPEN_SOLVER_WINDOW" && message.problem) {
    (async () => {
      try {
        await chrome.storage.local.set({
          mathnote_problem: message.problem,
          mathnote_auto_solve: true
        });
        console.log("[MathNote] Problem saved to storage:", message.problem.substring(0, 60));

        await openSolverWindow();
        sendResponse({ status: "ok" });
      } catch (err) {
        console.error("[MathNote] Failed to open window:", err);
        sendResponse({ status: "error", message: err.message });
      }
    })();
    return true; // keep message channel open for async response
  }
});

/**
 * Open the solver window.
 * If already open, focus it and reload to pick up the new problem.
 */
async function openSolverWindow() {
  // Check if previous window is still open
  if (solverWindowId !== null) {
    try {
      const windows = await chrome.windows.getAll();
      const existingWindow = windows.find(w => w.id === solverWindowId);
      if (existingWindow) {
        // Window exists — focus it and reload to pick up new problem
        await chrome.windows.update(solverWindowId, { focused: true });
        const tabs = await chrome.tabs.query({ windowId: solverWindowId });
        if (tabs.length > 0) {
          await chrome.tabs.reload(tabs[0].id);
        }
        return;
      } else {
        solverWindowId = null;
      }
    } catch (err) {
      console.warn("[MathNote] Error checking window, resetting ID:", err);
      solverWindowId = null;
    }
  }

  // Create a new compact popup window in the top-right corner
  const screenWidth  = 1920; // safe fallback; screen object unavailable in SW
  const windowWidth  = 540;
  const windowHeight = 740;

  let leftPos = 0;
  try {
    // Try to use current display info if available
    const displays = await new Promise((resolve) => {
      if (chrome.system && chrome.system.display) {
        chrome.system.display.getInfo((info) => resolve(info));
      } else {
        resolve(null);
      }
    });
    if (displays && displays.length > 0) {
      leftPos = Math.max(0, displays[0].workArea.width - windowWidth - 20);
    } else {
      leftPos = Math.max(0, screenWidth - windowWidth - 20);
    }
  } catch {
    leftPos = Math.max(0, screenWidth - windowWidth - 20);
  }

  let newWindow;
  try {
    newWindow = await chrome.windows.create({
      url: chrome.runtime.getURL("popup.html"),
      type: "popup",
      width: windowWidth,
      height: windowHeight,
      top: 40,
      left: leftPos
    });
  } catch (err) {
    console.warn("[MathNote] Failed to create window with custom geometry, trying default:", err);
    newWindow = await chrome.windows.create({
      url: chrome.runtime.getURL("popup.html"),
      type: "popup"
    });
  }

  solverWindowId = newWindow.id;

  // Listen for window close to reset ID
  chrome.windows.onRemoved.addListener(function onClose(windowId) {
    if (windowId === solverWindowId) {
      solverWindowId = null;
      chrome.windows.onRemoved.removeListener(onClose);
    }
  });
}
