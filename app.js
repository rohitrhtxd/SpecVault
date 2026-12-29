<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SpecVault — Next-Gen Game Compatibility</title>
  <style>
    * { box-sizing: border-box; font-family: 'Segoe UI', -apple-system, sans-serif; }
    body { margin: 0; min-height: 100vh; background: radial-gradient(circle at 50% 0%, #1e1b4b 0%, #09090b 60%); color: #f4f4f5; padding: 24px 16px 70px; display: flex; justify-content: center; }
    .container { width: 100%; max-width: 900px; }
    .header { text-align: center; margin-bottom: 22px; }
    .badge-pro { display: inline-block; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #38bdf8; background: rgba(56, 189, 248, 0.12); padding: 5px 14px; border-radius: 99px; border: 1px solid rgba(56, 189, 248, 0.3); margin-bottom: 8px; }
    h1 { margin: 0; font-size: 34px; font-weight: 900; background: linear-gradient(90deg, #ffffff, #38bdf8, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .subtitle { margin: 5px 0 0; font-size: 13px; color: #a1a1aa; }
    .platform-bar { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; background: rgba(24, 24, 27, 0.9); padding: 6px; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.08); margin-bottom: 16px; }
    .plat-btn { padding: 13px; border: none; border-radius: 12px; background: transparent; color: #a1a1aa; font-size: 14px; font-weight: 700; cursor: pointer; transition: 0.25s; }
    .plat-btn.active { background: linear-gradient(135deg, #0284c7, #6366f1); color: #ffffff; box-shadow: 0 4px 20px rgba(56, 189, 248, 0.35); }
    .specs-panel { background: rgba(24, 24, 27, 0.85); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 18px; padding: 16px; margin-bottom: 18px; }
    .specs-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
    .specs-title { font-size: 12px; font-weight: 700; color: #7dd3fc; text-transform: uppercase; letter-spacing: 0.8px; }
    .saved-badge { font-size: 11px; color: #34d399; background: rgba(16, 185, 129, 0.12); padding: 3px 10px; border-radius: 99px; }
    .specs-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; }
    .specs-grid select { width: 100%; padding: 11px 12px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.12); background: #09090b; color: #f4f4f5; font-size: 13px; font-weight: 600; }
    .search-row { display: flex; gap: 10px; margin-bottom: 14px; }
    .search-row input { flex: 1; padding: 14px 18px; border-radius: 14px; border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(24, 24, 27, 0.95); color: #fff; font-size: 14px; outline: none; }
    .search-btn { padding: 0 22px; border-radius: 14px; border: none; background: linear-gradient(135deg, #0ea5e9, #6366f1); color: #fff; font-weight: 700; font-size: 14px; cursor: pointer; }
    .filter-pills { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 8px; margin-bottom: 18px; }
    .pill-btn { padding: 8px 16px; border-radius: 99px; border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(24, 24, 27, 0.8); color: #d4d4d8; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap; }
    .pill-btn.active { background: #ffffff; color: #09090b; }
    .album-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(195px, 1fr)); gap: 16px; }
    .game-card { position: relative; height: 240px; border-radius: 18px; overflow: hidden; background: #18181b; border: 1px solid rgba(255, 255, 255, 0.1); cursor: pointer; transition: 0.25s; }
    .game-card:hover { transform: translateY(-6px); border-color: #38bdf8; box-shadow: 0 18px 35px rgba(0, 0, 0, 0.75); }
    .game-card img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .card-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(9, 9, 11, 0.98) 12%, rgba(9, 9, 11, 0.4) 55%, rgba(0, 0, 0, 0.1) 100%); padding: 14px; display: flex; flex-direction: column; justify-content: space-between; }
    .card-top { display: flex; justify-content: space-between; align-items: center; }
    .status-badge { font-size: 10px; font-weight: 800; padding: 4px 9px; border-radius: 8px; }
    .dot-green { background: rgba(16, 185, 129, 0.92); color: #052e16; }
    .dot-yellow { background: rgba(245, 158, 11, 0.95); color: #451a03; }
    .dot-red { background: rgba(239, 68, 68, 0.95); color: #fff; }
    .upcoming-pill { font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 6px; background: rgba(168, 85, 247, 0.85); color: #fff; }
    .game-title { font-size: 16px; font-weight: 800; color: #ffffff; margin-bottom: 3px; }
    .game-meta { font-size: 11px; color: #cbd5e1; }
    .modal-overlay { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.85); display: none; justify-content: center; align-items: center; padding: 16px; z-index: 100; }
    .modal-box { width: 100%; max-width: 480px; background: #18181b; border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 24px; overflow: hidden; }
    .modal-banner { width: 100%; height: 180px; object-fit: cover; display: block; background: #1e1b4b; }
    .modal-content { padding: 20px 24px 24px; }
    .modal-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; }
    .close-btn { background: rgba(255, 255, 255, 0.12); border: none; color: #fff; width: 34px; height: 34px; border-radius: 50%; font-size: 16px; cursor: pointer; }
    .result-box { padding: 16px; border-radius: 16px; font-size: 14px; line-height: 1.55; }
    .res-green { background: rgba(16, 185, 129, 0.15); border: 1px solid #10b981; }
    .res-yellow { background: rgba(245, 158, 11, 0.15); border: 1px solid #f59e0b; }
    .res-red { background: rgba(239, 68, 68, 0.15); border: 1px solid #ef4444; }
  </style>
</head>
<body>
<div class="container">
  <div class="header">
    <span class="badge-pro">Zero Ads • HD Game Vault</span>
    <h1>SpecVault</h1>
    <p class="subtitle">Set your hardware once • Tap any game poster for instant analysis</p>
  </div>
  <div class="platform-bar">
    <button class="plat-btn active" id="tabPC" onclick="setPlatform('pc')">💻 PC & Laptop</button>
    <button class="plat-btn" id="tabMob" onclick="setPlatform('mobile')">📱 Mobile</button>
  </div>
  <div class="specs-panel">
    <div class="specs-header">
      <span class="specs-title">⚙️ Your Device Specs</span>
      <span class="saved-badge" id="saveStatus">✓ Auto-Saved</span>
    </div>
    <div class="specs-grid" id="pcSpecsRow">
      <select id="pcRam" onchange="saveAndRefresh()">
        <option value="4">4 GB RAM</option>
        <option value="8" selected>8 GB RAM</option>
        <option value="16">16 GB RAM</option>
        <option value="32">32 GB+ RAM</option>
      </select>
      <select id="pcGpu" onchange="saveAndRefresh()">
        <option value="1">Integrated GPU (UHD/Vega)</option>
        <option value="2">2 GB GPU (GT 1030/MX)</option>
        <option value="3" selected>4 GB GTX (1650/1650 Ti)</option>
        <option value="4">6-8 GB RTX (3050/3060/4060)</option>
        <option value="5">12 GB+ RTX (4070/4080/5070)</option>
      </select>
      <select id="pcStorage" onchange="saveAndRefresh()">
        <option value="hdd">HDD Storage</option>
        <option value="ssd" selected>SSD Storage</option>
      </select>
    </div>
    <div class="specs-grid" id="mobSpecsRow" style="display: none;">
      <select id="mobRam" onchange="saveAndRefresh()">
        <option value="4">4 GB RAM</option>
        <option value="6">6 GB RAM</option>
        <option value="8" selected>8 GB RAM</option>
        <option value="12">12 GB+ RAM</option>
      </select>
      <select id="mobCpu" onchange="saveAndRefresh()">
        <option value="1">Budget Chip (Helio G / SD 4)</option>
        <option value="2">Mid-Range (SD 695 / Dimensity)</option>
        <option value="3" selected>Flagship (SD 7+/8 Gen / iPhone)</option>
      </select>
    </div>
  </div>
  <div class="search-row">
    <input type="text" id="searchInput" placeholder="🔍 Search any game in the world (e.g., God of War, GTA 6, Spider-Man)..." onkeyup="handleSearch(event)" />
    <button class="search-btn" onclick="searchGlobalGames()">Search</button>
  </div>
  <div class="filter-pills">
    <button class="pill-btn active" onclick="setCategory('all', this)">🔥 Featured</button>
    <button class="pill-btn" onclick="setCategory('upcoming', this)">🔮 Upcoming</button>
    <button class="pill-btn" onclick="setCategory('action', this)">🔫 Action / FPS</button>
    <button class="pill-btn" onclick="setCategory('openworld', this)">🌍 Open World</button>
  </div>
  <div class="album-grid" id="albumGrid"></div>
</div>
<div class="modal-overlay" id="specModal" onclick="closeModal(event)">
  <div class="modal-box" onclick="event.stopPropagation()">
    <img id="modalBanner" class="modal-banner" src="" alt="Cover" />
    <div class="modal-content">
      <div class="modal-header">
        <div>
          <div id="modalTitle" style="font-size: 20px; font-weight: 800;">Game Name</div>
          <div id="modalSubtitle" style="font-size: 12px; color: #a1a1aa;">Compatibility Report</div>
        </div>
        <button class="close-btn" onclick="forceCloseModal()">✕</button>
      </div>
      <div id="modalBody"></div>
    </div>
  </div>
</div>
<script src="app.js"></script>
</body>
</html>
