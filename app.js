var K = 'cc04b4cb47c743f39a236fd170de7fbd';
var U = 'https://' + 'api.' + 'rawg.' + 'io/api/games';
var plat = 'pc', cat = 'all', live = [], currentGameName = '', suggestTimer = null;
var savedVault = JSON.parse(localStorage.getItem('sv_vault') || '[]');
var selectedAv = localStorage.getItem('sv_avatar') || '🎮';

var db = [
  {p:'pc',c:'upcoming',u:1,pr:'₹5,999 (Est.)',i:'',n:'GTA VI (PC)',g:'Open World',r:16,v:4,rv:5,s:'150+ GB',t:'Estimated RAGE 9 specs. 8GB RAM & GTX cards will struggle.',opt:'Set Resolution to 720p, FSR 3 Ultra Performance, Ray Tracing OFF, Crowd Density Low.'},
  {p:'pc',c:'upcoming',u:1,pr:'₹4,999 (Est.)',i:'',n:'The Witcher 4',g:'RPG • UE5',r:16,v:4,rv:5,s:'130+ GB',t:'Unreal Engine 5; RTX GPU & NVMe SSD required.',opt:'Use TSR/FSR Performance, Lumen Global Illumination Low, Shadows Low.'},
  {p:'pc',c:'action',u:0,pr:'₹3,599',i:'',n:'Black Myth: Wukong',g:'Action RPG',r:16,v:3,rv:4,s:'130 GB',t:'Use FSR/DLSS Frame Gen on GTX 1650/RTX 3050.',opt:'Set Super Resolution to 50 (FSR), Frame Generation ON, Shadows Low, Global Illumination Low.'},
  {p:'pc',c:'openworld',u:0,pr:'₹3,999',i:'',n:'Ghost of Tsushima',g:'Open World',r:8,v:3,rv:4,s:'75 GB',t:'Runs 50-60 FPS on Medium with GTX 1650.',opt:'Set FSR 3 Quality, Dynamic Resolution 60, Texture Quality Medium, Volumetric Fog Low.'},
  {p:'pc',c:'openworld',u:0,pr:'₹3,999',i:'',n:'Marvel Spider-Man 2',g:'Open World',r:16,v:3,rv:4,s:'140 GB',t:'NVMe SSD mandatory for fast web-swinging.',opt:'Enable FSR 3 Performance, Ray Tracing OFF, Crowd & Traffic Density Low.'},
  {p:'pc',c:'action',u:0,pr:'₹3,999',i:'',n:'God of War Ragnarok',g:'Action',r:8,v:3,rv:4,s:'175 GB',t:'Runs 45-55 FPS on Low-Medium settings.',opt:'Set FSR 3.1 Balanced, Shadows Low, Reflections Low, Tessellation Low.'},
  {p:'pc',c:'action',u:0,pr:'₹3,999',i:'',n:'The Last of Us Part I',g:'Survival',r:16,v:4,rv:4,s:'100 GB',t:'Heavy VRAM usage; 8GB RAM will stutter.',opt:'Set Textures Low, FSR 2 Performance, Volumetric Effects Low, Screen Space Shadows OFF.'},
  {p:'pc',c:'openworld',u:0,pr:'₹3,199',i:'',n:'Red Dead Redemption 2',g:'Open World',r:8,v:3,rv:4,s:'120 GB',t:'45-55 FPS on Low-Med with GTX 1650 Ti.',opt:'Use Vulkan API, Textures High, Lighting Quality Low, Water Physics 1 bar, FSR 2 Quality.'},
  {p:'pc',c:'openworld',u:0,pr:'₹2,499',i:'',n:'Grand Theft Auto V',g:'Open World',r:8,v:2,rv:3,s:'110 GB',t:'Smooth 60 FPS on Normal-High settings.',opt:'Set Grass Quality Normal, MSAA OFF, Post FX Normal, Shader Quality High.'},
  {p:'pc',c:'openworld',u:0,pr:'₹2,999',i:'',n:'Cyberpunk 2077',g:'Sci-Fi RPG',r:12,v:3,rv:4,s:'70 GB',t:'16GB RAM & SSD advised for stable FPS.',opt:'Enable FSR 2.1 Performance, Crowd Density Low, Cascaded Shadows Low, Ray Tracing OFF.'},
  {p:'pc',c:'action',u:0,pr:'₹5,599',i:'',n:'Call of Duty: Black Ops 6',g:'FPS',r:8,v:3,rv:4,s:'125 GB',t:'SSD required; keep textures Low on 8GB RAM.',opt:'Set VRAM Scale Target 65%, FSR 3 Performance, Particle Resolution Very Low.'},
  {p:'pc',c:'action',u:0,pr:'Free to Play',i:'',n:'Valorant',g:'Tactical FPS',r:4,v:1,rv:2,s:'35 GB',t:'120+ FPS on almost any modern laptop.',opt:'Multithreaded Rendering ON, Material & Texture Quality Low, V-Sync OFF.'},
  {p:'pc',c:'action',u:0,pr:'Free to Play',i:'',n:'Counter-Strike 2',g:'Tactical FPS',r:8,v:2,rv:3,s:'40 GB',t:'Runs 90+ FPS on Low-Medium settings.',opt:'Boost Player Contrast ON, FSR Quality, Global Shadow Quality Low.'},
  {p:'pc',c:'openworld',u:0,pr:'₹1,999',i:'',n:'Minecraft',g:'Sandbox',r:4,v:1,rv:2,s:'2 GB',t:'Runs smoothly on almost all PCs.',opt:'Render Distance 8-10 Chunks, Simulation Distance 6, Graphics Fast.'},

  {p:'mobile',c:'upcoming',u:1,pr:'Free to Play',i:'',n:'Valorant Mobile',g:'Tactical FPS',r:6,mc:2,s:'4 GB',t:'Mid-range 5G chips handle 60 FPS smoothly.',opt:'Graphics Low, Frame Rate High (60 FPS), Anti-Aliasing OFF.'},
  {p:'mobile',c:'action',u:0,pr:'Free to Play',i:'',n:'BGMI / PUBG Mobile',g:'Battle Royale',r:4,mc:2,s:'3.5 GB',t:'Smooth + Extreme (60 FPS) best on 6GB+ RAM.',opt:'Graphics: Smooth, Frame Rate: Extreme, Anti-Aliasing: Close, Auto-Adjust Graphics: Disable.'},
  {p:'mobile',c:'action',u:0,pr:'Free to Play',i:'',n:'Free Fire MAX',g:'Battle Royale',r:3,mc:1,s:'1.5 GB',t:'Runs smoothly on almost all budget phones.',opt:'Display: Standard, High FPS: High, Shadow: OFF.'},
  {p:'mobile',c:'action',u:0,pr:'Free to Play',i:'',n:'COD: Warzone Mobile',g:'Battle Royale',r:6,mc:3,s:'10 GB',t:'Heavy title; needs flagship chip.',opt:'Visual Quality: Low/Mid, FPS Target: 60, FOV: 80, Upscaling: Performance.'},
  {p:'mobile',c:'openworld',u:0,pr:'Free to Play',i:'',n:'Genshin Impact',g:'Open World',r:6,mc:2,s:'25 GB',t:'Medium graphics advised for steady FPS.',opt:'Render Resolution: Low/Medium, Shadow Quality: Low, 60 FPS Mode, Motion Blur: OFF.'}
];

/* Gaming Sound + Haptic Vibration + Controller Toast */
function playVaultEffect() {
  if (navigator.vibrate) navigator.vibrate([45, 30, 80]);
  try {
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.16);
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.25);
  } catch (e) {}
  var t = document.getElementById('vaultToast');
  t.classList.remove('show');
  void t.offsetWidth;
  t.classList.add('show');
}

function initProfile() {
  document.getElementById('navName').innerText = localStorage.getItem('sv_name') || 'Set Profile';
  document.getElementById('navAvatar').innerText = localStorage.getItem('sv_avatar') || '🎮';
  document.getElementById('vaultCount').innerText = savedVault.length;
}
function openProfileModal() {
  document.getElementById('profNameInput').value = localStorage.getItem('sv_name') || '';
  document.getElementById('profVaultStat').innerText = savedVault.length;
  document.getElementById('profileModal').style.display = 'flex';
}
function closeProfileModal(e) { if (e.target.id == 'profileModal') forceCloseProfile(); }
function forceCloseProfile() { document.getElementById('profileModal').style.display = 'none'; }
function pickAvatar(av, el) {
  selectedAv = av;
  document.querySelectorAll('.av-opt').forEach(function(x) { x.classList.remove('selected'); });
  el.classList.add('selected');
}
function saveProfile() {
  localStorage.setItem('sv_name', document.getElementById('profNameInput').value.trim() || 'Gamer');
  localStorage.setItem('sv_avatar', selectedAv);
  initProfile(); forceCloseProfile();
}

function toggleVault(e, game) {
  e.stopPropagation();
  var idx = savedVault.findIndex(function(x) { return x.n === game.n; });
  if (idx > -1) { savedVault.splice(idx, 1); }
  else { savedVault.push(game); playVaultEffect(); }
  localStorage.setItem('sv_vault', JSON.stringify(savedVault));
  document.getElementById('vaultCount').innerText = savedVault.length;
  renderAlbum(cat === 'vault' ? savedVault : (live.length ? live : db));
}

function setPlatform(x) {
  plat = x; live = [];
  document.getElementById('tabPC').className = x == 'pc' ? 'plat-btn active' : 'plat-btn';
  document.getElementById('tabMob').className = x == 'mobile' ? 'plat-btn active' : 'plat-btn';
  document.getElementById('tabGear').className = x == 'gear' ? 'plat-btn active' : 'plat-btn';

  if (x === 'gear') {
    document.getElementById('gamesView').style.display = 'none';
    document.getElementById('gearView').style.display = 'block';
    renderGear('laptops');
    return;
  }
  document.getElementById('gamesView').style.display = 'block';
  document.getElementById('gearView').style.display = 'none';
  document.getElementById('searchInput').value = '';
  document.getElementById('pcSpecsRow').style.display = x == 'pc' ? 'grid' : 'none';
  document.getElementById('mobSpecsRow').style.display = x == 'mobile' ? 'grid' : 'none';
  renderAlbum(cat == 'vault' ? savedVault : db);
}

function setCategory(x, b) {
  cat = x; live = [];
  document.querySelectorAll('#gamesView .pill-btn').forEach(function(e) { e.classList.remove('active'); });
  b.classList.add('active');
  renderAlbum(x == 'vault' ? savedVault : db);
}

function saveAndRefresh() { renderAlbum(cat == 'vault' ? savedVault : (live.length ? live : db)); }

/* Live Keyboard Autocomplete Suggestions */
function handleSearch(e) {
  var q = document.getElementById('searchInput').value.trim();
  var box = document.getElementById('suggestBox');
  if (e.key === 'Enter') { box.style.display = 'none'; searchGlobalGames(); return; }
  if (q.length < 2) {
    box.style.display = 'none';
    if (!q) { live = []; renderAlbum(cat == 'vault' ? savedVault : db); }
    return;
  }
  clearTimeout(suggestTimer);
  suggestTimer = setTimeout(function() {
    fetch(U + '?key=' + K + '&search=' + encodeURIComponent(q) + '&page_size=6')
      .then(function(r) { return r.json(); })
      .then(function(d) {
        if (!d.results || !d.results.length) { box.style.display = 'none'; return; }
        box.innerHTML = '';
        d.results.forEach(function(item) {
          var div = document.createElement('div');
          div.className = 'suggest-item';
          div.innerHTML = '<span>🎮 ' + item.name + '</span><span style="font-size:11px;color:#38bdf8;">' + (item.released ? item.released.split('-')[0] : 'TBA') + '</span>';
          div.onclick = function() {
            document.getElementById('searchInput').value = item.name;
            box.style.display = 'none';
            searchGlobalGames();
          };
          box.appendChild(div);
        });
        box.style.display = 'block';
      }).catch(function() {});
  }, 250);
}

/* Fetch Entire Franchise (Up to 36 Games!) */
function searchGlobalGames() {
  document.getElementById('suggestBox').style.display = 'none';
  var q = document.getElementById('searchInput').value.trim();
  if (!q) return;
  document.getElementById('albumGrid').innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:30px;color:#38bdf8;">⏳ Loading all "' + q + '" franchise games & prices...</div>';
  var pf = plat == 'pc' ? '4' : '3,21';
  fetch(U + '?key=' + K + '&search=' + encodeURIComponent(q) + '&platforms=' + pf + '&page_size=36')
    .then(function(r) { return r.json(); })
    .then(function(d) {
      live = d.results.map(function(x) {
        var y = x.released ? parseInt(x.released.split('-')[0]) : 2026;
        var h = y >= 2022;
        var priceEst = plat === 'mobile' ? 'Free / ₹99-₹499' : (y >= 2024 ? '₹3,999 - ₹4,999' : (y >= 2019 ? '₹1,499 - ₹2,999' : '₹499 - ₹999'));
        return {
          p: plat, c: 'all', u: !x.released || y >= 2026, pr: priceEst,
          i: x.background_image || '', n: x.name,
          g: x.genres && x.genres[0] ? x.genres[0].name : 'Game',
          r: h ? 8 : 4, v: h ? 3 : 2, rv: h ? 4 : 3, mc: h ? 2 : 1,
          s: h ? '70-110 GB' : '15-45 GB',
          t: 'Release: ' + (x.released || 'TBA') + ' • Rating: ⭐ ' + (x.rating || 'N/A') + '/5',
          opt: 'Lower Shadows to Low, Enable FSR/DLSS Performance mode, Turn OFF Ray Tracing & Motion Blur.'
        };
      });
      renderAlbum(live);
    }).catch(function() { renderAlbum(db); });
}

function evalG(g) {
  if (g.p == 'pc') {
    var r = +document.getElementById('pcRam').value, v = +document.getElementById('pcGpu').value, st = document.getElementById('pcStorage').value;
    if (r < g.r || v < g.v) return { cl: 'dot-red', bx: 'res-red', st: 'red', lb: '❌ Low', ti: "Won't Run Smoothly", ds: 'Needs ' + g.r + 'GB RAM & stronger GPU.' };
    if (v < g.rv || st == 'hdd') return { cl: 'dot-yellow', bx: 'res-yellow', st: 'yellow', lb: '⚠️ Playable', ti: 'Playable (Optimize Settings)', ds: st == 'hdd' ? 'HDD causes slow loading; use Low textures.' : 'Your GPU can run this smoothly with optimized settings!' };
    return { cl: 'dot-green', bx: 'res-green', st: 'green', lb: '✅ Smooth', ti: 'Optimal (60+ FPS)', ds: 'Your PC/Laptop easily handles this!' };
  } else {
    var mr = +document.getElementById('mobRam').value, mc = +document.getElementById('mobCpu').value;
    if (mr < g.r || mc < g.mc) return { cl: 'dot-red', bx: 'res-red', st: 'red', lb: '❌ Laggy', ti: 'Not Recommended', ds: 'Needs ' + g.r + 'GB RAM & faster chip.' };
    return { cl: 'dot-green', bx: 'res-green', st: 'green', lb: '✅ Ready', ti: 'Supported & Smooth', ds: 'Runs comfortably on your phone!' };
  }
}

function renderAlbum(list) {
  var q = document.getElementById('searchInput').value.toLowerCase().trim(), grid = document.getElementById('albumGrid');
  grid.innerHTML = '';
  var f = list.filter(function(g) {
    if (cat === 'vault') return g.n.toLowerCase().indexOf(q) !== -1;
    if (live.length > 0) return true;
    return g.p == plat && (cat == 'all' || g.c == cat) && (g.n.toLowerCase().indexOf(q) !== -1 || g.g.toLowerCase().indexOf(q) !== -1);
  });
  if (!f.length) {
    grid.innerHTML = cat === 'vault'
      ? '<div style="grid-column:1/-1;text-align:center;padding:35px;color:#6ee7b7;">📁 Your Vault is empty! Tap the <strong>+</strong> button on any game to save it here.</div>'
      : '<div style="grid-column:1/-1;text-align:center;padding:30px;color:#38bdf8;">Press <strong>Search</strong> to load all "' + q + '" games!</div>';
    return;
  }
  f.forEach(function(g) {
    var res = evalG(g);
    var isSaved = savedVault.some(function(x) { return x.n === g.n; });
    var im = g.i ? '<img src="' + g.i + '" alt="">' : '<div style="width:100%;height:100%;background:linear-gradient(135deg,#312e81,#09090b);"></div>';
    var d = document.createElement('div'); d.className = 'game-card';
    d.onclick = function() {
      currentGameName = g.n;
      document.getElementById('trailerFrame').style.display = 'none';
      document.getElementById('trailerFrame').src = '';
      document.getElementById('watchTrailerBtn').style.display = 'block';
      var b = document.getElementById('modalBanner');
      if (g.i) { b.src = g.i; b.style.display = 'block'; } else b.style.display = 'none';
      document.getElementById('modalTitle').innerText = g.n;
      document.getElementById('modalSubtitle').innerText = '💰 ' + (g.pr || 'Check Store') + ' • 📦 ' + g.s;

      var playableGuide = res.st === 'yellow'
        ? '<div style="margin-top:10px;padding:10px;background:rgba(245,158,11,0.18);border-radius:10px;border:1px solid #f59e0b;"><strong>🛠️ Pro Settings for 60 FPS:</strong><br>' + (g.opt || 'Set Shadows Low, Enable FSR Performance, V-Sync OFF.') + '</div>'
        : '';

      document.getElementById('modalBody').innerHTML = '<div class="result-box ' + res.bx + '"><b>' + res.ti + '</b><br>' + res.ds + playableGuide + '<hr style="border-color:rgba(255,255,255,0.1)">💡 ' + g.t + '</div>';
      document.getElementById('specModal').style.display = 'flex';
    };
    var tk = document.createElement('button');
    tk.className = isSaved ? 'tick-btn saved' : 'tick-btn';
    tk.innerText = isSaved ? '✓' : '+';
    tk.onclick = function(ev) { toggleVault(ev, g); };

    d.innerHTML = im + '<div class="card-overlay"><div class="card-top"><span class="status-badge ' + res.cl + '">' + res.lb + '</span></div><div><span class="price-tag">' + (g.pr || '₹1,999') + '</span><div class="game-title">' + g.n + '</div><div class="game-meta">' + g.g + ' • ' + g.s + '</div></div></div>';
    d.querySelector('.card-top').appendChild(tk);
    grid.appendChild(d);
  });
}

function playGameTrailer() {
  var ytSearch = 'https://' + 'youtube.com' + encodeURIComponent(currentGameName + ' official gameplay trailer');
  var fr = document.getElementById('trailerFrame');
  fr.src = ytSearch;
  fr.style.display = 'block';
  document.getElementById('watchTrailerBtn').style.display = 'none';
}

/* GEAR, LAPTOPS, MOBILES, PC BUILDER & DIY GUIDE */
function switchGearTab(tab, btn) {
  document.querySelectorAll('#gearView .pill-btn').forEach(function(e) { e.classList.remove('active'); });
  btn.classList.add('active');
  renderGear(tab);
}

function renderGear(tab) {
  var box = document.getElementById('gearContent');
  var amz = 'https://' + 'www.amazon.in/s?k=';
  if (tab === 'laptops') {
    var laptops = [
      { b: 'Under ₹50,000 (Budget)', n: 'Acer Aspire 7 / Lenovo IdeaPad Gaming 3', sp: 'Ryzen 5 5500H • RTX 2050 (4GB) • 16GB RAM • 512GB SSD', lk: amz + 'RTX+2050+gaming+laptop+16gb' },
      { b: 'Under ₹65,000 (Best Value)', n: 'ASUS TUF Gaming F15 / HP Victus', sp: 'i5-12500H • RTX 3050 (4GB/6GB) • 16GB RAM • 144Hz', lk: amz + 'RTX+3050+gaming+laptop+16gb' },
      { b: 'Under ₹85,000 (Pro 1080p)', n: 'Lenovo LOQ / Acer Nitro V', sp: 'i5-13420H / Ryzen 7 • RTX 4050 (6GB) • 16GB DDR5', lk: amz + 'RTX+4050+gaming+laptop' },
      { b: '₹1,10,000+ (Ultra Flagship)', n: 'ASUS ROG Strix G16 / Predator Helios', sp: 'i7-13650HX • RTX 4060 (8GB) • 16GB DDR5 • 165Hz', lk: amz + 'RTX+4060+gaming+laptop' }
    ];
    box.innerHTML = laptops.map(function(l) {
      return '<div class="gear-card"><div class="gear-head"><div><span class="price-tag">' + l.b + '</span><div style="font-size:15px;font-weight:800;">' + l.n + '</div></div><a class="buy-btn" href="' + l.lk + '" target="_blank">Buy Now ↗</a></div><div style="font-size:12px;color:#cbd5e1;">⚙️ ' + l.sp + '</div></div>';
    }).join('');
  } else if (tab === 'mobiles') {
    var phones = [
      { b: 'Under ₹18,000 (Budget 60FPS)', n: 'iQOO Z9x / Realme Narzo 70 Pro', sp: 'Snapdragon 6 Gen 1 / Dimensity 7050 • 8GB RAM • 120Hz', lk: amz + 'gaming+phone+under+18000+8gb+ram' },
      { b: 'Under ₹28,000 (90FPS Beast)', n: 'POCO X6 Pro / OnePlus Nord CE 4', sp: 'Dimensity 8300 Ultra • 12GB LPDDR5X • UFS 4.0', lk: amz + 'POCO+X6+Pro+5G' },
      { b: 'Under ₹40,000 (Esports King)', n: 'iQOO Neo 9 Pro / OnePlus 12R', sp: 'Snapdragon 8 Gen 2 • Dedicated Gaming Chip • 144Hz', lk: amz + 'iQOO+Neo+9+Pro+5G' },
      { b: '₹60,000+ (Flagship Pro)', n: 'iQOO 13 / ROG Phone / iPhone 16 Pro', sp: 'Snapdragon 8 Elite / A18 Pro • Ray Tracing • Vapor Cooling', lk: amz + 'flagship+gaming+phone+snapdragon+8' }
    ];
    box.innerHTML = phones.map(function(p) {
      return '<div class="gear-card"><div class="gear-head"><div><span class="price-tag">' + p.b + '</span><div style="font-size:15px;font-weight:800;">' + p.n + '</div></div><a class="buy-btn" href="' + p.lk + '" target="_blank">Buy Now ↗</a></div><div style="font-size:12px;color:#cbd5e1;">📱 ' + p.sp + '</div></div>';
    }).join('');
  } else if (tab === 'pcbuild') {
    box.innerHTML = '<div class="gear-card"><div style="font-size:14px;font-weight:800;margin-bottom:8px;">🖥️ Select Your PC Build Budget</div><select id="pcBudgetSel" onchange="renderPcParts()" style="width:100%;padding:11px;border-radius:10px;background:#09090b;color:#fff;border:1px solid #38bdf8;font-weight:700;"><option value="45k">₹45,000 — Budget 1080p Gaming Build</option><option value="75k" selected>₹75,000 — Pro 1080p/1440p RTX Build</option><option value="120k">₹1,20,000 — Ultra 2K/4K Beast Build</option></select></div><div id="pcPartsList"></div>';
    renderPcParts();
  } else if (tab === 'diyguide') {
    box.innerHTML = '<div class="gear-card"><div style="font-size:16px;font-weight:900;color:#38bdf8;margin-bottom:10px;">🔧 Ghar Par Khud Gaming PC Kaise Banaye (7 Easy Steps)</div>' +
      '<div class="guide-step"><strong>Step 1 (CPU Install):</strong> Motherboard ke socket lever ko kholein, processor ke golden triangle ko socket ke corner se match karke bina dabaye rakhein aur lever lock kar dein.</div>' +
      '<div class="guide-step"><strong>Step 2 (RAM & NVMe SSD):</strong> RAM sticks ko A2 aur B2 slots me click ki awaaz aane tak press karein. NVMe SSD ko M.2 slot me tircha lagakar chote screw se kas dein.</div>' +
      '<div class="guide-step"><strong>Step 3 (CPU Cooler):</strong> Processor ke upar chawal ke dane ji
