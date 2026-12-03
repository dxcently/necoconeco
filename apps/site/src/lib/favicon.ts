const ear = 'M73 91 Q116 128 127 177 Q131 191 115 189 Q69 181 23 189 Q7 191 11 177 Q22 128 65 91 Q69 88 73 91 Z';

export const tint = {
  green: '#4fae5e',
  pink: '#d58fb8',
  blue: '#8d9ad0',
  salmon: '#d9907a',
} as const;

export function catIcon(color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="130 40 290 290"><rect x="130" y="40" width="290" height="290" rx="64" fill="${color}"/><g fill="#fff"><path transform="translate(228,108) rotate(-34) scale(0.34) translate(-69,-140)" d="${ear}"/><path transform="translate(290,108) rotate(34) scale(0.34) translate(-69,-140)" d="${ear}"/><path transform="translate(196,176) rotate(-36) scale(0.6) translate(-69,-140)" d="${ear}"/><path transform="translate(322,176) rotate(36) scale(0.6) translate(-69,-140)" d="${ear}"/><ellipse cx="259" cy="142" rx="42" ry="38"/><ellipse cx="259" cy="238" rx="82" ry="76"/><path d="M318 284 C352 306 382 300 392 274 C400 252 386 234 368 236" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/></g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
