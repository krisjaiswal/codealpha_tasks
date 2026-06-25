/**
 * PREMIUM MUSIC PLAYER — Core JS Engine
 * Handles Audio, UI states, and Interaction
 */

'use strict';

/* ══════════════════════════════════════════════════════════
   PLAYLIST DATA
   Tracks 0-3: Central Playlist
   Tracks 4-7: Recently Played Items (fully playable)
   ══════════════════════════════════════════════════════════ */
const PLAYLIST = [
  {
    id: 0,
    title: 'Sleep 4Ever',
    artist: 'Blackbear',
    duration: '4:12',
    src: 'audio/song1.mp3',
    fallbackSrc: 'https://ccrma.stanford.edu/~jos/mp3/pno-cs.mp3',
    art: 'artwork/midnight_frequencies.png',
    album: 'HoneyWorks'
  },
  {
    id: 1,
    title: 'Time is Ticking Out',
    artist: 'The Cranberries',
    duration: '4:20',
    src: 'audio/song2.mp3',
    fallbackSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    art: 'artwork/neon_dreams.png',
    album: 'Wake up And Smell T...'
  },
  {
    id: 2,
    title: 'If I were u',
    artist: 'Lauv',
    duration: '3:12',
    src: 'audio/song3.mp3',
    fallbackSrc: 'https://ccrma.stanford.edu/~jos/mp3/flute-acoustic.mp3',
    art: 'artwork/violet_aurora.png',
    album: 'The Ecstatic'
  },
  {
    id: 3,
    title: 'One Minute More',
    artist: 'Gun Kelly',
    duration: '2:56',
    src: 'audio/song4.mp3',
    fallbackSrc: 'https://ccrma.stanford.edu/~jos/mp3/oboe-acoustic.mp3',
    art: 'artwork/pulse_override.png',
    album: 'Supercell'
  },
  // Played list items
  {
    id: 4,
    title: 'Blank Space',
    artist: 'Taylor Swift',
    duration: '3:51',
    src: 'audio/song1.mp3',
    fallbackSrc: 'https://ccrma.stanford.edu/~jos/mp3/pno-cs.mp3',
    art: 'artwork/lover_album.png',
    album: '1989'
  },
  {
    id: 5,
    title: 'Side Effects',
    artist: 'The Chainsmokers',
    duration: '3:24',
    src: 'audio/song2.mp3',
    fallbackSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    art: 'artwork/neon_dreams.png',
    album: 'Sick Boy'
  },
  {
    id: 6,
    title: 'No One Like You',
    artist: 'Scorpions',
    duration: '3:57',
    src: 'audio/song3.mp3',
    fallbackSrc: 'https://ccrma.stanford.edu/~jos/mp3/flute-acoustic.mp3',
    art: 'artwork/pulse_override.png',
    album: 'Blackout'
  },
  {
    id: 7,
    title: 'Always Love You',
    artist: 'Elton John',
    duration: '3:48',
    src: 'audio/song4.mp3',
    fallbackSrc: 'https://ccrma.stanford.edu/~jos/mp3/oboe-acoustic.mp3',
    art: 'artwork/violet_aurora.png',
    album: 'The Bridge'
  }
];

/* ══════════════════════════════════════════════════════════
   NEW RELEASES GRID DATA
   ══════════════════════════════════════════════════════════ */
const NEW_RELEASES_DATA = [
  // Row 1
  { title: 'World Music Day 2026', artist: 'Album • Arijit Singh, Sachin-Jigar & Pritam', art: 'artwork/midnight_frequencies.png' },
  { title: 'Jag Se Laaj (From "Cocktail 2")', artist: 'EP • Pritam, Amitabh', art: 'artwork/neon_dreams.png' },
  { title: 'Apna Chehra Dikha', artist: 'Single • The Rish and Alka Yagnik', art: 'artwork/violet_aurora.png' },
  { title: 'Hamne Tumko Dil Ye De Diya (Jhankar', artist: 'Single • DJ Harshit Shah, Ashlesha', art: 'artwork/pulse_override.png' },
  { title: 'Shreya Ghoshal Romantic Hits', artist: 'Album • Shreya Ghoshal', art: 'artwork/midnight_frequencies.png' },
  { title: 'Sadiya Ae Jaan (Lofi)', artist: 'Single • Pawan Singh & Khushi kakkar', art: 'artwork/pulse_override.png' },
  { title: 'Jahariya Ye Jaan', artist: 'Single • Bechan Tiwari and Shilpi Raj', art: 'artwork/lover_album.png' },

  // Row 2
  { title: 'Dewaru Ho Dewaru Chala Devghar', artist: 'Single • Rohit Bhatt & Shilpi Raj', art: 'artwork/lover_album.png' },
  { title: 'Apna Mahaliya Se 2', artist: 'Single • Anku Upadhyay & Shilpi Raj', art: 'artwork/neon_dreams.png' },
  { title: 'Ban Gaye Khuda', artist: 'Single • Javed Ali & Anweshaa', art: 'artwork/violet_aurora.png' },
  { title: 'BEWAFAI', artist: 'Single • Javed Ali', art: 'artwork/pulse_override.png' },
  { title: 'Apna Banaya Hai', artist: 'Single • Javed Ali, Kirti Varsani & others', art: 'artwork/midnight_frequencies.png' },
  { title: 'Main Agar (Synthwave)', artist: 'Single • VDJ Fly & Atif Aslam', art: 'artwork/lover_album.png' },
  { title: 'Wavin\' Flag (Epic Orchestral Version)', artist: 'Single • The Divine', art: 'artwork/violet_aurora.png' },

  // Row 3
  { title: 'Josh High Game On', artist: 'Single • Aditya A', art: 'artwork/pulse_override.png' },
  { title: 'Rap Mixtape', artist: 'EP • Yo Yo Honey Singh', art: 'artwork/neon_dreams.png' },
  { title: 'Krishna Aur Chitthi', artist: 'Single • Sonu Nigam & Puneet Dixit', art: 'artwork/midnight_frequencies.png' },
  { title: 'Bihar Ke', artist: 'Single • Raushan Rohi, Shilpi Raj', art: 'artwork/lover_album.png' },
  { title: 'Marai Boom-Boom', artist: 'Single • Raushan Rohi & others', art: 'artwork/violet_aurora.png' },
  { title: '70 Percent Shooter', artist: 'Single • Raushan Rohi & Shilpi Raj', art: 'artwork/pulse_override.png' },
  { title: 'Ya Baba', artist: 'Single • Sanjoy, Shilpa Rao & others', art: 'artwork/neon_dreams.png' },

  // Row 4
  { title: 'Kamariya Tod Deba Ka', artist: 'Single • Anup Anmol & Goldi Yadav', art: 'artwork/lover_album.png' },
  { title: 'Mera Pati Hai Lakho Me 1', artist: 'Single • Goldi Yadav, Golu Tufan, & others', art: 'artwork/violet_aurora.png' },
  { title: 'Reality', artist: 'Single • Mika Singh, Rony Ajnali, Gill', art: 'artwork/pulse_override.png' },
  { title: 'The Sting Within Me', artist: 'Single • Alan Walker & DREAMDNVR', art: 'artwork/midnight_frequencies.png' },
  { title: 'FATE', artist: 'Single • Alan Walker', art: 'artwork/neon_dreams.png' },
  { title: 'Jai Ganesh Deva', artist: 'Single • Anuradha Paudwal', art: 'artwork/lover_album.png' },
  { title: 'Bana Re', artist: 'Single • Jyotica Tangri', art: 'artwork/violet_aurora.png' },

  // Row 5
  { title: 'Wohi pehli baat', artist: 'Single • Ankit', art: 'artwork/pulse_override.png' },
  { title: 'Na jaane kyun ab', artist: 'Single • Ankit', art: 'artwork/midnight_frequencies.png' },
  { title: 'Monsoon', artist: 'Single • Lofi Mix', art: 'artwork/neon_dreams.png' },
  { title: 'Heartin', artist: 'Single • Arijit Singh', art: 'artwork/lover_album.png' },
  { title: 'Low Fade', artist: 'Single • Kendrick Lamar', art: 'artwork/pulse_override.png' },
  { title: 'Machhari Ke Katwar', artist: 'Single • Pawan Singh', art: 'artwork/violet_aurora.png' },
  { title: 'Lover', artist: 'Single • Taylor Swift', art: 'artwork/lover_album.png' },
  { title: 'Shimla', artist: 'Single • Mohit Chauhan', art: 'artwork/midnight_frequencies.png' },

  // Row 6
  { title: 'Namami Shamishan', artist: 'Single • Sadhana Sargam & others', art: 'artwork/midnight_frequencies.png' },
  { title: 'Shreeman Narayan Narayan Hari Hari', artist: 'Single • Sadhana Sargam', art: 'artwork/neon_dreams.png' },
  { title: 'Tractor Wala', artist: 'Single • Sarvan Singh & Sadhna Sargam', art: 'artwork/lover_album.png' },
  { title: 'MONTAGEM ASHITA', artist: 'EP • zhansss & DJ VGK1', art: 'artwork/violet_aurora.png' },
  { title: 'Makin\' Moves', artist: 'Single • PRAV & Lavish Dhiman', art: 'artwork/pulse_override.png' },
  { title: 'Bhula Dena (Sad Girl Acoustic)', artist: 'Single • Tulsi Kumar, Jeet Ganguly and others', art: 'artwork/midnight_frequencies.png' },
  { title: 'Ya Hussain', artist: 'Single • Salim-Sulaiman, others', art: 'artwork/neon_dreams.png' },

  // Row 7
  { title: 'Street Culture', artist: 'EP • Gurman, Dr Zeus & Stanley Christ', art: 'artwork/lover_album.png' },
  { title: 'Tu Matlabi', artist: 'Single • Altaf Raja', art: 'artwork/violet_aurora.png' },
  { title: 'MONTAGEM ROYAL', artist: 'EP • NUEKI & Mc Menor Do', art: 'artwork/pulse_override.png' },
  { title: 'MONTAGEM RAVENNA', artist: 'Single • DJ ORBITAL, SK3TCH01 & others', art: 'artwork/midnight_frequencies.png' },
  { title: 'Lihiri Lihiri Modern', artist: 'Single • Zubeen Garg, Dr. Lohit Rohit & others', art: 'artwork/neon_dreams.png' },
  { title: 'Yarwa Ke Jalwa Ba', artist: 'Single • Arvind Akela Kallu, others', art: 'artwork/lover_album.png' },
  { title: 'Ekaro Denhi Okaro Denhi Aab Ham', artist: 'Single • Saurabh Sugam', art: 'artwork/violet_aurora.png' }
];

/* ══════════════════════════════════════════════════════════
   AUDIO ENGINE
   ══════════════════════════════════════════════════════════ */
class AudioEngine {
  constructor(audioEl) {
    this.audio        = audioEl;
    this.currentIndex = 1; // Default to 'Time is Ticking Out' matching mockup
    this.isPlaying    = false;
    this.isShuffle    = false;
    this.repeatMode   = 0; // 0=off, 1=all, 2=one
    this.volume       = 0.7;
    this.isMuted      = false;

    this.audio.volume = this.volume;
    this.audio.preload = 'metadata';

    // Callbacks
    this.onTrackChange   = null;
    this.onPlayState     = null;
    this.onTimeUpdate    = null;
    this.onDurationReady = null;
    this.onEnded         = null;

    this._bindEvents();
  }

  _bindEvents() {
    this.audio.addEventListener('timeupdate', () => {
      if (this.onTimeUpdate) this.onTimeUpdate(this.audio.currentTime, this.audio.duration || 0);
    });
    this.audio.addEventListener('loadedmetadata', () => {
      if (this.onDurationReady) this.onDurationReady(this.audio.duration);
    });
    this.audio.addEventListener('ended', () => {
      this._handleEnded();
    });
    this.audio.addEventListener('error', (e) => {
      const track = PLAYLIST[this.currentIndex];
      if (track && track.fallbackSrc && this.audio.src !== track.fallbackSrc) {
        console.log(`Failed to load local source ${track.src}, falling back to public URL: ${track.fallbackSrc}`);
        this.audio.src = track.fallbackSrc;
        this.audio.load();
        if (this.isPlaying) {
          this.audio.play().catch(() => {});
        }
      } else {
        console.warn('Audio error for track:', track?.src, e.target.error?.message || '');
      }
    });
  }

  _handleEnded() {
    if (this.repeatMode === 2) {
      this.audio.currentTime = 0;
      this.audio.play().catch(() => {});
    } else {
      this.next(true); // auto = true
    }
    if (this.onEnded) this.onEnded();
  }

  loadTrack(index, autoPlay = false) {
    this.currentIndex = index;
    const track = PLAYLIST[index];
    this.audio.src = track.src;
    this.audio.load();
    this.isPlaying = false;

    if (autoPlay) {
      this.play();
    }

    if (this.onTrackChange) this.onTrackChange(track, index);
  }

  play() {
    const promise = this.audio.play();
    if (promise !== undefined) {
      promise.then(() => {
        this.isPlaying = true;
        if (this.onPlayState) this.onPlayState(true);
      }).catch(err => {
        this.isPlaying = false;
        if (this.onPlayState) this.onPlayState(false);
        console.warn('Playback blocked:', err.message);
      });
    }
  }

  pause() {
    this.audio.pause();
    this.isPlaying = false;
    if (this.onPlayState) this.onPlayState(false);
  }

  toggle() {
    if (this.isPlaying) this.pause(); else this.play();
  }

  seek(seconds) {
    if (isFinite(this.audio.duration)) {
      this.audio.currentTime = Math.max(0, Math.min(seconds, this.audio.duration));
    }
  }

  seekByProgress(p) {
    if (isFinite(this.audio.duration)) {
      this.seek(p * this.audio.duration);
    }
  }

  next(auto = false) {
    let next;
    const isCentral = this.currentIndex < 4;
    const listLength = isCentral ? 4 : PLAYLIST.length;
    const listStart = isCentral ? 0 : 4;

    if (this.isShuffle && !auto) {
      do {
        next = listStart + Math.floor(Math.random() * (listLength - listStart));
      } while (next === this.currentIndex && listLength - listStart > 1);
    } else {
      next = listStart + ((this.currentIndex - listStart + 1) % (listLength - listStart));
    }
    this.loadTrack(next, this.isPlaying || auto);
  }

  prev() {
    if (this.audio.currentTime > 3) {
      this.seek(0);
      return;
    }
    let prev;
    const isCentral = this.currentIndex < 4;
    const listLength = isCentral ? 4 : PLAYLIST.length;
    const listStart = isCentral ? 0 : 4;

    if (this.isShuffle) {
      prev = listStart + Math.floor(Math.random() * (listLength - listStart));
    } else {
      prev = listStart + ((this.currentIndex - listStart - 1 + (listLength - listStart)) % (listLength - listStart));
    }
    this.loadTrack(prev, this.isPlaying);
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    this.audio.volume = this.isMuted ? 0 : this.volume;
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.audio.volume = this.isMuted ? 0 : this.volume;
    return this.isMuted;
  }

  toggleShuffle() {
    this.isShuffle = !this.isShuffle;
    return this.isShuffle;
  }

  cycleRepeat() {
    this.repeatMode = (this.repeatMode + 1) % 3;
    return this.repeatMode;
  }
}

/* ══════════════════════════════════════════════════════════
   UTILITY HELPERS
   ══════════════════════════════════════════════════════════ */
const $ = id => document.getElementById(id);

function formatTime(secs) {
  if (!isFinite(secs) || isNaN(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/* ══════════════════════════════════════════════════════════
   UI CONTROLLER
   ══════════════════════════════════════════════════════════ */
class UIController {
  constructor(engine) {
    this.engine = engine;
    this._isSeeking = false;
    this._toastTimer = null;

    this._cacheElements();
    this._renderNewReleasesGrid();
    this._bindAll();
    this._updateVolume(engine.volume);
    
    // Highlight the initial active row
    this._updatePlaylistActive(engine.currentIndex, false);
  }

  _cacheElements() {
    this.el = {
      // Controls
      btnPlay:       $('btnPlay'),
      iconPlay:      $('iconPlay'),
      iconPause:     $('iconPause'),
      btnPrev:       $('btnPrev'),
      btnNext:       $('btnNext'),
      btnShuffle:    $('btnShuffle'),
      btnRepeat:     $('btnRepeat'),
      btnMute:       $('btnMute'),
      iconVol:       $('iconVol'),
      btnLike:       $('likeBtn'),
      btnShare:      $('btnShare'),
      btnAddToPlaylist: $('btnAddToPlaylist'),

      // Seek / volume tracks
      seekbarTrack:  $('seekbarTrack'),
      seekbarFill:   $('seekbarFill'),
      timeDot:       $('timeDot'),
      timeCurrent:   $('timeCurrent'),
      timeTotal:     $('timeTotal'),
      volTrack:      $('volTrack'),
      volFill:       $('volFill'),
      volThumb:      $('volThumb'),

      // Central components
      playlistBody:  $('playlistBody'),
      bannerPlayBtn: $('bannerPlayBtn'),
      bannerFollowBtn: $('bannerFollowBtn'),

      // Lover card
      loverCardPlayBtn: $('loverCardPlayBtn'),

      // Tab view wrappers & nav links
      homeView:      $('homeView'),
      discoverView:  $('discoverView'),
      podcastView:   $('podcastView'),
      newReleasesView: $('newReleasesView'),
      moodsGenresView: $('moodsGenresView'),
      chartsView:    $('chartsView'),
      premiumView:   $('premiumView'),
      navHome:       $('navHome'),
      navDiscover:   $('navDiscover'),
      navPodcasts:   $('navPodcasts'),
      navPremium:    $('navPremium'),

      // Header navigation arrows
      btnHeaderBack:    $('btnHeaderBack'),
      btnHeaderForward: $('btnHeaderForward'),
      btnHamburger:     $('btnHamburger'),

      // Player collapse/toggle elements
      playerBarContainer: $('playerBarContainer'),
      btnPlayerToggle:    $('btnPlayerToggle'),

      // Toast
      toast:         $('toast')
    };
  }

  _renderNewReleasesGrid() {
    const grid = document.querySelector('#newReleasesView .albums-grid');
    if (!grid) return;

    grid.innerHTML = NEW_RELEASES_DATA.map((album, idx) => `
      <div class="discover-album-card" data-title="${album.title}" data-artist="${album.artist.replace(/"/g, '&quot;')}">
        <div class="album-card-art-box">
          <img src="${album.art}" alt="${album.title}" />
          <button class="album-hover-play">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
        <span class="discover-album-title">${album.title}</span>
        <span class="discover-album-artist">${album.artist}</span>
      </div>
    `).join('');

    // Bind play click handler for each of the new releases cards
    grid.querySelectorAll('.discover-album-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        const title = card.dataset.title;
        const trackIdx = idx % PLAYLIST.length;
        this.engine.loadTrack(trackIdx, true);
        this.showToast(`Playing Release: ${title}`);
      });
    });
  }

  _bindAll() {
    const el = this.el;
    const eng = this.engine;

    // Engine callbacks
    eng.onTrackChange  = (track, idx) => this._onTrackChange(track, idx);
    eng.onPlayState    = (playing)    => this._onPlayState(playing);
    eng.onTimeUpdate   = (t, dur)     => this._onTimeUpdate(t, dur);
    eng.onDurationReady= (dur)        => { el.timeTotal.textContent = formatTime(dur); };

    // Play / Pause
    el.btnPlay.addEventListener('click', () => {
      this._ripple(el.btnPlay);
      eng.toggle();
    });

    // Prev / Next
    el.btnPrev.addEventListener('click', () => { this._ripple(el.btnPrev); eng.prev(); });
    el.btnNext.addEventListener('click', () => { this._ripple(el.btnNext); eng.next(); });

    // Shuffle
    el.btnShuffle.addEventListener('click', () => {
      const on = eng.toggleShuffle();
      el.btnShuffle.classList.toggle('active', on);
      el.btnShuffle.setAttribute('aria-pressed', on);
      this.showToast(on ? 'Shuffle On' : 'Shuffle Off');
    });

    // Repeat
    el.btnRepeat.addEventListener('click', () => {
      const mode = eng.cycleRepeat();
      el.btnRepeat.classList.toggle('active', mode > 0);
      el.btnRepeat.setAttribute('aria-pressed', mode > 0);
      const labels = ['Repeat Off', 'Repeat All', 'Repeat One'];
      this.showToast(labels[mode]);
    });

    // Like
    el.btnLike.addEventListener('click', () => {
      el.btnLike.classList.toggle('liked');
      const liked = el.btnLike.classList.contains('liked');
      el.btnLike.setAttribute('aria-pressed', liked);
      this.showToast(liked ? '♥ Added to Favorites' : 'Removed from Favorites');
    });

    // Share
    el.btnShare.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
      this.showToast('Link Copied!');
    });

    // Add to playlist
    el.btnAddToPlaylist.addEventListener('click', () => {
      this.showToast('Added to Playlist!');
    });

    // Mute
    el.btnMute.addEventListener('click', () => {
      const muted = eng.toggleMute();
      this._updateVolumeIcon(muted ? 0 : eng.volume);
      if (!muted) this._updateVolume(eng.volume);
    });

    // Central Banner Buttons
    el.bannerPlayBtn.addEventListener('click', () => {
      eng.loadTrack(0, true);
      this.showToast('Playing Trending Hits!');
    });

    el.bannerFollowBtn.addEventListener('click', () => {
      const isFollowing = el.bannerFollowBtn.textContent === 'Following';
      if (isFollowing) {
        el.bannerFollowBtn.textContent = 'Follow';
        this.showToast('Unfollowed artist');
      } else {
        el.bannerFollowBtn.textContent = 'Following';
        this.showToast('Following artist!');
      }
    });

    // Lover Card Play Button
    el.loverCardPlayBtn.addEventListener('click', () => {
      eng.loadTrack(4, true);
      this.showToast('Playing Taylor Swift - I Knew You Were');
    });

    // Playlist Table click handler
    document.querySelectorAll('.playlist-row').forEach(row => {
      row.addEventListener('click', () => {
        const idx = parseInt(row.dataset.index);
        if (eng.currentIndex === idx) {
          eng.toggle();
        } else {
          eng.loadTrack(idx, true);
        }
      });
    });

    // Played list items click handler
    document.querySelectorAll('.played-item').forEach((item, index) => {
      item.addEventListener('click', () => {
        const trackIdx = 4 + index;
        eng.loadTrack(trackIdx, true);
        this.showToast(`Playing Recently Played: ${PLAYLIST[trackIdx].title}`);
      });
    });

    // Tag pills click handler
    document.querySelectorAll('.tag-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        const tagName = pill.querySelector('span:not(.tag-emoji)').textContent;
        this.showToast(`Genre filter: ${tagName}`);
      });
    });

    // Sidebar Tab Switching Event Listeners
    el.navHome.addEventListener('click', (e) => {
      e.preventDefault();
      this._switchTab('home');
    });
    el.navDiscover.addEventListener('click', (e) => {
      e.preventDefault();
      this._switchTab('discover');
    });
    if (el.navPodcasts) {
      el.navPodcasts.addEventListener('click', (e) => {
        e.preventDefault();
        this._switchTab('podcasts');
      });
    }
    if (el.navPremium) {
      el.navPremium.addEventListener('click', (e) => {
        e.preventDefault();
        this._switchTab('premium');
      });
    }

    // Header Back/Forward buttons acting as tab togglers
    if (el.btnHeaderBack && el.btnHeaderForward) {
      el.btnHeaderBack.addEventListener('click', () => {
        this._ripple(el.btnHeaderBack);
        // Switch between the views sequentially
        if (!el.newReleasesView.classList.contains('view-hidden')) {
          this._switchTab('discover');
        } else if (!el.moodsGenresView.classList.contains('view-hidden')) {
          this._switchTab('discover');
        } else if (!el.chartsView.classList.contains('view-hidden')) {
          this._switchTab('discover');
        } else if (!el.discoverView.classList.contains('view-hidden')) {
          this._switchTab('home');
        } else if (el.podcastView && !el.podcastView.classList.contains('view-hidden')) {
          this._switchTab('discover');
        } else if (el.premiumView && !el.premiumView.classList.contains('view-hidden')) {
          this._switchTab('podcasts');
        }
      });
      el.btnHeaderForward.addEventListener('click', () => {
        this._ripple(el.btnHeaderForward);
        if (!el.homeView.classList.contains('view-hidden')) {
          this._switchTab('discover');
        } else if (!el.discoverView.classList.contains('view-hidden')) {
          this._switchTab('newReleases');
        } else if (!el.newReleasesView.classList.contains('view-hidden')) {
          this._switchTab('moodsGenres');
        } else if (!el.moodsGenresView.classList.contains('view-hidden')) {
          this._switchTab('charts');
        } else if (!el.chartsView.classList.contains('view-hidden')) {
          this._switchTab('podcasts');
        } else if (el.podcastView && !el.podcastView.classList.contains('view-hidden')) {
          this._switchTab('premium');
        }
      });
    }

    // Home page filter pills click handlers
    const homeBtnAll = $('homeBtnAll');
    const homeBtnNewReleases = $('homeBtnNewReleases');
    const homeBtnTrending = $('homeBtnTrending');
    if (homeBtnNewReleases) {
      homeBtnNewReleases.addEventListener('click', () => {
        this._switchTab('newReleases');
      });
    }
    if (homeBtnAll) {
      homeBtnAll.addEventListener('click', () => {
        this._switchTab('home');
      });
    }
    if (homeBtnTrending) {
      homeBtnTrending.addEventListener('click', () => {
        this._switchTab('home');
      });
    }

    // Horizontal carousel scroll handlers for Charts view
    const scrollContainer = (id, dir) => {
      const container = $(id);
      if (container) {
        const amt = 320;
        container.scrollBy({ left: dir * amt, behavior: 'smooth' });
      }
    };
    const btnChartsLangLeft = $('btnChartsLangLeft');
    const btnChartsLangRight = $('btnChartsLangRight');
    if (btnChartsLangLeft) btnChartsLangLeft.addEventListener('click', () => scrollContainer('chartsLanguagesCarousel', -1));
    if (btnChartsLangRight) btnChartsLangRight.addEventListener('click', () => scrollContainer('chartsLanguagesCarousel', 1));

    const btnChartsArtistsLeft = $('btnChartsArtistsLeft');
    const btnChartsArtistsRight = $('btnChartsArtistsRight');
    if (btnChartsArtistsLeft) btnChartsArtistsLeft.addEventListener('click', () => scrollContainer('chartsArtistsCarousel', -1));
    if (btnChartsArtistsRight) btnChartsArtistsRight.addEventListener('click', () => scrollContainer('chartsArtistsCarousel', 1));

    // Video Chart Cards click handler
    document.querySelectorAll('#chartsView .chart-video-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        const title = card.querySelector('.chart-card-title').textContent;
        const trackIdx = idx % PLAYLIST.length;
        eng.loadTrack(trackIdx, true);
        this.showToast(`Playing Video Chart: ${title}`);
      });
    });

    // Language Cards click handler
    document.querySelectorAll('#chartsView .language-chart-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        const title = card.querySelector('.lang-card-title').textContent;
        const trackIdx = (idx + 2) % PLAYLIST.length;
        eng.loadTrack(trackIdx, true);
        this.showToast(`Playing Language Chart: ${title}`);
      });
    });

    // Artist rows click handler
    document.querySelectorAll('#chartsView .artist-row-item').forEach((item, idx) => {
      item.addEventListener('click', () => {
        const name = item.querySelector('.artist-name').textContent;
        const trackIdx = (idx + 3) % PLAYLIST.length;
        eng.loadTrack(trackIdx, true);
        this.showToast(`Playing Artist Hits: ${name}`);
      });
    });

    /* ── DISCOVER INTERACTIVITY BINDINGS ────────────────── */
    // Quick filter cards
    document.querySelectorAll('.quick-filter-card').forEach(card => {
      card.addEventListener('click', () => {
        const cat = card.dataset.genre;
        if (cat === 'New releases') {
          this._switchTab('newReleases');
        } else if (cat === 'Charts') {
          this._switchTab('charts');
        } else if (cat === 'Moods and genres') {
          this._switchTab('moodsGenres');
        } else {
          this.showToast(`Category: ${cat}`);
        }
      });
    });

    // Album Cards in Discover Carousel
    document.querySelectorAll('#discoverView .discover-album-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        const title = card.dataset.title;
        const trackIdx = idx % 4;
        eng.loadTrack(trackIdx, true);
        this.showToast(`Playing Album Track: ${title}`);
      });
    });

    // Album Cards in Home Feed Carousels
    document.querySelectorAll('#homeView .discover-album-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        const title = card.dataset.title;
        if (title === 'Liked Songs') {
          eng.loadTrack(4, true);
          this.showToast('Playing: Liked Songs');
        } else {
          const trackIdx = idx % PLAYLIST.length;
          eng.loadTrack(trackIdx, true);
          this.showToast(`Playing Album Track: ${title}`);
        }
      });
    });


    // Colored Borders Genres list
    document.querySelectorAll('.genre-border-card').forEach(card => {
      card.addEventListener('click', () => {
        const genre = card.dataset.genre;
        this.showToast(`Genre: ${genre}`);
      });
    });

    // Trending 3-column songs list
    document.querySelectorAll('.trending-song-item').forEach((item, idx) => {
      item.addEventListener('click', () => {
        const title = item.dataset.title;
        const trackIdx = idx % PLAYLIST.length;
        eng.loadTrack(trackIdx, true);
        this.showToast(`Playing Trending: ${title}`);
      });
    });

    // Podcast Episode Cards (shared selector covers both discover and podcasts page)
    document.querySelectorAll('.episode-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        const title = card.dataset.title;
        const trackIdx = (idx + 3) % PLAYLIST.length;
        eng.loadTrack(trackIdx, true);
        this.showToast(`Streaming Episode: ${title}`);
      });
    });

    // Music Video Cards
    document.querySelectorAll('.discover-video-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        const title = card.dataset.title;
        const trackIdx = (idx + 1) % PLAYLIST.length;
        eng.loadTrack(trackIdx, true);
        this.showToast(`Playing Video Soundtrack: ${title}`);
      });
    });

    /* ── PODCAST INTERACTIVITY BINDINGS ─────────────────── */
    // Podcast Show Cards
    document.querySelectorAll('#podcastView .discover-album-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        const title = card.dataset.title;
        const trackIdx = (idx + 2) % 4;
        eng.loadTrack(trackIdx, true);
        this.showToast(`Playing Podcast Show: ${title}`);
      });
    });

    // Search bar toast feedbacks
    const sidebarSearch = $('sidebarSearch');
    const discoverSearch = $('discoverSearchInput');
    if (sidebarSearch) {
      sidebarSearch.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') this.showToast(`Searching for: "${sidebarSearch.value}"`);
      });
    }
    if (discoverSearch) {
      discoverSearch.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') this.showToast(`Searching Discover: "${discoverSearch.value}"`);
      });
    }

    // Sidebar collapse button
    const collapseBtn = document.querySelector('.btn-collapse');
    const sidebar = document.querySelector('.sidebar');
    if (collapseBtn && sidebar) {
      collapseBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        const isCollapsed = sidebar.classList.contains('collapsed');
        collapseBtn.style.transform = isCollapsed ? 'rotate(180deg)' : '';
        if (isCollapsed) {
          document.querySelector('.app-window').style.gridTemplateColumns = '70px 1fr 280px';
          document.querySelectorAll('.sidebar .brand-text, .sidebar span, .sidebar .user-meta, .sidebar .search-container').forEach(el => {
            el.style.display = 'none';
          });
          document.querySelectorAll('.sidebar .nav-links').forEach(ul => {
            ul.style.alignItems = 'center';
          });
        } else {
          document.querySelector('.app-window').style.gridTemplateColumns = '220px 1fr 280px';
          document.querySelectorAll('.sidebar .brand-text, .sidebar span, .sidebar .user-meta, .sidebar .search-container').forEach(el => {
            el.style.display = '';
          });
          document.querySelectorAll('.sidebar .nav-links').forEach(ul => {
            ul.style.alignItems = '';
          });
        }
      });
    }

    // FAQ Accordion toggles
    document.querySelectorAll('.faq-item-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all accordion items
        document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
        
        // Toggle this item
        if (!isActive) {
          item.classList.add('active');
        }
      });
    });

    // Plan buttons click handlers
    document.querySelectorAll('.plan-btn, .premium-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const planName = btn.dataset.plan || btn.textContent.trim();
        this.showToast(`Initiating checkout: ${planName}`);
      });
    });

    // Help Center Link
    const linkHelpCentre = $('linkHelpCentre');
    if (linkHelpCentre) {
      linkHelpCentre.addEventListener('click', (e) => {
        e.preventDefault();
        this.showToast('Redirecting to YouTube Help Centre...');
      });
    }

    // Seekbar Drag & Click
    this._bindSeekbar();

    // Volume Drag & Click
    this._bindVolume();

    // Keyboard Shortcuts
    this._bindKeyboard();

    // Player bar collapse toggle binding
    if (el.btnPlayerToggle && el.playerBarContainer) {
      el.btnPlayerToggle.addEventListener('click', () => {
        el.playerBarContainer.classList.toggle('collapsed');
        const isCollapsed = el.playerBarContainer.classList.contains('collapsed');
        this.showToast(isCollapsed ? 'Player Minimized' : 'Player Expanded');
      });
    }

    // Hamburger button click to open mobile drawer sidebar
    if (el.btnHamburger && sidebar) {
      el.btnHamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        sidebar.classList.add('open');
      });
    }

    // Close mobile drawer sidebar when clicking outside it
    document.addEventListener('click', (e) => {
      if (sidebar && sidebar.classList.contains('open')) {
        if (!sidebar.contains(e.target) && e.target !== el.btnHamburger) {
          sidebar.classList.remove('open');
        }
      }
    });

    // Close mobile drawer when clicking the collapse button on mobile
    if (collapseBtn && sidebar) {
      collapseBtn.addEventListener('click', () => {
        if (window.innerWidth < 768) {
          sidebar.classList.remove('open');
        }
      });
    }
  }

  /* ── TAB SWITCHING HELPER ───────────────────────────── */
  _switchTab(tabName) {
    const el = this.el;
    
    // Toggle active state classes on the sidebar links
    el.navHome.classList.toggle('active', tabName === 'home');
    el.navDiscover.classList.toggle('active', tabName === 'discover');
    if (el.navPodcasts) el.navPodcasts.classList.toggle('active', tabName === 'podcasts');
    if (el.navPremium) el.navPremium.classList.toggle('active', tabName === 'premium');
    
    // Toggle display of view elements
    if (tabName === 'home') {
      el.homeView.classList.remove('view-hidden');
      el.discoverView.classList.add('view-hidden');
      if (el.podcastView) el.podcastView.classList.add('view-hidden');
      if (el.newReleasesView) el.newReleasesView.classList.add('view-hidden');
      if (el.moodsGenresView) el.moodsGenresView.classList.add('view-hidden');
      if (el.chartsView) el.chartsView.classList.add('view-hidden');
      if (el.premiumView) el.premiumView.classList.add('view-hidden');
      this.showToast('Opened Home Feed');
    } else if (tabName === 'discover') {
      el.homeView.classList.add('view-hidden');
      el.discoverView.classList.remove('view-hidden');
      if (el.podcastView) el.podcastView.classList.add('view-hidden');
      if (el.newReleasesView) el.newReleasesView.classList.add('view-hidden');
      if (el.moodsGenresView) el.moodsGenresView.classList.add('view-hidden');
      if (el.chartsView) el.chartsView.classList.add('view-hidden');
      if (el.premiumView) el.premiumView.classList.add('view-hidden');
      this.showToast('Opened Discover Feed');
    } else if (tabName === 'podcasts') {
      el.homeView.classList.add('view-hidden');
      el.discoverView.classList.add('view-hidden');
      if (el.podcastView) el.podcastView.classList.remove('view-hidden');
      if (el.newReleasesView) el.newReleasesView.classList.add('view-hidden');
      if (el.moodsGenresView) el.moodsGenresView.classList.add('view-hidden');
      if (el.chartsView) el.chartsView.classList.add('view-hidden');
      if (el.premiumView) el.premiumView.classList.add('view-hidden');
      this.showToast('Opened Podcasts Feed');
    } else if (tabName === 'premium') {
      el.homeView.classList.add('view-hidden');
      el.discoverView.classList.add('view-hidden');
      if (el.podcastView) el.podcastView.classList.add('view-hidden');
      if (el.newReleasesView) el.newReleasesView.classList.add('view-hidden');
      if (el.moodsGenresView) el.moodsGenresView.classList.add('view-hidden');
      if (el.chartsView) el.chartsView.classList.add('view-hidden');
      if (el.premiumView) el.premiumView.classList.remove('view-hidden');
      this.showToast('YouTube Music Premium');
    } else if (tabName === 'newReleases') {
      el.homeView.classList.add('view-hidden');
      el.discoverView.classList.add('view-hidden');
      if (el.podcastView) el.podcastView.classList.add('view-hidden');
      if (el.newReleasesView) el.newReleasesView.classList.remove('view-hidden');
      if (el.moodsGenresView) el.moodsGenresView.classList.add('view-hidden');
      if (el.chartsView) el.chartsView.classList.add('view-hidden');
      if (el.premiumView) el.premiumView.classList.add('view-hidden');
      this.showToast('Opened Albums and singles');
    } else if (tabName === 'moodsGenres') {
      el.homeView.classList.add('view-hidden');
      el.discoverView.classList.add('view-hidden');
      if (el.podcastView) el.podcastView.classList.add('view-hidden');
      if (el.newReleasesView) el.newReleasesView.classList.add('view-hidden');
      if (el.moodsGenresView) el.moodsGenresView.classList.remove('view-hidden');
      if (el.chartsView) el.chartsView.classList.add('view-hidden');
      if (el.premiumView) el.premiumView.classList.add('view-hidden');
      this.showToast('Opened Moods and genres');
    } else if (tabName === 'charts') {
      el.homeView.classList.add('view-hidden');
      el.discoverView.classList.add('view-hidden');
      if (el.podcastView) el.podcastView.classList.add('view-hidden');
      if (el.newReleasesView) el.newReleasesView.classList.add('view-hidden');
      if (el.moodsGenresView) el.moodsGenresView.classList.add('view-hidden');
      if (el.chartsView) el.chartsView.classList.remove('view-hidden');
      if (el.premiumView) el.premiumView.classList.add('view-hidden');
      this.showToast('Opened Charts');
    }
  }

  /* ── SEEKBAR BINDING ────────────────────────────────── */
  _bindSeekbar() {
    const track = this.el.seekbarTrack;
    let isDragging = false;

    const seek = (e) => {
      const rect = track.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const p = Math.max(0, Math.min(1, x / rect.width));
      this._updateSeekUI(p);
      this.engine.seekByProgress(p);
    };

    track.addEventListener('mousedown', (e) => { 
      isDragging = true; 
      this._isSeeking = true;
      seek(e); 
    });
    track.addEventListener('touchstart', (e) => { 
      isDragging = true; 
      this._isSeeking = true;
      seek(e); 
    }, { passive: true });

    document.addEventListener('mousemove', (e) => { if (isDragging) seek(e); });
    document.addEventListener('touchmove', (e) => { if (isDragging) seek(e); }, { passive: true });

    const endDrag = () => { 
      if (isDragging) {
        isDragging = false; 
        this._isSeeking = false;
      }
    };
    document.addEventListener('mouseup', endDrag);
    document.addEventListener('touchend', endDrag);
  }

  /* ── VOLUME BINDING ─────────────────────────────────── */
  _bindVolume() {
    const track = this.el.volTrack;
    let isDragging = false;

    const setVol = (e) => {
      const rect = track.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const p = Math.max(0, Math.min(1, x / rect.width));
      this.engine.setVolume(p);
      this.engine.isMuted = false;
      this._updateVolume(p);
    };

    track.addEventListener('mousedown', (e) => { isDragging = true; setVol(e); });
    track.addEventListener('touchstart', (e) => { isDragging = true; setVol(e); }, { passive: true });
    document.addEventListener('mousemove', (e) => { if (isDragging) setVol(e); });
    document.addEventListener('touchmove', (e) => { if (isDragging) setVol(e); }, { passive: true });
    document.addEventListener('mouseup', () => { isDragging = false; });
    document.addEventListener('touchend', () => { isDragging = false; });
  }

  _updateVolume(v) {
    const pct = (v * 100).toFixed(1) + '%';
    this.el.volFill.style.width  = pct;
    this.el.volThumb.style.left  = pct;
    this._updateVolumeIcon(v);
  }

  _updateVolumeIcon(v) {
    const icon = this.el.iconVol;
    if (v === 0 || this.engine.isMuted) {
      icon.innerHTML = `
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>`;
    } else if (v < 0.4) {
      icon.innerHTML = `
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>`;
    } else {
      icon.innerHTML = `
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>`;
    }
  }

  /* ── PLAYLIST SELECTION ACTIONS ─────────────────────── */
  _updatePlaylistActive(index, isPlaying) {
    document.querySelectorAll('.playlist-row').forEach((row, i) => {
      const active = i === index;
      row.classList.toggle('active', active);
      
      const numCell = row.querySelector('.col-num');
      if (!numCell) return;

      if (active && isPlaying) {
        numCell.innerHTML = `
          <div class="row-playing-icon">
            <span></span><span></span><span></span>
          </div>
        `;
      } else {
        numCell.innerHTML = (i + 1).toString().padStart(2, '0');
      }
    });

    const currentTrack = PLAYLIST[index];
    document.querySelectorAll('.played-item').forEach((item) => {
      const title = item.dataset.title;
      item.classList.toggle('active', title === currentTrack.title);
    });
  }

  /* ── ENGINE EVENTS ──────────────────────────────────── */
  _onTrackChange(track, idx) {
    this.el.timeCurrent.textContent = '0:00';
    this.el.timeTotal.textContent   = track.duration;
    this._updateSeekUI(0);
    this._updatePlaylistActive(idx, this.engine.isPlaying);
    this.el.btnLike.classList.remove('liked');
    this.el.btnLike.setAttribute('aria-pressed', 'false');

    this.showToast(`Playing: ${track.title} by ${track.artist}`);
  }

  _onPlayState(playing) {
    this.el.iconPlay.style.display  = playing ? 'none'  : 'block';
    this.el.iconPause.style.display = playing ? 'block' : 'none';
    this.el.btnPlay.setAttribute('aria-pressed', playing);
    this._updatePlaylistActive(this.engine.currentIndex, playing);
  }

  _onTimeUpdate(currentTime, duration) {
    if (this._isSeeking) return;
    const p = duration > 0 ? currentTime / duration : 0;
    this.el.timeCurrent.textContent = formatTime(currentTime);
    if (isFinite(duration) && duration > 0) {
      this.el.timeTotal.textContent = formatTime(duration);
    }
    this._updateSeekUI(p);
  }

  _updateSeekUI(p) {
    const pct = (p * 100).toFixed(3) + '%';
    this.el.seekbarFill.style.width = pct;
    this.el.timeDot.style.left      = pct;
  }

  /* ── RIPPLE ACTION ──────────────────────────────────── */
  _ripple(btn) {
    btn.style.transform = 'scale(0.92)';
    setTimeout(() => { btn.style.transform = ''; }, 150);
  }

  /* ── TOAST MESSAGES ─────────────────────────────────── */
  showToast(msg) {
    const toast = this.el.toast;
    if (!toast) return;
    clearTimeout(this._toastTimer);
    toast.textContent = msg;
    toast.classList.add('show');
    this._toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  /* ── SHORTCUTS ──────────────────────────────────────── */
  _bindKeyboard() {
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          this.engine.toggle();
          break;
        case 'ArrowRight':
          e.preventDefault();
          this.engine.seek(this.engine.audio.currentTime + 5);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          this.engine.seek(this.engine.audio.currentTime - 5);
          break;
        case 'ArrowUp':
          e.preventDefault();
          this.engine.setVolume(this.engine.volume + 0.05);
          this._updateVolume(this.engine.volume);
          break;
        case 'ArrowDown':
          e.preventDefault();
          this.engine.setVolume(this.engine.volume - 0.05);
          this._updateVolume(this.engine.volume);
          break;
        case 'KeyN':
          this.engine.next();
          break;
        case 'KeyP':
          this.engine.prev();
          break;
        case 'KeyM':
          this.engine.toggleMute();
          this._updateVolumeIcon(this.engine.isMuted ? 0 : this.engine.volume);
          break;
      }
    });
  }
}

/* ══════════════════════════════════════════════════════════
   BOOTSTRAP APPLICATION
   ══════════════════════════════════════════════════════════ */
(function bootstrap() {
  const audioEl = document.getElementById('audioPlayer');
  
  const engine = new AudioEngine(audioEl);
  const ui     = new UIController(engine);

  // Load the initial song (Time is Ticking Out)
  engine.loadTrack(1, false);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const toast = document.getElementById('toast');
      if (toast) toast.classList.remove('show');
    }
  });

  window._musicPlayer = { engine, ui };

  console.log(
    '%cMUSIC PLAYER%c loaded. Space=play/pause, arrows=seek/volume, N=next, P=prev, M=mute',
    'color:#9d4edd;font-weight:bold;font-size:14px;',
    'color:#a0a0a0;font-size:12px;'
  );
})();
