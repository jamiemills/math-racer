import { MathRacer } from './game.js';
import { CARS, drawCarThumb, drawShowroom } from './cars.js';
import { CAR_DETAILS } from './carinfo.js';
import { CAR_STORIES } from './carstories.js';
import { CAR_PHOTOS } from './car-photos.js';
import { DriveControls } from './controls.js';
import { Sound } from './audio.js';
import { runConfetti } from './confetti.js';
import { fetchLeaderboard, submitScore } from './leaderboard.js';
import { buildShareCard, shareScoreImage } from './share.js';
import { getClientId, loadCar, loadName, loadSettings, loadTables, saveCar, saveName, saveSettings, saveTables } from './settings.js';
import { WORLDS, drawWorldPreview, getWorld } from './worlds.js';
import {
  addProfile,
  deleteProfile,
  getActiveProfile,
  listProfiles,
  profileStats,
  switchProfile
} from './profiles.js';
import {
  INTERIORS,
  PAINTS,
  WHEELS,
  defaultCustomisation,
  loadCustomisation,
  resetCustomisation,
  saveCustomisation
} from './customize.js';
import {
  ACHIEVEMENTS,
  addCareerPoints,
  addXp,
  awardWorldStamp,
  checkAchievements,
  chestAvailable,
  claimDailyChest,
  createMissions,
  evaluateMissions,
  loadProfile,
  medalFor,
  missionProgress,
  playerRank,
  recordBest,
  updateStreak
} from './progress.js';
import { clamp, escapeHtml, formatScore } from './util.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const TABLE_LABELS = {
  8: 'Age 8',
  10: 'Age 10',
  12: 'Age 12'
};

const settings = loadSettings();
const sound = new Sound({ enabled: settings.sound });
let selectedTables = loadTables();
let selectedCar = loadCar();
let game = null;
let currentResult = null;
let activePeriod = 'weekly';
let lastSubmissionId = null;
let submitted = false;
let toastTimer = 0;
let viewportFrame = 0;
let coachTimer = 0;
let currentMissions = [];
let rivalTarget = 0;
let rivalPassed = false;
let garagePage = 0;
let infoPage = 0;
let lastSpokenQuestion = '';
let currentShareBlob = null;
let currentShareText = '';
let shareBuildToken = 0;
let infoCarId = 'bugatti';
let customCarId = 'bugatti';
let customConfig = defaultCustomisation();
const garagePageSize = () => (window.matchMedia('(orientation: landscape) and (max-height: 560px)').matches ? 10 : 6);
let currentGarageSize = garagePageSize();
let currentInfoSize = garagePageSize();

const els = {
  app: $('#app'),
  screens: {
    home: $('#screen-home'),
    settings: $('#screen-settings'),
    world: $('#screen-world'),
    garage: $('#screen-garage'),
    customise: $('#screen-customise'),
    info: $('#screen-info'),
    cardetail: $('#screen-cardetail'),
    profiles: $('#screen-profiles'),
    accessibility: $('#screen-accessibility'),
    leaderboard: $('#screen-leaderboard'),
    game: $('#screen-game'),
    result: $('#screen-result')
  },
  playBtn: $('#play-btn'),
  mathNote: $('#math-note'),
  homeSettingsBtn: $('#home-settings-btn'),
  homeLeaderboardBtn: $('#home-leaderboard-btn'),
  homeWorldBtn: $('#home-world-btn'),
  statStreak: $('#stat-streak'),
  statBest: $('#stat-best'),
  statStickers: $('#stat-stickers'),
  statBestLabel: $('#stat-best-label'),
  luckyChest: $('#lucky-chest'),
  chestReward: $('#chest-reward'),
  chestLabel: $('#chest-label'),
  playerTitle: $('#player-title'),
  playerXp: $('#player-xp'),
  xpFill: $('#xp-fill'),
  settingChristmas: $('#setting-christmas'),
  settingsWorldName: $('#settings-world-name'),
  settingsWorldBtn: $('#settings-world-btn'),
  settingsHome: $('#settings-home'),
  worldHome: $('#world-home'),
  leaderboardHome: $('#leaderboard-home'),
  gameHome: $('#game-home'),
  worldBack: $('#world-back'),
  worldOptions: $('#world-options'),
  stickerProgress: $('#sticker-progress'),
  stickerGrid: $('#sticker-grid'),
  heroCar: $('#hero-car'),
  heroCaption: $('#hero-caption'),
  garageProgress: $('#garage-progress'),
  selectedCarThumb: $('#selected-car-thumb'),
  selectedCarName: $('#selected-car-name'),
  selectedCarMeta: $('#selected-car-meta'),
  garageBtn: $('#garage-btn'),
  customiseCarBtn: $('#customise-car-btn'),
  garageBack: $('#garage-back'),
  garageHome: $('#garage-home'),
  garageCareer: $('#garage-career'),
  garageOwned: $('#garage-owned'),
  garageGrid: $('#garage-grid'),
  garagePrev: $('#garage-prev'),
  garageNext: $('#garage-next'),
  garagePage: $('#garage-page'),
  garageCustomise: $('#garage-customise'),
  garageInfo: $('#garage-info'),
  infoBack: $('#info-back'),
  infoHome: $('#info-home'),
  infoGrid: $('#info-grid'),
  infoPrev: $('#info-prev'),
  infoNext: $('#info-next'),
  infoPage: $('#info-page'),
  cardetailBack: $('#cardetail-back'),
  cardetailHome: $('#cardetail-home'),
  carPhoto: $('#car-photo'),
  carPhotoCredit: $('#car-photo-credit'),
  carDetailName: $('#car-detail-name'),
  carDetailMeta: $('#car-detail-meta'),
  carSpecs: $('#car-specs'),
  carFact: $('#car-fact'),
  carStory: $('#car-story'),
  carDetailBack: $('#car-detail-back'),
  carDetailCustomise: $('#car-detail-customise'),
  customiseBack: $('#customise-back'),
  customiseHome: $('#customise-home'),
  customisePreview: $('#customise-preview'),
  customiseName: $('#customise-name'),
  paintSwatches: $('#paint-swatches'),
  interiorSwatches: $('#interior-swatches'),
  wheelOptions: $('#wheel-options'),
  customiseConvertible: $('#customise-convertible'),
  customiseReset: $('#customise-reset'),
  customiseDone: $('#customise-done'),
  resultCar: $('#result-car'),
  resultMedal: $('#result-medal'),
  resultPb: $('#result-pb'),
  resultXp: $('#result-xp'),
  resultPerfect: $('#result-perfect'),
  missionsCard: $('#missions-card'),
  missionList: $('#mission-list'),
  missionReward: $('#mission-reward'),
  stickersCard: $('#stickers-card'),
  newStickers: $('#new-stickers'),
  settingsBack: $('#settings-back'),
  settingMath: $('#setting-math'),
  settingModern: $('#setting-modern'),
  settingSound: $('#setting-sound'),
  settingMotion: $('#setting-motion'),
  settingKoala: $('#setting-koala'),
  settingsProfileBtn: $('#settings-profile-btn'),
  currentProfileName: $('#current-profile-name'),
  settingsAccessBtn: $('#settings-access-btn'),
  installAppBtn: $('#install-app-btn'),
  profilesBack: $('#profiles-back'),
  profilesHome: $('#profiles-home'),
  profileList: $('#profile-list'),
  profileForm: $('#profile-form'),
  profileNameInput: $('#profile-name-input'),
  profileLimit: $('#profile-limit'),
  accessBack: $('#access-back'),
  accessHome: $('#access-home'),
  accessLeft: $('#access-left'),
  accessLarge: $('#access-large'),
  accessRead: $('#access-read'),
  accessContrast: $('#access-contrast'),
  leaderboardBack: $('#leaderboard-back'),
  tabWeekly: $('#tab-weekly'),
  tabAll: $('#tab-all'),
  resetNote: $('#reset-note'),
  boardList: $('#board-list'),
  boardStatus: $('#board-status'),
  boardRefresh: $('#board-refresh'),
  scene: $('#scene'),
  steeringWheel: $('#steering-wheel'),
  pedalGo: $('#pedal-go'),
  pedalSlow: $('#pedal-slow'),
  hudSpeed: $('#hud-speed'),
  gameMute: $('#game-mute'),
  gamePause: $('#game-pause'),
  hudTime: $('#hud-time'),
  hudScore: $('#hud-score'),
  questionCard: $('#question-card'),
  questionText: $('#question-text'),
  questionBar: $('#question-bar'),
  chipCombo: $('#chip-combo'),
  chipShield: $('#chip-shield'),
  chipMagnet: $('#chip-magnet'),
  chipBoost: $('#chip-boost'),
  chipTable: $('#chip-table'),
  chipMission: $('#chip-mission'),
  chipRival: $('#chip-rival'),
  rivalLabel: $('#rival-label'),
  rivalFill: $('#rival-fill'),
  hornBtn: $('#horn-btn'),
  coach: $('#coach'),
  coachText: $('#coach-text'),
  pauseOverlay: $('#pause-overlay'),
  resumeBtn: $('#resume-btn'),
  quitBtn: $('#quit-btn'),
  resultScore: $('#result-score'),
  resultTable: $('#result-table'),
  breakdown: $('#breakdown'),
  submitCard: $('#submit-card'),
  nameInput: $('#name-input'),
  submitScoreBtn: $('#submit-score-btn'),
  submitNote: $('#submit-note'),
  practiceNote: $('#practice-note'),
  againBtn: $('#again-btn'),
  resultHomeBtn: $('#result-home-btn'),
  resultBoardBtn: $('#result-board-btn'),
  shareBtn: $('#share-btn'),
  confettiCanvas: $('#confetti-canvas'),
  toast: $('#toast')
};

const tableButtons = $$('.table-option');

const controls = new DriveControls({
  wheelCanvas: els.steeringWheel,
  goButton: els.pedalGo,
  slowButton: els.pedalSlow
});
let controlFrame = 0;
let controlLast = 0;

function controlLoop(now) {
  if (!game || !game.isActive()) {
    controlFrame = 0;
    return;
  }
  const dt = Math.min(0.1, Math.max(0, (now - controlLast) / 1000));
  controlLast = now;
  controls.update(dt);
  game.setControls(controls.getInput());
  controlFrame = requestAnimationFrame(controlLoop);
}

function startControlLoop() {
  if (controlFrame) return;
  controlLast = performance.now();
  controlFrame = requestAnimationFrame(controlLoop);
}

function stopControlLoop() {
  if (controlFrame) cancelAnimationFrame(controlFrame);
  controlFrame = 0;
}

function setText(element, value) {
  if (element && element.textContent !== value) element.textContent = value;
}

function showToast(message) {
  if (!els.toast) return;
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2600);
}

function haptic(ms) {
  if (typeof navigator.vibrate === 'function') navigator.vibrate(ms);
}

function showScreen(name) {
  for (const [key, screen] of Object.entries(els.screens)) screen.hidden = key !== name;
  els.app.dataset.screen = name;
  els.app.scrollTop = 0;
}

function updateMathNote() {
  els.mathNote.textContent = settings.mathEnabled
    ? 'Math questions are on. Pick an age level and race!'
    : 'Math questions are off. Practice mode, no leaderboard.';
  els.mathNote.classList.toggle('is-off', !settings.mathEnabled);
}

function updateMuteButton() {
  els.gameMute.classList.toggle('is-muted', !settings.sound);
  els.gameMute.setAttribute('aria-pressed', String(settings.sound));
  els.settingSound.checked = settings.sound;
}

function syncSettingsUi() {
  els.settingMath.checked = settings.mathEnabled;
  els.settingModern.checked = settings.modernStyle;
  els.settingSound.checked = settings.sound;
  els.settingMotion.checked = settings.calmMotion;
  els.settingChristmas.checked = settings.christmas;
  els.settingKoala.checked = settings.koala;
  els.accessLeft.checked = settings.leftHanded;
  els.accessLarge.checked = settings.largeText;
  els.accessRead.checked = settings.readQuestions;
  els.accessContrast.checked = settings.highContrast;
  renderProfileName();
  updateMuteButton();
  updateMathNote();
  renderWorldSelection();
}

function setSoundEnabled(enabled) {
  settings.sound = enabled;
  saveSettings(settings);
  sound.setEnabled(enabled);
  updateMuteButton();
  if (!enabled) {
    sound.stopEngine();
    sound.stopMusic();
  } else if (game?.phase === 'racing') {
    sound.startEngine();
    sound.startMusic();
  }
}

function coachSay(message, duration = 1900) {
  if (!els.coach) return;
  els.coachText.textContent = message;
  els.coach.hidden = false;
  clearTimeout(coachTimer);
  coachTimer = setTimeout(() => {
    els.coach.hidden = true;
  }, duration);
}

function hideCoach() {
  clearTimeout(coachTimer);
  if (els.coach) els.coach.hidden = true;
}

function renderHomeStats(profile = loadProfile()) {
  setText(els.statStreak, String(profile.streakCount));
  const levelBest = profile.bestByLevel?.[selectedTables] ?? 0;
  setText(els.statBest, formatScore(levelBest));
  setText(els.statBestLabel, `age ${selectedTables} best`);
  setText(els.statStickers, `${profile.achievements.length}/${ACHIEVEMENTS.length}`);
  const rank = playerRank(profile.xp);
  setText(els.playerTitle, rank.title);
  setText(els.playerXp, rank.next ? `${profile.xp}/${rank.next} XP` : `${profile.xp} XP`);
  if (els.xpFill) els.xpFill.style.width = `${Math.round(rank.progress * 100)}%`;
  const available = chestAvailable();
  if (els.luckyChest) {
    els.luckyChest.disabled = !available;
    els.luckyChest.classList.toggle('is-claimed', !available);
  }
  setText(els.chestReward, available ? 'GIFT' : 'DONE');
  setText(els.chestLabel, available ? 'daily gift' : 'come back tomorrow');
}

function hardHome() {
  const url = new URL(window.location.href);
  url.searchParams.set('fresh', String(Date.now()));
  window.location.replace(url.toString());
}

function updateRival(state) {
  if (!els.chipRival) return;
  if (!rivalTarget) {
    els.chipRival.hidden = true;
    return;
  }
  els.chipRival.hidden = false;
  const progress = clamp(state.score / rivalTarget, 0, 1);
  els.rivalFill.style.width = `${(progress * 100).toFixed(1)}%`;
  setText(els.rivalLabel, `PB ${formatScore(rivalTarget)}`);
  if (!rivalPassed && state.score >= rivalTarget) {
    rivalPassed = true;
    sound.cheer();
    coachSay('Record pace!');
  }
}

function updateWorldStamps() {
  if (!els.worldOptions) return;
  const profile = loadProfile();
  for (const button of $$('.world-option', els.worldOptions)) {
    const stamped = profile.worldStamps.includes(button.dataset.world);
    button.classList.toggle('is-stamped', stamped);
    const stamp = button.querySelector('.world-stamp');
    if (stamp) {
      stamp.hidden = !stamped;
      stamp.textContent = stamped ? '✓ Stamped' : '';
    }
  }
}

function stickerCard(achievement, unlocked) {
  return `<div class="sticker${unlocked ? '' : ' is-locked'}">
    <span class="sticker-icon" aria-hidden="true">${unlocked ? '✓' : '?'}</span>
    <span class="sticker-name">${escapeHtml(achievement.name)}</span>
  </div>`;
}

function renderStickerBook() {
  const profile = loadProfile();
  if (!els.stickerGrid) return;
  els.stickerGrid.innerHTML = ACHIEVEMENTS.map((achievement) =>
    stickerCard(achievement, profile.achievements.includes(achievement.id))
  ).join('');
  setText(els.stickerProgress, `${profile.achievements.length} of ${ACHIEVEMENTS.length} stickers · ${profile.coins} coins`);
}

function worldName(id) {
  return getWorld(id).name;
}

function renderWorldSelection() {
  if (!els.worldOptions) return;
  for (const button of $$('.world-option', els.worldOptions)) {
    const active = button.dataset.world === settings.world;
    button.classList.toggle('is-selected', active);
    button.setAttribute('aria-checked', String(active));
  }
  setText(els.settingsWorldName, worldName(settings.world));
}

function renderWorldOptions() {
  if (!els.worldOptions) return;
  if (els.worldOptions.childElementCount === 0) {
    els.worldOptions.innerHTML = WORLDS.map(
      (world) => `<button class="world-option" data-world="${world.id}" role="radio" aria-checked="false">
        <canvas class="world-thumb" data-world-canvas="${world.id}" width="320" height="190"></canvas>
        <span class="world-name">${escapeHtml(world.name)}</span>
        <span class="world-blurb">${escapeHtml(world.blurb)}</span>
        <span class="world-stamp" hidden></span>
      </button>`
    ).join('');
    for (const button of $$('.world-option', els.worldOptions)) {
      button.addEventListener('click', () => {
        settings.world = button.dataset.world;
        if (settings.world === 'christmas' && !settings.christmas) {
          settings.christmas = true;
          els.settingChristmas.checked = true;
          applyFestiveTheme();
        }
        saveSettings(settings);
        renderWorldSelection();
        sound.click();
        showToast(`${worldName(settings.world)} selected`);
      });
    }
  }
  for (const canvas of $$('.world-thumb', els.worldOptions)) {
    drawWorldPreview(canvas, canvas.dataset.worldCanvas);
  }
  renderWorldSelection();
  updateWorldStamps();
}

function openWorldScreen() {
  renderWorldOptions();
  showScreen('world');
}

function applyFestiveTheme() {
  document.body.classList.toggle('is-festive', settings.christmas);
  sound.setFestive(settings.christmas);
}

function applyTheme(rerender = false) {
  const modern = settings.modernStyle;
  document.documentElement.dataset.theme = modern ? 'modern' : 'classic';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', modern ? '#07101f' : '#4fb6ff');
  if (rerender) {
    renderSelectedCar();
    if (!els.screens.garage.hidden) renderGarage();
  }
}

function applyAccessibility() {
  document.body.classList.toggle('is-southpaw', settings.leftHanded);
  document.body.classList.toggle('is-large-text', settings.largeText);
  document.body.classList.toggle('is-high-contrast', settings.highContrast);
  if (!settings.readQuestions) stopSpeech();
}

function stopSpeech() {
  lastSpokenQuestion = '';
  if (typeof speechSynthesis !== 'undefined') {
    try {
      speechSynthesis.cancel();
    } catch {
      void 0;
    }
  }
}

function speakQuestion(text) {
  if (!settings.readQuestions || typeof speechSynthesis === 'undefined' || !text) return;
  if (text === lastSpokenQuestion) return;
  lastSpokenQuestion = text;
  const spoken = text.replace('×', 'times').replace('=', 'equals').replace('?', 'what');
  try {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(spoken);
    utterance.lang = 'en-GB';
    utterance.rate = 0.95;
    utterance.pitch = 1.05;
    speechSynthesis.speak(utterance);
  } catch {
    void 0;
  }
}

function renderProfileName() {
  setText(els.currentProfileName, getActiveProfile().name);
}

function renderProfiles() {
  const profiles = listProfiles();
  const active = getActiveProfile();
  els.profileList.innerHTML = profiles
    .map((profile) => {
      const stats = profileStats(profile.id);
      const isActive = profile.id === active.id;
      return `<div class="profile-card${isActive ? ' is-active' : ''}">
        <span class="profile-avatar" style="--profile-color:${profile.color}">${escapeHtml(
          profile.name.slice(0, 1).toUpperCase()
        )}</span>
        <span class="profile-main">
          <strong>${escapeHtml(profile.name)}</strong>
          <small>${formatScore(stats.careerPoints)} career pts · ${stats.stickers} stickers</small>
        </span>
        ${
          isActive
            ? '<span class="profile-current">Playing</span>'
            : `<button class="btn btn-play profile-play" data-switch-profile="${profile.id}" type="button">Play</button>
               <button class="profile-delete" data-delete-profile="${profile.id}" type="button" aria-label="Delete ${escapeHtml(
                 profile.name
               )}">×</button>`
        }
      </div>`;
    })
    .join('');
  if (profiles.length >= 6) {
    els.profileNameInput.disabled = true;
    els.profileForm.querySelector('button').disabled = true;
    setText(els.profileLimit, 'Six players is the limit on this device.');
  } else {
    els.profileNameInput.disabled = false;
    els.profileForm.querySelector('button').disabled = false;
    setText(els.profileLimit, 'Up to six players.');
  }
}

function updateMissionUi(state, suppressed = false) {
  if (!els.chipMission) return;
  if (!currentMissions.length) {
    els.chipMission.hidden = true;
    return;
  }
  for (const mission of currentMissions) {
    if (!mission.done && (Number(state[mission.stat]) || 0) >= mission.target) {
      mission.done = true;
      sound.cheer();
      coachSay('Mission complete!');
    }
  }
  const active = currentMissions.find((mission) => !mission.done);
  if (!active || suppressed) {
    els.chipMission.hidden = true;
    if (active) els.chipMission.textContent = '';
    return;
  }
  const value = missionProgress(active, state);
  els.chipMission.hidden = false;
  els.chipMission.textContent = `${active.label} (${value}/${active.target})`;
}

function carName(id) {
  return CARS.find((car) => car.id === id)?.name ?? 'Bugatti Chiron';
}

function carMeta(id = selectedCar) {
  return CARS.find((car) => car.id === id) ?? CARS[0];
}

function isCarUnlocked(car, profile = loadProfile()) {
  return profile.careerPoints >= (car.unlock ?? 0);
}

function ownedCarCount(profile = loadProfile()) {
  return CARS.filter((car) => isCarUnlocked(car, profile)).length;
}

function ensureSelectedCar() {
  const meta = carMeta();
  if (!isCarUnlocked(meta)) {
    selectedCar = 'bugatti';
    saveCar(selectedCar);
  }
}

function renderSelectedCar() {
  ensureSelectedCar();
  const meta = carMeta();
  const custom = loadCustomisation(meta.id);
  setText(els.selectedCarName, meta.name);
  setText(
    els.selectedCarMeta,
    `${meta.country} · ${meta.type === 'f1' ? 'Formula 1' : 'Sports car'}${settings.koala ? ' · Koala aboard' : ''}`
  );
  const renderConfig = { ...custom, koala: settings.koala };
  if (els.selectedCarThumb) drawCarThumb(els.selectedCarThumb, meta.id, renderConfig, settings.modernStyle);
  if (els.heroCaption) els.heroCaption.textContent = meta.name;
  if (els.heroCar) drawShowroom(els.heroCar, meta.id, renderConfig);
  controls.setAccent(custom.paint && custom.paint !== 'stock' ? custom.paint : meta.accent);
  const profile = loadProfile();
  setText(els.garageProgress, `Career ${formatScore(profile.careerPoints)} pts`);
}

function renderGarage() {
  const profile = loadProfile();
  currentGarageSize = garagePageSize();
  const pages = Math.max(1, Math.ceil(CARS.length / currentGarageSize));
  garagePage = clamp(garagePage, 0, pages - 1);
  const startIndex = garagePage * currentGarageSize;
  const pageCars = CARS.slice(startIndex, startIndex + currentGarageSize);
  els.garageGrid.classList.toggle('is-few', pageCars.length <= 3);
  setText(els.garageCareer, `Career ${formatScore(profile.careerPoints)} pts`);
  setText(els.garageOwned, `${ownedCarCount(profile)} / ${CARS.length} cars`);
  els.garageGrid.innerHTML = pageCars
    .map((car) => {
      const unlocked = isCarUnlocked(car, profile);
      const selected = car.id === selectedCar;
      return `<button class="garage-card${selected ? ' is-selected' : ''}${unlocked ? '' : ' is-locked'}" data-car="${car.id}" type="button">
        <canvas class="garage-thumb" data-car-canvas="${car.id}" width="320" height="190"></canvas>
        <span class="garage-name">${escapeHtml(car.name)}</span>
        <span class="garage-meta">${escapeHtml(car.country)}${car.type === 'f1' ? ' · F1' : ''}</span>
        <span class="garage-status">${
          unlocked ? (selected ? 'Selected' : 'Tap to select') : `Unlock at ${formatScore(car.unlock)} pts`
        }</span>
      </button>`;
    })
    .join('');
  for (const canvas of $$('.garage-thumb', els.garageGrid)) {
    const id = canvas.dataset.carCanvas;
    const config = { ...loadCustomisation(id), koala: settings.koala && id === selectedCar };
    drawCarThumb(canvas, id, config, settings.modernStyle);
  }
  setText(els.garagePage, `Page ${garagePage + 1} / ${pages}`);
  els.garagePrev.disabled = garagePage === 0;
  els.garageNext.disabled = garagePage >= pages - 1;
}

function openGarage() {
  const index = CARS.findIndex((car) => car.id === selectedCar);
  garagePage = Math.max(0, Math.floor(index / garagePageSize()));
  showScreen('garage');
  renderGarage();
}

function renderInfo() {
  currentInfoSize = garagePageSize();
  const pages = Math.max(1, Math.ceil(CARS.length / currentInfoSize));
  infoPage = clamp(infoPage, 0, pages - 1);
  const startIndex = infoPage * currentInfoSize;
  const pageCars = CARS.slice(startIndex, startIndex + currentInfoSize);
  els.infoGrid.innerHTML = pageCars
    .map((car) => {
      const photo = CAR_PHOTOS[car.id];
      return `<button class="info-card" data-info-car="${car.id}" type="button">
        ${
          photo
            ? `<img class="info-photo" src="${photo.file}" alt="${escapeHtml(car.name)} rear view" loading="lazy">`
            : `<span class="info-photo info-placeholder">No free photo</span>`
        }
        <span class="info-name">${escapeHtml(car.name)}</span>
        <span class="info-meta">${escapeHtml(car.country)}${car.type === 'f1' ? ' · F1' : ''}</span>
      </button>`;
    })
    .join('');
  setText(els.infoPage, `Page ${infoPage + 1} / ${pages}`);
  els.infoPrev.disabled = infoPage === 0;
  els.infoNext.disabled = infoPage >= pages - 1;
}

function openInfo() {
  showScreen('info');
  renderInfo();
}

function openCarDetail(id) {
  infoCarId = id;
  const car = carMeta(id);
  const detail = CAR_DETAILS[id] ?? {};
  const photo = CAR_PHOTOS[id];
  if (els.carPhoto) {
    if (photo) {
      els.carPhoto.src = photo.file;
      els.carPhoto.alt = `${car.name} photo`;
      els.carPhoto.hidden = false;
    } else {
      els.carPhoto.removeAttribute('src');
      els.carPhoto.hidden = true;
    }
  }
  if (els.carPhotoCredit) {
    if (photo) {
      const license = photo.licenseUrl
        ? `<a href="${escapeHtml(photo.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(photo.license)}</a>`
        : escapeHtml(photo.license);
      els.carPhotoCredit.innerHTML = `<a href="${escapeHtml(photo.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
        photo.title.replace(/^File:/, '')
      )}</a> · ${escapeHtml(photo.author)} · ${license} · Wikimedia Commons`;
    } else {
      els.carPhotoCredit.textContent = 'No free-licensed photo available yet.';
    }
  }
  setText(els.carDetailName, car.name);
  setText(
    els.carDetailMeta,
    `${car.country} · ${car.type === 'f1' ? 'Formula 1' : 'Sports car'} · ${
      car.unlock > 0 ? `Unlocks at ${formatScore(car.unlock)} career points` : 'Starter car'
    }`
  );
  const profile = loadProfile();
  const unlocked = isCarUnlocked(car, profile);
  const specs = [
    ['Maker', detail.maker ?? car.country, true],
    ['Years', detail.years ?? '—', true],
    ['Engine', detail.engine ?? '—', false],
    ['Power', detail.power ?? '—', false],
    ['Torque', detail.torque ?? '—', true],
    ['Top speed', detail.topSpeed ?? '—', false],
    ['0–100 km/h', detail.accel ?? '—', true],
    ['Drivetrain', detail.drivetrain ?? '—', true],
    ['Category', car.type === 'f1' ? 'Formula 1' : car.id === 'golf' ? 'Hot hatch' : 'Sports car', true],
    ['Availability', unlocked ? 'Unlocked' : `Locked · ${formatScore(car.unlock)} pts`, false]
  ];
  els.carSpecs.innerHTML = specs
    .map(
      ([label, value, optional]) =>
        `<div class="spec-row${optional ? ' spec-optional' : ''}"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`
    )
    .join('');
  setText(els.carFact, detail.fact ?? 'No extra facts yet.');
  const story = CAR_STORIES[id] ?? [];
  els.carStory.innerHTML = story.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('');
  if (els.carDetailCustomise) {
    els.carDetailCustomise.disabled = !unlocked;
    els.carDetailCustomise.textContent = unlocked ? 'Customise' : 'Locked';
  }
  showScreen('cardetail');
}

function renderCustomise() {
  const meta = carMeta(customCarId);
  const convertibleAllowed = meta.type !== 'f1' && meta.id !== 'golf';
  if (!convertibleAllowed) customConfig.convertible = false;
  setText(els.customiseName, `${meta.name} · ${meta.country}`);
  els.customiseConvertible.checked = customConfig.convertible;
  els.customiseConvertible.disabled = !convertibleAllowed;
  els.paintSwatches.innerHTML =
    `<button class="swatch swatch-stock${customConfig.paint === 'stock' ? ' is-selected' : ''}" data-paint="stock" type="button" aria-label="Stock paint" title="Stock paint" style="--swatch:${meta.accent}"></button>` +
    PAINTS.map(
      (paint) =>
        `<button class="swatch${customConfig.paint === paint.hex ? ' is-selected' : ''}" data-paint="${paint.hex}" type="button" aria-label="${paint.name}" title="${paint.name}" style="--swatch:${paint.hex}"></button>`
    ).join('');
  els.interiorSwatches.innerHTML = INTERIORS.map(
    (interior) =>
      `<button class="swatch${customConfig.interior === interior.hex ? ' is-selected' : ''}" data-interior="${interior.hex}" type="button" aria-label="${interior.name}" title="${interior.name}" style="--swatch:${interior.hex}"></button>`
  ).join('');
  els.wheelOptions.innerHTML = WHEELS.map(
    (wheel) =>
      `<button class="wheel-chip${customConfig.wheels === wheel.id ? ' is-selected' : ''}" data-wheel="${wheel.id}" type="button">
        <i style="--wheel:${wheel.rim};--caliper:${wheel.caliper}"></i>${wheel.name}
      </button>`
  ).join('');
  if (els.customisePreview) drawShowroom(els.customisePreview, customCarId, { ...customConfig, koala: settings.koala });
}

function openCustomise() {
  customCarId = selectedCar;
  customConfig = loadCustomisation(customCarId);
  showScreen('customise');
  renderCustomise();
}

function applyCustomisation() {
  customConfig = saveCustomisation(customCarId, customConfig);
  renderCustomise();
  if (!els.screens.garage.hidden) renderGarage();
  renderSelectedCar();
}

function renderTableSelection() {
  for (const button of tableButtons) {
    const active = Number(button.dataset.tables) === selectedTables;
    button.classList.toggle('is-selected', active);
    button.setAttribute('aria-checked', String(active));
  }
}

function tableLabel(tables) {
  return TABLE_LABELS[tables] ?? `${tables} times table`;
}

function ensureGame() {
  if (game) return game;
  game = new MathRacer(els.scene, {
    onState: updateHud,
    onEvent: handleGameEvent,
    onFinish: handleFinish
  });
  return game;
}

function updateHud(state) {
  setText(els.hudTime, String(Math.max(0, Math.ceil(state.timeLeftMs / 1000))));
  setText(els.hudScore, formatScore(state.score));
  setText(els.hudSpeed, String(state.speedKph ?? 0));
  setText(els.chipTable, `${state.tables}yo`);

  const question = state.question;
  els.questionCard.hidden = !question;
  if (question) {
    setText(els.questionText, question.text);
    els.questionBar.style.transform = `scaleX(${clamp(question.progress, 0, 1).toFixed(3)})`;
    speakQuestion(question.text);
  }

  const suppressChips = Boolean(question);
  els.chipCombo.hidden = suppressChips || state.combo < 2;
  if (state.combo >= 2) setText(els.chipCombo, `Combo x${state.combo}`);
  els.chipShield.hidden = suppressChips || !state.shield;
  els.chipMagnet.hidden = suppressChips || !state.magnet;
  els.chipBoost.hidden = suppressChips || !state.boost;

  updateMissionUi(state, suppressChips);
  if (suppressChips) els.chipRival.hidden = true;
  else updateRival(state);

  if (state.phase === 'racing') {
    sound.setEngineSpeed(clamp((state.speedKph ?? 0) / 280, 0, 1));
  }
}

function handleGameEvent(name, payload) {
  switch (name) {
    case 'countdown':
      sound.countdown(payload === 1);
      break;
    case 'go':
      sound.go();
      sound.startEngine();
      sound.startMusic();
      coachSay('Go go go!', 1200);
      break;
    case 'coin':
      sound.coin();
      break;
    case 'correct':
      sound.correct();
      haptic(20);
      coachSay(['Nice one!', 'Math wizard!', 'Spot on!', 'Brilliant!'][Math.floor(Math.random() * 4)]);
      break;
    case 'hattrick':
      sound.cheer();
      coachSay(`Hat-trick x${payload}! Shield on!`);
      break;
    case 'combo':
      sound.cheer();
      coachSay(`Combo x${payload}!`);
      break;
    case 'golden':
      sound.cheer();
      coachSay('Golden gate! Bonus coins!');
      break;
    case 'gift':
      sound.powerup();
      if (settings.christmas) sound.bell();
      coachSay('A gift!');
      break;
    case 'giftCoins':
      sound.coin();
      break;
    case 'diamond':
      sound.bell();
      coachSay('A diamond! +5 coins');
      break;
    case 'boostpad':
      sound.powerup();
      coachSay('Boost pad!');
      break;
    case 'near':
      sound.click();
      break;
    case 'landing':
      coachSay('Smooth landing!');
      break;
    case 'speed':
      coachSay(`Speed ${payload} km/h!`);
      break;
    case 'turbostart':
      sound.cheer();
      coachSay('TURBO START!');
      break;
    case 'horn':
      sound.horn();
      break;
    case 'drift':
      sound.click();
      break;
    case 'wrong':
      sound.wrong();
      break;
    case 'crash':
      sound.crash();
      haptic(40);
      break;
    case 'splash':
      sound.splash();
      break;
    case 'jump':
      sound.jump();
      break;
    case 'powerup':
      sound.powerup();
      break;
    case 'shieldPop':
      sound.shieldPop();
      break;
    default:
      break;
  }
}

function startRace() {
  sound.unlock();
  sound.click();
  ensureGame();
  showScreen('game');
  els.pauseOverlay.hidden = true;
  els.questionCard.hidden = true;
  currentResult = null;
  submitted = false;
  lastSubmissionId = null;
  currentMissions = createMissions();
  if (els.shareBtn) {
    els.shareBtn.disabled = true;
    els.shareBtn.textContent = 'Share';
  }
  stopSpeech();
  hideCoach();
  if (els.chipMission) els.chipMission.hidden = true;
  const profile = loadProfile();
  rivalTarget = profile.bestByLevel?.[selectedTables] ?? 0;
  rivalPassed = false;
  if (els.chipRival) {
    els.chipRival.hidden = !rivalTarget;
    els.rivalFill.style.width = '0%';
    setText(els.rivalLabel, rivalTarget ? `PB ${formatScore(rivalTarget)}` : 'PB');
  }
  ensureSelectedCar();
  game.start({
    tables: selectedTables,
    mathEnabled: settings.mathEnabled,
    calmMotion: settings.calmMotion,
    carId: selectedCar,
    customization: { ...loadCustomisation(selectedCar), koala: settings.koala },
    fontFamily: settings.modernStyle
      ? '"Manrope", "Segoe UI", system-ui, sans-serif'
      : '"Trebuchet MS", "Segoe UI", sans-serif',
    worldId: settings.world,
    christmas: settings.christmas
  });
  controls.reset();
  controls.setEnabled(true);
  startControlLoop();
  coachSay('Drag the wheel · hold GO when the lights turn green!', 2800);
  requestAnimationFrame(() => game.scheduleResize());
}

function pauseRace() {
  if (!game || !game.isActive()) return;
  game.pause();
  stopSpeech();
  hideCoach();
  controls.setEnabled(false);
  stopControlLoop();
  sound.stopEngine();
  sound.stopMusic();
  sound.suspend();
  els.pauseOverlay.hidden = false;
}

function resumeRace() {
  if (!game || game.phase !== 'paused') return;
  sound.unlock();
  sound.resume();
  els.pauseOverlay.hidden = true;
  controls.setEnabled(true);
  startControlLoop();
  game.resume();
  if (game.phase === 'racing') {
    sound.startEngine();
    sound.startMusic();
  }
}

function quitRace() {
  if (game) game.stop();
  stopSpeech();
  hideCoach();
  controls.setEnabled(false);
  stopControlLoop();
  sound.stopEngine();
  sound.stopMusic();
  sound.resume();
  els.pauseOverlay.hidden = true;
  showScreen('home');
}

async function prepareShareCard(result) {
  shareBuildToken += 1;
  const token = shareBuildToken;
  currentShareBlob = null;
  currentShareText = '';
  if (els.shareBtn) {
    els.shareBtn.disabled = true;
    els.shareBtn.textContent = 'Preparing…';
  }
  try {
    const profile = loadProfile();
    const car = carMeta(result.carId ?? selectedCar);
    const custom = { ...loadCustomisation(car.id), koala: settings.koala };
    const blob = await buildShareCard({
      carId: car.id,
      custom,
      result,
      carName: car.name,
      levelLabel: tableLabel(result.tables),
      worldName: worldName(result.worldId ?? settings.world),
      playerName: loadName() || getActiveProfile().name,
      stickerCount: profile.achievements.length,
      newStickerNames: (result.newAchievements ?? []).map((item) => item.name),
      medal: result.medal?.label ?? ''
    });
    if (token !== shareBuildToken) return;
    currentShareBlob = blob;
    currentShareText = `${loadName() || getActiveProfile().name} scored ${formatScore(
      result.score
    )} in Math Racer (${tableLabel(result.tables)}) with the ${car.name}! Can you beat it? ${window.location.origin}`;
    if (els.shareBtn) {
      els.shareBtn.disabled = false;
      els.shareBtn.textContent = 'Share';
    }
  } catch {
    if (token === shareBuildToken && els.shareBtn) {
      els.shareBtn.disabled = true;
      els.shareBtn.textContent = 'Share';
    }
  }
}

async function handleShare() {
  if (!currentShareBlob) {
    showToast('The score card is still being prepared.');
    return;
  }
  const outcome = await shareScoreImage(currentShareBlob, { text: currentShareText });
  if (outcome === 'downloaded') showToast('Score card downloaded');
  else if (outcome === 'shared') showToast('Score shared!');
}

function handleFinish(result) {
  controls.setEnabled(false);
  stopControlLoop();
  stopSpeech();
  hideCoach();
  sound.stopEngine();
  sound.stopMusic();
  sound.resume();
  sound.finish();
  els.pauseOverlay.hidden = true;

  const missionStats = {
    coins: result.coins,
    correct: result.correct,
    jumps: result.jumps,
    drift: result.drift,
    nearMiss: result.nearMiss,
    topSpeed: result.topSpeed,
    gifts: result.gifts,
    goldenCorrect: result.goldenCorrect
  };
  const missionResult = evaluateMissions(currentMissions, missionStats);
  const best = recordBest(result.score, result.tables);
  const achievements = checkAchievements(result);
  const medal = medalFor(result.score);
  const xpGain = Math.round(result.score / 80) + result.correct * 3 + (result.perfectRun ? 15 : 0);
  const xpResult = addXp(xpGain);
  const stamp = awardWorldStamp(result.worldId ?? settings.world);
  const beforeCareer = loadProfile().careerPoints;
  const careerProfile = addCareerPoints(result.score);
  const newlyUnlockedCars = CARS.filter(
    (car) => car.unlock > beforeCareer && car.unlock <= careerProfile.careerPoints
  );

  result.missions = currentMissions;
  result.missionStats = missionStats;
  result.missionResult = missionResult;
  result.isPB = best.isLevelPB;
  result.previousBest = best.previousLevelBest;
  result.levelBest = best.levelBest;
  result.newAchievements = achievements.unlocked;
  result.medal = medal;
  result.xpGained = xpGain;
  result.rank = xpResult.rank;
  result.leveledUp = xpResult.leveledUp;
  result.newStamp = stamp.isNew;
  result.newCars = newlyUnlockedCars;
  result.careerPoints = careerProfile.careerPoints;
  result.worldId = result.worldId ?? settings.world;
  result.festive = result.festive ?? settings.christmas;

  currentResult = result;
  submitted = false;
  lastSubmissionId = null;
  renderResult(result);
  void prepareShareCard(result);
  renderHomeStats();
  renderStickerBook();
  renderSelectedCar();
  updateWorldStamps();
  showScreen('result');
  if (!(game?.calm) || result.isPB) runConfetti(els.confettiCanvas);
  if (result.newCars.length > 0) {
    const first = result.newCars[0];
    showToast(
      result.newCars.length === 1
        ? `New car unlocked: ${first.name}!`
        : `${result.newCars.length} new cars unlocked, starting with ${first.name}!`
    );
  } else if (result.leveledUp) {
    showToast(`Level up! ${result.rank.title}`);
  } else if (result.newStamp) {
    showToast(`${worldName(result.worldId)} stamp earned! +10 coins`);
  } else if (result.newAchievements.length > 0) {
    showToast(`New sticker${result.newAchievements.length > 1 ? 's' : ''} unlocked!`);
  } else if (result.isPB) {
    showToast('New personal best!');
  }
}

function renderResult(result) {
  setText(els.resultScore, formatScore(result.score));
  setText(els.resultTable, tableLabel(result.tables));
  setText(els.resultCar, carName(result.carId));
  const rows = [
    ['Distance', `${formatScore(Math.floor(result.distance / 10))} pts`],
    ['Coins', `${result.coins} × 25`],
    ['Correct', `${result.correct} × 100`],
    ['Jumps', `${result.jumps} × 40`],
    ['Drift', `${formatScore(result.drift)} pts`],
    ['Top speed', `${result.topSpeed ?? 0} km/h`]
  ];
  els.breakdown.innerHTML = rows
    .map(
      ([label, value]) =>
        `<div class="breakdown-row"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`
    )
    .join('');
  els.submitCard.hidden = !result.mathEnabled;
  els.practiceNote.hidden = result.mathEnabled;
  els.submitNote.textContent = '';
  els.submitNote.classList.remove('is-error');
  els.submitScoreBtn.disabled = false;
  els.submitScoreBtn.textContent = 'Submit score';
  els.nameInput.value = loadName() || getActiveProfile().name;

  if (els.resultMedal) {
    els.resultMedal.hidden = !result.medal;
    els.resultMedal.className = 'medal';
    if (result.medal) {
      els.resultMedal.textContent = result.medal.label;
      els.resultMedal.classList.add(`is-${result.medal.id}`);
    }
  }
  if (els.resultPb) els.resultPb.hidden = !result.isPB;
  if (els.resultXp) {
    els.resultXp.hidden = !result.xpGained;
    els.resultXp.textContent = `+${result.xpGained ?? 0} XP · ${result.rank?.title ?? 'Rookie'}`;
  }
  if (els.resultPerfect) els.resultPerfect.hidden = !result.perfectRun;

  if (els.missionsCard) {
    const missions = result.missions ?? [];
    els.missionsCard.hidden = missions.length === 0;
    els.missionList.innerHTML = missions
      .map((mission) => {
        const value = missionProgress(mission, result.missionStats ?? {});
        const status = mission.done ? '✓' : `${value}/${mission.target}`;
        return `<li class="mission-item${mission.done ? ' is-done' : ''}">
          <span>${escapeHtml(mission.label)}</span>
          <strong>${escapeHtml(status)}</strong>
        </li>`;
      })
      .join('');
    const reward = result.missionResult?.reward ?? 0;
    els.missionReward.textContent = reward > 0 ? `Mission bonus: +${reward} coins` : 'Finish missions for bonus coins';
  }

  if (els.stickersCard) {
    const newStickers = result.newAchievements ?? [];
    els.stickersCard.hidden = newStickers.length === 0;
    els.newStickers.innerHTML = newStickers.map((achievement) => stickerCard(achievement, true)).join('');
  }
}

async function handleSubmit() {
  if (!currentResult || !currentResult.mathEnabled || submitted) return;
  const name = els.nameInput.value.trim() || 'Racer';
  if (name.length < 2) {
    showToast('Pick a name with at least 2 letters.');
    return;
  }

  els.submitScoreBtn.disabled = true;
  els.submitScoreBtn.textContent = 'Saving…';
  els.submitNote.textContent = '';
  els.submitNote.classList.remove('is-error');

  try {
    const response = await submitScore({
      name,
      tables: currentResult.tables,
      mathEnabled: true,
      durationMs: currentResult.durationMs,
      distance: currentResult.distance,
      coins: currentResult.coins,
      correct: currentResult.correct,
      jumps: currentResult.jumps,
      drift: currentResult.drift,
      bestCombo: currentResult.bestCombo,
      clientId: getClientId()
    });
    submitted = true;
    saveName(response.entry.name);
    lastSubmissionId = response.entry.id;
    els.submitNote.textContent = response.duplicate
      ? `Saved already. You are #${response.rank} all time.`
      : `Saved! You are #${response.rank} all time.`;
    els.submitScoreBtn.textContent = 'Saved';
    showToast('Score saved to the leaderboard!');
  } catch (error) {
    const message =
      error.status === 429
        ? 'Whoa, too fast! Give it a few seconds and try again.'
        : error.status
          ? error.message
          : 'Could not reach the leaderboard. Check your connection and try again.';
    els.submitNote.textContent = message;
    els.submitNote.classList.add('is-error');
    els.submitScoreBtn.disabled = false;
    els.submitScoreBtn.textContent = 'Submit score';
  }
}

async function loadBoard() {
  els.boardStatus.hidden = false;
  els.boardStatus.textContent = 'Loading scores…';
  els.boardList.innerHTML = '';
  els.resetNote.textContent =
    activePeriod === 'weekly' ? 'Resets Monday 00:00 UTC' : 'Every race, all time';
  try {
    const limit = window.innerHeight < 520 ? 5 : window.innerHeight < 720 ? 8 : 10;
    const data = await fetchLeaderboard(activePeriod, limit);
    if (!data.entries.length) {
      els.boardStatus.textContent = 'No scores yet. Be the first racer!';
      return;
    }
    els.boardStatus.hidden = true;
    els.boardList.innerHTML = data.entries
      .map((entry) => {
        const you = entry.id === lastSubmissionId ? ' is-you' : '';
        const crown =
          entry.rank === 1
            ? '<span class="board-crown" aria-label="Champion"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5L3 8z" fill="currentColor"/></svg></span>'
            : '';
        return `<li class="board-row${you}">
          <span class="board-rank">${entry.rank}</span>
          <span class="board-main">
            <span class="board-name">${crown}${escapeHtml(entry.name)}</span>
            <span class="board-meta">Age ${entry.tables} · ${entry.correct} correct</span>
          </span>
          <span class="board-points">${formatScore(entry.score)}</span>
        </li>`;
      })
      .join('');
  } catch {
    els.boardStatus.hidden = false;
    els.boardStatus.textContent = 'Could not load scores. Check your connection and try again.';
  }
}

function openLeaderboard() {
  showScreen('leaderboard');
  void loadBoard();
}

function setPeriod(period) {
  activePeriod = period;
  const weekly = period === 'weekly';
  els.tabWeekly.classList.toggle('is-active', weekly);
  els.tabAll.classList.toggle('is-active', !weekly);
  els.tabWeekly.setAttribute('aria-selected', String(weekly));
  els.tabAll.setAttribute('aria-selected', String(!weekly));
  void loadBoard();
}

function bindEvents() {
  for (const button of tableButtons) {
    button.addEventListener('click', () => {
      selectedTables = Number(button.dataset.tables);
      saveTables(selectedTables);
      renderTableSelection();
      renderHomeStats();
      sound.click();
    });
  }

  els.playBtn.addEventListener('click', startRace);
  els.againBtn.addEventListener('click', startRace);

  els.homeSettingsBtn.addEventListener('click', () => {
    syncSettingsUi();
    showScreen('settings');
  });
  els.homeWorldBtn.addEventListener('click', openWorldScreen);
  els.homeLeaderboardBtn.addEventListener('click', openLeaderboard);
  els.garageBtn.addEventListener('click', openGarage);
  els.customiseCarBtn.addEventListener('click', openCustomise);
  els.garageBack.addEventListener('click', () => showScreen('home'));
  els.garageHome.addEventListener('click', hardHome);
  els.garageCustomise.addEventListener('click', openCustomise);
  els.garageInfo.addEventListener('click', openInfo);
  els.settingsProfileBtn.addEventListener('click', () => {
    renderProfiles();
    showScreen('profiles');
  });
  els.settingsAccessBtn.addEventListener('click', () => {
    syncSettingsUi();
    showScreen('accessibility');
  });
  els.profilesBack.addEventListener('click', () => showScreen('settings'));
  els.profilesHome.addEventListener('click', hardHome);
  els.profileList.addEventListener('click', (event) => {
    const switchButton = event.target.closest('[data-switch-profile]');
    if (switchButton) {
      switchProfile(switchButton.dataset.switchProfile);
      return;
    }
    const deleteButton = event.target.closest('[data-delete-profile]');
    if (deleteButton) {
      const id = deleteButton.dataset.deleteProfile;
      const profile = listProfiles().find((item) => item.id === id);
      if (profile && window.confirm(`Delete ${profile.name} and their progress?`)) {
        deleteProfile(id);
        renderProfiles();
      }
    }
  });
  els.profileForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = els.profileNameInput.value.trim();
    if (!name) {
      showToast('Give the player a name first.');
      return;
    }
    const profile = addProfile(name);
    if (!profile) {
      showToast('Six players is the limit on this device.');
      return;
    }
    switchProfile(profile.id);
  });
  els.accessBack.addEventListener('click', () => showScreen('settings'));
  els.accessHome.addEventListener('click', hardHome);
  els.accessLeft.addEventListener('change', () => {
    settings.leftHanded = els.accessLeft.checked;
    saveSettings(settings);
    applyAccessibility();
  });
  els.accessLarge.addEventListener('change', () => {
    settings.largeText = els.accessLarge.checked;
    saveSettings(settings);
    applyAccessibility();
  });
  els.accessRead.addEventListener('change', () => {
    settings.readQuestions = els.accessRead.checked;
    saveSettings(settings);
    applyAccessibility();
    if (settings.readQuestions && typeof speechSynthesis === 'undefined') {
      showToast('This device does not support speech.');
    } else if (settings.readQuestions) {
      showToast('Questions will be read aloud');
    }
  });
  els.accessContrast.addEventListener('change', () => {
    settings.highContrast = els.accessContrast.checked;
    saveSettings(settings);
    applyAccessibility();
  });
  els.infoBack.addEventListener('click', () => {
    showScreen('garage');
    renderGarage();
  });
  els.infoHome.addEventListener('click', hardHome);
  els.infoPrev.addEventListener('click', () => {
    infoPage = Math.max(0, infoPage - 1);
    renderInfo();
  });
  els.infoNext.addEventListener('click', () => {
    infoPage += 1;
    renderInfo();
  });
  els.infoGrid.addEventListener('click', (event) => {
    const card = event.target.closest('.info-card');
    if (card) openCarDetail(card.dataset.infoCar);
  });
  els.cardetailBack.addEventListener('click', () => showScreen('info'));
  els.cardetailHome.addEventListener('click', hardHome);
  els.carDetailBack.addEventListener('click', () => showScreen('info'));
  els.carDetailCustomise.addEventListener('click', () => {
    const car = carMeta(infoCarId);
    if (!isCarUnlocked(car)) {
      showToast(`Unlock at ${formatScore(car.unlock)} career points`);
      return;
    }
    selectedCar = infoCarId;
    saveCar(selectedCar);
    renderSelectedCar();
    openCustomise();
  });
  els.customiseBack.addEventListener('click', () => {
    showScreen('garage');
    renderGarage();
  });
  els.customiseHome.addEventListener('click', hardHome);
  els.customiseDone.addEventListener('click', () => {
    renderSelectedCar();
    showScreen('garage');
    renderGarage();
  });
  els.customiseReset.addEventListener('click', () => {
    resetCustomisation(customCarId);
    customConfig = loadCustomisation(customCarId);
    renderCustomise();
    renderSelectedCar();
  });
  els.customiseConvertible.addEventListener('change', () => {
    customConfig.convertible = els.customiseConvertible.checked;
    applyCustomisation();
  });
  els.garagePrev.addEventListener('click', () => {
    garagePage = Math.max(0, garagePage - 1);
    renderGarage();
  });
  els.garageNext.addEventListener('click', () => {
    garagePage += 1;
    renderGarage();
  });
  els.garageGrid.addEventListener('click', (event) => {
    const card = event.target.closest('.garage-card');
    if (!card) return;
    const meta = carMeta(card.dataset.car);
    const profile = loadProfile();
    if (!isCarUnlocked(meta, profile)) {
      showToast(`Score ${formatScore(meta.unlock - profile.careerPoints)} more career points to unlock`);
      return;
    }
    selectedCar = meta.id;
    saveCar(selectedCar);
    renderGarage();
    renderSelectedCar();
    sound.click();
    showToast(`${meta.name} selected`);
  });
  els.paintSwatches.addEventListener('click', (event) => {
    const button = event.target.closest('[data-paint]');
    if (!button) return;
    customConfig.paint = button.dataset.paint;
    applyCustomisation();
    sound.click();
  });
  els.interiorSwatches.addEventListener('click', (event) => {
    const button = event.target.closest('[data-interior]');
    if (!button) return;
    customConfig.interior = button.dataset.interior;
    applyCustomisation();
    sound.click();
  });
  els.wheelOptions.addEventListener('click', (event) => {
    const button = event.target.closest('[data-wheel]');
    if (!button) return;
    customConfig.wheels = button.dataset.wheel;
    applyCustomisation();
    sound.click();
  });
  els.settingsBack.addEventListener('click', () => showScreen('home'));
  els.settingsWorldBtn.addEventListener('click', openWorldScreen);
  els.settingsHome.addEventListener('click', hardHome);
  els.worldHome.addEventListener('click', hardHome);
  els.leaderboardHome.addEventListener('click', hardHome);
  els.gameHome.addEventListener('click', hardHome);
  els.worldBack.addEventListener('click', () => showScreen('home'));
  els.leaderboardBack.addEventListener('click', () => showScreen('home'));
  els.resultHomeBtn.addEventListener('click', hardHome);
  els.resultBoardBtn.addEventListener('click', openLeaderboard);

  els.settingModern.addEventListener('change', () => {
    settings.modernStyle = els.settingModern.checked;
    saveSettings(settings);
    applyTheme(true);
    showToast(settings.modernStyle ? 'Modern Studio style on' : 'Classic style restored');
  });

  els.settingMath.addEventListener('change', () => {
    settings.mathEnabled = els.settingMath.checked;
    saveSettings(settings);
    updateMathNote();
    showToast(settings.mathEnabled ? 'Math questions are on' : 'Math questions are off: practice mode');
  });

  els.settingSound.addEventListener('change', () => {
    setSoundEnabled(els.settingSound.checked);
  });

  els.settingMotion.addEventListener('change', () => {
    settings.calmMotion = els.settingMotion.checked;
    saveSettings(settings);
    showToast('Calmer motion applies to the next race');
  });

  els.settingKoala.addEventListener('change', () => {
    settings.koala = els.settingKoala.checked;
    saveSettings(settings);
    renderSelectedCar();
    if (!els.screens.customise.hidden) renderCustomise();
    if (!els.screens.garage.hidden) renderGarage();
    showToast(settings.koala ? 'Koala co-driver is on' : 'Koala co-driver is off');
  });

  els.settingChristmas.addEventListener('change', () => {
    settings.christmas = els.settingChristmas.checked;
    if (!settings.christmas && settings.world === 'christmas') {
      settings.world = 'alpine';
      renderWorldOptions();
    }
    saveSettings(settings);
    applyFestiveTheme();
    renderWorldSelection();
    showToast(settings.christmas ? 'Christmas theme on' : 'Christmas extras off');
  });

  els.gameMute.addEventListener('click', () => {
    sound.unlock();
    setSoundEnabled(!settings.sound);
    if (settings.sound) sound.click();
    showToast(settings.sound ? 'Sound on' : 'Sound off');
  });

  els.gamePause.addEventListener('click', () => {
    if (game?.phase === 'paused') resumeRace();
    else pauseRace();
  });

  els.hornBtn.addEventListener('click', () => {
    if (game?.isActive()) {
      sound.unlock();
      game.horn();
    }
  });
  els.resumeBtn.addEventListener('click', resumeRace);
  els.quitBtn.addEventListener('click', hardHome);

  els.submitScoreBtn.addEventListener('click', () => {
    void handleSubmit();
  });
  els.shareBtn.addEventListener('click', () => {
    void handleShare();
  });
  els.nameInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      void handleSubmit();
    }
  });

  els.luckyChest.addEventListener('click', () => {
    const chest = claimDailyChest();
    if (!chest.claimed) {
      showToast('Daily gift already claimed. Come back tomorrow!');
      return;
    }
    sound.unlock();
    sound.coin();
    if (settings.christmas) sound.bell();
    showToast(`Daily gift: +${chest.reward} coins`);
    renderHomeStats(chest.profile);
  });

  els.tabWeekly.addEventListener('click', () => setPeriod('weekly'));
  els.tabAll.addEventListener('click', () => setPeriod('all'));
  els.boardRefresh.addEventListener('click', () => {
    void loadBoard();
  });

  const driveKeys = {
    ArrowLeft: 'left',
    ArrowRight: 'right',
    ArrowUp: 'up',
    ArrowDown: 'down',
    a: 'left',
    A: 'left',
    d: 'right',
    D: 'right',
    w: 'up',
    W: 'up',
    s: 'down',
    S: 'down'
  };

  window.addEventListener('keydown', (event) => {
    if (els.screens.game.hidden) return;
    if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    const key = driveKeys[event.key];
    if (key) {
      if (!game?.isActive()) return;
      event.preventDefault();
      controls.setKey(key, true);
      return;
    }
    if (event.key !== 'Escape') return;
    if (game?.phase === 'paused') resumeRace();
    else if (game?.isActive()) pauseRace();
  });

  window.addEventListener('keyup', (event) => {
    const key = driveKeys[event.key];
    if (key) controls.setKey(key, false);
  });

  window.addEventListener('resize', () => {
    if (!els.screens.garage.hidden) {
      const size = garagePageSize();
      if (size !== currentGarageSize) {
        currentGarageSize = size;
        garagePage = 0;
        renderGarage();
      }
    }
    if (!els.screens.info.hidden) {
      const size = garagePageSize();
      if (size !== currentInfoSize) {
        currentInfoSize = size;
        infoPage = 0;
        renderInfo();
      }
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (game?.isActive()) pauseRace();
      else sound.suspend();
    } else {
      sound.resume();
    }
  });

  const unlock = () => sound.unlock();
  window.addEventListener('pointerdown', unlock, { capture: true, once: true });
  window.addEventListener('keydown', unlock, { capture: true, once: true });
}

function setupPwa() {
  let deferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (els.installAppBtn) els.installAppBtn.hidden = false;
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (els.installAppBtn) els.installAppBtn.hidden = true;
    showToast('Math Racer installed!');
  });
  if (window.matchMedia?.('(display-mode: standalone)').matches && els.installAppBtn) {
    els.installAppBtn.hidden = true;
  }
  if (els.installAppBtn) {
    els.installAppBtn.addEventListener('click', async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice.catch(() => null);
        deferredInstallPrompt = null;
        els.installAppBtn.hidden = true;
      } else {
        showToast('Open the browser menu and choose Add to Home Screen.');
      }
    });
  }
  window.addEventListener('offline', () => {
    showToast('Offline: racing still works. Scores need a connection.');
  });
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    });
  }
}

function installViewport() {
  const sync = () => {
    const height = window.visualViewport?.height ?? window.innerHeight;
    document.documentElement.style.setProperty('--app-height', `${height}px`);
    if (game) game.scheduleResize();
  };
  const schedule = () => {
    if (viewportFrame) return;
    viewportFrame = requestAnimationFrame(() => {
      viewportFrame = 0;
      sync();
    });
  };
  sync();
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  window.visualViewport?.addEventListener('resize', schedule);
  window.addEventListener('orientationchange', () => setTimeout(schedule, 200));
}

if (!WORLDS.some((world) => world.id === settings.world)) {
  settings.world = 'christmas';
  saveSettings(settings);
}
sound.setFestive(settings.christmas);
applyFestiveTheme();
applyTheme();
applyAccessibility();
const streak = updateStreak();
ensureSelectedCar();
renderTableSelection();
renderSelectedCar();
renderWorldOptions();
syncSettingsUi();
renderHomeStats(streak.profile);
renderStickerBook();
renderProfileName();
bindEvents();
installViewport();
setupPwa();
showScreen('home');
if (streak.isNew) {
  setTimeout(() => {
    showToast(`Day ${streak.count} streak! +${streak.reward} coins`);
  }, 500);
}
