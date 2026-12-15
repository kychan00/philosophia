// Local line icons on a 24px grid, inspired by Carbon; no external icon dependency.
const paths={
 bell:<><path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20a2 2 0 0 0 4 0M12 2v2"/></>,
 search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
 filter:<><path d="M3 5h18M6 12h12M9 19h6"/><circle cx="8" cy="5" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/></>,
 question:<><path d="M3 3h18v14H10l-5 4v-4H3z"/><path d="M9 7a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 14v1"/></>,
 share:<><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.5 10.5 7-4M8.5 13.5l7 4"/></>,
 reply:<path d="m9 4-6 6 6 6m-6-6h10a7 7 0 0 1 7 7v3"/>,
 chat:<path d="M3 4h18v13H10l-5 4v-4H3zM7 8h10M7 12h7"/>,
 calendar:<><rect x="3" y="5" width="18" height="16"/><path d="M7 2v6M17 2v6M3 10h18M7 14h3M14 14h3M7 17h3"/></>,
 list:<path d="M8 5h13M8 12h13M8 19h13M3 5h2M3 12h2M3 19h2"/>,
 map:<><rect x="2" y="3" width="7" height="5"/><rect x="15" y="16" width="7" height="5"/><rect x="2" y="16" width="7" height="5"/><path d="M5.5 8v8M9 5.5h9.5V16"/></>,
 check:<path d="m4 12 5 5L20 6"/>,
 close:<path d="m5 5 14 14M19 5 5 19"/>,
 add:<path d="M12 4v16M4 12h16"/>,
 minus:<path d="M4 12h16"/>,
 arrow:<path d="M19 12H4m6-6-6 6 6 6"/>,
 forward:<path d="M5 12h15m-6-6 6 6-6 6"/>,
 clock:<><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/></>,
 user:<><circle cx="12" cy="7" r="4"/><path d="M4 21v-3a8 8 0 0 1 16 0v3"/></>,
 refresh:<><path d="M20 9a8 8 0 0 0-14-3L3 9m0-6v6h6M4 15a8 8 0 0 0 14 3l3-3m0 6v-6h-6"/></>,
 copy:<><rect x="8" y="8" width="13" height="13"/><path d="M16 5V3H3v13h2"/></>,
 edit:<path d="m4 16 12-12 4 4L8 20H4zM13 7l4 4"/>,
 info:<><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v1"/></>,
 warning:<><path d="m12 3 10 18H2zM12 9v5M12 17v1"/></>,
 sort:<path d="M6 3v18m-4-4 4 4 4-4M14 5h8M14 10h6M14 15h4"/>,
 print:<><path d="M7 8V3h10v5M7 17H3V9h18v8h-4"/><rect x="7" y="14" width="10" height="7"/></>
}
export default function CarbonIcon({name,size=20}){return <svg className="ba-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" focusable="false">{paths[name]||paths.info}</svg>}
