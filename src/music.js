// Background music: try autoplay, then retry after a visitor interaction if blocked.
function youtubeTrack(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, '');
    const id = host === 'youtu.be' ? url.pathname.split('/')[1]
      : ['youtube.com', 'm.youtube.com'].includes(host)
        ? url.searchParams.get('v') || url.pathname.match(/^\/(?:shorts|embed)\/([\w-]+)/)?.[1]
        : null;
    if (!id || !/^[\w-]{11}$/.test(id)) return null;
    const offset = url.searchParams.get('t') || url.searchParams.get('start') || '0';
    const parts = offset.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
    const start = /^\d+$/.test(offset) ? Number(offset)
      : parts ? Number(parts[1] || 0) * 3600 + Number(parts[2] || 0) * 60 + Number(parts[3] || 0) : 0;
    return { id, start };
  } catch { return null; }
}

export function setupMusic(value, audioUrl = '', audioStart = 0) {
  if (audioUrl) return setupAudio(audioUrl, audioStart);
  const button = document.querySelector('#music-toggle');
  const container = document.querySelector('#music-player');
  const track = youtubeTrack(value);
  if (!track) { button.hidden = true; return () => {}; }

  let player;
  let ready = false;
  let playing = false;
  let muted = false;
  let disposed = false;
  function updateButton() {
    const audible = playing && !muted;
    button.classList.toggle('playing', audible);
    button.setAttribute('aria-pressed', String(audible));
    button.setAttribute('aria-label', audible ? 'Tắt tiếng nhạc' : 'Bật tiếng nhạc');
  }
  function tryPlay() {
    if (!ready || muted || disposed) return;
    player.unMute();
    player.playVideo();
  }
  function retryAfterInteraction(event) {
    if (button.contains(event.target) || playing || muted) return;
    if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return;
    tryPlay();
  }
  function toggleMute() {
    // If autoplay was blocked, this explicit click starts playback with sound.
    muted = !ready || !playing ? false : !muted;
    if (ready) {
      if (muted) player.mute();
      else { player.unMute(); player.playVideo(); }
    }
    updateButton();
  }
  button.addEventListener('click', toggleMute);
  document.addEventListener('click', retryAfterInteraction);
  document.addEventListener('keydown', retryAfterInteraction);
  updateButton();

  function createPlayer() {
    if (disposed) return;
    const mount = document.createElement('div');
    container.append(mount);
    player = new window.YT.Player(mount, {
      host: 'https://www.youtube-nocookie.com',
      width: 200,
      height: 200,
      videoId: track.id,
      playerVars: {
        autoplay: 1, controls: 0, playsinline: 1, disablekb: 1,
        start: track.start, origin: window.location.origin,
      },
      events: {
        onReady(event) {
          if (disposed) return;
          ready = true;
          const frame = event.target.getIframe();
          frame.tabIndex = -1;
          frame.title = 'Nhạc nền đám cưới';
          if (muted) event.target.mute();
          else tryPlay();
          updateButton();
        },
        onStateChange(event) {
          if (disposed) return;
          playing = event.data === window.YT.PlayerState.PLAYING;
          if (event.data === window.YT.PlayerState.ENDED) {
            player.seekTo(track.start, true);
            player.playVideo();
          }
          updateButton();
        },
        onAutoplayBlocked() { playing = false; updateButton(); },
        onError() { playing = false; updateButton(); },
      },
    });
  }

  const previousReady = window.onYouTubeIframeAPIReady;
  const apiReady = () => { previousReady?.(); createPlayer(); };
  if (window.YT?.Player) createPlayer();
  else {
    window.onYouTubeIframeAPIReady = apiReady;
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.append(script);
    }
  }
  return () => {
    disposed = true;
    button.removeEventListener('click', toggleMute);
    document.removeEventListener('click', retryAfterInteraction);
    document.removeEventListener('keydown', retryAfterInteraction);
    if (window.onYouTubeIframeAPIReady === apiReady) window.onYouTubeIframeAPIReady = previousReady;
    player?.destroy();
    container.replaceChildren();
  };
}

// Prefer a direct audio file when supplied; it does not depend on YouTube embedding.
function setupAudio(url, start) {
  const button = document.querySelector('#music-toggle');
  const audio = new Audio(url);
  audio.autoplay = true;
  audio.muted = false;
  audio.hidden = true;
  document.querySelector('#music-player').append(audio);
  audio.preload = 'auto';
  let disposed = false;
  function updateButton() {
    const audible = audio.readyState >= 2 && !audio.paused && !audio.muted && !audio.ended;
    button.classList.toggle('playing', audible);
    button.setAttribute('aria-pressed', String(audible));
    button.setAttribute('aria-label', audible ? 'Tắt tiếng nhạc' : 'Bật tiếng nhạc');
  }
  function play() {
    if (disposed) return;
    audio.play().catch(() => { if (!disposed) updateButton(); });
  }
  function seekToStart() {
    const offset = Math.max(0, Number(start) || 0);
    audio.currentTime = Number.isFinite(audio.duration) && offset >= audio.duration ? 0 : offset;
  }
  function toggleMute() {
    if (audio.paused || audio.ended || audio.readyState < 2) { audio.muted = false; play(); }
    else audio.muted = !audio.muted;
    updateButton();
  }
  function retry(event) {
    if (button.contains(event.target) || audio.muted || (audio.readyState >= 2 && !audio.paused)) return;
    if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return;
    play();
  }
  function repeat() { seekToStart(); play(); }
  audio.addEventListener('loadedmetadata', seekToStart);
  audio.addEventListener('ended', repeat);
  const stateEvents = ['playing', 'pause', 'volumechange', 'error'];
  stateEvents.forEach(event => audio.addEventListener(event, updateButton));
  button.addEventListener('click', toggleMute);
  // Match the reference invitation: start on the first touch, mouse press or wheel.
  // Keep listening if an attempt is blocked or the file is still loading.
  const gestureEvents = ['touchstart', 'mousedown', 'wheel', 'click', 'keydown'];
  gestureEvents.forEach(event => document.addEventListener(event, retry, { passive: true }));
  updateButton();
  play();
  return () => {
    disposed = true;
    button.removeEventListener('click', toggleMute);
    gestureEvents.forEach(event => document.removeEventListener(event, retry));
    audio.removeEventListener('loadedmetadata', seekToStart);
    audio.removeEventListener('ended', repeat);
    stateEvents.forEach(event => audio.removeEventListener(event, updateButton));
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    audio.remove();
  };
}
