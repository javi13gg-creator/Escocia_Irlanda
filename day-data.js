// Resúmenes prácticos por día, derivados del itinerario. Coordenadas orientativas.
const DAY_DATA = {
  "1": {
    "hotel": "Holiday Inn Express Stirling · reservado",
    "weather": [
      "Stirling",
      56.116,
      -3.937,
      "3–10 °C (orientativo)"
    ],
    "summary": "Llegada a Escocia, recogida del alquiler y traslado a Stirling para descansar.",
    "pack": [
      "Pasaporte y ETA",
      "Tarjetas de embarque",
      "Permiso de conducir",
      "Adaptador tipo G",
      "Cena o tentempié"
    ],
    "plan": [
      [
        "18:45",
        "Vuelo Madrid → Edimburgo"
      ],
      [
        "20:45",
        "Llegada a Edimburgo"
      ],
      [
        "22:00 aprox.",
        "Recoger vehículo"
      ],
      [
        "Después",
        "Conducir a Stirling (45 min), cena y hotel"
      ]
    ],
    "mode": "driving",
    "stops": [
      [
        "Aeropuerto de Edimburgo",
        55.95,
        -3.36
      ],
      [
        "Holiday Inn Express Stirling",
        56.116,
        -3.912
      ]
    ]
  },
  "2": {
    "hotel": "Glenlochy Nevis Bridge · Fort William · reservado",
    "weather": [
      "Glencoe",
      56.683,
      -5.103,
      "1–9 °C (Highlands)"
    ],
    "summary": "Castillos, vacas Highland, carreteras panorámicas y el viaducto de Harry Potter.",
    "pack": [
      "Impermeable",
      "Calzado con agarre",
      "Ropa por capas",
      "Gorro y guantes",
      "Agua y snacks",
      "Cámara"
    ],
    "plan": [
      [
        "Desayuno",
        "Incluido en el hotel"
      ],
      [
        "07:00–07:45",
        "Wallace Monument · exterior a las 07:00. Si entramos, reajustar la ruta"
      ],
      [
        "07:45–08:05",
        "Coche a Doune"
      ],
      [
        "08:05–08:40",
        "Castillo de Doune · exterior"
      ],
      [
        "08:40–09:00",
        "Coche a Kilmahog"
      ],
      [
        "09:00–09:30",
        "Highland cows en Kilmahog"
      ],
      [
        "09:30–10:50",
        "Coche a Glen Etive · Loch Tulla opcional"
      ],
      [
        "10:50–12:50",
        "Glen Etive y Loch Etive"
      ],
      [
        "12:50–13:05",
        "Coche a Three Sisters"
      ],
      [
        "13:05–13:50",
        "Mirador Three Sisters"
      ],
      [
        "13:50–14:00",
        "Coche a Glencoe"
      ],
      [
        "14:00–15:00",
        "Glencoe y comida"
      ],
      [
        "15:00–15:55",
        "Coche a Glenfinnan"
      ],
      [
        "15:55–17:10",
        "Viaducto de Glenfinnan · comprobar calendario del Jacobite"
      ],
      [
        "17:10–17:40",
        "Loch Shiel y monumento (opcional)"
      ],
      [
        "17:40–18:10",
        "Coche a Fort William"
      ],
      [
        "18:10–19:30",
        "Paseo, cena y alojamiento"
      ]
    ],
    "mode": "driving",
    "stops": [
      [
        "Stirling",
        56.116,
        -3.937
      ],
      [
        "Wallace Monument",
        56.139,
        -3.918
      ],
      [
        "Doune Castle",
        56.185,
        -4.051
      ],
      [
        "Kilmahog",
        56.249,
        -4.242
      ],
      [
        "Loch Tulla Viewpoint (opcional)",
        56.546,
        -4.77
      ],
      [
        "Loch Etive, Glen Etive",
        56.533,
        -5.021
      ],
      [
        "Three Sisters Viewpoint",
        56.668,
        -4.987
      ],
      [
        "Glencoe",
        56.683,
        -5.103
      ],
      [
        "Glenfinnan Viaduct",
        56.876,
        -5.432
      ],
      [
        "Fort William",
        56.819,
        -5.105
      ]
    ]
  },
  "3": {
    "hotel": "Alban and Abbey House · Inverness · reservado",
    "weather": [
      "Inverness",
      57.477,
      -4.224,
      "1–9 °C (Highlands)"
    ],
    "summary": "Lago Ness, Eilean Donan, Urquhart y la historia de los clanes en Culloden.",
    "pack": [
      "Impermeable",
      "Calzado impermeable",
      "Ropa de abrigo",
      "Cámara",
      "Agua",
      "Equipaje recogido"
    ],
    "plan": [
      [
        "06:45–07:30",
        "Desayuno y equipaje"
      ],
      [
        "07:30–08:15",
        "Coche a Fort Augustus"
      ],
      [
        "08:15–09:00",
        "Fort Augustus · esclusas y lago Ness"
      ],
      [
        "09:00–10:20",
        "Coche por Glen Shiel"
      ],
      [
        "10:20–11:35",
        "Eilean Donan · fotos e interior opcional"
      ],
      [
        "11:35–13:05",
        "Coche a Urquhart · Invermoriston opcional"
      ],
      [
        "13:05–14:20",
        "Castillo de Urquhart"
      ],
      [
        "14:20–14:25",
        "Coche a Drumnadrochit"
      ],
      [
        "14:25–15:15",
        "Comida en Drumnadrochit"
      ],
      [
        "15:15–16:00",
        "Ruta por lago Ness"
      ],
      [
        "16:00–17:00",
        "Culloden Battlefield"
      ],
      [
        "17:05–17:35",
        "Clava Cairns (opcional)"
      ],
      [
        "17:35–17:55",
        "Coche a Inverness"
      ],
      [
        "17:55–19:30",
        "Hotel y paseo por Inverness"
      ],
      [
        "20:30–21:30",
        "Cena"
      ]
    ],
    "mode": "driving",
    "stops": [
      [
        "Fort William",
        56.819,
        -5.105
      ],
      [
        "Fort Augustus",
        57.145,
        -4.681
      ],
      [
        "Eilean Donan Castle",
        57.274,
        -5.516
      ],
      [
        "Invermoriston (opcional)",
        57.215,
        -4.619
      ],
      [
        "Urquhart Castle",
        57.324,
        -4.442
      ],
      [
        "Drumnadrochit",
        57.334,
        -4.48
      ],
      [
        "Culloden Battlefield",
        57.478,
        -4.095
      ],
      [
        "Clava Cairns (opcional)",
        57.473,
        -4.083
      ],
      [
        "Inverness",
        57.477,
        -4.224
      ]
    ]
  },
  "4": {
    "hotel": "Richmond Residence · Edimburgo · reservado",
    "weather": [
      "St Andrews",
      56.34,
      -2.796,
      "3–10 °C (orientativo)"
    ],
    "summary": "Última ruta en coche: Pitlochry, costa de Fife, Falkland y llegada a Edimburgo.",
    "pack": [
      "Equipaje",
      "Impermeable",
      "Calzado cómodo",
      "Cargador",
      "Permiso de conducir",
      "Documentación del alquiler"
    ],
    "plan": [
      [
        "06:15–07:00",
        "Desayuno y equipaje"
      ],
      [
        "07:00–08:40",
        "Coche a Pitlochry"
      ],
      [
        "08:40–09:25",
        "Pitlochry"
      ],
      [
        "09:25–10:00",
        "Presa y Loch Faskally"
      ],
      [
        "10:00–11:30",
        "Coche a St Andrews"
      ],
      [
        "11:30–12:00",
        "Old Course"
      ],
      [
        "12:00–12:20",
        "West Sands"
      ],
      [
        "12:20–12:55",
        "Universidad y centro histórico"
      ],
      [
        "12:55–13:15",
        "Castillo de St Andrews"
      ],
      [
        "13:15–13:45",
        "Catedral de St Andrews"
      ],
      [
        "13:45–14:05",
        "Puerto y East Sands"
      ],
      [
        "14:05–15:15",
        "Comida y regreso al coche"
      ],
      [
        "15:55–16:40",
        "Falkland"
      ],
      [
        "16:40–17:00",
        "Palacio de Falkland · exterior"
      ],
      [
        "17:00–18:15",
        "Coche a Edimburgo"
      ],
      [
        "18:15–18:35",
        "Descargar equipaje"
      ],
      [
        "18:35–19:15",
        "Conductores al aeropuerto"
      ],
      [
        "19:15–20:00",
        "Repostar y devolver alquiler"
      ],
      [
        "20:00–21:00",
        "Regreso al centro"
      ],
      [
        "21:00–22:15",
        "Cena y pubs"
      ]
    ],
    "mode": "driving",
    "stops": [
      [
        "Inverness",
        57.477,
        -4.224
      ],
      [
        "Pitlochry",
        56.705,
        -3.734
      ],
      [
        "Presa de Pitlochry",
        56.702,
        -3.742
      ],
      [
        "Old Course St Andrews",
        56.343,
        -2.803
      ],
      [
        "West Sands",
        56.35,
        -2.809
      ],
      [
        "Universidad St Andrews",
        56.341,
        -2.792
      ],
      [
        "Castillo de St Andrews",
        56.342,
        -2.788
      ],
      [
        "Catedral de St Andrews",
        56.339,
        -2.786
      ],
      [
        "Puerto St Andrews",
        56.337,
        -2.784
      ],
      [
        "Falkland Palace",
        56.254,
        -3.206
      ],
      [
        "Edimburgo",
        55.953,
        -3.188
      ],
      [
        "Aeropuerto de Edimburgo (conductores)",
        55.95,
        -3.36
      ]
    ]
  },
  "5": {
    "hotel": "Richmond Residence · Edimburgo · reservado",
    "weather": [
      "Edimburgo",
      55.953,
      -3.188,
      "3–10 °C"
    ],
    "summary": "Casco antiguo, castillo, Royal Mile y atardecer en Calton Hill. Todo a pie.",
    "pack": [
      "Calzado cómodo",
      "Chubasquero",
      "Entradas al castillo",
      "Powerbank",
      "Cámara"
    ],
    "plan": [
      [
        "08:15–09:00",
        "Desayuno"
      ],
      [
        "09:00–09:25",
        "Caminar al castillo"
      ],
      [
        "09:30–11:45",
        "Castillo de Edimburgo · Reservado · 28 € por persona"
      ],
      [
        "11:45–12:15",
        "Royal Mile"
      ],
      [
        "12:15–12:45",
        "Catedral St Giles"
      ],
      [
        "12:45–12:50",
        "Caminar a Victoria Street"
      ],
      [
        "12:50–13:20",
        "Victoria Street"
      ],
      [
        "13:20–13:25",
        "Caminar a Grassmarket"
      ],
      [
        "13:25–13:40",
        "The Vennel"
      ],
      [
        "13:40–14:30",
        "Grassmarket y comida"
      ],
      [
        "14:30–14:35",
        "Caminar a Greyfriars"
      ],
      [
        "14:35–15:05",
        "Greyfriars Kirkyard"
      ],
      [
        "15:05–15:15",
        "Regreso a Royal Mile"
      ],
      [
        "15:15–15:50",
        "Royal Mile y Canongate"
      ],
      [
        "15:50–16:15",
        "Holyrood y Parlamento · exterior"
      ],
      [
        "16:40–17:15",
        "Princes Street Gardens"
      ],
      [
        "17:15–17:40",
        "Princes Street y Scott Monument"
      ],
      [
        "17:40–18:00",
        "Subida a Calton Hill"
      ],
      [
        "18:00–18:50",
        "Atardecer Calton Hill"
      ],
      [
        "18:50–19:10",
        "Regreso al centro"
      ],
      [
        "19:15–21:00",
        "Cena de despedida · valorar reserva para ocho"
      ],
      [
        "Opcional",
        "Dean Village, Museo Nacional o Arthur’s Seat"
      ]
    ],
    "mode": "walking",
    "stops": [
      [
        "Edinburgh Castle",
        55.9486,
        -3.2006
      ],
      [
        "Royal Mile",
        55.949,
        -3.191
      ],
      [
        "St Giles Cathedral",
        55.9495,
        -3.1908
      ],
      [
        "Victoria Street",
        55.9487,
        -3.1939
      ],
      [
        "The Vennel",
        55.9466,
        -3.1976
      ],
      [
        "Grassmarket",
        55.9474,
        -3.196
      ],
      [
        "Greyfriars Kirkyard",
        55.9469,
        -3.1917
      ],
      [
        "Canongate",
        55.9515,
        -3.1789
      ],
      [
        "Holyrood Palace",
        55.9526,
        -3.172
      ],
      [
        "Princes Street Gardens",
        55.9505,
        -3.198
      ],
      [
        "Scott Monument",
        55.9524,
        -3.1933
      ],
      [
        "Calton Hill",
        55.955,
        -3.182
      ]
    ]
  },
  "6": {
    "hotel": "Staycity Aparthotels Dublin, Augustine · reservado · 241 €/persona",
    "weather": [
      "Dublín",
      53.3498,
      -6.2603,
      "4–11 °C"
    ],
    "summary": "Llegada desde Madrid a las 12:10 (provisional, verificar billete), reunión de los nueve y primera tarde por el centro histórico sin empezar visitas antes de comer juntos. Alojamiento reservado en Staycity Augustine.",
    "pack": [
      "Pasaporte",
      "Tarjeta de embarque",
      "Equipaje",
      "Chubasquero",
      "Calzado cómodo",
      "Powerbank"
    ],
    "plan": [
      [
        "06:15–07:00",
        "Desayuno y equipaje"
      ],
      [
        "07:00",
        "Confirmar traslado privado al aeropuerto para seis"
      ],
      [
        "09:30–10:50",
        "Vuelo Edimburgo → Dublín"
      ],
      [
        "12:00–13:00",
        "Dejar maletas en Staycity Augustine (confirmar consigna; check-in desde 15:00)"
      ],
      [
        "14:00–15:00",
        "Comida todos juntos"
      ],
      [
        "15:30–16:00",
        "Trinity College · exterior"
      ],
      [
        "16:05–16:15",
        "Molly Malone y St Andrew’s Church"
      ],
      [
        "16:15–16:40",
        "Grafton Street"
      ],
      [
        "16:40–17:10",
        "St Stephen’s Green"
      ],
      [
        "17:15–17:40",
        "Catedral San Patricio · exterior"
      ],
      [
        "17:50–18:10",
        "Christ Church y Dublinia · exterior"
      ],
      [
        "18:15–18:40",
        "Castillo y City Hall"
      ],
      [
        "18:50–19:05",
        "Liffey y Ha’penny Bridge"
      ],
      [
        "19:05–19:30",
        "O’Connell Street y The Spire"
      ],
      [
        "19:40–20:00",
        "Temple Bar y Love Lane"
      ],
      [
        "20:00–21:30",
        "Cena"
      ],
      [
        "21:30–23:00",
        "Pints y música"
      ]
    ],
    "mode": "walking",
    "stops": [
      [
        "Trinity College",
        53.3438,
        -6.2546
      ],
      [
        "Molly Malone",
        53.3437,
        -6.2594
      ],
      [
        "Grafton Street",
        53.3415,
        -6.2594
      ],
      [
        "St Stephen's Green",
        53.3382,
        -6.2591
      ],
      [
        "St Patrick's Cathedral",
        53.3395,
        -6.2715
      ],
      [
        "Christ Church Cathedral",
        53.343,
        -6.271
      ],
      [
        "Dublin Castle",
        53.343,
        -6.267
      ],
      [
        "Ha'penny Bridge",
        53.3462,
        -6.2631
      ],
      [
        "The Spire",
        53.3498,
        -6.2603
      ],
      [
        "Temple Bar",
        53.3455,
        -6.264
      ]
    ]
  },
  "7": {
    "hotel": "Staycity Aparthotels Dublin, Augustine · reservado · 241 €/persona",
    "weather": [
      "Acantilados de Moher",
      52.971,
      -9.426,
      "4–11 °C (costa, orientativo)"
    ],
    "summary": "Excursión reservada con Buendía vía GetYourGuide: acantilados de Moher, paisaje del Burren y Galway. 13 horas, orden de invierno. Salida confirmada a las 07:00 desde el exterior del Arlington Hotel; horarios de las paradas orientativos.",
    "pack": [
      "Chubasquero cortavientos",
      "Calzado impermeable",
      "Gorro",
      "Agua",
      "Bocadillo",
      "Cargador"
    ],
    "plan": [
      [
        "06:00–06:30",
        "Desayuno y preparación"
      ],
      [
        "06:30–06:45",
        "Llegada al Arlington Hotel · 15 min antes"
      ],
      [
        "07:00–11:00",
        "🚌 Autobús hacia Moher"
      ],
      [
        "11:00–12:30",
        "Acantilados de Moher · visita y tiempo libre"
      ],
      [
        "12:30–13:30",
        "🚌 Autobús hacia The Burren"
      ],
      [
        "13:30–13:45",
        "The Burren · parada fotográfica"
      ],
      [
        "13:45–14:45",
        "🚌 Autobús hacia Galway · posible paso por Dunguaire"
      ],
      [
        "14:45–16:45",
        "Galway · visita, tiempo libre y comida"
      ],
      [
        "16:45–20:00",
        "🚌 Regreso a Dublín"
      ],
      [
        "20:00–20:30",
        "Regreso al alojamiento"
      ],
      [
        "20:30–22:00",
        "Cena en Dublín"
      ],
      [
        "22:00–23:00",
        "Pubs (opcional)"
      ]
    ],
    "mode": "driving",
    "stops": [
      [
        "Arlington Hotel, Dublín",
        53.3474,
        -6.2609
      ],
      [
        "Cliffs of Moher",
        52.971,
        -9.426
      ],
      [
        "The Burren (zona, parada por concretar)",
        53.08,
        -9.15
      ],
      [
        "Galway · centro",
        53.2734,
        -9.0515
      ],
      [
        "Arlington Hotel, Dublín",
        53.3474,
        -6.2609
      ]
    ]
  },
  "8": {
    "hotel": "Staycity Aparthotels Dublin, Augustine · reservado · 241 €/persona",
    "weather": [
      "Calzada del Gigante",
      55.24,
      -6.511,
      "4–11 °C (costa, orientativo)"
    ],
    "summary": "Excursión en español desde Dublín a Belfast y la Calzada del Gigante. Recorrido orientativo hasta elegir operador.",
    "pack": [
      "Pasaporte y ETA",
      "Ropa de abrigo",
      "Chubasquero",
      "Calzado con agarre",
      "Tarjeta sin comisión",
      "Comida y agua"
    ],
    "plan": [
      [
        "Mañana",
        "Salida desde Dublín · consultar hora y punto de encuentro en el bono"
      ],
      [
        "Excursión",
        "Carrickfergus y costa de Antrim (según tour)"
      ],
      [
        "Excursión",
        "Mirador Carrick-a-Rede (según tour)"
      ],
      [
        "Excursión",
        "Dark Hedges, Calzada del Gigante y Dunluce"
      ],
      [
        "Tarde",
        "Belfast · tiempo según excursión"
      ],
      [
        "Noche",
        "Regreso a Dublín según el horario del operador"
      ]
    ],
    "mode": "driving",
    "stops": [
      [
        "Centro de Dublín",
        53.3498,
        -6.2603
      ],
      [
        "Carrickfergus Castle",
        54.713,
        -5.806
      ],
      [
        "Portaneevy Viewpoint",
        55.234,
        -6.337
      ],
      [
        "Dark Hedges",
        55.135,
        -6.38
      ],
      [
        "Giant's Causeway",
        55.24,
        -6.511
      ],
      [
        "Dunluce Castle",
        55.211,
        -6.58
      ],
      [
        "Belfast",
        54.597,
        -5.93
      ],
      [
        "Centro de Dublín",
        53.3498,
        -6.2603
      ]
    ]
  },
  "9": {
    "hotel": "Staycity Aparthotels Dublin, Augustine · reservado · 241 €/persona",
    "weather": [
      "Dublín",
      53.3498,
      -6.2603,
      "4–11 °C"
    ],
    "summary": "Kilmainham pendiente, Guinness reservada a las 12:45 (9 entradas), sushi y San Patricio. Christ Church opcional; Book of Kells preferentemente el domingo.",
    "pack": [
      "Entradas y reservas",
      "Monedas exactas o Leap Card",
      "Calzado cómodo",
      "Abrigo para la cárcel",
      "Powerbank"
    ],
    "plan": [
      [
        "08:00–08:45",
        "Desayuno"
      ],
      [
        "08:45–09:30",
        "LUAS o bus a Kilmainham"
      ],
      [
        "09:30–10:00",
        "Llegar con 30 min de margen"
      ],
      [
        "10:00–11:45",
        "Kilmainham Gaol · visita y museo (pendiente)"
      ],
      [
        "11:45–12:10",
        "Caminar a Guinness"
      ],
      [
        "12:10–12:45",
        "Margen y acceso a Guinness"
      ],
      [
        "12:45–15:00",
        "Guinness Storehouse · RESERVADO · degustación y Gravity Bar"
      ],
      [
        "15:00–15:15",
        "Salir de Guinness y caminar a Panda Sushi"
      ],
      [
        "15:15–16:15",
        "Comida en Panda Sushi (propuesta, pendiente)"
      ],
      [
        "16:15–16:35",
        "Caminar a San Patricio"
      ],
      [
        "16:35–17:20",
        "Catedral San Patricio (confirmar horario festivo)"
      ],
      [
        "17:30–18:10",
        "Christ Church (opcional, solo si permite acceso)"
      ],
      [
        "18:10–20:00",
        "Paseo, compras y descanso"
      ],
      [
        "20:00–21:30",
        "Cena de despedida · valorar reserva para nueve"
      ],
      [
        "21:30",
        "O’Reilly’s y pubs"
      ]
    ],
    "mode": "walking",
    "stops": [
      [
        "Kilmainham Gaol",
        53.342,
        -6.3098
      ],
      [
        "Guinness Storehouse",
        53.3419,
        -6.2867
      ],
      [
        "Panda Sushi (zona Bond Street)",
        53.343,
        -6.285
      ],
      [
        "St Patrick's Cathedral",
        53.3395,
        -6.2715
      ],
      [
        "Christ Church Cathedral",
        53.343,
        -6.271
      ],
      [
        "O'Reilly's Bar",
        53.347,
        -6.255
      ]
    ]
  },
  "10": {
    "hotel": "Staycity Augustine · checkout antes de las 11:00 · confirmar consigna",
    "weather": [
      "Dublín",
      53.3498,
      -6.2603,
      "4–11 °C"
    ],
    "summary": "Última mañana libre. Propuesta: Book of Kells a primera hora, checkout y consigna antes de la visita, pendientes del centro y vuelo a Madrid. Cambio de hora durante la madrugada.",
    "pack": [
      "Pasaporte",
      "Tarjeta de embarque",
      "Equipaje",
      "Cargadores",
      "Recuerdos"
    ],
    "plan": [
      [
        "08:00–09:00",
        "Desayuno, checkout y dejar equipaje (confirmar consigna)"
      ],
      [
        "09:30–11:00",
        "Book of Kells · propuesta, confirmar apertura de Pascua y entradas"
      ],
      [
        "11:00–14:30",
        "Centro o Howth según horarios y tiempo disponible. Comida"
      ],
      [
        "14:30–16:00",
        "Regreso a Staycity y recoger maletas"
      ],
      [
        "16:00",
        "Traslado al aeropuerto"
      ],
      [
        "19:30–23:10",
        "Vuelo Dublín → Madrid"
      ]
    ],
    "mode": "driving",
    "stops": [
      [
        "Trinity College (propuesto)",
        53.3438,
        -6.2546
      ],
      [
        "Centro de Dublín",
        53.3498,
        -6.2603
      ],
      [
        "Aeropuerto de Dublín",
        53.4264,
        -6.2499
      ]
    ]
  }
};
