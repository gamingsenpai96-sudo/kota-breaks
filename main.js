/**
 * ============================================================================
 * KOTA BREAKS — MAKE ROOM FOR KOTA
 * Official Campaign Master Engine
 * 
 * Features:
 * 1. Lenis Smooth Scrolling & GSAP ScrollTrigger Editorial Motion.
 * 2. 4 Verified Walking Routes (OSRM Pedestrian Street Geometry).
 * 3. Interactive Leaflet Map with Waypoints & Outbound Google Maps Navigation.
 * 4. Header Dynamic Blur & Active Section Scroll-Spy.
 * ============================================================================
 */

(function () {
  'use strict';

  // Ensure Leaflet instance is safely resolved
  const L = (typeof window !== 'undefined' && (window.L || window.leaflet)) || {};

  // ==========================================================================
  // 1. DATA: 4 VERIFIED KOTA WALKING TRAILS (OSRM PEDESTRIAN GEOMETRIES)
  // ==========================================================================

  const KOTA_ROUTES = {
  "chambal-promenade": {
    "id": "chambal-promenade",
    "title": "Chambal Riverfront Promenade (East Bank)",
    "subtitle": "East Bank Heritage Riverfront \u2022 Kota, Rajasthan",
    "originName": "Barrage Garden South Entrance, Riverfront",
    "destName": "Nayapura Ghat North Gateway, Riverfront",
    "points": [
      [
        25.178,
        75.827
      ],
      [
        25.184,
        75.831
      ],
      [
        25.1878,
        75.8338
      ],
      [
        25.192,
        75.8375
      ]
    ],
    "terrain": "Dedicated stone pedestrian promenade \u2022 Flat \u2022 Zero motorized traffic",
    "vistaImg": "assets/img/chambal_riverfront_actual.jpg",
    "vistaName": "Chambal Mata Aarti Ghat",
    "vistaDesc": "Carved sandstone ghats and pavilions along the illuminated East Bank, reflecting over the river currents.",
    "waypoints": [
      {
        "name": "Barrage Garden South Entrance",
        "desc": "Southern pedestrian entry gate near Barrage Garden with ticket plaza.",
        "lat": 25.178,
        "lng": 75.827
      },
      {
        "name": "Goddess Chambal (Chambal Mata) Plaza",
        "desc": "Grand monumental statue of Chambal Mata and evening Aarti steps.",
        "lat": 25.184,
        "lng": 75.831
      },
      {
        "name": "Hadoti Ghat & Heritage Pavilions",
        "desc": "Sandstone jharokhas celebrating regional architectural history.",
        "lat": 25.1878,
        "lng": 75.8338
      },
      {
        "name": "Nayapura Ghat North Gateway",
        "desc": "Northern exit plaza near the Nayapura approach.",
        "lat": 25.192,
        "lng": 75.8375
      }
    ],
    "gmapsUrl": "https://www.google.com/maps/dir/?api=1&origin=25.1780,75.8270&destination=25.1920,75.8375&waypoints=25.1840,75.8310%7C25.1878,75.8338&travelmode=walking",
    "distance_km": 2.51,
    "distance_str": "2.51 km",
    "duration_min": 36,
    "duration_str": "36 min",
    "pathCoords": [
      [
        25.178703,
        75.827522
      ],
      [
        25.179711,
        75.825864
      ],
      [
        25.179757,
        75.825797
      ],
      [
        25.179796,
        75.825749
      ],
      [
        25.179866,
        75.825668
      ],
      [
        25.18012,
        75.825404
      ],
      [
        25.180204,
        75.825321
      ],
      [
        25.180269,
        75.825256
      ],
      [
        25.180465,
        75.825405
      ],
      [
        25.18055,
        75.825469
      ],
      [
        25.180765,
        75.825642
      ],
      [
        25.180945,
        75.825812
      ],
      [
        25.181035,
        75.825936
      ],
      [
        25.181068,
        75.825982
      ],
      [
        25.181244,
        75.826236
      ],
      [
        25.181187,
        75.82634
      ],
      [
        25.181175,
        75.826402
      ],
      [
        25.181185,
        75.826482
      ],
      [
        25.181244,
        75.826573
      ],
      [
        25.181345,
        75.826646
      ],
      [
        25.181465,
        75.826754
      ],
      [
        25.181522,
        75.826877
      ],
      [
        25.18157,
        75.827004
      ],
      [
        25.181625,
        75.827097
      ],
      [
        25.181748,
        75.827237
      ],
      [
        25.18188,
        75.827392
      ],
      [
        25.182093,
        75.827579
      ],
      [
        25.182183,
        75.827644
      ],
      [
        25.182288,
        75.827687
      ],
      [
        25.182353,
        75.827732
      ],
      [
        25.182386,
        75.827781
      ],
      [
        25.182391,
        75.827844
      ],
      [
        25.182377,
        75.827926
      ],
      [
        25.182355,
        75.827991
      ],
      [
        25.182373,
        75.828057
      ],
      [
        25.182427,
        75.828114
      ],
      [
        25.182562,
        75.828211
      ],
      [
        25.182752,
        75.828312
      ],
      [
        25.182849,
        75.828367
      ],
      [
        25.182924,
        75.8284
      ],
      [
        25.183018,
        75.828441
      ],
      [
        25.183184,
        75.828531
      ],
      [
        25.183414,
        75.828727
      ],
      [
        25.183561,
        75.828824
      ],
      [
        25.183718,
        75.828924
      ],
      [
        25.183841,
        75.82898
      ],
      [
        25.18386,
        75.82906
      ],
      [
        25.183877,
        75.829128
      ],
      [
        25.183893,
        75.829238
      ],
      [
        25.183893,
        75.829314
      ],
      [
        25.183875,
        75.829382
      ],
      [
        25.183846,
        75.829468
      ],
      [
        25.183845,
        75.82954
      ],
      [
        25.183865,
        75.829608
      ],
      [
        25.183896,
        75.829674
      ],
      [
        25.183944,
        75.829719
      ],
      [
        25.184089,
        75.829793
      ],
      [
        25.184167,
        75.82985
      ],
      [
        25.184223,
        75.829914
      ],
      [
        25.184431,
        75.830124
      ],
      [
        25.184538,
        75.830213
      ],
      [
        25.184805,
        75.830436
      ],
      [
        25.184908,
        75.830526
      ],
      [
        25.184963,
        75.830596
      ],
      [
        25.184994,
        75.830669
      ],
      [
        25.18504,
        75.8308
      ],
      [
        25.185068,
        75.83086
      ],
      [
        25.185109,
        75.830911
      ],
      [
        25.185322,
        75.830563
      ],
      [
        25.185404,
        75.830629
      ],
      [
        25.185784,
        75.830839
      ],
      [
        25.185835,
        75.830869
      ],
      [
        25.186056,
        75.831002
      ],
      [
        25.186237,
        75.831143
      ],
      [
        25.186355,
        75.831227
      ],
      [
        25.186429,
        75.831303
      ],
      [
        25.186468,
        75.831369
      ],
      [
        25.186476,
        75.83144
      ],
      [
        25.186453,
        75.83151
      ],
      [
        25.186391,
        75.831588
      ],
      [
        25.186393,
        75.83165
      ],
      [
        25.18642,
        75.831704
      ],
      [
        25.186799,
        75.832014
      ],
      [
        25.187797,
        75.832884
      ],
      [
        25.188229,
        75.833246
      ],
      [
        25.187785,
        75.833619
      ],
      [
        25.187717,
        75.833674
      ],
      [
        25.187691,
        75.833695
      ],
      [
        25.187629,
        75.833746
      ],
      [
        25.187597,
        75.833804
      ],
      [
        25.187584,
        75.833863
      ],
      [
        25.187581,
        75.833955
      ],
      [
        25.187594,
        75.834171
      ],
      [
        25.187581,
        75.833955
      ],
      [
        25.187584,
        75.833863
      ],
      [
        25.187597,
        75.833804
      ],
      [
        25.187629,
        75.833746
      ],
      [
        25.187691,
        75.833695
      ],
      [
        25.187785,
        75.833619
      ],
      [
        25.188229,
        75.833246
      ],
      [
        25.18853,
        75.833498
      ],
      [
        25.188855,
        75.833753
      ],
      [
        25.189066,
        75.833925
      ],
      [
        25.189206,
        75.834038
      ],
      [
        25.189642,
        75.834387
      ],
      [
        25.189975,
        75.834636
      ],
      [
        25.190283,
        75.834877
      ],
      [
        25.190395,
        75.834951
      ],
      [
        25.190668,
        75.835168
      ],
      [
        25.190877,
        75.835329
      ],
      [
        25.191017,
        75.835238
      ],
      [
        25.191288,
        75.835391
      ],
      [
        25.191329,
        75.835563
      ],
      [
        25.191381,
        75.835694
      ],
      [
        25.191451,
        75.835852
      ],
      [
        25.191853,
        75.83676
      ],
      [
        25.191967,
        75.837007
      ],
      [
        25.192178,
        75.837376
      ]
    ]
  },
  "kishore-sagar-loop": {
    "id": "kishore-sagar-loop",
    "title": "Kishore Sagar Lakeside Walk (KST ki Paal)",
    "subtitle": "Kishore Sagar Talab Promenade \u2022 Kota, Rajasthan",
    "originName": "KST Chaupati Gateway, Kishore Sagar",
    "destName": "Vallabh Bari Lakeside Overlook, Kota",
    "points": [
      [
        25.176,
        75.8435
      ],
      [
        25.1775,
        75.8465
      ],
      [
        25.1798,
        75.8496
      ],
      [
        25.183,
        75.8495
      ]
    ],
    "terrain": "Paved lakeside embankment (Paal) \u2022 Continuous water views & cooling breezes",
    "vistaImg": "assets/img/jag_mandir_clean.jpg",
    "vistaName": "Illuminated Jagmandir Water Palace",
    "vistaDesc": "Viewed from the promenade stone benches, floating peacefully in the center of Kishore Sagar lake.",
    "waypoints": [
      {
        "name": "KST Chaupati Gateway",
        "desc": "Vibrant evening street food hub with famous Kota kachoris and chai.",
        "lat": 25.176,
        "lng": 75.8435
      },
      {
        "name": "Jagmandir Island Overlook",
        "desc": "Lakeside promenade benches offering unobstructed views of the 14th-century palace.",
        "lat": 25.1775,
        "lng": 75.8465
      },
      {
        "name": "Seven Wonders Park Promenade",
        "desc": "Broad pedestrian path bordering the landscaped lakeside park.",
        "lat": 25.1798,
        "lng": 75.8496
      },
      {
        "name": "Vallabh Bari Lake Overlook",
        "desc": "Calm, tree-shaded lakeside sidewalk along the eastern bank.",
        "lat": 25.183,
        "lng": 75.8495
      }
    ],
    "gmapsUrl": "https://www.google.com/maps/dir/?api=1&origin=25.1760,75.8435&destination=25.1830,75.8495&waypoints=25.1775,75.8465%7C25.1798,75.8496&travelmode=walking",
    "distance_km": 2.58,
    "distance_str": "2.58 km",
    "duration_min": 37,
    "duration_str": "37 min",
    "pathCoords": [
      [
        25.175998,
        75.843496
      ],
      [
        25.175972,
        75.843508
      ],
      [
        25.175898,
        75.84353
      ],
      [
        25.175893,
        75.843609
      ],
      [
        25.175871,
        75.843847
      ],
      [
        25.175871,
        75.843886
      ],
      [
        25.175867,
        75.843935
      ],
      [
        25.175865,
        75.843992
      ],
      [
        25.175862,
        75.844014
      ],
      [
        25.175859,
        75.84408
      ],
      [
        25.17585,
        75.844145
      ],
      [
        25.175853,
        75.844245
      ],
      [
        25.175829,
        75.844972
      ],
      [
        25.175833,
        75.845341
      ],
      [
        25.175834,
        75.845453
      ],
      [
        25.175853,
        75.845595
      ],
      [
        25.175881,
        75.84577
      ],
      [
        25.175916,
        75.845884
      ],
      [
        25.176027,
        75.846547
      ],
      [
        25.176061,
        75.846691
      ],
      [
        25.176234,
        75.847556
      ],
      [
        25.176505,
        75.847493
      ],
      [
        25.176621,
        75.847464
      ],
      [
        25.176664,
        75.84745
      ],
      [
        25.176717,
        75.847418
      ],
      [
        25.176766,
        75.847352
      ],
      [
        25.17697,
        75.847127
      ],
      [
        25.177086,
        75.847017
      ],
      [
        25.177188,
        75.846968
      ],
      [
        25.177467,
        75.846832
      ],
      [
        25.177592,
        75.846782
      ],
      [
        25.178126,
        75.84657
      ],
      [
        25.178389,
        75.846463
      ],
      [
        25.178677,
        75.846346
      ],
      [
        25.178814,
        75.846303
      ],
      [
        25.179002,
        75.846424
      ],
      [
        25.179239,
        75.846558
      ],
      [
        25.179355,
        75.84659
      ],
      [
        25.179465,
        75.846641
      ],
      [
        25.179524,
        75.846663
      ],
      [
        25.179601,
        75.846692
      ],
      [
        25.179844,
        75.846777
      ],
      [
        25.179958,
        75.846796
      ],
      [
        25.180042,
        75.846795
      ],
      [
        25.180138,
        75.84677
      ],
      [
        25.180264,
        75.846733
      ],
      [
        25.180258,
        75.846843
      ],
      [
        25.18025,
        75.847001
      ],
      [
        25.180219,
        75.847243
      ],
      [
        25.18015,
        75.847603
      ],
      [
        25.180047,
        75.848024
      ],
      [
        25.179611,
        75.84939
      ],
      [
        25.179572,
        75.849506
      ],
      [
        25.179208,
        75.850581
      ],
      [
        25.178857,
        75.851778
      ],
      [
        25.178781,
        75.852058
      ],
      [
        25.178686,
        75.852408
      ],
      [
        25.178545,
        75.852935
      ],
      [
        25.178462,
        75.853232
      ],
      [
        25.178532,
        75.853257
      ],
      [
        25.179177,
        75.853482
      ],
      [
        25.179652,
        75.853644
      ],
      [
        25.179725,
        75.853657
      ],
      [
        25.180049,
        75.85373
      ],
      [
        25.180091,
        75.853746
      ],
      [
        25.180193,
        75.853802
      ],
      [
        25.180578,
        75.854023
      ],
      [
        25.181191,
        75.854377
      ],
      [
        25.181631,
        75.854596
      ],
      [
        25.181894,
        75.854671
      ],
      [
        25.182709,
        75.854907
      ],
      [
        25.182854,
        75.854955
      ],
      [
        25.183003,
        75.855022
      ],
      [
        25.183416,
        75.854411
      ],
      [
        25.183827,
        75.853795
      ],
      [
        25.18427,
        75.853039
      ],
      [
        25.184911,
        75.852016
      ],
      [
        25.185273,
        75.851469
      ],
      [
        25.1853,
        75.85143
      ]
    ]
  },
  "garh-palace-heritage": {
    "id": "garh-palace-heritage",
    "title": "Kota Garh (City Palace) Heritage Trail",
    "subtitle": "Old Walled City & Rampura Lanes \u2022 Kota, Rajasthan",
    "originName": "Hathiya Pol (Elephant Gate), Kota Garh",
    "destName": "Patanpol Gateway, Old Walled City",
    "points": [
      [
        25.175,
        75.8305
      ],
      [
        25.1758,
        75.8312
      ],
      [
        25.178,
        75.8335
      ],
      [
        25.1804,
        75.8357
      ]
    ],
    "terrain": "Historic cobblestone streets & market lanes \u2022 Rajput havelis & jharokhas",
    "vistaImg": "assets/img/garh_palace_actual.jpg",
    "vistaName": "Kota Garh Fortified Bastions",
    "vistaDesc": "Majestic 17th-century carved yellow sandstone ramparts overlooking the old quarters.",
    "waypoints": [
      {
        "name": "Hathiya Pol (Elephant Gate)",
        "desc": "Grand fortified entrance of Kota Garh flanked by sculpted stone elephants.",
        "lat": 25.175,
        "lng": 75.8305
      },
      {
        "name": "Rao Madho Singh Museum Courtyard",
        "desc": "Courtyards housing Rajput miniature paintings and historical royal armor.",
        "lat": 25.1758,
        "lng": 75.8312
      },
      {
        "name": "Rampura Heritage Market Street",
        "desc": "Lively historic street lined with traditional merchants, sweets, and wooden havelis.",
        "lat": 25.178,
        "lng": 75.8335
      },
      {
        "name": "Patanpol & Bajajkhana Gateway",
        "desc": "Historic defensive gate leading into the bustling traditional bazaars.",
        "lat": 25.1804,
        "lng": 75.8357
      }
    ],
    "gmapsUrl": "https://www.google.com/maps/dir/?api=1&origin=25.1750,75.8305&destination=25.1804,75.8357&waypoints=25.1758,75.8312%7C25.1780,75.8335&travelmode=walking",
    "distance_km": 1.14,
    "distance_str": "1.14 km",
    "duration_min": 16,
    "duration_str": "16 min",
    "pathCoords": [
      [
        25.17549,
        75.830963
      ],
      [
        25.175619,
        75.831133
      ],
      [
        25.175663,
        75.831219
      ],
      [
        25.175655,
        75.831277
      ],
      [
        25.175597,
        75.831338
      ],
      [
        25.175442,
        75.831443
      ],
      [
        25.175356,
        75.831503
      ],
      [
        25.17525,
        75.831542
      ],
      [
        25.175111,
        75.83156
      ],
      [
        25.175059,
        75.831626
      ],
      [
        25.175024,
        75.831742
      ],
      [
        25.175157,
        75.831776
      ],
      [
        25.175254,
        75.831786
      ],
      [
        25.175354,
        75.831776
      ],
      [
        25.175504,
        75.831727
      ],
      [
        25.175743,
        75.83161
      ],
      [
        25.176005,
        75.831495
      ],
      [
        25.176086,
        75.831455
      ],
      [
        25.176184,
        75.831401
      ],
      [
        25.176215,
        75.831466
      ],
      [
        25.176285,
        75.831511
      ],
      [
        25.176314,
        75.831532
      ],
      [
        25.176502,
        75.831726
      ],
      [
        25.176806,
        75.831959
      ],
      [
        25.177022,
        75.832059
      ],
      [
        25.177757,
        75.832262
      ],
      [
        25.17784,
        75.832285
      ],
      [
        25.177998,
        75.832324
      ],
      [
        25.178137,
        75.832322
      ],
      [
        25.17822,
        75.8323
      ],
      [
        25.178293,
        75.832307
      ],
      [
        25.178391,
        75.832345
      ],
      [
        25.178641,
        75.832497
      ],
      [
        25.178149,
        75.833485
      ],
      [
        25.178134,
        75.833542
      ],
      [
        25.178117,
        75.833609
      ],
      [
        25.178129,
        75.833738
      ],
      [
        25.178065,
        75.833775
      ],
      [
        25.177621,
        75.834027
      ],
      [
        25.177766,
        75.834267
      ],
      [
        25.177942,
        75.834476
      ],
      [
        25.178222,
        75.834736
      ],
      [
        25.178305,
        75.834812
      ],
      [
        25.178479,
        75.834961
      ],
      [
        25.178549,
        75.834879
      ],
      [
        25.178614,
        75.834852
      ],
      [
        25.178697,
        75.834862
      ],
      [
        25.178911,
        75.83495
      ],
      [
        25.179348,
        75.835126
      ],
      [
        25.179477,
        75.835176
      ],
      [
        25.179598,
        75.835223
      ],
      [
        25.179791,
        75.835298
      ],
      [
        25.180012,
        75.835455
      ],
      [
        25.18023,
        75.835607
      ],
      [
        25.180394,
        75.835712
      ]
    ]
  },
  "barrage-godavari": {
    "id": "barrage-godavari",
    "title": "Chambal Garden to Kota Barrage Walk",
    "subtitle": "Riverside Embankment & Barrage View \u2022 Kota, Rajasthan",
    "originName": "Chambal Garden Main Entrance, Dadabari",
    "destName": "Kota Barrage Embankment Viewpoint",
    "points": [
      [
        25.1636,
        75.8239
      ],
      [
        25.1675,
        75.8245
      ],
      [
        25.172,
        75.8252
      ],
      [
        25.1769,
        75.8256
      ]
    ],
    "terrain": "Paved park pathways & road embankment \u2022 River spray & wide skies",
    "vistaImg": "assets/img/kota_barrage_actual.jpg",
    "vistaName": "Kota Barrage Sluice Gates",
    "vistaDesc": "Panoramic view of the barrage gates and rushing river currents from the embankment road.",
    "waypoints": [
      {
        "name": "Chambal Garden Main Entrance",
        "desc": "Shaded botanical gardens with old neem, banyan, and gulmohar trees.",
        "lat": 25.1636,
        "lng": 75.8239
      },
      {
        "name": "Chambal Udyan Riverside Path",
        "desc": "Elevated garden pathway overlooking the calm stretch of the Chambal.",
        "lat": 25.1675,
        "lng": 75.8245
      },
      {
        "name": "Dadabari Embankment Road",
        "desc": "Scenic riverside road connecting Pratap Nagar up to the barrage.",
        "lat": 25.172,
        "lng": 75.8252
      },
      {
        "name": "Kota Barrage Crest Viewpoint",
        "desc": "Safe pedestrian viewing area overlooking the reservoir and sluice gates.",
        "lat": 25.1769,
        "lng": 75.8256
      }
    ],
    "gmapsUrl": "https://www.google.com/maps/dir/?api=1&origin=25.1636,75.8239&destination=25.1769,75.8256&waypoints=25.1675,75.8245%7C25.1720,75.8252&travelmode=walking",
    "distance_km": 3.44,
    "distance_str": "3.44 km",
    "duration_min": 49,
    "duration_str": "49 min",
    "pathCoords": [
      [
        25.163596,
        75.823899
      ],
      [
        25.16359,
        75.823919
      ],
      [
        25.163722,
        75.823962
      ],
      [
        25.163613,
        75.824262
      ],
      [
        25.163605,
        75.824508
      ],
      [
        25.16359,
        75.824725
      ],
      [
        25.163599,
        75.824835
      ],
      [
        25.163624,
        75.824935
      ],
      [
        25.163472,
        75.825418
      ],
      [
        25.163602,
        75.825521
      ],
      [
        25.163951,
        75.825726
      ],
      [
        25.164398,
        75.826002
      ],
      [
        25.165693,
        75.82678
      ],
      [
        25.166252,
        75.827156
      ],
      [
        25.166558,
        75.827434
      ],
      [
        25.166958,
        75.826158
      ],
      [
        25.167014,
        75.826065
      ],
      [
        25.16712,
        75.826001
      ],
      [
        25.167207,
        75.82602
      ],
      [
        25.167498,
        75.826123
      ],
      [
        25.167885,
        75.825028
      ],
      [
        25.167498,
        75.826123
      ],
      [
        25.167967,
        75.826324
      ],
      [
        25.168207,
        75.826424
      ],
      [
        25.168722,
        75.826636
      ],
      [
        25.169189,
        75.826829
      ],
      [
        25.169592,
        75.826993
      ],
      [
        25.169783,
        75.827055
      ],
      [
        25.170168,
        75.8271
      ],
      [
        25.170426,
        75.827114
      ],
      [
        25.170672,
        75.827126
      ],
      [
        25.171395,
        75.827237
      ],
      [
        25.171482,
        75.827246
      ],
      [
        25.171883,
        75.827391
      ],
      [
        25.172098,
        75.827486
      ],
      [
        25.172328,
        75.827625
      ],
      [
        25.172098,
        75.827486
      ],
      [
        25.171883,
        75.827391
      ],
      [
        25.171482,
        75.827246
      ],
      [
        25.171395,
        75.827237
      ],
      [
        25.171353,
        75.827366
      ],
      [
        25.171282,
        75.827567
      ],
      [
        25.17126,
        75.827676
      ],
      [
        25.171263,
        75.827839
      ],
      [
        25.171249,
        75.827985
      ],
      [
        25.171221,
        75.828067
      ],
      [
        25.171152,
        75.828201
      ],
      [
        25.171084,
        75.828272
      ],
      [
        25.171021,
        75.828325
      ],
      [
        25.17097,
        75.828384
      ],
      [
        25.170935,
        75.82845
      ],
      [
        25.170852,
        75.828696
      ],
      [
        25.170809,
        75.828822
      ],
      [
        25.170766,
        75.828916
      ],
      [
        25.170722,
        75.828977
      ],
      [
        25.170863,
        75.82934
      ],
      [
        25.170955,
        75.829496
      ],
      [
        25.171183,
        75.829863
      ],
      [
        25.171242,
        75.83
      ],
      [
        25.171327,
        75.830207
      ],
      [
        25.171389,
        75.830358
      ],
      [
        25.171427,
        75.830452
      ],
      [
        25.171433,
        75.830534
      ],
      [
        25.17142,
        75.830613
      ],
      [
        25.171379,
        75.830736
      ],
      [
        25.171487,
        75.830809
      ],
      [
        25.1716,
        75.830913
      ],
      [
        25.171808,
        75.831194
      ],
      [
        25.171838,
        75.831172
      ],
      [
        25.171864,
        75.831163
      ],
      [
        25.174031,
        75.831323
      ],
      [
        25.174143,
        75.831355
      ],
      [
        25.17441,
        75.831492
      ],
      [
        25.174501,
        75.831535
      ],
      [
        25.174636,
        75.831607
      ],
      [
        25.174703,
        75.831645
      ],
      [
        25.1749,
        75.831747
      ],
      [
        25.175024,
        75.831742
      ],
      [
        25.175157,
        75.831776
      ],
      [
        25.175254,
        75.831786
      ],
      [
        25.175354,
        75.831776
      ],
      [
        25.175504,
        75.831727
      ],
      [
        25.175743,
        75.83161
      ],
      [
        25.176005,
        75.831495
      ],
      [
        25.176086,
        75.831455
      ],
      [
        25.176184,
        75.831401
      ],
      [
        25.176267,
        75.831388
      ],
      [
        25.176285,
        75.831283
      ],
      [
        25.176342,
        75.831165
      ],
      [
        25.17651,
        75.830925
      ],
      [
        25.176706,
        75.830634
      ],
      [
        25.176817,
        75.830467
      ],
      [
        25.176894,
        75.830308
      ],
      [
        25.176906,
        75.830145
      ],
      [
        25.176835,
        75.829959
      ],
      [
        25.176713,
        75.829755
      ],
      [
        25.176643,
        75.829559
      ],
      [
        25.17659,
        75.829476
      ],
      [
        25.176509,
        75.829421
      ],
      [
        25.176323,
        75.829328
      ],
      [
        25.175973,
        75.829174
      ],
      [
        25.175536,
        75.829026
      ],
      [
        25.175336,
        75.828948
      ],
      [
        25.175219,
        75.828895
      ],
      [
        25.175163,
        75.828797
      ],
      [
        25.17513,
        75.828692
      ],
      [
        25.175131,
        75.828596
      ],
      [
        25.17517,
        75.828492
      ],
      [
        25.175337,
        75.828226
      ],
      [
        25.175833,
        75.827396
      ],
      [
        25.175917,
        75.827238
      ],
      [
        25.175969,
        75.8271
      ],
      [
        25.176007,
        75.826988
      ],
      [
        25.176073,
        75.826836
      ],
      [
        25.176628,
        75.826074
      ],
      [
        25.176948,
        75.825643
      ]
    ]
  }
};

  // ==========================================================================
  // 2. SMOOTH SCROLL & GSAP EDITORIAL MOTION
  // ==========================================================================

  let lenisInstance = null;

  function initSmoothScrollAndMotion() {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Initialize Lenis
    if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
      lenisInstance = new Lenis({
        duration: 1.15,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5,
        infinite: false
      });

      function raf(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    // Initialize GSAP & ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
      gsap.registerPlugin(ScrollTrigger);

      if (lenisInstance) {
        lenisInstance.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(function (time) {
          lenisInstance.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      }

      // Hero Entrance Timeline
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl.from('.hero-meta-badge', { opacity: 0, y: -20, duration: 0.8, delay: 0.2 })
            .from('.hero-title .ht-line', { opacity: 0, y: 50, duration: 1.1, stagger: 0.2 }, '-=0.5')
            .from('.hero-narrative-split', { opacity: 0, y: 30, duration: 0.9 }, '-=0.6')
            .from('.hero-experiences-ribbon', { opacity: 0, y: 25, duration: 0.8 }, '-=0.5');

      // Scroll-triggered section reveals
      gsap.utils.toArray('.manifesto-grid, .exp-spread, .cg-feature-block, .routes-app-container, .partnership-card').forEach(function (el) {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            toggleActions: 'play none none none'
          },
          opacity: 0,
          y: 40,
          duration: 0.9,
          ease: 'power2.out'
        });
      });
    }

    // Smooth Anchor Scroll Handling
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || targetId === '') return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          if (lenisInstance) {
            lenisInstance.scrollTo(targetEl, { offset: -70 });
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });
  }

  // ==========================================================================
  // 3. WALKING ROUTE GUIDE MAP CONTROLLER
  // ==========================================================================

  let currentRouteId = 'chambal-promenade';
  let leafletMap = null;
  let activePolyline = null;
  let activeBaseLine = null;
  let activeMarkers = [];

  /**
   * Safely obtain Leaflet namespace
   */
  function getLeaflet() {
    if (typeof window !== 'undefined') {
      if (window.L && typeof window.L.map === 'function') return window.L;
      if (window.leaflet && typeof window.leaflet.map === 'function') return window.leaflet;
    }
    return null;
  }

  /**
   * Initialize Leaflet Map
   */
  function initRouteMap() {
    const mapCanvas = document.getElementById('route-map-canvas');
    const L = getLeaflet();
    if (!mapCanvas || !L) {
      // Retry briefly if script was deferred
      setTimeout(function() {
        if (!leafletMap && getLeaflet()) {
          initRouteMap();
          updateRouteUI(currentRouteId);
        }
      }, 150);
      return;
    }

    const route = KOTA_ROUTES[currentRouteId];
    if (!route) return;

    // Calculate center
    const lats = route.pathCoords.map(function (c) { return c[0]; });
    const lons = route.pathCoords.map(function (c) { return c[1]; });
    const centerLat = (Math.min.apply(null, lats) + Math.max.apply(null, lats)) / 2;
    const centerLon = (Math.min.apply(null, lons) + Math.max.apply(null, lons)) / 2;

    leafletMap = L.map('route-map-canvas', {
      center: [centerLat, centerLon],
      zoom: 15,
      zoomControl: true,
      scrollWheelZoom: false
    });

    // Clean OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors &bull; Kota Breaks'
    }).addTo(leafletMap);

    // Initial render
    renderRouteOnMap(route);

    // Coordinate readout
    leafletMap.on('mousemove', function (e) {
      const coordEl = document.getElementById('map-live-coords');
      if (coordEl && e.latlng) {
        coordEl.textContent = e.latlng.lat.toFixed(4) + '° N, ' + e.latlng.lng.toFixed(4) + '° E';
      }
    });
  }

  /**
   * Render route polyline, start/destination pins, and waypoint markers (Google Maps Walking directions styling)
   */
  function renderRouteOnMap(route) {
    const L = getLeaflet();
    if (!leafletMap || !L) return;

    // Clear previous elements
    if (activePolyline) {
      leafletMap.removeLayer(activePolyline);
      activePolyline = null;
    }
    if (activeBaseLine) {
      leafletMap.removeLayer(activeBaseLine);
      activeBaseLine = null;
    }
    activeMarkers.forEach(function (m) { leafletMap.removeLayer(m); });
    activeMarkers = [];

    // Google Maps Origin Pin (Blue dot with white halo and border)
    const startIcon = L.divIcon({
      className: 'gmaps-origin-pin',
      html: '<div style="background-color: #1a73e8; width: 22px; height: 22px; border-radius: 50%; border: 3px solid #fff; box-shadow: 0 2px 7px rgba(0,0,0,0.35); display: flex; align-items: center; justify-content: center;"><div style="background-color: #fff; width: 6px; height: 6px; border-radius: 50%;"></div></div>',
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });

    // Google Maps Destination Pin (Iconic Red Pin)
    const endIcon = L.divIcon({
      className: 'gmaps-dest-pin',
      html: '<div style="filter: drop-shadow(0 3px 5px rgba(0,0,0,0.38));"><svg width="28" height="36" viewBox="0 0 24 34" fill="none"><path d="M12 0C5.37 0 0 5.37 0 12c0 9 12 22 12 22s12-13 12-22c0-6.63-5.37-12-12-12z" fill="#ea4335"/><circle cx="12" cy="11" r="4.5" fill="#ffffff"/><circle cx="12" cy="11" r="2" fill="#b31412"/></svg></div>',
      iconSize: [28, 36],
      iconAnchor: [14, 34]
    });

    // Google Maps Waypoint Pin (Clean white circular node)
    const wayIcon = L.divIcon({
      className: 'gmaps-waypoint-pin',
      html: '<div style="background-color: #fff; color: #1a73e8; width: 16px; height: 16px; border-radius: 50%; border: 2.5px solid #1a73e8; box-shadow: 0 1px 5px rgba(0,0,0,0.25);"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    // Google Maps Walking Trail: Soft background halo line
    activeBaseLine = L.polyline(route.pathCoords, {
      color: '#1a73e8',
      weight: 8,
      opacity: 0.25,
      lineCap: 'round',
      lineJoin: 'round'
    }).addTo(leafletMap);

    // Google Maps Walking Trail: Iconic blue pedestrian walking dots
    activePolyline = L.polyline(route.pathCoords, {
      color: '#1a73e8',
      weight: 5,
      opacity: 1,
      dashArray: '3, 9',
      lineCap: 'round',
      lineJoin: 'round'
    }).addTo(leafletMap);

    // Place Start Marker
    const startCoord = route.pathCoords[0];
    const startMarker = L.marker(startCoord, { icon: startIcon })
      .bindPopup('<strong>Start:</strong> ' + route.originName)
      .addTo(leafletMap);
    activeMarkers.push(startMarker);

    // Place Destination Marker
    const destCoord = route.pathCoords[route.pathCoords.length - 1];
    const destMarker = L.marker(destCoord, { icon: endIcon })
      .bindPopup('<strong>Destination:</strong> ' + route.destName)
      .addTo(leafletMap);
    activeMarkers.push(destMarker);

    // Place intermediate waypoint markers
    route.waypoints.forEach(function (wp, idx) {
      if (idx === 0 || idx === route.waypoints.length - 1) return;
      const wpMarker = L.marker([wp.lat, wp.lng], { icon: wayIcon })
        .bindPopup('<strong>' + wp.name + '</strong><br/><span style="font-size:12px;color:#555;">' + wp.desc + '</span>')
        .addTo(leafletMap);
      activeMarkers.push(wpMarker);
    });

    // Fit map bounds
    leafletMap.fitBounds(activePolyline.getBounds(), {
      padding: [45, 45],
      maxZoom: 16,
      animate: true
    });
  }

  /**
   * Update the UI elements for the active route
   */
  function updateRouteUI(routeId) {
    const route = KOTA_ROUTES[routeId];
    if (!route) return;

    currentRouteId = routeId;

    // Update active pill button
    const pills = document.querySelectorAll('#route-pills-row .route-pill');
    pills.forEach(function (pill) {
      if (pill.getAttribute('data-route-id') === routeId) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });

    // Update origin and destination
    const originVal = document.getElementById('route-origin-val');
    const destVal = document.getElementById('route-dest-val');
    if (originVal) originVal.textContent = route.originName;
    if (destVal) destVal.textContent = route.destName;

    // Update metrics
    const durDisplay = document.getElementById('route-duration-display');
    const distDisplay = document.getElementById('route-distance-display');
    const terrainDisplay = document.getElementById('route-terrain-display');
    const apiStatus = document.getElementById('route-api-status');
    const viaLabel = document.getElementById('route-via-label');

    if (durDisplay) durDisplay.textContent = route.duration_str;
    if (distDisplay) distDisplay.textContent = route.distance_str;
    if (terrainDisplay) terrainDisplay.textContent = route.terrain;
    if (viaLabel) viaLabel.textContent = 'via ' + route.title;
    if (apiStatus) apiStatus.textContent = 'Verified pedestrian routing coordinates';

    // Update Outbound Google Maps Navigation Link
    const gmapsBtn = document.getElementById('open-gmaps-link');
    if (gmapsBtn) {
      gmapsBtn.href = route.gmapsUrl;
    }

    // Update toolbar titles
    const trailTitle = document.getElementById('map-trail-title');
    const trailSub = document.getElementById('map-status-sub');
    if (trailTitle) trailTitle.textContent = route.title;
    if (trailSub) trailSub.textContent = route.subtitle;

    // Update landmark teaser vista
    const vistaImg = document.getElementById('route-vista-img');
    const vistaName = document.getElementById('route-vista-name');
    const vistaDesc = document.getElementById('route-vista-desc');

    if (vistaImg) {
      vistaImg.src = route.vistaImg;
      vistaImg.alt = route.vistaName;
    }
    if (vistaName) vistaName.textContent = route.vistaName;
    if (vistaDesc) vistaDesc.textContent = route.vistaDesc;

    // Update stops list
    const stopsList = document.getElementById('route-stops-list');
    if (stopsList) {
      stopsList.innerHTML = '';
      route.waypoints.forEach(function (wp, idx) {
        const stopItem = document.createElement('div');
        stopItem.className = 'stop-item';
        stopItem.innerHTML = 
          '<div class="stop-title">' + (idx + 1) + '. ' + wp.name + '</div>' +
          '<div class="stop-desc">' + wp.desc + '</div>';

        // Click stop to pan map and open popup
        stopItem.addEventListener('click', function () {
          document.querySelectorAll('.stop-item').forEach(function (el) { el.classList.remove('active-stop'); });
          stopItem.classList.add('active-stop');

          if (leafletMap) {
            leafletMap.flyTo([wp.lat, wp.lng], 16, { duration: 0.8 });
            const match = activeMarkers.find(function (m) {
              const pos = m.getLatLng();
              return Math.abs(pos.lat - wp.lat) < 0.001 && Math.abs(pos.lng - wp.lng) < 0.001;
            });
            if (match) {
              match.openPopup();
            }
          }
        });

        stopsList.appendChild(stopItem);
      });
    }

    // Render walking polyline
    renderRouteOnMap(route);
  }

  // ==========================================================================
  // 4. EVENT LISTENERS & NAVIGATION
  // ==========================================================================

  function setupEventListeners() {
    // Route selector pills
    const pillsRow = document.getElementById('route-pills-row');
    if (pillsRow) {
      pillsRow.addEventListener('click', function (e) {
        const targetBtn = e.target.closest('.route-pill');
        if (!targetBtn) return;
        const routeId = targetBtn.getAttribute('data-route-id');
        if (routeId && KOTA_ROUTES[routeId]) {
          updateRouteUI(routeId);
        }
      });
    }

    // Map recenter button
    const recenterBtn = document.getElementById('map-recenter-action');
    if (recenterBtn) {
      recenterBtn.addEventListener('click', function () {
        if (leafletMap && activePolyline) {
          leafletMap.fitBounds(activePolyline.getBounds(), {
            padding: [45, 45],
            maxZoom: 16,
            animate: true
          });
        }
      });
    }

    // Mobile nav toggle
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    const mobileDrawerClose = document.getElementById('mobile-drawer-close');

    if (mobileToggle && mobileDrawer) {
      function closeMobileDrawer() {
        mobileDrawer.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }

      function toggleMobileDrawer() {
        const isOpen = mobileDrawer.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      }

      mobileToggle.addEventListener('click', toggleMobileDrawer);

      if (mobileDrawerClose) {
        mobileDrawerClose.addEventListener('click', closeMobileDrawer);
      }

      mobileDrawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMobileDrawer);
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
          closeMobileDrawer();
        }
      });

      document.addEventListener('click', function (e) {
        if (
          mobileDrawer.classList.contains('open') &&
          !mobileDrawer.contains(e.target) &&
          !mobileToggle.contains(e.target)
        ) {
          closeMobileDrawer();
        }
      });
    }

    // Site header scroll appearance
    const header = document.getElementById('site-header');
    if (header) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 40) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }, { passive: true });
    }

    // Scroll spy for active navigation item
    const navLinks = document.querySelectorAll('.main-nav .nav-link');
    const observedSections = document.querySelectorAll('section[id], footer[id]');

    if ('IntersectionObserver' in window && observedSections.length > 0) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const currentId = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              if (link.getAttribute('href') === '#' + currentId) {
                link.classList.add('active');
              } else {
                link.classList.remove('active');
              }
            });
          }
        });
      }, {
        threshold: 0.25
      });

      observedSections.forEach(function (sec) { observer.observe(sec); });
    }
  }

  // ==========================================================================
  // 4. UNPLUG EVENT REGISTRATION & EDITABLE FIELDS ENGINE
  // ==========================================================================

  const UNPLUG_STORAGE_KEY = 'kota_breaks_unplug_registrations';
  const EVENT_INFO_STORAGE_KEY = 'kota_breaks_custom_event_info';

  function initUnplugRegistration() {
    const openBtn = document.getElementById('open-unplug-modal-btn');
    const closeBtn = document.getElementById('close-unplug-modal-btn');
    const modal = document.getElementById('unplug-modal');
    const form = document.getElementById('unplug-registration-form');
    const formView = document.getElementById('unplug-form-view');
    const successView = document.getElementById('unplug-success-view');
    const successDoneBtn = document.getElementById('success-done-btn');

    if (!modal) return;

    // 1. Open / Close Modal Handlers
    function openModal() {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (window.lenisInstance) window.lenisInstance.stop();
      const firstInput = document.getElementById('reg-fullname');
      if (firstInput) setTimeout(() => firstInput.focus(), 100);
    }

    function closeModal() {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (window.lenisInstance) window.lenisInstance.start();
      setTimeout(() => {
        if (formView && successView) {
          formView.style.display = 'block';
          successView.style.display = 'none';
        }
      }, 350);
    }

    if (openBtn) {
      openBtn.addEventListener('click', openModal);
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    if (successDoneBtn) {
      successDoneBtn.addEventListener('click', closeModal);
    }

    // Close on click outside modal card
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });

    // 2. Editable Event Information Persistence
    const editableFields = document.querySelectorAll('.eip-val[contenteditable="true"]');
    
    // Restore saved edits from localStorage
    try {
      const savedInfo = JSON.parse(localStorage.getItem(EVENT_INFO_STORAGE_KEY) || '{}');
      editableFields.forEach(field => {
        const key = field.getAttribute('data-field');
        if (key && savedInfo[key]) {
          field.textContent = savedInfo[key];
        }
      });
    } catch (e) {
      console.warn('Unable to restore event info from localStorage:', e);
    }

    // Save edits on blur
    editableFields.forEach(field => {
      field.addEventListener('blur', function () {
        const key = field.getAttribute('data-field');
        const val = field.textContent.trim();
        try {
          const current = JSON.parse(localStorage.getItem(EVENT_INFO_STORAGE_KEY) || '{}');
          current[key] = val;
          localStorage.setItem(EVENT_INFO_STORAGE_KEY, JSON.stringify(current));
        } catch (e) {
          console.warn('Unable to persist edited event info:', e);
        }
      });

      // Prevent accidental newlines breaking single-line layout on Enter
      field.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          field.blur();
        }
      });
    });

    // 3. Form Validation & Submission
    if (form) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const nameInput = document.getElementById('reg-fullname');
        const emailInput = document.getElementById('reg-email');
        const phoneInput = document.getElementById('reg-mobile');
        const instInput = document.getElementById('reg-institute');
        const sessionInput = document.getElementById('reg-session');

        const errName = document.getElementById('err-fullname');
        const errEmail = document.getElementById('err-email');
        const errPhone = document.getElementById('err-mobile');
        const errInst = document.getElementById('err-institute');
        const errSession = document.getElementById('err-session');

        // Reset errors
        [errName, errEmail, errPhone, errInst, errSession].forEach(el => {
          if (el) el.textContent = '';
        });
        [nameInput, emailInput, phoneInput, instInput, sessionInput].forEach(el => {
          if (el) el.classList.remove('is-invalid');
        });

        let isValid = true;

        const nameVal = nameInput ? nameInput.value.trim() : '';
        const emailVal = emailInput ? emailInput.value.trim() : '';
        const phoneVal = phoneInput ? phoneInput.value.trim().replace(/\D/g, '') : '';
        const instVal = instInput ? instInput.value.trim() : '';
        const sessionVal = sessionInput ? sessionInput.value : '';

        // Name check
        if (!nameVal || nameVal.length < 2) {
          isValid = false;
          if (nameInput) nameInput.classList.add('is-invalid');
          if (errName) errName.textContent = 'Please enter your full name (minimum 2 characters).';
        }

        // Email check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailVal || !emailRegex.test(emailVal)) {
          isValid = false;
          if (emailInput) emailInput.classList.add('is-invalid');
          if (errEmail) errEmail.textContent = 'Please enter a valid email address.';
        }

        // Phone check (10 digits)
        if (!phoneVal || phoneVal.length !== 10) {
          isValid = false;
          if (phoneInput) phoneInput.classList.add('is-invalid');
          if (errPhone) errPhone.textContent = 'Please enter a valid 10-digit mobile number.';
        }

        // Institute check
        if (!instVal || instVal.length < 2) {
          isValid = false;
          if (instInput) instInput.classList.add('is-invalid');
          if (errInst) errInst.textContent = 'Please enter your coaching institute or college name.';
        }

        // Session check
        if (!sessionVal) {
          isValid = false;
          if (sessionInput) sessionInput.classList.add('is-invalid');
          if (errSession) errSession.textContent = 'Please select a preferred session window.';
        }

        if (!isValid) return;

        // Duplicate check in localStorage
        let existingRegistrations = [];
        try {
          existingRegistrations = JSON.parse(localStorage.getItem(UNPLUG_STORAGE_KEY) || '[]');
        } catch (err) {
          console.warn('LocalStorage read error:', err);
        }

        const isDuplicate = existingRegistrations.some(
          r => (r.email && r.email.toLowerCase() === emailVal.toLowerCase()) ||
               (r.phone && r.phone === phoneVal)
        );

        if (isDuplicate) {
          if (emailInput) emailInput.classList.add('is-invalid');
          if (errEmail) errEmail.textContent = "You're already registered with this email or mobile! Your spot is reserved.";
          return;
        }

        // Generate Registration Object & Unique ID
        const randomCode = Math.floor(1000 + Math.random() * 9000);
        const registrationId = `KB-UNP-${randomCode}`;
        const newRecord = {
          id: registrationId,
          name: nameVal,
          email: emailVal,
          phone: phoneVal,
          institute: instVal,
          session: sessionVal,
          timestamp: new Date().toISOString()
        };

        // Persist to localStorage
        existingRegistrations.push(newRecord);
        try {
          localStorage.setItem(UNPLUG_STORAGE_KEY, JSON.stringify(existingRegistrations));
        } catch (err) {
          console.warn('LocalStorage save error:', err);
        }

        // Extensible hook for external backend / webhook
        if (window.KOTA_UNPLUG_API_ENDPOINT) {
          try {
            await fetch(window.KOTA_UNPLUG_API_ENDPOINT, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(newRecord)
            });
          } catch (apiErr) {
            console.warn('External API unreachable. Registration kept in browser storage.', apiErr);
          }
        }
        window.dispatchEvent(new CustomEvent('unplug:registered', { detail: newRecord }));

        // Render Confirmation View
        const confName = document.getElementById('conf-name');
        const confInst = document.getElementById('conf-institute');
        const confSession = document.getElementById('conf-session');
        const confId = document.getElementById('conf-id');

        if (confName) confName.textContent = nameVal;
        if (confInst) confInst.textContent = instVal;
        if (confSession) confSession.textContent = sessionVal;
        if (confId) confId.textContent = registrationId;

        // Switch to Confirmation view
        if (formView && successView) {
          formView.style.display = 'none';
          successView.style.display = 'block';
        }

        form.reset();
      });
    }
  }

  // ==========================================================================
  // 5. LOCAL PARTNER INQUIRY ENGINE
  // ==========================================================================

  const PARTNER_STORAGE_KEY = 'kota_breaks_partner_inquiries';

  function initPartnerInquiry() {
    const form = document.getElementById('partner-inquiry-form');
    const successState = document.getElementById('partner-inquiry-success');
    const resetBtn = document.getElementById('partner-inquiry-reset');

    if (!form || !successState) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameInput = document.getElementById('partner-name');
      const shopInput = document.getElementById('partner-shop');
      const typeSelect = document.getElementById('partner-type');
      const areaSelect = document.getElementById('partner-area');
      const phoneInput = document.getElementById('partner-phone');
      const notesInput = document.getElementById('partner-notes');

      const inquiryRecord = {
        id: 'KB-PARTNER-' + Date.now().toString(36).toUpperCase(),
        name: (nameInput ? nameInput.value : '').trim(),
        shop: (shopInput ? shopInput.value : '').trim(),
        type: typeSelect ? typeSelect.value : '',
        area: areaSelect ? areaSelect.value : '',
        phone: (phoneInput ? phoneInput.value : '').trim(),
        notes: (notesInput ? notesInput.value : '').trim(),
        createdAt: new Date().toISOString()
      };

      try {
        const existing = JSON.parse(localStorage.getItem(PARTNER_STORAGE_KEY) || '[]');
        existing.push(inquiryRecord);
        localStorage.setItem(PARTNER_STORAGE_KEY, JSON.stringify(existing));
      } catch (err) {
        console.warn('Storage unavailable for partner inquiry:', err);
      }

      // Smoothly hide form and show success state
      form.style.display = 'none';
      successState.style.display = 'flex';

      form.reset();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        successState.style.display = 'none';
        form.style.display = 'flex';
      });
    }
  }

  // ==========================================================================
  // 6. INITIALIZATION
  // ==========================================================================

  document.addEventListener('DOMContentLoaded', function () {
    initSmoothScrollAndMotion();
    setupEventListeners();
    initRouteMap();
    updateRouteUI(currentRouteId);
    initUnplugRegistration();
    initPartnerInquiry();
  });

})();
