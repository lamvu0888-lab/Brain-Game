const paths={
 map:'<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2Z"/><path d="M9 3v15m6-12v15"/>',
 world:'<path d="m2 11 10-8 10 8M5 10v10h14V10M10 20v-6h4v6"/>',
 pet:'<ellipse cx="5" cy="10" rx="2.2" ry="3"/><ellipse cx="10" cy="6" rx="2.1" ry="3"/><ellipse cx="16" cy="6.4" rx="2.1" ry="3"/><ellipse cx="20" cy="11" rx="2" ry="2.7"/><path d="M7 16c3-7 6-7 10-.4 2 4-1 5-4 3-4 2-8 1-6-2.6Z"/>',
 parents:'<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2M16 5a3 3 0 0 1 0 6m2 3q4 0 4 5"/>',
 star:'<path d="m12 2 3.1 6.3 7 1-5.1 4.9 1.2 7L12 18l-6.2 3.2 1.2-7-5-4.9 7-1Z"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-3 6-6 3 3-6Z"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',back:'<path d="m12 6-6 6 6 6m-6-6h15"/>',
 play:'<path d="m7 4 13 8-13 8Z" fill="currentColor" stroke-width="1"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm14 0 5 6m0-6-5 6"/>',
 book:'<path d="M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1Zm0 0v14"/>',
 bulb:'<path d="M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9Zm0 3h6"/>',
 flag:'<path d="M5 21V3m0 1c5-4 9 4 15 0v10c-5 3-10-4-15 0"/>',
 pause:'<path d="M8 4v16M16 4v16"/>', stop:'<rect x="5" y="5" width="14" height="14" rx="2"/>',
 chevron:'<path d="m9 5 7 7-7 7"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
};
export const icon=(name,size=21)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">'+paths[name]+'</svg>';
export const brandMark='<svg width="46" height="47" viewBox="0 0 50 50" aria-hidden="true"><path d="M25 2 32 6 40 7 44 15 48 23 45 32 42 40 33 44 25 48 17 44 8 41 5 32 2 24 5 16 9 8 18 6Z" fill="#216752" stroke="#164a3c" stroke-width="2"/><circle cx="25" cy="25" r="17" fill="#fff0bc" stroke="#ddb76e" stroke-width="2"/><path d="m33 11-4 17-12 11 4-18Z" fill="#d8683b"/><path d="m25 25 8-14-4 17-12 11Z" fill="#24715f"/><circle cx="25" cy="25" r="2.5" fill="#fff5d9"/></svg>';
export const escapeText=(value)=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
