// src/constants.ts

export const JSA = {
  bg: '#080808',
  courtBase: '#151515',
  courtLines: '#e0e0e0',
  primary: '#ffcc00',
  secondary: '#2a2a2a',
  textDark: '#000000',
  textLight: '#ffffff',
  playerB: '#ffffff'
};

// --- NOUVELLE ÉCHELLE RÉDUITE ---
export const COURT_W = 300; // Ancien 450
export const COURT_H = 600; // Ancien 900
export const COURT_PADDING = 60; 

export const CANVAS_W = COURT_W + (COURT_PADDING * 2); // 420px
export const CANVAS_H = COURT_H + (COURT_PADDING * 2); // 720px

export const COURT_X = COURT_PADDING;
export const COURT_Y = COURT_PADDING;

export const NET_Y = COURT_Y + (COURT_H / 2);
export const ATTACK_LINE_TOP = NET_Y - 150;
export const ATTACK_LINE_BOT = NET_Y + 150;