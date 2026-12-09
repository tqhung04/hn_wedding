import test from 'node:test';
import assert from 'node:assert/strict';
import { setupMusic } from '../src/music.js';

test('retry MP3 on reference-page gestures, including while loading; respect mute', async () => {
  const savedDocument = globalThis.document;
  const savedAudio = globalThis.Audio;
  const gestures = new Map();
  const clicks = new Map();
  const attrs = new Map();
  let audio;
  const button = {
    classList: { toggle() {} },
    setAttribute: (key, value) => attrs.set(key, value),
    contains: target => target === button,
    addEventListener: (event, handler) => clicks.set(event, handler),
    removeEventListener: event => clicks.delete(event),
  };
  globalThis.document = {
    querySelector: selector => selector === '#music-toggle' ? button : { append() {} },
    addEventListener: (event, handler) => gestures.set(event, handler),
    removeEventListener: event => gestures.delete(event),
  };
  globalThis.Audio = class {
    constructor() {
      audio = this;
      this.paused = true;
      this.readyState = 0;
      this.events = new Map();
      this.attempts = 0;
    }
    addEventListener(event, handler) { this.events.set(event, handler); }
    removeEventListener(event) { this.events.delete(event); }
    play() { this.attempts++; return Promise.resolve(); }
    pause() { this.paused = true; }
    removeAttribute() {}
    load() {}
    remove() {}
  };
  let dispose;
  try {
    dispose = setupMusic('', '/music/lothuongnhau.mp3', 55);
    assert.equal(audio.autoplay, true);
    assert.equal(audio.attempts, 1, 'try immediately on page load');
    for (const type of ['touchstart', 'mousedown', 'wheel']) {
      assert.ok(gestures.has(type));
      const before = audio.attempts;
      gestures.get(type)({ type, target: {} });
      assert.equal(audio.attempts, before + 1, `retry on ${type}`);
    }
    audio.paused = false; // A pending play request can report this before playback begins.
    const before = audio.attempts;
    gestures.get('touchstart')({ type: 'touchstart', target: {} });
    assert.equal(audio.attempts, before + 1, 'do not miss touch while loading');
    audio.readyState = 4;
    clicks.get('click')();
    assert.equal(audio.muted, true);
    const mutedAttempts = audio.attempts;
    gestures.get('wheel')({ type: 'wheel', target: {} });
    assert.equal(audio.attempts, mutedAttempts, 'scroll must not undo explicit mute');
    clicks.get('click')();
    assert.equal(audio.muted, false);
    assert.equal(attrs.get('aria-pressed'), 'true');
    await Promise.resolve();
    dispose(); dispose = null;
    assert.equal(gestures.size, 0);
  } finally {
    dispose?.();
    globalThis.document = savedDocument;
    globalThis.Audio = savedAudio;
  }
});
