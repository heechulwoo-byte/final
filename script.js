/* ==========================================================================
   TAESAN (김태산) — Official Artist Archive Script
   Pure Vanilla JS: Tabs, Modals, Scroll Reveal, Web Audio Lo-fi Beat Synth
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DISCOGRAPHY DATA
     ------------------------------------------------------------------------ */
  const ALBUMS = {
    line2: {
      id: 'line2',
      title: '《2호선 막차》',
      trackDisplay: '2호선 막차 (Prod. TAESAN)',
      type: 'DIGITAL SINGLE · 2024.06.21',
      cover: 'assets/images/img_06a_album_line2.jpg',
      desc: '전역 후 복학한 첫 학기, 밤샘 작업을 마치고 당산철교를 건너던 2호선 막차에서 쓴 공식 데뷔 싱글. 20대 청춘과 사회초년생의 공감을 얻으며 멜론 인디 차트 10위권에 역주행 진입했다.',
      tracks: [
        { num: '01', name: '2호선 막차', titleTrack: true, time: '3:28' },
        { num: '02', name: '2호선 막차 (Inst.)', titleTrack: false, time: '3:28' }
      ],
      lyric:
        '당산철교 위 빗물이 번진 창에 기대어\n' +
        '젖은 운동화 끝으로 하루의 밑줄을 그어\n' +
        '모두가 내려버린 객차 안, 흔들리는 손잡이처럼\n' +
        '나도 내일의 정거장쯤엔 단단히 붙잡혀 있을까',
      audio: {
        bpm: 78,
        // Dm9 -> Gm9 -> C13 -> A7alt (moody midnight jazz boom-bap)
        chords: [
          [293.66, 349.23, 440.0, 523.25, 659.25],
          [196.0, 293.66, 349.23, 466.16, 587.33],
          [261.63, 329.63, 466.16, 587.33, 659.25],
          [220.0, 277.18, 392.0, 466.16, 554.37]
        ]
      }
    },
    midterm: {
      id: 'midterm',
      title: '《중간고사》',
      trackDisplay: '벼락치기 (All-Nighter)',
      type: '1ST EP · 2025.04.28 · PAPER MILL RECORDS',
      cover: 'assets/images/img_06b_album_midterm.jpg',
      desc: '인디 레이블 페이퍼 밀 레코즈 합류 후 처음 선보인 피지컬 EP. 새벽 3시 스탠드 조명 아래 원고지와 비트 사이를 오가는 대학생 뮤지션의 치열하고도 유머러스한 밤을 5개의 트랙으로 엮었다.',
      tracks: [
        { num: '01', name: '스탠드 불빛 (Intro)', titleTrack: false, time: '1:42' },
        { num: '02', name: '벼락치기 (All-Nighter)', titleTrack: true, time: '3:14' },
        { num: '03', name: '원고지 200자 (Feat. NIGHT SHIFT)', titleTrack: false, time: '3:49' },
        { num: '04', name: '얼음이 다 녹은 아아', titleTrack: false, time: '2:56' },
        { num: '05', name: '제출 완료 (Outro)', titleTrack: false, time: '2:18' }
      ],
      lyric:
        '원고지 네모 칸을 넘겨 적는 16마디\n' +
        '각주보다 길어진 내 새벽의 변명들\n' +
        '교수님, 이 문단은 라임 때문에 줄을 바꿨습니다\n' +
        '빨간 펜 대신 808 베이스로 채점해 주세요',
      audio: {
        bpm: 84,
        // Am9 -> Fmaj7 -> Dm9 -> E7#9 (nocturnal study lo-fi)
        chords: [
          [220.0, 261.63, 329.63, 392.0, 493.88],
          [174.61, 261.63, 329.63, 440.0, 523.25],
          [293.66, 349.23, 440.0, 523.25, 659.25],
          [164.81, 246.94, 311.13, 392.0, 493.88]
        ]
      }
    },
    timetable: {
      id: 'timetable',
      title: '《공강 시간표》',
      trackDisplay: '공강 시간표 (Prod. TAESAN)',
      type: 'DIGITAL SINGLE · 2026.05.14',
      cover: 'assets/images/img_06c_album_timetable.jpg',
      desc: '김태산의 24번째 생일을 기념해 발매한 정규 1집 선공개 싱글. 동묘에서 디깅한 1978년 한국 재즈 피아노 LP 샘플 위에 오후 햇살처럼 나른하고 담백한 랩을 얹었다.',
      tracks: [
        { num: '01', name: '공강 시간표', titleTrack: true, time: '3:36' },
        { num: '02', name: '남산 둘레길 (Demo Ver.)', titleTrack: false, time: '2:45' }
      ],
      lyric:
        '학점은 B+인데, 벌스는 A+ 맞으려고 밤샜어\n' +
        '오후 두 시 빈 강의실 창턱에 걸린 햇살을 접어\n' +
        '이어폰 줄을 풀듯 꼬여 있던 문장을 풀어내면\n' +
        '아무도 안 듣는 공강 시간이 내 첫 번째 무대가 돼',
      audio: {
        bpm: 88,
        // Cmaj9 -> A7sus4 -> Dm9 -> G13 (warm sunlit afternoon jazz hip-hop)
        chords: [
          [261.63, 329.63, 392.0, 493.88, 587.33],
          [220.0, 293.66, 392.0, 493.88, 523.25],
          [293.66, 349.23, 440.0, 523.25, 659.25],
          [196.0, 293.66, 349.23, 493.88, 659.25]
        ]
      }
    }
  };

  const ALBUM_ORDER = ['line2', 'midterm', 'timetable'];

  /* ------------------------------------------------------------------------
     2. HEADER SCROLL, ACTIVE NAV & MOBILE MENU
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = Array.from(document.querySelectorAll('.main-nav a'));

  function onScrollHeader() {
    if (window.scrollY > 30) {
      siteHeader.classList.add('is-scrolled');
    } else {
      siteHeader.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    mainNav.classList.toggle('is-open', !expanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('is-open');
    });
  });

  // Highlight active section in navigation
  const sectionIds = ['profile', 'dual-life', 'discography', 'live', 'notes'];
  const sectionEls = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sectionEls.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     3. SCROLL REVEAL
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     4. INTERACTIVE BIOGRAPHY TABS
     ------------------------------------------------------------------------ */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.id === `tab-${target}`);
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. WEB AUDIO LO-FI BOOM-BAP PREVIEW SYNTH
     ------------------------------------------------------------------------ */
  class LofiBeatPlayer {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.isPlaying = false;
      this.currentAlbumId = 'timetable';
      this.timerId = null;
      this.step = 0;
      this.noiseBuffer = null;
    }

    initContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.28;

        // Warm low-pass filter to emulate analog vinyl/tape warmth
        this.warmFilter = this.ctx.createBiquadFilter();
        this.warmFilter.type = 'lowpass';
        this.warmFilter.frequency.value = 2100;
        this.warmFilter.Q.value = 0.7;

        this.masterGain.connect(this.warmFilter);
        this.warmFilter.connect(this.ctx.destination);

        // Pre-build short noise buffer for soft snare & vinyl dust
        const bufferSize = this.ctx.sampleRate * 0.5;
        this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playChord(freqs, time, duration) {
      freqs.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        // Subtle analog detune
        osc.frequency.setValueAtTime(freq, time);
        osc.detune.setValueAtTime((idx - 2) * 3.5, time);

        const amp = idx === 0 ? 0.16 : 0.085;
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.linearRampToValueAtTime(amp, time + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(time);
        osc.stop(time + duration + 0.05);
      });
    }

    playKick(time) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);

      gain.gain.setValueAtTime(0.55, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + 0.25);
    }

    playSnare(time) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1350, time);
      filter.Q.value = 1.2;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.16, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      noise.start(time);
      noise.stop(time + 0.14);
    }

    playHat(time, accent = false) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(5200, time);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(accent ? 0.055 : 0.028, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      noise.start(time);
      noise.stop(time + 0.06);
    }

    scheduleStep() {
      if (!this.isPlaying) return;
      const album = ALBUMS[this.currentAlbumId];
      const stepDurationSec = 60 / album.audio.bpm / 2; // 8th notes
      const now = this.ctx.currentTime + 0.02;
      const barStep = this.step % 8; // 8 eighth notes per bar
      const chordIdx = Math.floor(this.step / 8) % album.audio.chords.length;

      // Chord hit on beat 1 (and gentle re-strike on beat 3.5)
      if (barStep === 0) {
        this.playChord(album.audio.chords[chordIdx], now, stepDurationSec * 7.2);
      } else if (barStep === 5) {
        this.playChord(album.audio.chords[chordIdx], now, stepDurationSec * 2.4);
      }

      // Classic laid-back boom-bap drum pattern
      if (barStep === 0 || barStep === 5) {
        this.playKick(now);
      }
      if (barStep === 2 || barStep === 6) {
        this.playSnare(now);
      }
      this.playHat(now, barStep % 2 === 0);

      this.step += 1;
      const swingMs = barStep % 2 === 0 ? stepDurationSec * 1060 : stepDurationSec * 940;
      this.timerId = window.setTimeout(() => this.scheduleStep(), swingMs);
    }

    play(albumId) {
      this.initContext();
      if (albumId) {
        this.currentAlbumId = albumId;
      }
      if (this.timerId) {
        clearTimeout(this.timerId);
        this.timerId = null;
      }
      this.isPlaying = true;
      this.step = 0;
      this.scheduleStep();
      syncPlayerUI();
    }

    pause() {
      this.isPlaying = false;
      if (this.timerId) {
        clearTimeout(this.timerId);
        this.timerId = null;
      }
      syncPlayerUI();
    }

    toggle(albumId) {
      if (this.isPlaying && (!albumId || albumId === this.currentAlbumId)) {
        this.pause();
      } else {
        this.play(albumId || this.currentAlbumId);
      }
    }

    cycle(direction) {
      const idx = ALBUM_ORDER.indexOf(this.currentAlbumId);
      const nextIdx = (idx + direction + ALBUM_ORDER.length) % ALBUM_ORDER.length;
      this.play(ALBUM_ORDER[nextIdx]);
    }
  }

  const player = new LofiBeatPlayer();

  // Player UI elements
  const headerAudioBtn = document.getElementById('headerAudioBtn');
  const miniPlayer = document.getElementById('miniPlayer');
  const miniCover = document.getElementById('miniCover');
  const miniTitle = document.getElementById('miniTitle');
  const miniPlayPauseBtn = document.getElementById('miniPlayPauseBtn');
  const miniPrevBtn = document.getElementById('miniPrevBtn');
  const miniNextBtn = document.getElementById('miniNextBtn');
  const miniCloseBtn = document.getElementById('miniCloseBtn');
  const modalPlayBtn = document.getElementById('modalPlayBtn');
  const modalPlayLabel = document.getElementById('modalPlayLabel');

  let activeModalAlbumId = null;

  function syncPlayerUI() {
    const album = ALBUMS[player.currentAlbumId];
    headerAudioBtn.classList.toggle('is-playing', player.isPlaying);
    miniCover.src = album.cover;
    miniTitle.textContent = album.trackDisplay;
    miniPlayPauseBtn.textContent = player.isPlaying ? '❚❚' : '▶';

    if (player.isPlaying) {
      miniPlayer.hidden = false;
    }

    if (activeModalAlbumId) {
      const isThisModalPlaying = player.isPlaying && player.currentAlbumId === activeModalAlbumId;
      modalPlayLabel.textContent = isThisModalPlaying ? '프리뷰 일시정지' : '로파이 비트 미리듣기';
      modalPlayBtn.querySelector('.btn-icon').textContent = isThisModalPlaying ? '❚❚' : '▶';
    }
  }

  headerAudioBtn.addEventListener('click', () => {
    miniPlayer.hidden = false;
    player.toggle();
  });

  document.querySelectorAll('[data-play-album]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const albumId = btn.dataset.playAlbum;
      miniPlayer.hidden = false;
      player.play(albumId);
    });
  });

  miniPlayPauseBtn.addEventListener('click', () => player.toggle());
  miniPrevBtn.addEventListener('click', () => player.cycle(-1));
  miniNextBtn.addEventListener('click', () => player.cycle(1));
  miniCloseBtn.addEventListener('click', () => {
    player.pause();
    miniPlayer.hidden = true;
  });

  /* ------------------------------------------------------------------------
     6. ALBUM DETAIL MODAL & IDENTITY SHEET LIGHTBOX
     ------------------------------------------------------------------------ */
  const albumModal = document.getElementById('albumModal');
  const closeAlbumModalBtn = document.getElementById('closeAlbumModal');
  const modalAlbumImg = document.getElementById('modalAlbumImg');
  const modalAlbumType = document.getElementById('modalAlbumType');
  const modalAlbumTitle = document.getElementById('modalAlbumTitle');
  const modalAlbumDesc = document.getElementById('modalAlbumDesc');
  const modalTracklist = document.getElementById('modalTracklist');
  const modalLyric = document.getElementById('modalLyric');

  function openAlbumModal(albumId) {
    const album = ALBUMS[albumId];
    if (!album) return;

    activeModalAlbumId = albumId;
    modalAlbumImg.src = album.cover;
    modalAlbumImg.alt = `${album.title} 앨범 커버`;
    modalAlbumType.textContent = album.type;
    modalAlbumTitle.textContent = album.title;
    modalAlbumDesc.textContent = album.desc;
    modalLyric.textContent = album.lyric;

    modalTracklist.innerHTML = album.tracks
      .map(
        (t) => `
          <li>
            <span>
              <span class="mono" style="color: var(--ink-muted); margin-right: 0.65rem;">${t.num}</span>
              ${t.name}
              ${t.titleTrack ? '<span class="track-badge">TITLE</span>' : ''}
            </span>
            <span class="track-time">${t.time}</span>
          </li>
        `
      )
      .join('');

    syncPlayerUI();
    albumModal.classList.add('is-open');
    albumModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAlbumModal() {
    albumModal.classList.remove('is-open');
    albumModal.setAttribute('aria-hidden', 'true');
    activeModalAlbumId = null;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.album-card').forEach((card) => {
    const id = card.dataset.album;
    card.addEventListener('click', () => openAlbumModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openAlbumModal(id);
      }
    });
  });

  modalPlayBtn.addEventListener('click', () => {
    if (!activeModalAlbumId) return;
    miniPlayer.hidden = false;
    player.toggle(activeModalAlbumId);
  });

  closeAlbumModalBtn.addEventListener('click', closeAlbumModal);
  albumModal.addEventListener('click', (e) => {
    if (e.target === albumModal) closeAlbumModal();
  });

  // Identity Sheet Lightbox
  const identityModal = document.getElementById('identityModal');
  const openIdentityBtn = document.getElementById('openIdentitySheet');
  const closeIdentityBtn = document.getElementById('closeIdentityModal');

  function openIdentityModal() {
    identityModal.classList.add('is-open');
    identityModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeIdentityModal() {
    identityModal.classList.remove('is-open');
    identityModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openIdentityBtn.addEventListener('click', openIdentityModal);
  closeIdentityBtn.addEventListener('click', closeIdentityModal);
  identityModal.addEventListener('click', (e) => {
    if (e.target === identityModal) closeIdentityModal();
  });

  // Global ESC key handler for modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (albumModal.classList.contains('is-open')) closeAlbumModal();
      if (identityModal.classList.contains('is-open')) closeIdentityModal();
    }
  });
})();
