// PMQ - client-side demo that generates 1000 mock movies and supports search/genre/pagination
(function(){
  // More varied genre list and samples
  const GENRES = ['Hành động','Hài','Kinh dị','Tình cảm','Phiêu lưu','Viễn tưởng','Hoạt hình','Tài liệu','Âm nhạc','Chính kịch','Chiến tranh','Thần thoại','Tội phạm','Gia đình'];
  const SAMPLE_VIDEOS = [
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4'
  ];

  const ADJS = ['Lồng tiếng','Kỳ bí','Bí ẩn','Huyền thoại','Tuyệt vời','Rực rỡ','Im lặng','Hoành tráng','Nguy hiểm','Lãng mạn','Siêu nhiên','Hoàn hảo'];
  const NOUNS = ['Hành trình','Cuộc gặp','Bóng tối','Vùng đất','Ký ức','Người hùng','Bí mật','Cuộc chiến','Ngôi làng','Cuộc đời','Giấc mơ','Hạnh phúc'];

  const pageSize = 24;
  let movies = [];
  let filtered = [];
  let page = 1;

  // simple RNG to vary results (not cryptographic)
  function randInt(max){ return Math.floor(Math.random()*max); }

  // create N mock entries with more variety to avoid visible duplication
  function generateMovies(n=1000){
    const arr = [];
    for(let i=1;i<=n;i++){
      // build a semi-unique title using adjective + noun + index
      const adj = ADJS[randInt(ADJS.length)];
      const noun = NOUNS[randInt(NOUNS.length)];
      const num = String(i).padStart(4,'0');
      const title = `${adj} ${noun} — PMQ ${num}`;

      // pick a random genre instead of cycling
      const genre = GENRES[randInt(GENRES.length)];
      const year = 1980 + (i % 45) + randInt(3); // add small variance
      const duration = `${60 + (i % 61) + randInt(30)} min`;

  // generate a poster using Unsplash keyword search for more realistic images
  // fallback to placeholder if Unsplash is blocked or rate-limited
  const posterQuery = encodeURIComponent(`${genre},movie`);
  const poster = `https://source.unsplash.com/400x225/?${posterQuery}&sig=${i}`;

      // pick a sample video at random, but rotate so not all sequential
      const src = SAMPLE_VIDEOS[(i + randInt(SAMPLE_VIDEOS.length)) % SAMPLE_VIDEOS.length];

      arr.push({id:i,title,genre,year,duration,poster,src});
    }
    return arr;
  }

  function $(sel){return document.querySelector(sel)}
  function $all(sel){return Array.from(document.querySelectorAll(sel))}

  function renderPage(){
    const catalog = $('#catalog');
    catalog.innerHTML = '';
    const start = (page-1)*pageSize;
    const pageItems = filtered.slice(start,start+pageSize);
    pageItems.forEach(m => {
      const el = document.createElement('article');
      el.className = 'card';
      el.tabIndex = 0;
  // include an onerror fallback to a simple placeholder image
  const fallback = 'https://via.placeholder.com/400x225.png?text=PMQ';
  el.innerHTML = `\n        <img class="poster" loading="lazy" src="${m.poster}" alt="Poster ${escapeHtml(m.title)}" onerror="this.onerror=null;this.src='${fallback}';">\n        <div class="info">\n          <h3 class="title">${escapeHtml(m.title)}</h3>\n          <div class="meta">${escapeHtml(m.genre)} • ${m.year} • ${escapeHtml(m.duration)}</div>\n        </div>`;
      el.addEventListener('click', ()=> openPlayer(m));
      el.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') openPlayer(m) });
      catalog.appendChild(el);
    });
    updatePager();
  }

  function updatePager(){
    const total = filtered.length;
    const totalPages = Math.max(1,Math.ceil(total/pageSize));
    $('#pageInfo').textContent = `${page} / ${totalPages} — ${total} phim`;
    $('#prevPage').disabled = page <=1;
    $('#nextPage').disabled = page >= totalPages;
  }

  function openPlayer(m){
    $('#playerTitle').textContent = m.title;
    $('#playerMeta').textContent = `${m.genre} • ${m.year} • ${m.duration}`;
    $('#playerSource').src = m.src;
    const video = $('#playerVideo');
    video.load();
    document.getElementById('playerModal').setAttribute('aria-hidden','false');
    setTimeout(()=>{ try{ video.play(); }catch(e){} },200);
  }

  function closePlayer(){
    const modal = document.getElementById('playerModal');
    const video = document.getElementById('playerVideo');
    video.pause();
    document.getElementById('playerSource').src = '';
    modal.setAttribute('aria-hidden','true');
  }

  function escapeHtml(str){
    return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }

  function applyFilters(){
    const q = $('#search').value.trim().toLowerCase();
    const genre = $('#genreFilter').value;
    filtered = movies.filter(m => {
      if(genre !== 'all' && m.genre !== genre) return false;
      if(q && !m.title.toLowerCase().includes(q)) return false;
      return true;
    });
    page = 1;
    sortFiltered();
    renderPage();
  }

  function sortFiltered(){
    const s = $('#sortBy').value;
    if(s === 'title') filtered.sort((a,b)=> a.title.localeCompare(b.title));
    else if(s === 'newest') filtered.sort((a,b)=> b.year - a.year);
    else filtered.sort((a,b)=> a.id - b.id);
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    movies = generateMovies(1000);
    // populate genre filter
    const gf = $('#genreFilter');
    // ensure genres used in data are present (some may not appear due to randomness)
    const usedGenres = Array.from(new Set(movies.map(m=>m.genre)));
    // put "all" first
    usedGenres.sort();
    usedGenres.forEach(g=>{
      const opt = document.createElement('option'); opt.value = g; opt.textContent = g; gf.appendChild(opt);
    });
    filtered = movies.slice();
    renderPage();

    // wire controls
    $('#search').addEventListener('input', debounce(applyFilters,250));
    $('#genreFilter').addEventListener('change', applyFilters);
    $('#sortBy').addEventListener('change', ()=>{ sortFiltered(); renderPage(); });
    $('#prevPage').addEventListener('click', ()=>{ if(page>1){ page--; renderPage(); } });
    $('#nextPage').addEventListener('click', ()=>{ const totalPages = Math.max(1,Math.ceil(filtered.length/pageSize)); if(page<totalPages){ page++; renderPage(); } });

    // modal close
    $('#closePlayer').addEventListener('click', closePlayer);
    document.getElementById('playerModal').addEventListener('click', (ev)=>{ if(ev.target === document.getElementById('playerModal')) closePlayer(); });
    document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closePlayer(); });
  });

  function debounce(fn,wait){ let t; return function(...args){ clearTimeout(t); t = setTimeout(()=>fn.apply(this,args), wait); } }
})();