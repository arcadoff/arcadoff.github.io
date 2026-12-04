import listings from './listings.json';
import assets from './assets.json';

export type Block = { h?: string; p?: string; ul?: string[] };
export type Game = {
  slug: string;
  title: string;
  name: string;
  short: string;
  genre: string;
  accent: string;
  pkg: string;
  live: boolean;
  privacy: string;
  blocks: Block[];
  shots: { file: string; w: number; h: number }[];
  hasFeature: boolean;
};

const PRIV = 'https://lucky6400.github.io/ashbreak-privacy/';

type Raw = Omit<Game, 'title' | 'short' | 'blocks' | 'shots' | 'hasFeature'> & { title?: string; short?: string; blocks?: Block[] };

const raw: Raw[] = [
  { slug: 'offpool', name: 'Off Pool', genre: 'Sports', accent: '#2ee6a6', pkg: 'com.arcadoff.offpool', live: true, privacy: PRIV + 'off-pool.html' },
  { slug: 'offbowling', name: 'Off Bowling', genre: 'Sports', accent: '#ffb02e', pkg: 'com.arcadoff.offbowling', live: true, privacy: PRIV + 'off-bowling.html' },
  { slug: 'offcarrom', name: 'Off Carrom', genre: 'Board', accent: '#ff7a3d', pkg: 'com.arcadoff.offcarrom', live: true, privacy: PRIV + 'off-carrom.html' },
  { slug: 'battlebash', name: 'BattleBash', genre: 'Fighting', accent: '#ff3f6c', pkg: 'com.arcadoff.brawlforge', live: true, privacy: PRIV + 'brawlforge.html' },
  { slug: 'robotsvsaliens', name: 'Robots vs Aliens', genre: 'Strategy', accent: '#35e0ff', pkg: 'com.arcadoff.robotsvsaliens', live: true, privacy: PRIV + 'robots-vs-aliens.html' },
  { slug: 'ashbreak', name: 'Ashbreak', genre: 'Action', accent: '#ff5a1f', pkg: 'com.arcadoff.ashbreak', live: true, privacy: PRIV + 'privacy.html' },
  {
    slug: 'motostuntclimber', name: 'Moto Stunt Climber', genre: 'Racing', accent: '#b6ff3c', pkg: 'com.arcadoff.motostuntclimber', live: false, privacy: PRIV + 'motostuntclimber.html',
    title: 'Moto Stunt Climber', short: 'Race, climb and stunt your motorbike across 8 wild locations. Upgrade and win!',
    blocks: [
      { p: 'Moto Stunt Climber is a fast 2D stunt bike game: hill climb, trial, race and blast your way through a story-driven career.' },
      { h: 'Features' },
      { ul: ['Career: follow the story across illustrated trail maps, beat each location and its boss.', 'Quick race: pick a mode, location, length, rivals and skill, then race head to head.', 'Endless: ride as far as you can across 8 locations, from green hills to a lunar outpost.', 'Garage: upgrade engine, suspension, tyres, fuel tank, armour and blaster, and customise paint, wheels and decals.', 'Stunts: balance, flip and land tricks, grab coins and fuel, and blast robots on the track.', 'Works offline.'] },
    ],
  },
  {
    slug: 'chessoff', name: 'Chessoff', genre: 'Board', accent: '#c58bff', pkg: 'com.arcadoff.chessoff', live: false, privacy: PRIV + 'chessoff.html',
    title: 'Chessoff: Offline Chess', short: 'Offline chess with a story career, seven CPU levels, tournaments and rescue scenarios.',
    blocks: [
      { p: 'Chessoff is a landscape chess game with a pseudo-3D board, carved pieces and a story career across six fictional championships.' },
      { h: 'Modes' },
      { ul: ['Career: six chapters, each with story matches, a rescue scenario and a tournament.', '1 vs CPU: seven levels from Beginner to Grandmaster, optional clock.', '1 vs 1: pass the device, the camera swings to the other side after every move.', 'Scenarios: rescue the king from a critical position.', 'Tournament: knockout bracket against seven computer players.', 'Shop with boards and piece sets. Works offline.'] },
    ],
  },
  {
    slug: 'blockoffparty', name: 'Block-off Party', genre: 'Arcade', accent: '#ffd23f', pkg: 'com.arcadoff.blockoffparty', live: false, privacy: PRIV + 'block-off-party.html',
    title: 'Block-off Party', short: 'A portrait arcade block-breaker with story maps, power-ups and arena modes.',
    blocks: [
      { p: 'Block-off Party is a portrait arcade block-breaker in the spirit of the classics: smash bricks, catch power-ups and clear story maps.' },
      { h: 'Features' },
      { ul: ['Story maps across multiple locations.', 'Arena modes with their own levels.', 'Works offline.'] },
    ],
  },
  { slug: 'bubbloblaster', name: 'Bubblo Blaster', genre: 'Puzzle', accent: '#4dd2ff', pkg: 'com.arcadoff.bubbloblaster', live: false, privacy: PRIV + 'bubbloblaster.html',
    title: 'Bubblo Blaster', short: 'Aim and pop colourful bubbles. Rescue fish, smash stones, endless levels.',
    blocks: [
      { p: 'Bubblo Blaster is a bright, satisfying bubble shooter in the Puzzle Bobble tradition. Drag to aim, release to shoot, and match 3 or more bubbles of the same colour to pop them.' },
      { h: 'Modes' },
      { ul: ['Levels: an endless campaign across 5 worlds: beach, reef, jungle, volcano and ice.', 'Endless: a ticking countdown that every shot adds time to.'] },
      { h: 'Features' },
      { ul: ['Easy one-finger controls, made for portrait play.', 'Stones that take several hits, trapped fish to rescue, rainbow and bomb bubbles.', 'Bright cartoon art and cheerful synthesised music.', 'Works offline.'] },
    ],
  },
];

export const games: Game[] = raw.map((g) => {
  const l = (listings as Record<string, { title: string; short: string; blocks: Block[] }>)[g.slug];
  const a = (assets as Record<string, { shots: Game['shots']; feature?: boolean }>)[g.slug];
  return { ...g, title: g.title ?? l.title, short: g.short ?? l.short, blocks: g.blocks ?? l.blocks, shots: a.shots, hasFeature: !!a.feature } as Game;
});

export const playUrl = (g: Game) => `https://play.google.com/store/apps/details?id=${g.pkg}`;
export const SITE = 'https://arcadoff.github.io';
export const EMAIL = 'arcadoffgames@gmail.com';
export const YOUTUBE = 'https://www.youtube.com/@arcadoffgames';
export const getGame = (slug: string) => games.find((g) => g.slug === slug)!;
