const SPREADSHEET_ID = "1QQ3pacCHrLiqhtsrheSZ_BopZabrLJ8qGyMZ4btftgs";
const SHEET_TAB_NAME = "Lesson Info (UPDATED)"; 
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// SVG placeholder fallback
const DEFAULT_COVER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' fill='%231c1c1e'/><text x='50%' y='50%' fill='%23ffffff' font-size='24' font-family='sans-serif' text-anchor='middle' dominant-baseline='middle'>🎵</text></svg>";
const DEFAULT_BG_COVER = "JP%20Logo.png";

// Apple Music-style SVG Icons
const PLAY_ICON_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 4.8a1 1 0 0 1 1.52-.85l11 7.2a1 1 0 0 1 0 1.7l-11 7.2A1 1 0 0 1 7.5 19.2V4.8z"/></svg>`;
const PAUSE_ICON_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4" height="15" rx="1.2"/><rect x="14" y="4.5" width="4" height="15" rx="1.2"/></svg>`;
const LOOP_ICON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>`;

// --- PLAYLIST CONFIGURATION ---
const playlistData = [
  {
    file: "Dijon - The Dress.mp3",
    title: "The Dress",
    artist: "Dijon",
    album: "Absolutely"
  },
  {
    file: "Lauv - Never Not.mp3",
    title: "Never Not",
    artist: "Lauv",
    album: "I met you when I was 18."
  },
  {
    file: "MAX, HUH YUNJIN - STUPID IN LOVE (feat. HUH YUNJIN of LE SSERAFIM).mp3",
    title: "STUPID IN LOVE",
    artist: "MAX, HUH YUNJIN",
    album: "LOVE IN STEREO"
  },
  {
    file: "MAX, keshi - IT'S YOU (feat. keshi).mp3",
    title: "IT'S YOU (feat. keshi)",
    artist: "MAX, keshi",
    album: "LOVE IN STEREO",
    searchQuery: "MAX keshi IT'S YOU"
  },
  {
    file: "Mk.gee - I Want.mp3",
    title: "I Want",
    artist: "Mk.gee",
    album: "Two Star & The Dream Police"
  },
  {
    file: "RIIZE - Love 119.mp3",
    title: "Love 119",
    artist: "RIIZE",
    album: "Love 119 - Single"
  },
  {
    file: "starfall - intentions.mp3",
    title: "intentions",
    artist: "starfall",
    album: "alone tonight - EP"
  },
  {
    file: "XG - LEFT RIGHT.mp3",
    title: "LEFT RIGHT",
    artist: "XG",
    album: "SHOOTING STAR"
  },
  {
    file: "Yel - About Last Night...mp3",
    title: "About Last Night...",
    artist: "Yel",
    album: "About Last Night..."
  },
  {
    file: "Yel - GHOST.mp3",
    title: "GHOST",
    artist: "Yel",
    album: "PRAISE"
  },
  {
    file: "DIMO REX - SAY MY NAME.mp3",
    title: "SAY MY NAME",
    artist: "DIMO REX",
    album: "ANTIDOTE"
  },
  {
    file: "Ellie Goulding, Diplo, Red Velvet - Close To Me - Red Velvet Remix.mp3",
    title: "Close To Me (Red Velvet Remix)",
    artist: "Ellie Goulding, Diplo, Red Velvet",
    album: "Close To Me"
  },
  {
    file: "ADÉLA - Ain't In LA.mp3",
    title: "Ain't In LA",
    artist: "ADÉLA",
    album: "PRIMA"
  },
  {
    file: "ADÉLA - Nicole Kidman.mp3",
    title: "Nicole Kidman",
    artist: "ADÉLA",
    album: "PRIMA"
  },
  {
    file: "RAPROJECT SIX - Eyes Can't Lie.mp3",
    title: "Eyes Can't Lie",
    artist: "RAPROJECT SIX",
    album: "Eyes Can't Lie"
  },
  {
    file: "RAPROJECT SIX, MADAM SAUCE - Baby 123.mp3",
    title: "Baby 123",
    artist: "RAPROJECT SIX, MADAM SAUCE",
    album: "Baby 123"
  },
  {
    file: "DENY - Alam Ko Na.mp3",
    title: "Alam Ko Na",
    artist: "DENȲ, Just Hush, Third Flo'",
    album: "LOVES7AGE"
  },
  {
    file: "Mariah Deborah - Na Para Bang.mp3",
    title: "Na Para Bang",
    artist: "Mariah Deborah",
    album: "Na Para Bang"
  },
  {
    file: "aespa - KISS N TELL.mp3",
    title: "KISS N TELL",
    artist: "aespa",
    album: "Kiss n Tell"
  },
  {
    file: "BROCKHAMPTON, Dua Lipa - SUGAR (Remix) [feat. Dua Lipa].mp3",
    title: "SUGAR (Remix)",
    artist: "BROCKHAMPTON, Dua Lipa",
    album: "SUGAR (Remix) [feat. Dua Lipa] - Single"
  },
  {
    file: "Ciaran - Houston.mp3",
    title: "Houston",
    artist: "Ciarán",
    album: "Róisín",
    coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/89/2c/fd/892cfd2c-9b98-ef1c-8ce6-5f828eede81d/5054429212549.png/316x316bb.webp"
  },
  {
    file: "Hev Abi, NJ, MANILA GREY - FADED OFF.mp3",
    title: "FADED OFF",
    artist: "Hev Abi, NJ, MANILA GREY",
    album: "MADUMING TIMOG",
    coverUrl: "https://i.scdn.co/image/ab67616d0000b273199b7709a9e970765e911943"
  },
  {
    file: "JHIN - Heavenmade.mp3",
    title: "Heavenmade",
    artist: "JHIN",
    album: "Heavenmade - Single"
  },
  {
    file: "keshi - WANTCHU.mp3",
    title: "WANTCHU",
    artist: "keshi",
    album: "WANTCHU - Single"
  },
  {
    file: "LNGSHOT - Beep Beep.mp3",
    title: "Beep Beep",
    artist: "LNGSHOT",
    album: "S.W.I.S.H. - EP"
  },
  {
    file: "LNGSHOT - Never Let Go.mp3",
    title: "Never Let Go",
    artist: "LNGSHOT",
    album: "SHOT CALLERS - EP"
  },
  {
    file: "Taylor Swift - right where you left me - bonus track.mp3",
    title: "right where you left me",
    artist: "Taylor Swift",
    album: "evermore (deluxe version)"
  },
  {
    file: "Yel - ALMOND JOY.mp3",
    title: "ALMOND JOY",
    artist: "Yel",
    album: "PRAISE"
  }
];

let trackMetadataCache = [];
let currentTrackIndex = 0;
let isShuffleEnabled = false;
// loopMode values: 'off' | 'all' | 'one'
let loopMode = 'off';

window.onload = function() {
  const today = new Date();
  const future = new Date();
  future.setDate(today.getDate() + 14);
  
  const noteElem = document.getElementById('date-range-note');
  if (noteElem) {
    noteElem.innerHTML = `Displaying lessons from <b>${today.getDate()} ${months[today.getMonth()]}</b> to <b>${future.getDate()} ${months[future.getMonth()]}</b>`;
  }
  
  setPlayButtonState(false);
  updateLoopButtonUI();
  updateShuffleButtonUI();
  initAudioPlaylist();
};

// --- AUDIO PLAYER SYSTEM ---

function setPlayButtonState(isPlaying) {
  const playBtn = document.getElementById('audio-play-btn');
  if (!playBtn) return;
  playBtn.innerHTML = isPlaying ? PAUSE_ICON_SVG : PLAY_ICON_SVG;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function updateProgressUI() {
  const player = document.getElementById('main-audio-player');
  const fill = document.getElementById('progress-bar-fill');
  const thumb = document.getElementById('progress-bar-thumb');
  const currentTimeElem = document.getElementById('current-time');
  const durationTimeElem = document.getElementById('duration-time');

  if (!player) return;

  const current = player.currentTime || 0;
  const duration = Number.isFinite(player.duration) && player.duration > 0 ? player.duration : 0;
  const percent = duration > 0 ? Math.min(100, Math.max(0, (current / duration) * 100)) : 0;

  if (fill) fill.style.width = `${percent}%`;
  if (thumb) thumb.style.left = `${percent}%`;
  if (currentTimeElem) currentTimeElem.innerText = formatTime(current);
  if (durationTimeElem) durationTimeElem.innerText = formatTime(duration);
}

function seekAudio(event) {
  const player = document.getElementById('main-audio-player');
  const container = document.getElementById('progress-bar-container');
  if (!player || !container) return;

  const duration = player.duration;
  if (!Number.isFinite(duration) || duration <= 0) return;

  const rect = container.getBoundingClientRect();
  const clickX = Math.min(Math.max(0, event.clientX - rect.left), rect.width);
  const ratio = clickX / rect.width;

  player.currentTime = ratio * duration;
  updateProgressUI();
}

function applyDefaultPlayerPalette() {
  const card = document.getElementById('audio-player-card');
  if (!card) return;
  card.style.setProperty('--player-primary', '#1c2a44');
  card.style.setProperty('--player-secondary', '#12151c');
  card.style.setProperty('--player-accent', '#fa5c7c');
}

function applyCoverTheme(imgElem, coverUrl) {
  const card = document.getElementById('audio-player-card');
  const bgLayer = document.getElementById('player-bg-layer');
  if (!card) return;

  const safeBgUrl = coverUrl && !coverUrl.startsWith('data:image/svg+xml')
    ? coverUrl
    : DEFAULT_BG_COVER;

  if (bgLayer) {
    bgLayer.style.setProperty('--player-bg-image', `url("${safeBgUrl}")`);
  }

  if (!imgElem || !coverUrl || coverUrl.startsWith('data:image/svg+xml')) {
    applyDefaultPlayerPalette();
    return;
  }

  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const size = 24;
    canvas.width = size;
    canvas.height = size;

    ctx.drawImage(imgElem, 0, 0, size, size);
    const data = ctx.getImageData(0, 0, size, size).data;

    let rSum = 0;
    let gSum = 0;
    let bSum = 0;
    let count = 0;

    let vibR = 98;
    let vibG = 114;
    let vibB = 255;
    let bestSat = -1;

    for (let i = 0; i < data.length; i += 4) {
      const a = data[i + 3];
      if (a < 128) continue;

      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      rSum += r;
      gSum += g;
      bSum += b;
      count++;

      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
      const lum = (maxC + minC) / 2;

      if (sat > bestSat && lum > 45 && lum < 235) {
        bestSat = sat;
        vibR = r;
        vibG = g;
        vibB = b;
      }
    }

    if (count === 0) {
      applyDefaultPlayerPalette();
      return;
    }

    const avgR = Math.round(rSum / count);
    const avgG = Math.round(gSum / count);
    const avgB = Math.round(bSum / count);

    const primaryR = Math.min(255, Math.round(avgR * 0.55 + vibR * 0.25));
    const primaryG = Math.min(255, Math.round(avgG * 0.55 + vibG * 0.25));
    const primaryB = Math.min(255, Math.round(avgB * 0.55 + vibB * 0.25));

    const secR = Math.max(10, Math.round(avgR * 0.16));
    const secG = Math.max(11, Math.round(avgG * 0.16));
    const secB = Math.max(16, Math.round(avgB * 0.18));

    const accentBoost = 1.25;
    const accR = Math.min(255, Math.max(110, Math.round(vibR * accentBoost)));
    const accG = Math.min(255, Math.max(110, Math.round(vibG * accentBoost)));
    const accB = Math.min(255, Math.max(110, Math.round(vibB * accentBoost)));

    card.style.setProperty('--player-primary', `rgb(${primaryR}, ${primaryG}, ${primaryB})`);
    card.style.setProperty('--player-secondary', `rgb(${secR}, ${secG}, ${secB})`);
    card.style.setProperty('--player-accent', `rgb(${accR}, ${accG}, ${accB})`);
  } catch (err) {
    applyDefaultPlayerPalette();
  }
}

function updateShuffleButtonUI() {
  const btn = document.getElementById('audio-shuffle-btn');
  if (!btn) return;
  btn.classList.toggle('active', isShuffleEnabled);
  btn.setAttribute('aria-pressed', String(isShuffleEnabled));
  btn.title = isShuffleEnabled ? 'Shuffle: On' : 'Shuffle: Off';
}

function toggleShuffle() {
  isShuffleEnabled = !isShuffleEnabled;
  updateShuffleButtonUI();
}

function updateLoopButtonUI() {
  const btn = document.getElementById('audio-loop-btn');
  if (!btn) return;

  btn.classList.toggle('active', loopMode !== 'off');
  btn.innerHTML = loopMode === 'one'
    ? `${LOOP_ICON_SVG}<span class="loop-one-badge">1</span>`
    : LOOP_ICON_SVG;

  if (loopMode === 'off') {
    btn.title = 'Loop Mode: Off';
  } else if (loopMode === 'all') {
    btn.title = 'Loop Mode: Repeat All';
  } else {
    btn.title = 'Loop Mode: Repeat One';
  }
}

function cycleLoopMode() {
  if (loopMode === 'off') {
    loopMode = 'all';
  } else if (loopMode === 'all') {
    loopMode = 'one';
  } else {
    loopMode = 'off';
  }
  updateLoopButtonUI();
}

function getNextTrackIndex(fromIndex) {
  const total = playlistData.length;
  if (total === 0) return -1;

  if (isShuffleEnabled) {
    if (total === 1) return 0;
    let candidate = Math.floor(Math.random() * total);
    if (candidate === fromIndex) {
      candidate = (candidate + 1) % total;
    }
    return candidate;
  }

  const next = fromIndex + 1;
  if (next < total) {
    return next;
  }

  return loopMode === 'all' ? 0 : -1;
}

function getPrevTrackIndex(fromIndex) {
  const total = playlistData.length;
  if (total === 0) return -1;

  if (isShuffleEnabled) {
    if (total === 1) return 0;
    let candidate = Math.floor(Math.random() * total);
    if (candidate === fromIndex) {
      candidate = (candidate - 1 + total) % total;
    }
    return candidate;
  }

  const prev = fromIndex - 1;
  if (prev >= 0) {
    return prev;
  }

  return loopMode === 'all' ? total - 1 : 0;
}

function playNextTrack() {
  const player = document.getElementById('main-audio-player');
  const nextIdx = getNextTrackIndex(currentTrackIndex);

  if (nextIdx !== -1) {
    loadTrackIntoUI(nextIdx, true);
  } else {
    if (player) {
      player.pause();
      player.currentTime = 0;
      updateProgressUI();
    }
    setPlayButtonState(false);
  }
}

function playPrevTrack() {
  const player = document.getElementById('main-audio-player');
  if (player && player.currentTime > 3) {
    player.currentTime = 0;
    updateProgressUI();
    return;
  }

  const prevIdx = getPrevTrackIndex(currentTrackIndex);
  if (prevIdx !== -1) {
    const shouldAutoPlay = player ? !player.paused : false;
    loadTrackIntoUI(prevIdx, shouldAutoPlay);
  }
}

function initAudioPlaylist() {
  const selectElem = document.getElementById('audio-track-select');
  if (!selectElem) return;

  selectElem.innerHTML = "";
  trackMetadataCache = [];

  playlistData.forEach((track, index) => {
    const safeUrl = encodeURIComponent(track.file).replace(/%2F/g, '/');

    const trackInfo = {
      index: index,
      url: safeUrl,
      title: track.title,
      artist: track.artist,
      album: track.album,
      coverUrl: track.coverUrl || DEFAULT_COVER,
      searchQuery: track.searchQuery || `${track.artist} ${track.title}`
    };

    trackMetadataCache[index] = trackInfo;

    const opt = document.createElement('option');
    opt.value = index;
    opt.text = `${trackInfo.title} — ${trackInfo.artist}`;
    selectElem.appendChild(opt);
  });

  if (trackMetadataCache.length > 0) {
    loadTrackIntoUI(0, false);
  }

  playlistData.forEach((track, index) => {
    if (!track.coverUrl) {
      fetchMetadataFromAPI(index);
    }
  });
}

function fetchMetadataFromAPI(index) {
  const info = trackMetadataCache[index];
  if (!info) return;

  const term = encodeURIComponent(info.searchQuery);
  const queryUrl = `https://itunes.apple.com/search?term=${term}&entity=song&limit=1`;

  fetch(queryUrl)
    .then(res => res.json())
    .then(data => {
      if (data && data.results && data.results.length > 0) {
        const result = data.results[0];
        if (result.artworkUrl100 && !playlistData[index].coverUrl) {
          info.coverUrl = result.artworkUrl100.replace('100x100bb', '600x600bb');
        }
        if (result.collectionName && info.album === info.title) {
          info.album = result.collectionName;
        }
      }
      if (info.title === "Alam Ko Na") {
        info.album = "LOVES7AGE";
      }
      updateTrackUIIfActive(index);
    })
    .catch(err => {
      console.warn("iTunes API Fetch failed for index", index, err);
      if (info.title === "Alam Ko Na") {
        info.album = "LOVES7AGE";
      }
      updateTrackUIIfActive(index);
    });
}

function setCoverImageWithPalette(imgElem, coverUrl) {
  if (!imgElem) return;
  const targetUrl = coverUrl || DEFAULT_COVER;

  imgElem.onload = function() {
    applyCoverTheme(imgElem, targetUrl);
  };

  imgElem.onerror = function() {
    this.onerror = null;
    this.src = DEFAULT_COVER;
    applyDefaultPlayerPalette();
  };

  if (imgElem.src === targetUrl && imgElem.complete) {
    applyCoverTheme(imgElem, targetUrl);
  } else {
    imgElem.src = targetUrl;
  }
}

function updateTrackUIIfActive(index) {
  if (currentTrackIndex === index) {
    const info = trackMetadataCache[index];
    if (!info) return;

    document.getElementById('track-title').innerText = info.title;
    document.getElementById('track-artist').innerText = info.artist;
    document.getElementById('track-album').innerText = info.album;

    const imgElem = document.getElementById('album-art');
    setCoverImageWithPalette(imgElem, info.coverUrl);
  }
}

function loadTrackIntoUI(index, autoPlay = false) {
  const player = document.getElementById('main-audio-player');
  const selectElem = document.getElementById('audio-track-select');
  const info = trackMetadataCache[index];

  if (!info) return;

  currentTrackIndex = index;

  document.getElementById('track-title').innerText = info.title;
  document.getElementById('track-artist').innerText = info.artist;
  document.getElementById('track-album').innerText = info.album;

  const imgElem = document.getElementById('album-art');
  setCoverImageWithPalette(imgElem, info.coverUrl);

  if (selectElem) {
    selectElem.value = index;
  }

  if (player) {
    player.src = info.url;
    player.currentTime = 0;
    updateProgressUI();

    if (autoPlay) {
      player.play().then(() => {
        setPlayButtonState(true);
      }).catch(e => {
        console.warn("Autoplay blocked:", e);
        setPlayButtonState(false);
      });
    } else {
      setPlayButtonState(false);
    }
  }
}

function toggleAudioPlay() {
  const player = document.getElementById('main-audio-player');
  const selectElem = document.getElementById('audio-track-select');

  if (!player) return;

  if (!player.src || player.src === "" || player.src.endsWith('/')) {
    const startIdx = selectElem ? parseInt(selectElem.value, 10) || 0 : 0;
    loadTrackIntoUI(startIdx, true);
    return;
  }

  if (player.paused) {
    player.play().then(() => {
      setPlayButtonState(true);
    }).catch(e => {
      console.warn("Playback error:", e);
    });
  } else {
    player.pause();
    setPlayButtonState(false);
  }
}

function onTrackSelectChange(selectElem) {
  const selectedIndex = parseInt(selectElem.value, 10);
  loadTrackIntoUI(selectedIndex, true);
}

function setAudioVolume(val) {
  const player = document.getElementById('main-audio-player');
  if (player) player.volume = val;
}

document.addEventListener('DOMContentLoaded', () => {
  const player = document.getElementById('main-audio-player');

  if (player) {
    player.addEventListener('loadedmetadata', updateProgressUI);
    player.addEventListener('timeupdate', updateProgressUI);

    player.addEventListener('play', () => {
      setPlayButtonState(true);
    });

    player.addEventListener('pause', () => {
      setPlayButtonState(false);
    });

    player.addEventListener('ended', () => {
      if (loopMode === 'one') {
        player.currentTime = 0;
        player.play().catch(e => console.warn("Loop replay error:", e));
        return;
      }

      const nextIndex = getNextTrackIndex(currentTrackIndex);
      if (nextIndex !== -1) {
        loadTrackIntoUI(nextIndex, true);
      } else {
        player.currentTime = 0;
        updateProgressUI();
        setPlayButtonState(false);
      }
    });
  }
});

// --- GOOGLE SHEETS & LESSON TRACKER FUNCTIONS ---

function confirmMaterial(url, materialName, timeStr, studentName, area) {
  if (!url || url === '#' || url.trim() === '') return;

  Swal.fire({
    title: 'Material Check',
    html: `
      <p style="font-size: 13px; margin-bottom: 8px; color: #1c1c1e; font-weight: 600;">
        You are going to use <b>"${materialName}"</b><br>
        for your <b>${timeStr}</b> lesson with <b>${studentName}</b> (${area}).
      </p>
      <div style="
        background: #f2f2f7; 
        padding: 8px; 
        border-radius: 8px; 
        word-break: break-all; 
        font-family: monospace; 
        font-size: 11px; 
        color: #0056b3; 
        border: 1px solid #c7c7cc;
        text-align: left;
        font-weight: 700;
        margin-top: 10px;
      ">
        ${url}
      </div>
    `,
    icon: 'info',
    showCancelButton: true,
    confirmButtonColor: '#fbbc04',
    confirmButtonText: '<span style="color:#000; font-weight:700;">OK, Open it</span>',
    cancelButtonText: 'Cancel'
  }).then((result) => { 
    if (result.isConfirmed) window.open(url, '_blank'); 
  });
}

function confirmMeeting(url, timeStr, studentName, area) {
  if (!url || url === '#' || url.trim() === '') return;

  Swal.fire({
    title: 'Meeting Link Check',
    html: `
      <p style="font-size: 13px; margin-bottom: 8px; color: #1c1c1e; font-weight: 600;">
        Please double check the destination URL before entering your <b>${timeStr}</b> lesson with <b>${studentName}</b> (${area}):
      </p>
      <div style="
        background: #f2f2f7; 
        padding: 10px; 
        border-radius: 8px; 
        word-break: break-all; 
        font-family: monospace; 
        font-size: 11px; 
        color: #0056b3; 
        border: 1px solid #c7c7cc;
        text-align: left;
        font-weight: 700;
        margin-top: 10px;
      ">
        ${url}
      </div>
    `,
    icon: 'info',
    showCancelButton: true,
    confirmButtonColor: '#34c759',
    cancelButtonColor: '#8e8e93',
    confirmButtonText: 'Join Meeting',
    cancelButtonText: 'Cancel'
  }).then((result) => { 
    if (result.isConfirmed) window.open(url, '_blank'); 
  });
}

function confirmGenericLink(url, label) {
  if (!url || url === '#' || url.trim() === '') return;

  Swal.fire({
    title: 'Link Check',
    html: `
      <p style="font-size: 13px; margin-bottom: 8px; color: #1c1c1e; font-weight: 600;">
        Opening destination for <b>${label}</b>:
      </p>
      <div style="
        background: #f2f2f7; 
        padding: 8px; 
        border-radius: 8px; 
        word-break: break-all; 
        font-family: monospace; 
        font-size: 11px; 
        color: #0056b3; 
        border: 1px solid #c7c7cc;
        text-align: left;
        font-weight: 700;
        margin-top: 10px;
      ">
        ${url}
      </div>
    `,
    icon: 'info',
    showCancelButton: true,
    confirmButtonColor: '#007aff',
    cancelButtonText: 'Cancel',
    confirmButtonText: 'Proceed'
  }).then((result) => { 
    if (result.isConfirmed) window.open(url, '_blank'); 
  });
}

function parseSheetDate(rawDateStr) {
  if (!rawDateStr) return null;
  const match = String(rawDateStr).match(/^(\d{1,2})\/([A-Za-z]+)/);
  if (match) {
    const day = parseInt(match[1]);
    const monthName = match[2];
    const monthIdx = months.findIndex(m => m.toLowerCase().startsWith(monthName.toLowerCase()));
    if (monthIdx !== -1) {
      const currentYear = new Date().getFullYear();
      return new Date(currentYear, monthIdx, day);
    }
  }
  return null;
}

async function fetchCellB1Url() {
  const csvUrl = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?sheet=${encodeURIComponent(SHEET_TAB_NAME)}&tqx=out:csv&range=B1:F1`;
  try {
    const response = await fetch(csvUrl);
    const text = await response.text();
    const match = text.match(/https?:\/\/[^\s"',\)\n]+/i);
    return match ? match[0] : "";
  } catch (e) {
    console.error("Failed to fetch B1 URL:", e);
    return "";
  }
}

async function doSearch() {
  const q = document.getElementById('q').value.trim();
  if (!q) return;

  Swal.fire({ title: 'Searching...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });

  const cloudLink = await fetchCellB1Url();
  const testUrl = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?sheet=${encodeURIComponent(SHEET_TAB_NAME)}&tqx=out:json`;

  try {
    const response = await fetch(testUrl);
    const text = await response.text();
    
    const jsonMatch = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);/);
    
    if (!jsonMatch) {
      Swal.fire({ icon: 'error', title: 'Connection Blocked', text: 'Google Sheets returned an unreadable response.' });
      return;
    }

    const gvizData = JSON.parse(jsonMatch[1]);
    
    if (gvizData.status === "error") {
      Swal.fire({ icon: 'error', title: 'Google Sheet Error', text: gvizData.errors[0].detailed_message });
      return;
    }

    const allRows = gvizData.table.rows;

    if (!allRows || allRows.length === 0) {
      Swal.fire({ icon: 'warning', title: 'Sheet Tab is Empty', text: `No rows were found on tab "${SHEET_TAB_NAME}".` });
      return;
    }

    const search = q.trim().toLowerCase();
    const matchedRows = [];

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const twoWeeksEnd = new Date();
    twoWeeksEnd.setDate(todayStart.getDate() + 14);
    twoWeeksEnd.setHours(23, 59, 59, 999);

    allRows.forEach(r => {
      if (!r.c) return;

      const rowVals = r.c.map(cell => (cell ? (cell.f || cell.v || "") : ""));
      const teacher = String(rowVals[12] || "").trim().toLowerCase();

      if (teacher === search) {
        const lessonDate = parseSheetDate(rowVals[0]);

        if (lessonDate && lessonDate >= todayStart && lessonDate <= twoWeeksEnd) {
          const studentGroup = String(rowVals[9] || "").trim();
          const userId = String(rowVals[10] || "").trim();
          const password = String(rowVals[11] || "").trim();
          
          const isJpBackup = studentGroup.toLowerCase().includes("jp back up");
          
          let finalCloudLink = cloudLink;
          if (isJpBackup || !userId || !password) {
            finalCloudLink = "-";
          }

          matchedRows.push([
            rowVals[0],     // 0: DATE
            rowVals[1],     // 1: ACCESS
            rowVals[2],     // 2: START
            rowVals[3],     // 3: END
            rowVals[4],     // 4: LESSON TYPE
            rowVals[5],     // 5: Area (BoE)
            rowVals[6],     // 6: SCHOOL
            rowVals[7],     // 7: GRADE
            rowVals[8],     // 8: CLASS
            rowVals[9],     // 9: STUDENT'S NAME
            rowVals[10],    // 10: USER ID
            rowVals[11],    // 11: PASSWORD
            rowVals[12],    // 12: TEACHER'S NAME
            finalCloudLink, // 13: TEACHER'S CLOUD LINK
            rowVals[13],    // 14: MATERIAL
            rowVals[14],    // 15: MATERIAL URL
            rowVals[15],    // 16: FEEDBACK LINK
            rowVals[16]     // 17: MEETING LINK
          ]);
        }
      }
    });

    if (matchedRows.length === 0) {
      Swal.fire({ 
        icon: 'info', 
        title: 'No Lessons Found', 
        text: `No lessons found for "${q}" within the next 2 weeks on tab "${SHEET_TAB_NAME}".` 
      });
      document.getElementById('results').innerHTML = "";
      return;
    }

    Swal.close();
    render(matchedRows);

  } catch (err) {
    console.error("Fetch Error:", err);
    Swal.fire({ 
      icon: 'error', 
      title: 'Access Denied / Network Error', 
      text: 'Make sure your Google Sheet access is set to "Anyone with the link can view".' 
    });
  }
}

function render(rows) {
  const now = new Date();
  
  const headers = [
    "STATUS", "DATE", "ACCESS", "START", "END", "LESSON TYPE", 
    "Area (BoE)", "SCHOOL", "GRADE", "CLASS", "STUDENT'S NAME / MEETING GROUP", 
    "USER ID", "PASSWORD", "TEACHER'S NAME", "TEACHER'S CLOUD LINK", 
    "MATERIAL", "MATERIAL URL", "FEEDBACK LINK", "MEETING LINK"
  ];

  let html = '<table><thead><tr>' + headers.map(h => `<th>${h}</th>`).join('') + '</tr></thead><tbody>';

  rows.forEach((r, rowIndex) => {
    const rawDateStr = String(r[0]); 
    let lessonEnd = new Date();

    const lessonDateObj = parseSheetDate(rawDateStr);
    if (lessonDateObj) {
      const endHour = r[3] ? parseInt(String(r[3]).split(':')[0]) : 0;
      const endMin = r[3] ? parseInt(String(r[3]).split(':')[1]) : 0;
      lessonEnd = new Date(lessonDateObj.getFullYear(), lessonDateObj.getMonth(), lessonDateObj.getDate(), endHour, endMin);
    }

    const fullTimeStr = `${r[1]} ${r[2]}~${r[3]}`;
    const isFinished = lessonEnd < now;
    const rowClass = isFinished ? 'class="finished-row"' : '';
    const badge = isFinished ? '<span class="badge badge-finished">FINISHED</span>' : '<span class="badge badge-upcoming">UPCOMING</span>';

    html += `<tr ${rowClass}><td>${badge}</td>`;

    r.forEach((cell, i) => {
      let content = String(cell || "").trim();
      const boldClass = (i >= 0 && i <= 3) ? 'class="bold-col"' : '';

      if (i === 13) { 
        if (content.startsWith('http')) {
          const btnId = `cloud-btn-${rowIndex}`;
          html += `<td><button id="${btnId}" class="btn-link">LINK</button></td>`;
          setTimeout(() => {
            const btn = document.getElementById(btnId);
            if (btn) btn.onclick = () => confirmMeeting(content, fullTimeStr, r[9], r[5]);
          }, 0);
        } else {
          html += `<td>-</td>`;
        }
      } else if (i === 15) { 
        if (isFinished) {
          html += `<td><span class="btn-link btn-disabled">CLOSED</span></td>`;
        } else if (content) {
          const urls = content.match(/https?:\/\/[^\s]+/g);
          if (urls && urls.length > 0) {
            let cellId = `material-cell-${rowIndex}`;
            html += `<td id="${cellId}"></td>`;
            setTimeout(() => {
              const cellTd = document.getElementById(cellId);
              if (cellTd) {
                cellTd.innerHTML = '';
                urls.forEach((u, idx) => {
                  const cleanUrl = u.trim().replace(/['"]/g, '');
                  const btn = document.createElement('button');
                  btn.className = 'btn-link';
                  btn.style.cssText = 'margin: 3px 0; display: block;';
                  btn.innerText = `OPEN ${idx + 1}`;
                  btn.onclick = () => confirmMaterial(cleanUrl, r[14] || 'Material', fullTimeStr, r[9], r[5]);
                  cellTd.appendChild(btn);
                });
              }
            }, 0);
          } else {
            html += `<td>-</td>`;
          }
        } else {
          html += `<td>-</td>`;
        }
      } else if (i === 16) { 
        if (content.startsWith('http')) {
          const btnId = `feedback-btn-${rowIndex}`;
          html += `<td><button id="${btnId}" class="btn-link">OPEN</button></td>`;
          setTimeout(() => {
            const btn = document.getElementById(btnId);
            if (btn) btn.onclick = () => confirmGenericLink(content, 'Feedback Link');
          }, 0);
        } else {
          html += `<td>No Feedback</td>`;
        }
      } else if (i === 17) { 
        if (content.startsWith('http')) {
          const btnId = `urllink-btn-${rowIndex}`;
          html += `<td><button id="${btnId}" class="btn-link">OPEN</button></td>`;
          setTimeout(() => {
            const btn = document.getElementById(btnId);
            if (btn) btn.onclick = () => confirmGenericLink(content, 'Meeting Link');
          }, 0);
        } else {
          html += `<td>-</td>`;
        }
      } else if (content.startsWith('http')) { 
        const btnId = `generic-btn-${rowIndex}-${i}`;
        html += `<td><button id="${btnId}" class="btn-link">LINK</button></td>`;
        setTimeout(() => {
          const btn = document.getElementById(btnId);
          if (btn) btn.onclick = () => confirmMeeting(content, fullTimeStr, r[9], r[5]);
        }, 0);
      } else { 
        html += `<td ${boldClass}>${content || "-"}</td>`; 
      }
    });
    html += '</tr>';
  });
  document.getElementById('results').innerHTML = html + '</tbody></table>';
}
