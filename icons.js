const paths={
  play:'<path fill="currentColor" d="m6 4 13 8-13 8z"/>',pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',
  compare:'<rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="M12 2v20M3 16l4-5 3 3m5-2 2-2 4 4"/>',
  stories:'<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14"/>',
  route:'<circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M7.5 18H17a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9.5"/>',
  check:'<path d="m4 13 5 5L20 6"/>',
  external:'<path d="M8 5H4v15h15v-4m-9-2L21 3m-8 0h8v8"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.3 2.7Q12 12.5 12 14M12 17h.01"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5M12 7.5h.01"/>',
  full:'<path d="M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5"/>',
  exit:'<path d="M8 4v5H3m18 0h-5V4m0 16v-5h5M3 15h5v5"/>',
  share:'<path d="M12 15V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2"/>',
  sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m7 1-2 2M22 12h-2m-1 7-2-2m-5 5v-2m-7-1 2-2m-5-5h2m1-7 2 2"/>',
  moon:'<path d="M21 14A9 9 0 0 1 10 3 9.1 9.1 0 1 0 21 14Z"/>',
  left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',
  grid:[3,14].flatMap(x=>[3,14].map(y=>`<rect x="${x}" y="${y}" width="7" height="7" rx="1.45"/>`)).join(''),
  close:'<path d="M6 6l12 12M6 18 18 6"/>',expand:'<path d="M14 3h7v7m0-7-7 7M3 14v7h7m-7 0 7-7"/>',
  mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
  save:'<path d="M12 3v13m5-5-5 5-5-5M4 16v5h16v-5"/>',
  photo:'<path d="M3 7h5l2-3h4l2 3h5v13H3z"/><circle cx="12" cy="13" r="4"/>'
}
export const icon=id=>`<svg viewBox="0 0 24 24" aria-hidden="true">${paths[id]}</svg>`
