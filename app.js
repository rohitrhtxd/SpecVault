var K = 'cc04b4cb47c743f39a236fd170de7fbd';
var U = 'https://' + 'api.' + 'rawg.' + 'io/api/games';
var plat = 'pc', cat = 'all', live = [];
var db = [
  {p:'pc',c:'upcoming',u:1,i:'',n:'GTA VI (PC)',g:'Open World',r:16,v:4,rv:5,s:'150+ GB',t:'Estimated RAGE 9 specs. 8GB RAM & GTX cards will struggle.'},
  {p:'pc',c:'upcoming',u:1,i:'',n:'The Witcher 4',g:'RPG • UE5',r:16,v:4,rv:5,s:'130+ GB',t:'Unreal Engine 5; RTX GPU & NVMe SSD required.'},
  {p:'pc',c:'upcoming',u:1,i:'',n:'Death Stranding 2',g:'Action Adventure',r:16,v:4,rv:5,s:'110+ GB',t:'Next-gen Decima engine title; SSD & 16GB RAM required.'},
  {p:'pc',c:'action',u:0,i:'',n:'Black Myth: Wukong',g:'Action RPG',r:16,v:3,rv:4,s:'130 GB',t:'Use FSR/DLSS Frame Gen on GTX 1650/RTX 3050 for smooth FPS.'},
  {p:'pc',c:'openworld',u:0,i:'',n:'Ghost of Tsushima',g:'Open World',r:8,v:3,rv:4,s:'75 GB',t:'Very well optimized; runs 50-60 FPS on Medium with GTX 1650.'},
  {p:'pc',c:'openworld',u:0,i:'',n:'Marvel Spider-Man 2',g:'Open World',r:16,v:3,rv:4,s:'140 GB',t:'NVMe SSD mandatory for fast web-swinging without freezes.'},
  {p:'pc',c:'action',u:0,i:'',n:'God of War Ragnarok',g:'Action Adventure',r:8,v:3,rv:4,s:'175 GB',t:'Runs 45-55 FPS on Low-Medium settings with 4GB VRAM.'},
  {p:'pc',c:'action',u:0,i:'',n:'The Last of Us Part I',g:'Survival Action',r:16,v:4,rv:4,s:'100 GB',t:'Heavy VRAM usage; 8GB RAM will stutter badly.'},
  {p:'pc',c:'openworld',u:0,i:'',n:'Red Dead Redemption 2',g:'Open World',r:8,v:3,rv:4,s:'120 GB',t:'45-55 FPS on Low-Med with GTX 1650 Ti.'},
  {p:'pc',c:'openworld',u:0,i:'',n:'Grand Theft Auto V',g:'Open World',r:8,v:2,rv:3,s:'110 GB',t:'Smooth 60 FPS on Normal-High settings.'},
  {p:'pc',c:'openworld',u:0,i:'',n:'Cyberpunk 2077',g:'Sci-Fi RPG',r:12,v:3,rv:4,s:'70 GB',t:'16GB RAM & SSD advised for stable FPS.'},
  {p:'pc',c:'openworld',u:0,i:'',n:'Hogwarts Legacy',g:'Action RPG',r:16,v:3,rv:4,s:'85 GB',t:'16GB RAM needed to stop stutters in Hogsmeade.'},
  {p:'pc',c:'action',u:0,i:'',n:'Tekken 8',g:'Fighting • UE5',r:8,v:3,rv:4,s:'100 GB',t:'SSD & Medium settings for locked 60 FPS.'},
  {p:'pc',c:'action',u:0,i:'',n:'Call of Duty: Black Ops 6',g:'FPS Shooter',r:8,v:3,rv:4,s:'125 GB',t:'SSD required; keep textures Low on 8GB RAM.'},
  {p:'pc',c:'action',u:0,i:'',n:'Resident Evil 4 Remake',g:'Survival Horror',r:8,v:3,rv:4,s:'67 GB',t:'Great optimization; runs 60 FPS on Balanced settings.'},
  {p:'pc',c:'openworld',u:0,i:'',n:'Elden Ring',g:'Action RPG',r:12,v:3,rv:4,s:'60 GB',t:'12GB+ RAM prevents open-world stutters.'},
  {p:'pc',c:'openworld',u:0,i:'',n:'Forza Horizon 5',g:'Open World Racing',r:8,v:3,rv:4,s:'110 GB',t:'60 FPS on Medium-High settings.'},
  {p:'pc',c:'action',u:0,i:'',n:'Valorant',g:'Tactical FPS',r:4,v:1,rv:2,s:'35 GB',t:'120+ FPS on almost any modern laptop.'},
  {p:'pc',c:'action',u:0,i:'',n:'Counter-Strike 2',g:'Tactical FPS',r:8,v:2,rv:3,s:'40 GB',t:'Runs 90+ FPS on Low-Medium competitive settings.'},
  {p:'pc',c:'openworld',u:0,i:'',n:'Minecraft',g:'Sandbox',r:4,v:1,rv:2,s:'2 GB',t:'Runs smoothly on almost all PCs.'},

  {p:'mobile',c:'upcoming',u:1,i:'',n:'Valorant Mobile',g:'Tactical FPS',r:6,mc:2,s:'4 GB',t:'Mid-range 5G chips should handle 60 FPS smoothly.'},
  {p:'mobile',c:'upcoming',u:1,i:'',n:'GTA San Andreas Definitive',g:'Open World',r:6,mc:2,s:'6 GB',t:'Requires modern Snapdragon/Dimensity processor.'},
  {p:'mobile',c:'action',u:0,i:'',n:'BGMI / PUBG Mobile',g:'Battle Royale',r:4,mc:2,s:'3.5 GB',t:'Smooth + Extreme (60 FPS) works best on 6GB+ RAM.'},
  {p:'mobile',c:'action',u:0,i:'',n:'Free Fire MAX',g:'Battle Royale',r:3,mc:1,s:'1.5 GB',t:'Runs smoothly on almost all budget phones.'},
  {p:'mobile',c:'action',u:0,i:'',n:'COD: Warzone Mobile',g:'Battle Royale',r:6,mc:3,s:'10 GB',t:'Heavy title; needs flagship chip & cooling.'},
  {p:'mobile',c:'action',u:0,i:'',n:'Call of Duty: Mobile',g:'FPS Shooter',r:4,mc:2,s:'4 GB',t:'Well optimized; runs 60 FPS on mid-range phones.'},
  {p:'mobile',c:'openworld',u:0,i:'',n:'Genshin Impact',g:'Open World RPG',r:6,mc:2,s:'25 GB',t:'Medium graphics advised for steady FPS without heating.'},
  {p:'mobile',c:'openworld',u:0,i:'',n:'Wuthering Waves',g:'Action RPG',r:8,mc:3,s:'18 GB',t:'Demanding UE4 mobile game; 8GB RAM recommended.'},
  {p:'mobile',c:'action',u:0,i:'',n:'Solo Leveling: Arise',g:'Action RPG',r:6,mc:2,s:'6 GB',t:'Runs well on 6GB+ RAM with Medium effects.'},
  {p:'mobile',c:'action',u:0,i:'',n:'EA Sports FC Mobile',g:'Sports',r:3,mc:1,s:'1.2 GB',t:'Smooth 60 FPS on almost any modern smartphone.'}
];
function setPlatform(x){plat=x;live=[];document.getElementById('searchInput').value='';document.getElementById('tabPC').className=x=='pc'?'plat-btn active':'plat-btn';document.getElementById('tabMob').className=x=='mobile'?'plat-btn active':'plat-btn';document.getElementById('pcSpecsRow').style.display=x=='pc'?'grid':'none';document.getElementById('mobSpecsRow').style.display=x=='mobile'?'grid':'none';renderAlbum(db);}
function setCategory(x,b){cat=x;live=[];document.querySelectorAll('.pill-btn').forEach(function(e){e.classList.remove('active');});b.classList.add('active');renderAlbum(db);}
function saveAndRefresh(){renderAlbum(live.length?live:db);}
function handleSearch(e){if(e.key==='Enter')searchGlobalGames();else{if(!document.getElementById('searchInput').value.trim())live=[];renderAlbum(db);}}
function searchGlobalGames(){var q=document.getElementById('searchInput').value.trim();if(!q)return;document.getElementById('albumGrid').innerHTML='<div style="grid-column:1/-1;text-align:center;padding:30px;color:#38bdf8;">⏳ Fetching HD posters & specs for "'+q+'"...</div>';var pf=plat=='pc'?'4':'3,21';fetch(U+'?key='+K+'&search='+encodeURIComponent(q)+'&platforms='+pf+'&page_size=16').then(function(r){return r.json();}).then(function(d){live=d.results.map(function(x){var y=x.released?parseInt(x.released.split('-')[0]):2026;var h=y>=2022;return{p:plat,c:'all',u:!x.released||y>=2026,i:x.background_image||'',n:x.name,g:x.genres&&x.genres[0]?x.genres[0].name:'Game',r:h?8:4,v:h?3:2,rv:h?4:3,mc:h?2:1,s:h?'70-110 GB':'20-45 GB',t:'Release: '+(x.released||'TBA')+' • Rating: '+(x.rating||'N/A')+'/5'};});renderAlbum(live);}).catch(function(){renderAlbum(db);});}
function evalG(g){if(g.p=='pc'){var r=+document.getElementById('pcRam').value,v=+document.getElementById('pcGpu').value,st=document.getElementById('pcStorage').value;if(r<g.r||v<g.v)return{cl:'dot-red',bx:'res-red',lb:'❌ Low Specs',ti:"Won't Run Smoothly",ds:'Needs '+g.r+'GB RAM & stronger GPU.'};if(v<g.rv||st=='hdd')return{cl:'dot-yellow',bx:'res-yellow',lb:'⚠️ Playable',ti:'Playable (Low/Med)',ds:st=='hdd'?'HDD causes slow loading.':'Use Low-Medium graphics.'};return{cl:'dot-green',bx:'res-green',lb:'✅ Smooth',ti:'Optimal (60+ FPS)',ds:'Your PC/Laptop easily handles this!'};}else{var mr=+document.getElementById('mobRam').value,mc=+document.getElementById('mobCpu').value;if(mr<g.r||mc<g.mc)return{cl:'dot-red',bx:'res-red',lb:'❌ Laggy',ti:'Not Recommended',ds:'Needs '+g.r+'GB RAM & faster chip.'};return{cl:'dot-green',bx:'res-green',lb:'✅ Ready',ti:'Supported & Smooth',ds:'Runs comfortably on your phone!'};}}
function renderAlbum(list){var q=document.getElementById('searchInput').value.toLowerCase().trim(),grid=document.getElementById('albumGrid');grid.innerHTML='';var f=list.filter(function(g){return live.length>0||(g.p==plat&&(cat=='all'||g.c==cat)&&(g.n.toLowerCase().indexOf(q)!=-1||g.g.toLowerCase().indexOf(q)!=-1));});if(!f.length){grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:30px;color:#38bdf8;">Click Search button to find "'+q+'" in 900,000+ games!</div>';return;}f.forEach(function(g){var res=evalG(g),up=g.u?'<span class="upcoming-pill">🔮 Upcoming</span>':'<span></span>',im=g.i?'<img src="'+g.i+'" alt="">':'<div style="width:100%;height:100%;background:linear-gradient(135deg,#312e81,#09090b);"></div>',d=document.createElement('div');d.className='game-card';d.onclick=function(){var b=document.getElementById('modalBanner');if(g.i){b.src=g.i;b.style.display='block';}else b.style.display='none';document.getElementById('modalTitle').innerText=g.n;document.getElementById('modalSubtitle').innerText=g.u?'🔮 Pre-Launch Estimate':'Size: '+g.s;document.getElementById('modalBody').innerHTML='<div class="result-box '+res.bx+'"><b>'+res.ti+'</b><br>'+res.ds+'<hr style="border-color:rgba(255,255,255,0.1)">💡 '+g.t+'</div>';document.getElementById('specModal').style.display='flex';};d.innerHTML=im+'<div class="card-overlay"><div class="card-top">'+up+'<span class="status-badge '+res.cl+'">'+res.lb+'</span></div><div><div class="game-title">'+g.n+'</div><div class="game-meta">'+g.g+' • '+g.s+'</div></div></div>';grid.appendChild(d);});}
function closeModal(e){if(e.target.id=='specModal')forceCloseModal();}
function forceCloseModal(){document.getElementById('specModal').style.display='none';}
renderAlbum(db);
db.forEach(function(g){fetch(U+'?key='+K+'&search='+encodeURIComponent(g.n)+'&page_size=1').then(function(r){return r.json();}).then(function(d){if(d.results&&d.results[0]&&d.results[0].background_image){g.i=d.results[0].background_image;if(!live.length)renderAlbum(db);}}).catch(function(){});});
