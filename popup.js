/**
 * popup.js - Main logic for MathNote AI Solver Chrome Extension popup
 */

document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const classLevelSelect = document.getElementById("classLevel");
  const langSelect = document.getElementById("lang");
  const problemInput = document.getElementById("problemInput");
  const solveBtn = document.getElementById("solveBtn");
  const loadingState = document.getElementById("loadingState");
  const solutionArea = document.getElementById("solutionArea");
  const finalAnswerContent = document.getElementById("finalAnswerContent");
  const stepsContainer = document.getElementById("stepsContainer");
  const summaryContent = document.getElementById("summaryContent");

  // Tab & Graphing DOM Elements
  const tabSolver = document.getElementById("tabSolver");
  const tabGraph = document.getElementById("tabGraph");
  const solverTab = document.getElementById("solverTab");
  const graphTab = document.getElementById("graphTab");
  const equationModeBtn = document.getElementById("equationModeBtn");
  const pointModeBtn = document.getElementById("pointModeBtn");
  const equationInput = document.getElementById("equationInput");
  const pointInput = document.getElementById("pointInput");
  const equationField = document.getElementById("equationField");
  const plotBtn = document.getElementById("plotBtn");
  const clearPointsBtn = document.getElementById("clearPointsBtn");
  const fitCurveBtn = document.getElementById("fitCurveBtn");
  const polyDegree = document.getElementById("polyDegree");
  const graphAnalysis = document.getElementById("graphAnalysis");
  const graphAnalysisContent = document.getElementById("graphAnalysisContent");
  const askAIBtn = document.getElementById("askAIBtn");
  const graphAskAI = document.getElementById("graphAskAI");
  const addPointBtn = document.getElementById("addPointBtn");
  const manualPointX = document.getElementById("manualPointX");
  const manualPointY = document.getElementById("manualPointY");
  const pointsList = document.getElementById("pointsList");

  const BACKEND_URL = "http://localhost:3000";

  const translations = {
    en: {
      solverPartner: "Solver Partner",
      online: "Online",
      tabSolver: "Solver",
      tabGraph: "Graphing",
      tabSaved: "Saved",
      classLevel: "Class Level",
      language: "Language",
      enterProblem: "Enter your math problem",
      problemPlaceholder: "e.g. Solve 2x + 5 = 15, or select text on any webpage...",
      solveBtn: "Solve Step by Step",
      loadingMsg: "AI is analyzing your problem...",
      stepsTitle: "Step-by-Step Solution",
      saveProblemBtn: "💾 Save Problem to Website",
      savingText: "Saving...",
      savedSuccess: "Problem saved successfully to website!",
      errorSaving: "Error saving: ",
      noSolutionToSave: "No solution to save!",
      equationModeBtn: "Equation Mode",
      pointModeBtn: "Point Mode",
      enterEquation: "Enter equation (e.g. y = x^2 - 4)",
      plotBtn: "Plot",
      pointInstruction: "Click on the graph or enter coordinates manually:",
      curveDegree: "Curve Degree:",
      addPointBtn: "Add Point",
      clearPointsBtn: "Clear Points",
      fitCurveBtn: "Fit Curve",
      askAILabel: "Ask AI about this graph",
      askAIPlaceholder: "e.g. Find the roots, intersection points, describe the trend...",
      askAIBtn: "Ask AI",
      graphAnalysisTitle: "Graph Analysis",
      savedProblemsTitle: "Saved Problems",
      clearAllBtn: "Clear All",
      searchSavedPlaceholder: "Search saved problems...",
      loadingSaved: "Loading...",
      noSavedFound: "No saved problems found.",
      loadToSolverBtn: "🔄 Load to Solver",
      deleteBtn: "🗑 Delete",
      confirmDeleteProblem: "Are you sure you want to delete this saved problem?",
      confirmClearAll: "Are you sure you want to delete ALL saved problems? This cannot be undone.",
      pleaseEnterEquation: "Please enter an equation!",
      pleaseEnterCoordinates: "Please enter valid coordinates!",
      pleaseEnterQuestion: "Please enter a question!",
      cannotConnectServer: "Cannot connect to server (localhost:3000). Make sure the backend is running: node server.js",
      rateLimitReached: "Rate limit reached. Please try again in {secs} seconds.",
      serverError: "Server error: {detail}",
      invalidSolutionFormat: "Invalid solution format received.",
      fittedCurveMsg: "Fitted curve: y = {equation}",
      notEnoughPoints: "Not enough points to fit curve!",
      promptNote: "Enter a note for this saved problem (optional):",
      promptTags: "Enter tags separated by commas (optional):",
      pleaseEnterProblem: "Please enter or select a math problem!"
    },
    vi: {
      solverPartner: "Trợ lý giải toán",
      online: "Hoạt động",
      tabSolver: "Trình giải",
      tabGraph: "Vẽ đồ thị",
      tabSaved: "Đã lưu",
      classLevel: "Cấp học",
      language: "Ngôn ngữ",
      enterProblem: "Nhập bài toán của bạn",
      problemPlaceholder: "Ví dụ: Giải 2x + 5 = 15, hoặc bôi đen văn bản trên trang web...",
      solveBtn: "Giải Từng Bước",
      loadingMsg: "AI đang phân tích bài toán...",
      stepsTitle: "Lời Giải Từng Bước",
      saveProblemBtn: "💾 Lưu bài toán lên Website",
      savingText: "Đang lưu...",
      savedSuccess: "Đã lưu bài toán lên Website thành công!",
      errorSaving: "Lỗi khi lưu: ",
      noSolutionToSave: "Không có lời giải để lưu!",
      equationModeBtn: "Phương trình",
      pointModeBtn: "Tọa độ điểm",
      enterEquation: "Nhập phương trình (Ví dụ: y = x^2 - 4)",
      plotBtn: "Vẽ đồ thị",
      pointInstruction: "Click trên đồ thị hoặc nhập tọa độ thủ công:",
      curveDegree: "Bậc đường cong:",
      addPointBtn: "Thêm điểm",
      clearPointsBtn: "Xóa điểm",
      fitCurveBtn: "Khớp điểm",
      askAILabel: "Hỏi AI về đồ thị này",
      askAIPlaceholder: "Ví dụ: Tìm nghiệm, giao điểm, mô tả xu hướng đồ thị...",
      askAIBtn: "Hỏi AI",
      graphAnalysisTitle: "Phân tích Đồ thị",
      savedProblemsTitle: "Bài toán đã lưu",
      clearAllBtn: "Xóa tất cả",
      searchSavedPlaceholder: "Tìm kiếm bài toán đã lưu...",
      loadingSaved: "Đang tải...",
      noSavedFound: "Không tìm thấy bài toán nào đã lưu.",
      loadToSolverBtn: "🔄 Nạp trình giải",
      deleteBtn: "🗑 Xóa",
      confirmDeleteProblem: "Bạn có chắc chắn muốn xóa bài toán đã lưu này không?",
      confirmClearAll: "Bạn có chắc chắn muốn xóa TẤT CẢ bài toán đã lưu? Không thể hoàn tác.",
      pleaseEnterEquation: "Vui lòng nhập một phương trình!",
      pleaseEnterCoordinates: "Vui lòng nhập tọa độ hợp lệ!",
      pleaseEnterQuestion: "Vui lòng nhập câu hỏi!",
      cannotConnectServer: "Không thể kết nối đến máy chủ (localhost:3000). Hãy đảm bảo server.js đang chạy.",
      rateLimitReached: "Đã đạt giới hạn yêu cầu. Vui lòng thử lại sau {secs} giây.",
      serverError: "Lỗi máy chủ: {detail}",
      invalidSolutionFormat: "Định dạng lời giải từ máy chủ không hợp lệ.",
      fittedCurveMsg: "Đường cong khớp: y = {equation}",
      notEnoughPoints: "Không đủ số điểm để vẽ đường cong khớp!",
      promptNote: "Nhập ghi chú cho bài toán đã lưu này (tùy chọn):",
      promptTags: "Nhập các thẻ cách nhau bằng dấu phẩy (tùy chọn):",
      pleaseEnterProblem: "Vui lòng nhập hoặc chọn một bài toán!"
    }
  };

  function applyTranslations() {
    const lang = langSelect.value;
    const t = translations[lang] || translations.en;

    // Header
    const logoSub = document.querySelector(".logo-sub");
    if (logoSub) logoSub.textContent = t.solverPartner;
    const statusText = document.querySelector(".status-text");
    if (statusText) statusText.textContent = t.online;

    // Tabs
    const tabSolverText = document.querySelector("#tabSolver .tab-label");
    if (tabSolverText) tabSolverText.textContent = t.tabSolver;
    const tabGraphText = document.querySelector("#tabGraph .tab-label");
    if (tabGraphText) tabGraphText.textContent = t.tabGraph;
    const tabSavedText = document.querySelector("#tabSaved .tab-label");
    if (tabSavedText) tabSavedText.textContent = t.tabSaved;

    // Solver Tab labels
    const classLevelLabel = document.querySelector('label[for="classLevel"]');
    if (classLevelLabel) classLevelLabel.textContent = t.classLevel;
    const langLabel = document.querySelector('label[for="lang"]');
    if (langLabel) langLabel.textContent = t.language;
    const enterProblemLabel = document.querySelector('label[for="problemInput"]');
    if (enterProblemLabel) enterProblemLabel.textContent = t.enterProblem;
    if (problemInput) problemInput.placeholder = t.problemPlaceholder;
    if (solveBtn) {
      const btnText = solveBtn.querySelector(".btn-text");
      if (btnText) btnText.textContent = t.solveBtn;
    }

    // Loading State
    const loadingMsg = document.querySelector(".loading-msg");
    if (loadingMsg) loadingMsg.textContent = t.loadingMsg;

    // Results Display
    const stepsTitle = document.querySelector(".solution-area .section-title");
    if (stepsTitle) stepsTitle.textContent = t.stepsTitle;
    const saveProblemBtn = document.getElementById("saveProblemBtn");
    if (saveProblemBtn) saveProblemBtn.innerHTML = `<span>💾</span> ${t.saveProblemBtn.replace("💾 ", "")}`;

    // Graph Tab
    if (equationModeBtn) equationModeBtn.textContent = t.equationModeBtn;
    if (pointModeBtn) pointModeBtn.textContent = t.pointModeBtn;
    const enterEqLabel = document.querySelector("#equationInput label");
    if (enterEqLabel) enterEqLabel.textContent = t.enterEquation;
    if (plotBtn) plotBtn.textContent = t.plotBtn;
    const pointInstruction = document.querySelector(".point-instruction");
    if (pointInstruction) pointInstruction.textContent = t.pointInstruction;
    const curveDegreeLabel = document.querySelector(".degree-selector label");
    if (curveDegreeLabel) curveDegreeLabel.textContent = t.curveDegree;
    if (addPointBtn) addPointBtn.textContent = t.addPointBtn;
    if (clearPointsBtn) clearPointsBtn.textContent = t.clearPointsBtn;
    if (fitCurveBtn) fitCurveBtn.textContent = t.fitCurveBtn;
    const askAILabel = document.querySelector('.ask-ai-box label[for="graphAskAI"]');
    if (askAILabel) askAILabel.textContent = t.askAILabel;
    if (graphAskAI) graphAskAI.placeholder = t.askAIPlaceholder;
    if (askAIBtn) {
      const askAIBtnText = askAIBtn.querySelector(".btn-text");
      if (askAIBtnText) askAIBtnText.textContent = t.askAIBtn;
    }
    const graphAnalysisTitle = document.querySelector("#graphAnalysis h3");
    if (graphAnalysisTitle) graphAnalysisTitle.textContent = t.graphAnalysisTitle;

    // Saved Tab
    const savedProblemsTitle = document.querySelector(".saved-header-row .section-title");
    if (savedProblemsTitle) savedProblemsTitle.textContent = t.savedProblemsTitle;
    if (clearAllSavedBtn) clearAllSavedBtn.textContent = t.clearAllBtn;
    if (savedSearchInput) savedSearchInput.placeholder = t.searchSavedPlaceholder;
  }

  let sandboxReady = false;
  let shouldInitSandbox = false;
  let currentSolution = null;
  let currentProblemText = "";

  // Proxy GraphModule to communicate with sandboxed iframe
  const GraphModule = {
    points: [],
    expressions: [],

    initGraph() {
      if (sandboxReady) {
        const iframe = document.getElementById('desmosSandbox');
        if (iframe && iframe.contentWindow) {
          iframe.contentWindow.postMessage({ action: 'INIT' }, '*');
        }
      } else {
        shouldInitSandbox = true;
      }
    },

    resize() {
      const iframe = document.getElementById('desmosSandbox');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ action: 'RESIZE' }, '*');
      }
    },

    enablePointMode() {
      const iframe = document.getElementById('desmosSandbox');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ action: 'SET_POINT_MODE', enabled: true }, '*');
      }
    },

    disablePointMode() {
      const iframe = document.getElementById('desmosSandbox');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ action: 'SET_POINT_MODE', enabled: false }, '*');
      }
    },

    addPoint(x, y) {
      if (this.points.some(p => p.x === x && p.y === y)) return;
      this.points.push({ x, y });
      this.syncPoints();
      this.updatePointsList();
    },

    removePoint(index) {
      this.points.splice(index, 1);
      this.syncPoints();
      this.updatePointsList();
    },

    clearPoints() {
      this.points = [];
      const iframe = document.getElementById('desmosSandbox');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ action: 'CLEAR_POINTS' }, '*');
      }
      this.updatePointsList();
    },

    syncPoints() {
      const iframe = document.getElementById('desmosSandbox');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ action: 'UPDATE_POINTS', points: this.points }, '*');
      }
    },

    plotLatexEquation(latex) {
      if (!this.expressions.includes(latex)) {
        this.expressions.push(latex);
      }
      const iframe = document.getElementById('desmosSandbox');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ action: 'PLOT_LATEX', latex }, '*');
        return true;
      }
      return false;
    },

    plotEquation(text) {
      if (!this.expressions.includes(text)) {
        this.expressions.push(text);
      }
      const iframe = document.getElementById('desmosSandbox');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ action: 'PLOT_TEXT', text }, '*');
        return true;
      }
      return false;
    },

    fitCurve(degree) {
      if (this.points.length < degree + 1) {
        return null;
      }
      const iframe = document.getElementById('desmosSandbox');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ action: 'FIT_CURVE', degree }, '*');
      }
      return true;
    },

    getPoints() {
      return [...this.points];
    },

    getExpressions() {
      return [...this.expressions];
    },

    updatePointsList() {
      const listEl = document.getElementById('pointsList');
      if (!listEl) return;

      if (this.points.length === 0) {
        listEl.innerHTML = '<p class="empty-state" style="font-size:13px;opacity:0.6;">Chưa có điểm nào được chọn</p>';
        return;
      }

      listEl.innerHTML = this.points.map((p, i) =>
        `<span class="point-chip">
            (${p.x}, ${p.y})
            <button class="point-remove" data-idx="${i}">✕</button>
        </span>`
      ).join('');

      listEl.querySelectorAll('.point-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const idx = parseInt(btn.getAttribute('data-idx'));
          this.removePoint(idx);
        });
      });
    }
  };

  // Lắng nghe sự kiện từ iframe sandbox
  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data) return;

    if (data.action === 'SANDBOX_READY') {
      sandboxReady = true;
      if (shouldInitSandbox) {
        GraphModule.initGraph();
        shouldInitSandbox = false;
      }
    } else if (data.action === 'POINT_ADDED') {
      GraphModule.addPoint(data.x, data.y);
    } else if (data.action === 'CURVE_FITTED') {
      const msg = langSelect.value === "vi"
        ? `Đường cong khớp: y = ${data.equation}`
        : `Fitted curve: y = ${data.equation}`;
      alert(msg);
    } else if (data.action === 'PLOT_RESULT') {
      if (data.success) {
        console.log("Plotted successfully:", data.latex);
      } else {
        alert("Error plotting equation: " + data.error);
      }
    } else if (data.action === 'SANDBOX_ERROR') {
      console.error("Sandbox Error:", data.message, data.source, data.lineno);
      alert("Graph error (Sandbox): " + data.message);
    }
  });

  // Restore settings from chrome.storage.local
  chrome.storage.local.get(
    ["classLevel", "lang", "mathnote_problem", "mathnote_auto_solve"],
    (result) => {
      if (result.classLevel) {
        classLevelSelect.value = result.classLevel;
      }
      if (result.lang) {
        langSelect.value = result.lang;
      }
      
      // If a problem was saved from Content Script (via text selection)
      if (result.mathnote_problem) {
        problemInput.value = result.mathnote_problem;
        
        // Clear problem from storage so it doesn't re-run on next popup open
        chrome.storage.local.remove("mathnote_problem");

        // If auto-solve flag is set, trigger solve immediately
        if (result.mathnote_auto_solve) {
          chrome.storage.local.remove("mathnote_auto_solve");
          solveProblem();
        }
      } else {
        // Fallback: If no problem in storage, try to fetch current active selection from tab
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
          if (tabs && tabs[0]) {
            const tabId = tabs[0].id;
            if (tabs[0].url && (tabs[0].url.startsWith("http://") || tabs[0].url.startsWith("https://"))) {
              chrome.scripting.executeScript({
                target: { tabId: tabId },
                func: () => window.getSelection().toString().trim()
              }, (results) => {
                if (chrome.runtime.lastError) return;
                if (results && results[0] && results[0].result) {
                  const selectedText = results[0].result;
                  if (selectedText && !problemInput.value) {
                    problemInput.value = selectedText;
                  }
                }
              });
            }
          }
        });
      }
      applyTranslations();
    }
  );

  // Save config when selection changes
  classLevelSelect.addEventListener("change", () => {
    chrome.storage.local.set({ classLevel: classLevelSelect.value });
  });

  langSelect.addEventListener("change", () => {
    chrome.storage.local.set({ lang: langSelect.value }, () => {
      applyTranslations();
    });
  });

  // Listen for direct messages from Content Script (when Popup is open)
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "SOLVE_PROBLEM" && message.problem) {
      problemInput.value = message.problem;
      solveProblem();
      sendResponse({ status: "success" });
    }
    return true; // Keep message channel open for async handling
  });

  // Solve button click
  solveBtn.addEventListener("click", solveProblem);

  // Tab Switching Logic
  document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(tc => {
        tc.classList.remove("active");
        tc.classList.add("hidden");
      });
      
      tab.classList.add("active");
      const targetId = tab.getAttribute("data-tab") + "Tab";
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.remove("hidden");
        targetContent.classList.add("active");
      }

      if (tab.getAttribute("data-tab") === "graph") {
        GraphModule.initGraph();
      }

      if (tab.getAttribute("data-tab") === "saved") {
        loadSavedProblems();
      }
    });
  });

  // Graphing Mode Toggle
  equationModeBtn.addEventListener("click", () => {
    equationModeBtn.classList.add("active");
    pointModeBtn.classList.remove("active");
    equationInput.style.display = "block";
    pointInput.style.display = "none";
    GraphModule.initGraph();
    GraphModule.disablePointMode();
  });

  pointModeBtn.addEventListener("click", () => {
    pointModeBtn.classList.add("active");
    equationModeBtn.classList.remove("active");
    equationInput.style.display = "none";
    pointInput.style.display = "block";
    GraphModule.initGraph();
    GraphModule.enablePointMode();
  });

  // Plot Equation
  plotBtn.addEventListener("click", () => {
    const lang = langSelect.value;
    const t = translations[lang] || translations.en;
    const equationText = equationField.value.trim();
    if (!equationText) {
      alert(t.pleaseEnterEquation);
      return;
    }

    // Open new tab to localhost website with equation auto-plotted
    const url = `http://localhost:3000/mathnote?tab=graph&equation=${encodeURIComponent(equationText)}`;
    chrome.tabs.create({ url: url });
  });

  // Add Point Manually
  addPointBtn.addEventListener("click", () => {
    const lang = langSelect.value;
    const t = translations[lang] || translations.en;
    const x = parseFloat(manualPointX.value);
    const y = parseFloat(manualPointY.value);
    if (isNaN(x) || isNaN(y)) {
      alert(t.pleaseEnterCoordinates);
      return;
    }
    GraphModule.addPoint(Math.round(x * 10) / 10, Math.round(y * 10) / 10);
    manualPointX.value = "";
    manualPointY.value = "";
    manualPointX.focus();
  });

  // Clear Points
  clearPointsBtn.addEventListener("click", () => {
    GraphModule.clearPoints();
  });

  // Fit Curve
  fitCurveBtn.addEventListener("click", () => {
    const lang = langSelect.value;
    const t = translations[lang] || translations.en;
    const degree = parseInt(polyDegree.value);
    const equation = GraphModule.fitCurve(degree);
    if (equation) {
      alert(t.fittedCurveMsg.replace("{equation}", equation));
    } else {
      alert(t.notEnoughPoints);
    }
  });

  // Ask AI about Graph
  askAIBtn.addEventListener("click", async () => {
    const lang = langSelect.value;
    const t = translations[lang] || translations.en;
    const question = graphAskAI.value.trim();
    if (!question) {
      alert(t.pleaseEnterQuestion);
      return;
    }

    const points = GraphModule.getPoints();
    const expressions = GraphModule.getExpressions();

    graphAnalysis.classList.remove("hidden");
    graphAnalysis.style.display = "block";
    graphAnalysisContent.innerHTML = `
      <div style="display:flex;justify-content:center;padding:1rem;">
        <div class="spinner">
          <div class="ring"></div>
          <div class="ring"></div>
          <div class="ring"></div>
        </div>
      </div>
    `;

    let graphContext = "";
    if (expressions.length > 0) {
      graphContext += `Equations on graph: ${expressions.join("; ")}\n`;
    }
    if (points.length > 0) {
      const pointsStr = points.map(p => `(${p.x}, ${p.y})`).join(", ");
      graphContext += `Points on graph: ${pointsStr}\n`;
    }

    const degree = parseInt(polyDegree.value);
    if (points.length >= degree + 1) {
      const fittedEq = GraphModule.fitCurve(degree);
      if (fittedEq) {
        graphContext += `Fitted polynomial (degree ${degree}): y = ${fittedEq}\n`;
      }
    }

    try {
      const response = await fetch(`${BACKEND_URL}/mathnote/api/graph-solve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          equation: expressions.length > 0 ? expressions.join("; ") : undefined,
          points: points.length > 0 ? points : undefined,
          degree,
          question: question,
          graphContext: graphContext,
          lang: langSelect.value,
          classLevel: classLevelSelect.value
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error || "Failed to analyze graph");
      }

      const data = await response.json();
      if (!data.graphAnalysis) {
        throw new Error("Invalid response format from server");
      }

      renderGraphAnalysis(data.graphAnalysis);

    } catch (err) {
      console.error("Graph AI Error:", err);
      graphAnalysisContent.innerHTML = `<p style="color:#ef4444;font-size:13px;">${err.message}</p>`;
    }
  });

  /**
   * Call the solve API to send problem to server
   */
  async function solveProblem() {
    const lang = langSelect.value;
    const t = translations[lang] || translations.en;
    
    const problemText = problemInput.value.trim();
    if (!problemText) {
      alert(t.pleaseEnterProblem);
      return;
    }

    const classLevel = classLevelSelect.value;

    // Show loading, hide old results
    loadingState.classList.remove("hidden");
    solutionArea.classList.add("hidden");
    solveBtn.disabled = true;

    try {
      let response;
      try {
        response = await fetch(`${BACKEND_URL}/mathnote/api/solve`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            problem: problemText,
            classLevel: classLevel,
            lang: lang,
            history: []
          })
        });
      } catch (fetchErr) {
        // Lỗi kết nối mạng (server chưa chạy hoặc mất kết nối)
        throw new Error(t.cannotConnectServer);
      }

      // Xử lý lỗi Rate Limit từ Backend (status 429)
      if (response.status === 429) {
        const errorData = await response.json();
        const retryAfter = errorData.retryAfter || 30;
        throw new Error(t.rateLimitReached.replace("{secs}", retryAfter));
      }

      if (!response.ok) {
        const errBody = await response.json().catch(() => null);
        const detail = errBody?.details || errBody?.error || '';
        throw new Error(t.serverError.replace("{detail}", detail || 'could not process solution.'));
      }

      const data = await response.json();
      if (!data.solution) {
        throw new Error(t.invalidSolutionFormat);
      }
      currentSolution = data.solution;
      currentProblemText = problemText;

      // Render results to UI
      renderSolution(data.solution, problemText);
      
    } catch (error) {
      console.error("Solve error:", error);
      showError(error.message);
    } finally {
      loadingState.classList.add("hidden");
      solveBtn.disabled = false;
    }
  }

  /**
   * Render the math solution to the UI
   * @param {Object} solution - Solution received from API
   * @param {string} originalProblem - The original problem text
   */
  /**
   * Display a friendly error message (instead of alert)
   */
  function showError(msg) {
    solutionArea.classList.remove("hidden");
    finalAnswerContent.innerHTML = `<span style="color:#ef4444;font-size:13px;">${msg}</span>`;
    stepsContainer.innerHTML = '';
    summaryContent.textContent = '';
  }

  function renderSolution(solution, originalProblem) {
    // 1. Show Final Answer
    if (solution.finalAnswer) {
      renderFinalAnswer(solution.finalAnswer, finalAnswerContent);
    } else {
      finalAnswerContent.textContent = "...";
    }

    // 2. Render steps list as accordion
    stepsContainer.innerHTML = "";
    const steps = solution.steps || [];

    steps.forEach((step, index) => {
      const stepItem = document.createElement("div");
      stepItem.className = "step-item";
      
      const stepNum = index + 1;

      // Tạo cấu trúc HTML cho một bước giải
      stepItem.innerHTML = `
        <div class="step-header">
          <div class="step-header-left">
            <span class="step-number">${stepNum}</span>
            <span class="step-title">${step.title || `Step ${stepNum}`}</span>
          </div>
          <span class="step-arrow">▼</span>
        </div>
        <div class="step-body">
          <div class="step-inner-content">
            <!-- Vùng hiển thị toán học của bước này -->
            ${step.math ? `<div class="step-math-block" id="stepMath-${index}"></div>` : ''}
            
            <!-- Vùng giải thích -->
            <div class="step-explanation" id="stepExpl-${index}"></div>
            
            <!-- Thanh hành động của bước giải -->
            <div class="step-actions">
              <button class="btn-secondary-sm btn-explain" data-step-index="${index}">
                <span>💡</span> Explain more
              </button>
              <button class="btn-secondary-sm btn-ask-toggle" data-step-index="${index}">
                <span>💬</span> Ask about this step
              </button>
            </div>

            <!-- Vùng hiển thị kết quả giải thích thêm (Mặc định ẩn) -->
            <div class="explain-container hidden" id="explainContainer-${index}"></div>

            <!-- Vùng Hỏi đáp chi tiết (Mặc định ẩn) -->
            <div class="chat-section hidden" id="chatSection-${index}">
              <div class="chat-input-wrapper">
                <input type="text" class="chat-input" id="chatInput-${index}" placeholder="e.g. Why do we move this term to the other side?">
                <button class="btn-chat-send" data-step-index="${index}">Ask</button>
              </div>
              <div class="chat-result-wrapper hidden" id="chatResult-${index}"></div>
            </div>
          </div>
        </div>
      `;

      stepsContainer.appendChild(stepItem);

      // Render toán học thuần của bước
      if (step.math) {
        const mathEl = document.getElementById(`stepMath-${index}`);
        try {
          // Hiển thị dạng Math -> Result (nếu Result có giá trị khác Math)
          let mathExpression = step.math;
          if (step.result && step.result !== step.math) {
            mathExpression += " \\implies " + step.result;
          }
          katex.render(mathExpression, mathEl, {
            displayMode: true,
            throwOnError: false,
            strict: false
          });
        } catch (err) {
          console.error(`KaTeX error on step math ${index}:`, err);
          mathEl.textContent = step.math;
        }
      }

      // Render text giải thích có chứa các thẻ #LATEX ... #!LATEX
      const explEl = document.getElementById(`stepExpl-${index}`);
      renderTextWithMath(step.explanation || "", explEl);

      // Gắn sự kiện click vào Header để tạo hiệu ứng Accordion bật/tắt
      const header = stepItem.querySelector(".step-header");
      header.addEventListener("click", () => {
        // Toggle class 'active' của bước giải này
        const isActive = stepItem.classList.contains("active");
        
        // Đóng các bước giải khác lại (Tùy chọn: nếu muốn chế độ chỉ mở 1 bước duy nhất)
        // document.querySelectorAll('.step-item').forEach(el => el.classList.remove('active'));
        
        if (isActive) {
          stepItem.classList.remove("active");
        } else {
          stepItem.classList.add("active");
        }
      });

      // Gắn sự kiện gọi giải thích thêm của bước
      const explainBtn = stepItem.querySelector(".btn-explain");
      explainBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // Tránh kích hoạt accordion
        triggerExplainStep(step, index);
      });

      // Gắn sự kiện Bật/Tắt khung chat hỏi đáp
      const askToggleBtn = stepItem.querySelector(".btn-ask-toggle");
      const chatSection = document.getElementById(`chatSection-${index}`);
      askToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        chatSection.classList.toggle("hidden");
      });

      // Gắn sự kiện nút gửi câu hỏi chat
      const chatSendBtn = stepItem.querySelector(".btn-chat-send");
      chatSendBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerAskStep(step, originalProblem, index, steps.length);
      });

      const chatInput = document.getElementById(`chatInput-${index}`);
      chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          e.stopPropagation();
          triggerAskStep(step, originalProblem, index, steps.length);
        }
      });
    });

    // 3. Show Summary
    renderTextWithMath(solution.summary || "", summaryContent);

    // Show results area
    solutionArea.classList.remove("hidden");
  }

  /**
   * Call the explain API for more detail on a step
   * @param {Object} step - The current math step
   * @param {number} index - Step index in the array
   */
  async function triggerExplainStep(step, index) {
    const explainContainer = document.getElementById(`explainContainer-${index}`);
    
    // If explanation already loaded, toggle visibility instead of re-fetching
    if (explainContainer.innerHTML !== "") {
      explainContainer.classList.toggle("hidden");
      return;
    }

    explainContainer.classList.remove("hidden");
    explainContainer.innerHTML = `<div class="explain-result-card loading-text-anim">AI is preparing detailed explanation...</div>`;

    try {
      const response = await fetch(`${BACKEND_URL}/mathnote/api/explain`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          step: step,
          history: [],
          lang: langSelect.value,
          classLevel: classLevelSelect.value
        })
      });

      if (!response.ok) throw new Error("Failed to load step explanation.");

      const data = await response.json();
      
      // Create explanation result card
      explainContainer.innerHTML = `<div class="explain-result-card" id="explainCard-${index}"></div>`;
      const card = document.getElementById(`explainCard-${index}`);
      renderTextWithMath(data.explanation || "", card);

    } catch (err) {
      console.error(err);
      explainContainer.innerHTML = `<div class="explain-result-card" style="color: #ef4444;">Error: ${err.message}</div>`;
    }
  }

  /**
   * Call the ask_step API for Q&A on a specific step
   * @param {Object} step - Current step
   * @param {string} problem - Overall problem text
   * @param {number} index - Step index (0-based)
   * @param {number} totalSteps - Total number of steps
   */
  async function triggerAskStep(step, problem, index, totalSteps) {
    const chatInput = document.getElementById(`chatInput-${index}`);
    const chatResultWrapper = document.getElementById(`chatResult-${index}`);
    const questionText = chatInput.value.trim();

    if (!questionText) return;

    chatInput.value = ""; // Clear input
    chatResultWrapper.classList.remove("hidden");
    chatResultWrapper.className = "chat-response loading-text-anim";
    chatResultWrapper.textContent = "AI is thinking...";

    try {
      const response = await fetch(`${BACKEND_URL}/mathnote/api/ask_step`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          step: step,
          problem: problem,
          question: questionText,
          lang: langSelect.value,
          stepNumber: index + 1,
          totalSteps: totalSteps,
          slideType: "result"
        })
      });

      if (!response.ok) throw new Error("Cannot connect to server.");

      const data = await response.json();
      
      chatResultWrapper.className = "chat-response";
      renderTextWithMath(data.answer || "", chatResultWrapper);

    } catch (err) {
      console.error(err);
      chatResultWrapper.className = "chat-response";
      chatResultWrapper.style.color = "#ef4444";
      chatResultWrapper.textContent = `Error: ${err.message}`;
    }
  }

  /**
   * Parse text and render LaTeX with KaTeX auto-render.
   * Replaces #LATEX...#!LATEX blocks with \( ... \) and calls auto-render.
   * @param {string} text - Raw text from backend
   * @param {HTMLElement} containerEl - DOM element to render into
   */
  function renderTextWithMath(text, containerEl) {
    if (!text) {
      containerEl.textContent = "";
      return;
    }

    // Replace #LATEX with \( and #!LATEX with \)
    const parsedText = text
      .replace(/#LATEX/g, "\\(")
      .replace(/#!LATEX/g, "\\)");

    containerEl.innerHTML = parsedText;

    // Activate KaTeX auto-render on this element
    if (typeof renderMathInElement === "function") {
      renderMathInElement(containerEl, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } else {
      console.error("auto-render.js is not loaded!");
    }
  }

  /**
   * Render graph analysis result from AI
   * @param {Object|string} analysis - Data returned from API /graph-solve
   */
  function renderGraphAnalysis(analysis) {
    graphAnalysisContent.innerHTML = "";
    if (!analysis) return;

    const container = document.createElement("div");
    container.style.display = "flex";
    container.style.flexDirection = "column";
    container.style.gap = "10px";

    if (typeof analysis === "string") {
      const p = document.createElement("p");
      p.className = "step-explanation";
      container.appendChild(p);
      renderTextWithMath(analysis, p);
    } else {
      if (analysis.summary) {
        const summaryCard = document.createElement("div");
        summaryCard.className = "summary-card glass-card";
        summaryCard.style.padding = "10px";
        summaryCard.style.marginBottom = "0px";
        summaryCard.style.borderLeft = "4px solid #10b981";
        summaryCard.innerHTML = `<h3>Summary</h3><p id="graphSummaryContent"></p>`;
        container.appendChild(summaryCard);
        renderTextWithMath(analysis.summary, container.querySelector("#graphSummaryContent"));
      }

      if (analysis.finalAnswer) {
        const answerCard = document.createElement("div");
        answerCard.className = "final-answer-card glass-card";
        answerCard.style.padding = "10px";
        answerCard.style.marginBottom = "0px";
        answerCard.style.borderLeft = "4px solid var(--text-accent)";
        answerCard.innerHTML = `<div class="card-badge">Final Answer</div><div id="graphFinalAnswerContent" class="math-display"></div>`;
        container.appendChild(answerCard);
        renderFinalAnswer(analysis.finalAnswer, container.querySelector("#graphFinalAnswerContent"));
      }

      if (analysis.steps && analysis.steps.length > 0) {
        const stepsListContainer = document.createElement("div");
        stepsListContainer.className = "steps-container";
        container.appendChild(stepsListContainer);

        analysis.steps.forEach((step, index) => {
          const stepItem = document.createElement("div");
          stepItem.className = "step-item active";
          
          const stepNum = index + 1;
          stepItem.innerHTML = `
            <div class="step-header">
              <div class="step-header-left">
                <span class="step-number">${stepNum}</span>
                <span class="step-title">${step.title || `Step ${stepNum}`}</span>
              </div>
            </div>
            <div class="step-body" style="max-height: 2000px; border-top: 1px solid var(--border-color);">
              <div class="step-inner-content">
                ${step.math ? `<div class="step-math-block" id="graphStepMath-${index}"></div>` : ''}
                <div class="step-explanation" id="graphStepExpl-${index}"></div>
              </div>
            </div>
          `;
          stepsListContainer.appendChild(stepItem);

          if (step.math) {
            const mathEl = stepItem.querySelector(`#graphStepMath-${index}`);
            try {
              let mathExpression = step.math;
              if (step.result && step.result !== step.math) {
                mathExpression += " \\implies " + step.result;
              }
              katex.render(mathExpression, mathEl, {
                displayMode: true,
                throwOnError: false,
                strict: false
              });
            } catch (err) {
              mathEl.textContent = step.math;
            }
          }

          const explEl = stepItem.querySelector(`#graphStepExpl-${index}`);
          renderTextWithMath(step.explanation || "", explEl);
        });
      }
    }

    graphAnalysisContent.appendChild(container);
  }

  /**
   * Renders the final answer intelligently:
   * If it's pure math (no long text), display beautifully with KaTeX.
   * If it contains explanatory text, wrap with text + KaTeX rendering.
   */
  function renderFinalAnswer(text, containerEl) {
    if (!text) {
      containerEl.textContent = "";
      return;
    }

    // Normalize line breaks
    let cleaned = text.replace(/\\n/g, "\n").replace(/\n/g, "<br>");

    // Check if it's already got delimiters
    const hasDelimiters = text.includes("$$") || text.includes("\\[") || text.includes("\\(") || text.includes("#LATEX");

    if (hasDelimiters) {
      renderTextWithMath(cleaned, containerEl);
      return;
    }

    // If it has no delimiters, but contains LaTeX commands (like \text, \begin, \frac, \le, \\)
    const hasLatexCommands = /\\text|\\begin|\\frac|\\le|\\ge|\\times|\\sum|\\prod|\\int|\\alpha|\\beta|\\gamma|\\delta|\\theta|\\pi|\\phi|\\\\/i.test(text);

    if (hasLatexCommands) {
      // It's a LaTeX block — wrap in $$ and render
      let mathText = text.trim();
      mathText = "$$" + mathText + "$$";
      renderTextWithMath(mathText, containerEl);
      return;
    }

    // Check if it contains natural language text
    const hasVietnamese = /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệđìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i.test(text);
    const hasMultipleWords = /[a-zA-Zà-ỹÀ-Ỹ]{3,}\s+[a-zA-Zà-ỹÀ-Ỹ]{3,}\s+[a-zA-Zà-ỹÀ-Ỹ]{3,}/.test(text);

    if (hasVietnamese || hasMultipleWords) {
      // Display as plain text with embedded math
      renderTextWithMath(cleaned, containerEl);
    } else {
      // Display as pure math (e.g. x = 5)
      let mathText = text.trim();
      mathText = "$$" + mathText + "$$";
      renderTextWithMath(mathText, containerEl);
    }
  }

  // Save Problem Button Click
  const saveProblemBtn = document.getElementById("saveProblemBtn");
  if (saveProblemBtn) {
    saveProblemBtn.addEventListener("click", async () => {
      const lang = langSelect.value;
      const t = translations[lang] || translations.en;
      
      if (!currentSolution || !currentProblemText) {
        alert(t.noSolutionToSave);
        return;
      }
      
      const note = prompt(t.promptNote) || "";
      const tagsInput = prompt(t.promptTags) || "";
      const tags = tagsInput ? tagsInput.split(",").map(t => t.trim()).filter(Boolean) : [];
      
      saveProblemBtn.disabled = true;
      saveProblemBtn.textContent = t.savingText;
      
      try {
        const response = await fetch(`${BACKEND_URL}/mathnote/api/saved`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            problem: currentProblemText,
            solution: currentSolution,
            classLevel: classLevelSelect.value,
            lang: lang,
            note,
            tags
          })
        });
        
        if (!response.ok) throw new Error("Failed to save to backend server.");
        alert(t.savedSuccess);
      } catch (err) {
        alert(t.errorSaving + err.message);
      } finally {
        saveProblemBtn.disabled = false;
        saveProblemBtn.innerHTML = `<span>💾</span> ${t.saveProblemBtn.replace("💾 ", "")}`;
      }
    });
  }

  let savedProblemsList = [];
  let savedSearchQuery = "";

  async function loadSavedProblems() {
    const lang = langSelect.value;
    const t = translations[lang] || translations.en;
    const savedList = document.getElementById("savedList");
    if (!savedList) return;
    
    savedList.innerHTML = `<div style="text-align:center;padding:20px;color:var(--text-muted);">${t.loadingSaved}</div>`;
    
    try {
      const response = await fetch(`${BACKEND_URL}/mathnote/api/saved`);
      if (!response.ok) throw new Error(t.cannotConnectServer);
      const data = await response.json();
      savedProblemsList = Array.isArray(data.saved) ? data.saved : [];
      renderSavedProblems();
    } catch (err) {
      savedList.innerHTML = `<div style="text-align:center;padding:20px;color:#ef4444;">${err.message}</div>`;
    }
  }

  function renderSavedProblems() {
    const lang = langSelect.value;
    const t = translations[lang] || translations.en;
    const savedList = document.getElementById("savedList");
    if (!savedList) return;
    
    let filtered = [...savedProblemsList];
    if (savedSearchQuery) {
      filtered = filtered.filter(item => {
        const prob = (item.problem || "").toLowerCase();
        const note = (item.note || "").toLowerCase();
        const tags = (item.tags || []).join(" ").toLowerCase();
        return prob.includes(savedSearchQuery) || note.includes(savedSearchQuery) || tags.includes(savedSearchQuery);
      });
    }
    
    if (filtered.length === 0) {
      savedList.innerHTML = `<div style="text-align:center;padding:20px;color:var(--text-muted);font-size:13px;">${t.noSavedFound}</div>`;
      return;
    }
    
    savedList.innerHTML = filtered.map(item => {
      const tagsHtml = (item.tags || []).length > 0
        ? `<div class="saved-item-tags">${item.tags.map(tag => `<span class="saved-tag-pill">${tag}</span>`).join("")}</div>`
        : "";
      const noteHtml = item.note
        ? `<div class="saved-item-note">📝 ${item.note}</div>`
        : "";
      const dateStr = item.dateFormatted || item.date || "";
      
      return `
        <div class="saved-item" data-id="${item.id}">
          <div class="saved-item-header">
            <div class="saved-item-problem" id="savedProblemText-${item.id}"></div>
            <div class="saved-item-meta">
              <span>${dateStr}</span>
              ${item.classLevel ? `<span class="saved-item-level">${item.classLevel}</span>` : ""}
            </div>
          </div>
          ${noteHtml}
          ${tagsHtml}
          <div class="saved-item-actions">
            <button class="btn-load-saved" data-id="${item.id}">
              ${t.loadToSolverBtn}
            </button>
            <button class="btn-delete-saved" data-id="${item.id}">
              ${t.deleteBtn}
            </button>
          </div>
        </div>
      `;
    }).join("");
    
    // Render equations inside saved items using KaTeX
    filtered.forEach(item => {
      const el = document.getElementById(`savedProblemText-${item.id}`);
      if (el) {
        let mathText = item.problem.trim();
        mathText = mathText.replace(/^\$+|\$+$/g, "");
        if (!mathText.startsWith("$$") && !mathText.startsWith("\\[") && !mathText.startsWith("\\(")) {
          mathText = "$$" + mathText + "$$";
        }
        renderTextWithMath(mathText, el);
      }
    });
    
    // Wire up actions
    savedList.querySelectorAll(".btn-load-saved").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-id"));
        const item = savedProblemsList.find(s => s.id === id);
        if (item) {
          // Switch to solver tab
          const tabSolver = document.getElementById("tabSolver");
          if (tabSolver) tabSolver.click();
          
          problemInput.value = item.problem;
          classLevelSelect.value = item.classLevel || "General";
          langSelect.value = item.lang || "en";
          
          currentSolution = item.solution;
          currentProblemText = item.problem;
          
          // Render the solution immediately
          renderSolution(item.solution, item.problem);
          // Show solution area
          solutionArea.classList.remove("hidden");
        }
      });
    });
    
    savedList.querySelectorAll(".btn-delete-saved").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = parseInt(btn.getAttribute("data-id"));
        if (!confirm(t.confirmDeleteProblem)) return;
        
        btn.disabled = true;
        btn.textContent = "...";
        
        try {
          const response = await fetch(`${BACKEND_URL}/mathnote/api/saved/${id}`, {
            method: "DELETE"
          });
          if (!response.ok) throw new Error("Failed to delete from server.");
          
          savedProblemsList = savedProblemsList.filter(s => s.id !== id);
          renderSavedProblems();
        } catch (err) {
          alert("Error: " + err.message);
          btn.disabled = false;
          btn.textContent = t.deleteBtn;
        }
      });
    });
  }

  // Clear all saved problems
  const clearAllSavedBtn = document.getElementById("clearAllSavedBtn");
  if (clearAllSavedBtn) {
    clearAllSavedBtn.addEventListener("click", async () => {
      const lang = langSelect.value;
      const t = translations[lang] || translations.en;
      if (!confirm(t.confirmClearAll)) return;
      
      clearAllSavedBtn.disabled = true;
      clearAllSavedBtn.textContent = "Clearing...";
      
      try {
        const response = await fetch(`${BACKEND_URL}/mathnote/api/saved`, {
          method: "DELETE"
        });
        if (!response.ok) throw new Error("Failed to clear problems.");
        savedProblemsList = [];
        renderSavedProblems();
      } catch (err) {
        alert("Error: " + err.message);
      } finally {
        clearAllSavedBtn.disabled = false;
        clearAllSavedBtn.textContent = t.clearAllBtn;
      }
    });
  }

  // Search input change handler
  const savedSearchInput = document.getElementById("savedSearchInput");
  if (savedSearchInput) {
    savedSearchInput.addEventListener("input", () => {
      savedSearchQuery = savedSearchInput.value.trim().toLowerCase();
      renderSavedProblems();
    });
  }
});
