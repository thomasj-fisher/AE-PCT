// FILE: data/book-pace.js
// PURPOSE: Yogi's per-segment cumulative hiking-hours along the PCT. This is the
//   terrain-difficulty signal that lets the schedule flex daily mileage: Yogi's
//   hours bake in elevation gain and trail difficulty, so a constant hours/day
//   budget yields fewer miles on hard segments (Sierra) and more on easy ones
//   (Oregon) instead of a flat mileage split.
// SOURCE: Yogi's "Hiking the Pacific Crest Trail", Appendix D, Table 1
//   ("Schedules for planning 110- to 180-day thru-hikes"), pp. 86-88.
//   Transcribed from the book — the cumulative-hours column was verified by
//   reconciling every segment's hr:min against the running total; it closes at
//   1217:25 over 2655.2 mi = 2.18 mph, matching the book's printed footer.
// CAVEATS:
//   - `mile` matches the book's cumulative mile at each resupply point; these
//     line up with PCT_WAYPOINTS in waypoints-data.js (sans the Cleef Day-1 entry).
//   - `cumHrs` is decimal hours from the Southern Terminus (hr:min -> h + m/60).
//   - Pace between listed points is treated as constant (linear in hours),
//     so within-segment mileage is even; the *between-segment* variation is the
//     terrain weighting. Real days still vary with weather, zeros, and fitness.
//   - Paraphrased numeric reference only — the book text itself is never shipped.

window.PCT_BOOK_PACE = [
  { mile:    0.0, cumHrs:    0.000 }, // Southern Terminus            0:00
  { mile:   41.5, cumHrs:   19.500 }, // Mount Laguna                19:30
  { mile:  109.5, cumHrs:   47.250 }, // Warner Springs              47:15
  { mile:  151.9, cumHrs:   66.417 }, // Paradise Valley Cafe        66:25
  { mile:  209.5, cumHrs:   96.500 }, // San Gorgonio Pass / I-10    96:30
  { mile:  275.1, cumHrs:  127.000 }, // Van Dusen Canyon / Big Bear 127:00
  { mile:  363.4, cumHrs:  167.417 }, // Wrightwood                 167:25
  { mile:  444.2, cumHrs:  201.417 }, // Acton                      201:25
  { mile:  517.6, cumHrs:  235.250 }, // Hikertown                  235:15
  { mile:  558.5, cumHrs:  253.167 }, // Tehachapi (Willow Spr Rd)  253:10
  { mile:  653.2, cumHrs:  294.833 }, // Onyx / Walker Pass         294:50
  { mile:  703.4, cumHrs:  318.000 }, // Kennedy Meadows (S)        318:00
  { mile:  790.1, cumHrs:  362.083 }, // Kearsarge Pass             362:05
  { mile:  875.7, cumHrs:  409.500 }, // VVR                        409:30
  { mile:  943.7, cumHrs:  439.000 }, // Tuolumne Meadows           439:00
  { mile: 1018.1, cumHrs:  476.833 }, // Sonora Pass (KMN)          476:50
  { mile: 1091.2, cumHrs:  509.250 }, // S. Lake Tahoe              509:15
  { mile: 1154.6, cumHrs:  538.833 }, // Donner Pass                538:50
  { mile: 1196.6, cumHrs:  556.500 }, // Sierra City                556:30
  { mile: 1269.1, cumHrs:  587.750 }, // Quincy / Bucks Lake        587:45
  { mile: 1332.3, cumHrs:  619.083 }, // Chester                    619:05
  { mile: 1378.3, cumHrs:  637.833 }, // Hat Creek / Old Station    637:50
  { mile: 1412.3, cumHrs:  652.667 }, // Burney                     652:40
  { mile: 1502.2, cumHrs:  692.583 }, // Castella / Castle Crags    692:35
  { mile: 1600.7, cumHrs:  737.583 }, // Etna                       737:35
  { mile: 1656.9, cumHrs:  761.500 }, // Seiad Valley               761:30
  { mile: 1719.7, cumHrs:  792.583 }, // Interstate 5 / Ashland     792:35
  { mile: 1774.2, cumHrs:  815.000 }, // Fish Lake Resort           815:00
  { mile: 1822.7, cumHrs:  836.583 }, // Mazama Village             836:35
  { mile: 1907.6, cumHrs:  870.583 }, // Shelter Cove               870:35
  { mile: 1953.5, cumHrs:  888.917 }, // Elk Lake Resort            888:55
  { mile: 1996.1, cumHrs:  907.250 }, // Big Lake YC                907:15
  { mile: 2048.2, cumHrs:  931.000 }, // Olallie Lake Resort        931:00
  { mile: 2099.6, cumHrs:  952.917 }, // Timberline Lodge           952:55
  { mile: 2149.3, cumHrs:  974.833 }, // Cascade Locks              974:50
  { mile: 2231.5, cumHrs: 1013.000 }, // Trout Lake (road 23)      1013:00
  { mile: 2297.5, cumHrs: 1044.583 }, // White Pass                1044:35
  { mile: 2395.8, cumHrs: 1090.000 }, // Snoqualmie Pass           1090:00
  { mile: 2466.7, cumHrs: 1128.583 }, // Stevens Pass              1128:35
  { mile: 2574.5, cumHrs: 1178.750 }, // Stehekin                  1178:45
  { mile: 2655.2, cumHrs: 1217.417 }, // Northern Terminus         1217:25
];
