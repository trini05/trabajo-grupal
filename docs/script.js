// =========================================================================
// Factor Hincha — Lógica e interactividad (JS puro, sin dependencias)
// =========================================================================

(function () {
    var ROWS_2024 = [
      {"Equipo":"Colo-Colo","Fecha":"2024-03-03","Fecha N°":"Fecha 3","Hora":"18:00","Hora decimal":18,"Rival":"Huachipato","Estadio":"Estadio Monumental","Resultado":"Victoria","Aforo Autorizado":30000,"Público Controlado":24927,"% Ocupación":83.1,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-03-10","Fecha N°":"Fecha 4","Hora":"18:00","Hora decimal":18,"Rival":"Universidad de Chile","Estadio":"Estadio Monumental","Resultado":"Derrota","Aforo Autorizado":32000,"Público Controlado":32000,"% Ocupación":100,"Precio Más Bajo (CLP)":10000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Clásico"},
      {"Equipo":"Colo-Colo","Fecha":"2024-03-30","Fecha N°":"Fecha 6","Hora":"18:00","Hora decimal":18,"Rival":"Everton","Estadio":"Estadio Monumental","Resultado":"Victoria","Aforo Autorizado":30000,"Público Controlado":25021,"% Ocupación":83.4,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-04-15","Fecha N°":"Fecha 8","Hora":"20:30","Hora decimal":20.5,"Rival":"Cobreloa","Estadio":"Estadio Monumental","Resultado":"Derrota","Aforo Autorizado":30000,"Público Controlado":27378,"% Ocupación":91.3,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Lunes","Tipo de día":"Día de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-04-28","Fecha N°":"Fecha 10","Hora":"18:00","Hora decimal":18,"Rival":"Unión La Calera","Estadio":"Estadio Monumental","Resultado":"Victoria","Aforo Autorizado":30000,"Público Controlado":21699,"% Ocupación":72.3,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-05-19","Fecha N°":"Fecha 13","Hora":"17:30","Hora decimal":17.5,"Rival":"Palestino","Estadio":"Estadio Monumental","Resultado":"Victoria","Aforo Autorizado":30000,"Público Controlado":26600,"% Ocupación":88.7,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-06-02","Fecha N°":"Fecha 15","Hora":"17:30","Hora decimal":17.5,"Rival":"Deportes Copiapó","Estadio":"Estadio Monumental","Resultado":"Derrota","Aforo Autorizado":30000,"Público Controlado":27325,"% Ocupación":91.1,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-07-21","Fecha N°":"Fecha 16","Hora":"17:30","Hora decimal":17.5,"Rival":"Unión Española","Estadio":"Estadio Monumental","Resultado":"Victoria","Aforo Autorizado":25000,"Público Controlado":16178,"% Ocupación":64.7,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-08-03","Fecha N°":"Fecha 18","Hora":"15:00","Hora decimal":15,"Rival":"O'Higgins","Estadio":"Estadio Monumental","Resultado":"Empate","Aforo Autorizado":30000,"Público Controlado":17160,"% Ocupación":57.2,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-08-18","Fecha N°":"Fecha 20","Hora":"15:00","Hora decimal":15,"Rival":"Coquimbo Unido","Estadio":"Estadio Monumental","Resultado":"Victoria","Aforo Autorizado":40000,"Público Controlado":27994,"% Ocupación":70,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-08-25","Fecha N°":"Fecha 21","Hora":"15:00","Hora decimal":15,"Rival":"Everton","Estadio":"Estadio Monumental","Resultado":"Victoria","Aforo Autorizado":30000,"Público Controlado":25021,"% Ocupación":83.4,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-09-15","Fecha N°":"Fecha 24","Hora":"15:00","Hora decimal":15,"Rival":"Universidad Católica","Estadio":"Estadio Monumental","Resultado":"Victoria","Aforo Autorizado":42000,"Público Controlado":40198,"% Ocupación":95.7,"Precio Más Bajo (CLP)":10000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Clásico"},
      {"Equipo":"Colo-Colo","Fecha":"2024-09-28","Fecha N°":"Fecha 26","Hora":"20:00","Hora decimal":20,"Rival":"Cobresal","Estadio":"Estadio Monumental","Resultado":"Victoria","Aforo Autorizado":35000,"Público Controlado":31551,"% Ocupación":90.1,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-10-06","Fecha N°":"Fecha 27","Hora":"20:00","Hora decimal":20,"Rival":"Audax Italiano","Estadio":"Estadio Monumental","Resultado":"Victoria","Aforo Autorizado":42000,"Público Controlado":38940,"% Ocupación":92.7,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Colo-Colo","Fecha":"2024-11-03","Fecha N°":"Fecha 29","Hora":"18:00","Hora decimal":18,"Rival":"Deportes Iquique","Estadio":"Estadio Monumental","Resultado":"Victoria","Aforo Autorizado":42000,"Público Controlado":40128,"% Ocupación":95.5,"Precio Más Bajo (CLP)":7000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-02-24","Fecha N°":"Fecha 2","Hora":"18:00","Hora decimal":18,"Rival":"Audax Italiano","Estadio":"Estadio Nacional","Resultado":"Victoria","Aforo Autorizado":32000,"Público Controlado":31607,"% Ocupación":98.8,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-03-16","Fecha N°":"Fecha 5","Hora":"18:00","Hora decimal":18,"Rival":"O'Higgins","Estadio":"Estadio Nacional","Resultado":"Victoria","Aforo Autorizado":35000,"Público Controlado":35000,"% Ocupación":100,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-03-25","Fecha N°":"Fecha 1","Hora":"19:00","Hora decimal":19,"Rival":"Cobresal","Estadio":"Estadio Nacional","Resultado":"Empate","Aforo Autorizado":40000,"Público Controlado":40000,"% Ocupación":100,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Lunes","Tipo de día":"Día de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-04-07","Fecha N°":"Fecha 7","Hora":"20:00","Hora decimal":20,"Rival":"Unión Española","Estadio":"Estadio Nacional","Resultado":"Victoria","Aforo Autorizado":45000,"Público Controlado":30932,"% Ocupación":68.7,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-04-14","Fecha N°":"Fecha 8","Hora":"12:30","Hora decimal":12.5,"Rival":"Coquimbo Unido","Estadio":"Estadio Nacional","Resultado":"Empate","Aforo Autorizado":45000,"Público Controlado":44892,"% Ocupación":99.8,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-05-05","Fecha N°":"Fecha 11","Hora":"17:30","Hora decimal":17.5,"Rival":"Deportes Iquique","Estadio":"Estadio Nacional","Resultado":"Empate","Aforo Autorizado":21000,"Público Controlado":16000,"% Ocupación":76.2,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-05-18","Fecha N°":"Fecha 13","Hora":"17:30","Hora decimal":17.5,"Rival":"Universidad Católica","Estadio":"Estadio Nacional","Resultado":"Derrota","Aforo Autorizado":45000,"Público Controlado":44359,"% Ocupación":98.6,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Clásico"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-05-26","Fecha N°":"Fecha 14","Hora":"17:30","Hora decimal":17.5,"Rival":"Ñublense","Estadio":"Estadio Nacional","Resultado":"Empate","Aforo Autorizado":45000,"Público Controlado":40057,"% Ocupación":89,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-07-28","Fecha N°":"Fecha 17","Hora":"17:30","Hora decimal":17.5,"Rival":"Audax Italiano","Estadio":"Estadio Nacional","Resultado":"Victoria","Aforo Autorizado":32000,"Público Controlado":31607,"% Ocupación":98.8,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-08-10","Fecha N°":"Fecha 19","Hora":"15:00","Hora decimal":15,"Rival":"Colo-Colo","Estadio":"Estadio Nacional","Resultado":"Empate","Aforo Autorizado":45000,"Público Controlado":44987,"% Ocupación":100,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Clásico"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-08-23","Fecha N°":"Fecha 21","Hora":"18:00","Hora decimal":18,"Rival":"Cobreloa","Estadio":"Estadio Nacional","Resultado":"Victoria","Aforo Autorizado":45000,"Público Controlado":34690,"% Ocupación":77.1,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Viernes","Tipo de día":"Día de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-08-27","Fecha N°":"Fecha 22","Hora":"18:00","Hora decimal":18,"Rival":"Unión Española","Estadio":"Estadio Nacional","Resultado":"Victoria","Aforo Autorizado":45000,"Público Controlado":30932,"% Ocupación":68.7,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Martes","Tipo de día":"Día de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-09-15","Fecha N°":"Fecha 24","Hora":"17:30","Hora decimal":17.5,"Rival":"Palestino","Estadio":"Estadio Nacional","Resultado":"Victoria","Aforo Autorizado":42000,"Público Controlado":35831,"% Ocupación":85.3,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-10-05","Fecha N°":"Fecha 27","Hora":"17:30","Hora decimal":17.5,"Rival":"Unión La Calera","Estadio":"Estadio Nacional","Resultado":"Victoria","Aforo Autorizado":45000,"Público Controlado":41221,"% Ocupación":91.6,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad de Chile","Fecha":"2024-11-10","Fecha N°":"Fecha 30","Hora":"16:00","Hora decimal":16,"Rival":"Everton","Estadio":"Estadio Nacional","Resultado":"Empate","Aforo Autorizado":45000,"Público Controlado":45000,"% Ocupación":100,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-02-23","Fecha N°":"Fecha 2","Hora":"19:00","Hora decimal":19,"Rival":"Ñublense","Estadio":"Estadio Santa Laura","Resultado":"Derrota","Aforo Autorizado":12000,"Público Controlado":7300,"% Ocupación":60.8,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Viernes","Tipo de día":"Día de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-03-11","Fecha N°":"Fecha 4","Hora":"19:00","Hora decimal":19,"Rival":"Everton","Estadio":"Estadio Santa Laura","Resultado":"Derrota","Aforo Autorizado":12000,"Público Controlado":7293,"% Ocupación":60.8,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Lunes","Tipo de día":"Día de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-03-17","Fecha N°":"Fecha 5","Hora":"20:30","Hora decimal":20.5,"Rival":"Audax Italiano","Estadio":"Estadio Santa Laura","Resultado":"Empate","Aforo Autorizado":10000,"Público Controlado":6520,"% Ocupación":65.2,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-04-06","Fecha N°":"Fecha 7","Hora":"17:30","Hora decimal":17.5,"Rival":"Cobresal","Estadio":"Estadio Santa Laura","Resultado":"Victoria","Aforo Autorizado":12000,"Público Controlado":8682,"% Ocupación":72.4,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-04-20","Fecha N°":"Fecha 9","Hora":"17:30","Hora decimal":17.5,"Rival":"Colo-Colo","Estadio":"Estadio Santa Laura","Resultado":"Derrota","Aforo Autorizado":15000,"Público Controlado":12008,"% Ocupación":80,"Precio Más Bajo (CLP)":13500,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Clásico"},
      {"Equipo":"Universidad Católica","Fecha":"2024-05-11","Fecha N°":"Fecha 12","Hora":"17:30","Hora decimal":17.5,"Rival":"O'Higgins","Estadio":"Estadio Santa Laura","Resultado":"Victoria","Aforo Autorizado":12000,"Público Controlado":7400,"% Ocupación":61.7,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-05-25","Fecha N°":"Fecha 14","Hora":"17:30","Hora decimal":17.5,"Rival":"Cobreloa","Estadio":"Estadio Santa Laura","Resultado":"Victoria","Aforo Autorizado":13000,"Público Controlado":11597,"% Ocupación":89.2,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-07-20","Fecha N°":"Fecha 16","Hora":"17:30","Hora decimal":17.5,"Rival":"Unión La Calera","Estadio":"Estadio Santa Laura","Resultado":"Victoria","Aforo Autorizado":12000,"Público Controlado":7563,"% Ocupación":63,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-08-03","Fecha N°":"Fecha 18","Hora":"20:00","Hora decimal":20,"Rival":"Palestino","Estadio":"Estadio Santa Laura","Resultado":"Empate","Aforo Autorizado":12000,"Público Controlado":9196,"% Ocupación":76.6,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-08-18","Fecha N°":"Fecha 20","Hora":"17:30","Hora decimal":17.5,"Rival":"Audax Italiano","Estadio":"Estadio Santa Laura","Resultado":"Victoria","Aforo Autorizado":12000,"Público Controlado":6902,"% Ocupación":57.5,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-08-28","Fecha N°":"Fecha 22","Hora":"20:30","Hora decimal":20.5,"Rival":"Cobresal","Estadio":"Estadio Santa Laura","Resultado":"Victoria","Aforo Autorizado":10000,"Público Controlado":8682,"% Ocupación":86.8,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Miércoles","Tipo de día":"Día de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-08-31","Fecha N°":"Fecha 23","Hora":"17:30","Hora decimal":17.5,"Rival":"Deportes Iquique","Estadio":"Estadio Santa Laura","Resultado":"Empate","Aforo Autorizado":12000,"Público Controlado":9143,"% Ocupación":76.2,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-09-25","Fecha N°":"Fecha 25","Hora":"20:30","Hora decimal":20.5,"Rival":"Deportes Copiapó","Estadio":"Estadio Bicentenario La Florida","Resultado":"Victoria","Aforo Autorizado":9000,"Público Controlado":6507,"% Ocupación":72.3,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Miércoles","Tipo de día":"Día de semana","Tipo de partido":"Regular"},
      {"Equipo":"Universidad Católica","Fecha":"2024-10-19","Fecha N°":"Fecha 28","Hora":"18:00","Hora decimal":18,"Rival":"Universidad de Chile","Estadio":"Estadio Santa Laura","Resultado":"Derrota","Aforo Autorizado":15000,"Público Controlado":15000,"% Ocupación":100,"Precio Más Bajo (CLP)":13500,"Día de la semana":"Sábado","Tipo de día":"Fin de semana","Tipo de partido":"Clásico"},
      {"Equipo":"Universidad Católica","Fecha":"2024-11-10","Fecha N°":"Fecha 30","Hora":"16:00","Hora decimal":16,"Rival":"Coquimbo Unido","Estadio":"Estadio Santa Laura","Resultado":"Derrota","Aforo Autorizado":12000,"Público Controlado":10458,"% Ocupación":87.2,"Precio Más Bajo (CLP)":11000,"Día de la semana":"Domingo","Tipo de día":"Fin de semana","Tipo de partido":"Regular"}
    ];

    var ROWS_2025 = [
      {"Equipo": "Colo-Colo", "Fecha": "2025-02-24", "Fecha N°": "Fecha 2", "Hora": "20:00", "Hora decimal": 20.0, "Rival": "O'Higgins", "Estadio": "Estadio Monumental", "Resultado": "Derrota", "Aforo Autorizado": 35000, "Día de la semana": "Lunes", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-02-09", "Fecha N°": "Fecha 4", "Hora": "20:30", "Hora decimal": 20.5, "Rival": "Everton", "Estadio": "Estadio Monumental", "Resultado": "Victoria", "Aforo Autorizado": 35000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-03-27", "Fecha N°": "Fecha 6", "Hora": "18:15", "Hora decimal": 18.25, "Rival": "Palestino", "Estadio": "Estadio Monumental", "Resultado": "Empate", "Aforo Autorizado": 35000, "Día de la semana": "Jueves", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-04-26", "Fecha N°": "Fecha 9", "Hora": "20:00", "Hora decimal": 20.0, "Rival": "Coquimbo Unido", "Estadio": "Estadio Monumental", "Resultado": "Victoria", "Aforo Autorizado": 42000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-05-19", "Fecha N°": "Fecha 11", "Hora": "18:00", "Hora decimal": 18.0, "Rival": "Ñublense", "Estadio": "Estadio Monumental", "Resultado": "Empate", "Aforo Autorizado": 35000, "Día de la semana": "Lunes", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-05-24", "Fecha N°": "Fecha 12", "Hora": "17:30", "Hora decimal": 17.5, "Rival": "Unión Española", "Estadio": "Estadio Monumental", "Resultado": "Victoria", "Aforo Autorizado": 35000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-06-17", "Fecha N°": "Fecha 14", "Hora": "18:00", "Hora decimal": 18.0, "Rival": "Cobresal", "Estadio": "Estadio Monumental", "Resultado": "Victoria", "Aforo Autorizado": 35000, "Día de la semana": "Martes", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-07-19", "Fecha N°": "Fecha 16", "Hora": "15:00", "Hora decimal": 15.0, "Rival": "Deportes La Serena", "Estadio": "Estadio Monumental", "Resultado": "Victoria", "Aforo Autorizado": 38000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-08-03", "Fecha N°": "Fecha 18", "Hora": "15:00", "Hora decimal": 15.0, "Rival": "Huachipato", "Estadio": "Estadio Monumental", "Resultado": "Empate", "Aforo Autorizado": 42000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-08-16", "Fecha N°": "Fecha 20", "Hora": "15:00", "Hora decimal": 15.0, "Rival": "Universidad Católica", "Estadio": "Estadio Monumental", "Resultado": "Derrota", "Aforo Autorizado": 35000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Clásico"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-08-31", "Fecha N°": "Fecha 22", "Hora": "15:00", "Hora decimal": 15.0, "Rival": "Universidad de Chile", "Estadio": "Estadio Monumental", "Resultado": "Victoria", "Aforo Autorizado": 35000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Clásico"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-09-26", "Fecha N°": "Fecha 23", "Hora": "19:00", "Hora decimal": 19.0, "Rival": "Deportes Iquique", "Estadio": "Estadio Monumental", "Resultado": "Victoria", "Aforo Autorizado": 35000, "Día de la semana": "Viernes", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-10-27", "Fecha N°": "Fecha 25", "Hora": "18:00", "Hora decimal": 18.0, "Rival": "Deportes Limache", "Estadio": "Estadio Monumental", "Resultado": "Empate", "Aforo Autorizado": 35000, "Día de la semana": "Lunes", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Colo-Colo", "Fecha": "2025-12-07", "Fecha N°": "Fecha 30", "Hora": "18:00", "Hora decimal": 18.0, "Rival": "Audax Italiano", "Estadio": "Estadio Monumental", "Resultado": "Derrota", "Aforo Autorizado": 35000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-02-15", "Fecha N°": "Fecha 1", "Hora": "20:30", "Hora decimal": 20.5, "Rival": "Ñublense", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 40000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-02-23", "Fecha N°": "Fecha 2", "Hora": "20:30", "Hora decimal": 20.5, "Rival": "Unión La Calera", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 40000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-07-12", "Fecha N°": "Fecha 7", "Hora": "15:00", "Hora decimal": 15.0, "Rival": "Colo-Colo", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 40000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Clásico"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-04-17", "Fecha N°": "Fecha 8", "Hora": "18:00", "Hora decimal": 18.0, "Rival": "Deportes La Serena", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 40000, "Día de la semana": "Jueves", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-05-02", "Fecha N°": "Fecha 10", "Hora": "17:30", "Hora decimal": 17.5, "Rival": "Universidad Católica", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 40000, "Día de la semana": "Viernes", "Tipo de día": "Día de semana", "Tipo de partido": "Clásico"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-05-18", "Fecha N°": "Fecha 11", "Hora": "18:30", "Hora decimal": 18.5, "Rival": "Huachipato", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 40000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-05-31", "Fecha N°": "Fecha 13", "Hora": "15:00", "Hora decimal": 15.0, "Rival": "O'Higgins", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 42000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-06-21", "Fecha N°": "Fecha 15", "Hora": "15:00", "Hora decimal": 15.0, "Rival": "Deportes Iquique", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 40000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-08-04", "Fecha N°": "Fecha 18", "Hora": "18:00", "Hora decimal": 18.0, "Rival": "Cobresal", "Estadio": "Estadio Nacional", "Resultado": "Derrota", "Aforo Autorizado": 40000, "Día de la semana": "Lunes", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-08-09", "Fecha N°": "Fecha 19", "Hora": "15:00", "Hora decimal": 15.0, "Rival": "Unión Española", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 45000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-08-17", "Fecha N°": "Fecha 20", "Hora": "12:30", "Hora decimal": 12.5, "Rival": "Audax Italiano", "Estadio": "Estadio Nacional", "Resultado": "Derrota", "Aforo Autorizado": 40000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-11-05", "Fecha N°": "Fecha 21", "Hora": "17:30", "Hora decimal": 17.5, "Rival": "Everton", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 42000, "Día de la semana": "Miércoles", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-10-13", "Fecha N°": "Fecha 24", "Hora": "16:00", "Hora decimal": 16.0, "Rival": "Palestino", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 40000, "Día de la semana": "Lunes", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-11-09", "Fecha N°": "Fecha 27", "Hora": "17:30", "Hora decimal": 17.5, "Rival": "Deportes Limache", "Estadio": "Estadio Nacional", "Resultado": "Victoria", "Aforo Autorizado": 40000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad de Chile", "Fecha": "2025-12-02", "Fecha N°": "Fecha 29", "Hora": "18:00", "Hora decimal": 18.0, "Rival": "Coquimbo Unido", "Estadio": "Estadio Nacional", "Resultado": "Empate", "Aforo Autorizado": 45000, "Día de la semana": "Martes", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-02-17", "Fecha N°": "Fecha 1", "Hora": "18:00", "Hora decimal": 18.0, "Rival": "Audax Italiano", "Estadio": "Estadio Santa Laura", "Resultado": "Victoria", "Aforo Autorizado": 12000, "Día de la semana": "Lunes", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-03-01", "Fecha N°": "Fecha 3", "Hora": "18:00", "Hora decimal": 18.0, "Rival": "Deportes Iquique", "Estadio": "Estadio Santa Laura", "Resultado": "Victoria", "Aforo Autorizado": 12000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-07-06", "Fecha N°": "Fecha 5", "Hora": "P/D", "Hora decimal": 11.0, "Rival": "Colo-Colo", "Estadio": "Estadio Santa Laura", "Resultado": "Victoria", "Aforo Autorizado": 12000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Clásico"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-04-19", "Fecha N°": "Fecha 8", "Hora": "17:30", "Hora decimal": 17.5, "Rival": "Deportes Limache", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Victoria", "Aforo Autorizado": 20000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-04-25", "Fecha N°": "Fecha 9", "Hora": "20:30", "Hora decimal": 20.5, "Rival": "Everton", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Victoria", "Aforo Autorizado": 20000, "Día de la semana": "Viernes", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-05-25", "Fecha N°": "Fecha 12", "Hora": "17:30", "Hora decimal": 17.5, "Rival": "Deportes La Serena", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Derrota", "Aforo Autorizado": 20000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-06-14", "Fecha N°": "Fecha 14", "Hora": "15:00", "Hora decimal": 15.0, "Rival": "Huachipato", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Victoria", "Aforo Autorizado": 20000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-07-27", "Fecha N°": "Fecha 17", "Hora": "15:00", "Hora decimal": 15.0, "Rival": "Coquimbo Unido", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Derrota", "Aforo Autorizado": 20000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-10-09", "Fecha N°": "Fecha 19", "Hora": "20:30", "Hora decimal": 20.5, "Rival": "Ñublense", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Victoria", "Aforo Autorizado": 20000, "Día de la semana": "Jueves", "Tipo de día": "Día de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-08-23", "Fecha N°": "Fecha 21", "Hora": "20:00", "Hora decimal": 20.0, "Rival": "Unión Española", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Victoria", "Aforo Autorizado": 20000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-08-30", "Fecha N°": "Fecha 22", "Hora": "17:30", "Hora decimal": 17.5, "Rival": "Cobresal", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Victoria", "Aforo Autorizado": 20000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-10-26", "Fecha N°": "Fecha 25", "Hora": "12:30", "Hora decimal": 12.5, "Rival": "Universidad de Chile", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Victoria", "Aforo Autorizado": 20000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Clásico"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-11-02", "Fecha N°": "Fecha 26", "Hora": "17:30", "Hora decimal": 17.5, "Rival": "O'Higgins", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Derrota", "Aforo Autorizado": 20000, "Día de la semana": "Domingo", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-11-22", "Fecha N°": "Fecha 28", "Hora": "20:30", "Hora decimal": 20.5, "Rival": "Palestino", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Victoria", "Aforo Autorizado": 20000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"},
      {"Equipo": "Universidad Católica", "Fecha": "2025-12-06", "Fecha N°": "Fecha 30", "Hora": "18:00", "Hora decimal": 18.0, "Rival": "Unión La Calera", "Estadio": "Estadio San Carlos de Apoquindo", "Resultado": "Victoria", "Aforo Autorizado": 20000, "Día de la semana": "Sábado", "Tipo de día": "Fin de semana", "Tipo de partido": "Regular"}
    ];

    var BASE_SPEC = {
      "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
      "background": "transparent",
      "data": {"values": []},
      "facet": {
        "row": {
          "field": "Equipo",
          "type": "nominal",
          "sort": ["Colo-Colo", "Universidad de Chile", "Universidad Católica"],
          "title": null,
          "header": {
            "labelAngle": 0,
            "labelAlign": "left",
            "labelFont": "Telegraf, Verdana, sans-serif",
            "labelFontSize": 13.5,
            "labelFontWeight": "bold",
            "labelColor": "#ffffff",
            "labelPadding": 8
          }
        }
      },
      "spec": {
        "width": 640,
        "height": 130,
        "mark": {"type": "point", "filled": true, "opacity": 0.92, "cursor": "pointer"},
        "encoding": {
          "x": {
            "field": "Fecha",
            "type": "temporal",
            "title": null,
            "axis": {"format": "%b", "grid": false}
          },
          "y": {
            "field": "Hora decimal",
            "type": "quantitative",
            "title": "Hora de inicio",
            "scale": {"domain": [11.5, 21.5]},
            "axis": {"values": [12, 14, 16, 18, 20], "labelExpr": "datum.value + ':00'"}
          },
          "color": {
            "field": "Equipo",
            "type": "nominal",
            "scale": {
              "domain": ["Colo-Colo", "Universidad de Chile", "Universidad Católica"],
              "range": ["#FFFFFF", "#D62828", "#1EAAF1"]
            },
            "legend": null
          },
          "size": {
            "field": "Aforo Autorizado",
            "type": "quantitative",
            "scale": {"range": [50, 500]},
            "legend": {
              "title": "Aforo autorizado",
              "format": ",.0f",
              "values": [10000, 20000, 30000, 40000]
            }
          },
          "shape": {
            "field": "Tipo de día",
            "type": "nominal",
            "scale": {
              "domain": ["Fin de semana", "Día de semana"],
              "range": ["circle", "diamond"]
            },
            "legend": {"title": "Tipo de día"}
          },
          "stroke": {
            "field": "Tipo de partido",
            "type": "nominal",
            "scale": {
              "domain": ["Clásico", "Regular"],
              "range": ["#FFD21F", "#111111"]
            },
            "legend": {"title": "Tipo de partido"}
          },
          "strokeWidth": {
            "field": "Tipo de partido",
            "type": "nominal",
            "scale": {
              "domain": ["Clásico", "Regular"],
              "range": [3, 1]
            },
            "legend": null
          },
          "tooltip": [
            {"field": "Equipo", "type": "nominal"},
            {"field": "Fecha N°", "type": "nominal"},
            {"field": "Rival", "type": "nominal"},
            {"field": "Fecha", "type": "temporal", "format": "%d/%m/%Y"},
            {"field": "Día de la semana", "type": "nominal", "title": "Día"},
            {"field": "Hora", "type": "nominal"},
            {"field": "Estadio", "type": "nominal"},
            {"field": "Aforo Autorizado", "type": "quantitative", "format": ",.0f", "title": "Aforo"},
            {"field": "Tipo de partido", "type": "nominal", "title": "Tipo"}
          ]
        }
      },
      "config": {
        "font": "Verdana, sans-serif",
        "view": {
          "stroke": "rgba(255,255,255,0.16)",
          "fill": "rgba(255,255,255,0.025)",
          "cornerRadius": 6
        },
        "axis": {
          "labelFont": "Verdana, sans-serif",
          "titleFont": "Verdana, sans-serif",
          "labelFontSize": 11,
          "titleFontSize": 11,
          "labelColor": "rgba(255,255,255,0.78)",
          "titleColor": "rgba(255,255,255,0.85)",
          "gridColor": "rgba(255,255,255,0.10)",
          "domainColor": "rgba(255,255,255,0.32)",
          "tickColor": "rgba(255,255,255,0.32)"
        },
        "legend": {
          "labelFont": "Verdana, sans-serif",
          "titleFont": "Telegraf, Verdana, sans-serif",
          "labelFontSize": 11.5,
          "titleFontSize": 12,
          "labelColor": "rgba(255,255,255,0.82)",
          "titleColor": "#ffffff",
          "symbolStrokeColor": "#ffffff"
        }
      }
    };

    function mountAltairYear(year, rows) {
      var el = document.getElementById('altair-prog-' + year);
      var fallbackSvg = document.getElementById('svg-prog-' + year);
      var inspectorId = 'inspector-' + year;

      function showFallback() {
        if (el) el.style.display = 'none';
        if (fallbackSvg) {
          fallbackSvg.style.display = 'block';
          fallbackSvg.removeAttribute('aria-hidden');
        }
      }

      function showVega() {
        if (el) el.style.display = 'block';
        if (fallbackSvg) {
          fallbackSvg.style.display = 'none';
          fallbackSvg.setAttribute('aria-hidden', 'true');
        }
      }

      function updateInspectorFromDatum(r) {
        if (!r || !r.Rival) return;
        var box = document.getElementById(inspectorId);
        if (!box) return;
        var fechaStr = typeof r.Fecha === 'string' && r.Fecha.length >= 10
          ? r.Fecha.slice(8, 10) + '/' + r.Fecha.slice(5, 7) + '/' + r.Fecha.slice(0, 4)
          : '';
        var horaTxt = r.Hora === 'P/D' ? 'P/D (Por definir)' : (r.Hora + ' hrs');
        var attHtml = r['Público Controlado']
          ? '<div><span class="inspector-label">Público / Ocupación</span><span class="inspector-val" style="color:var(--yellow);">' + Number(r['Público Controlado']).toLocaleString('es-CL') + ' pers. (' + r['% Ocupación'] + '%)</span></div>' +
            '<div><span class="inspector-label">Precio más bajo</span><span class="inspector-val">$' + Number(r['Precio Más Bajo (CLP)']).toLocaleString('es-CL') + ' CLP</span></div>'
          : '';
        box.innerHTML =
          '<div><span class="inspector-label">Equipo</span><span class="inspector-val">' + r.Equipo + '</span></div>' +
          '<div><span class="inspector-label">Fecha N° / Rival</span><span class="inspector-val">' + r['Fecha N°'] + ' vs ' + r.Rival + '</span></div>' +
          '<div><span class="inspector-label">Fecha</span><span class="inspector-val">' + r['Día de la semana'] + ' ' + fechaStr + '</span></div>' +
          '<div><span class="inspector-label">Hora</span><span class="inspector-val">' + horaTxt + '</span></div>' +
          '<div><span class="inspector-label">Estadio</span><span class="inspector-val">' + r.Estadio + '</span></div>' +
          '<div><span class="inspector-label">Aforo Autorizado</span><span class="inspector-val">' + Number(r['Aforo Autorizado']).toLocaleString('es-CL') + ' personas</span></div>' +
          attHtml +
          '<div><span class="inspector-label">Tipo de partido</span><span class="inspector-val">' + r['Tipo de partido'] + ' (' + r['Tipo de día'] + ')</span></div>';
      }

      function render(team) {
        if (typeof vegaEmbed !== 'function') {
          showFallback();
          return;
        }
        var s = JSON.parse(JSON.stringify(BASE_SPEC));
        s.data.values = rows.filter(function (r) {
          return team === 'Todos' || r.Equipo === team;
        });
        if (year === 2024) {
          s.spec.encoding.tooltip.push(
            {"field": "Público Controlado", "type": "quantitative", "format": ",.0f", "title": "Público"},
            {"field": "% Ocupación", "type": "quantitative", "format": ".1f", "title": "Ocupación (%)"},
            {"field": "Precio Más Bajo (CLP)", "type": "quantitative", "format": ",.0f", "title": "Precio mín. (CLP)"}
          );
        }
        if (year === 2025) {
          s.spec.encoding.y.scale.domain = [10.5, 21.5];
          s.spec.encoding.y.axis.values = [11, 12, 14, 16, 18, 20];
          s.spec.encoding.y.axis.labelExpr = "datum.value === 11 ? 'P/D' : datum.value + ':00'";
        }
        vegaEmbed(el, s, { actions: false, renderer: 'svg' }).then(function (res) {
          if (el && el.querySelector('svg')) {
            showVega();
          } else {
            showFallback();
          }
          var onEvent = function (e, item) {
            if (item && item.datum && item.datum.Rival) {
              updateInspectorFromDatum(item.datum);
            }
          };
          res.view.addEventListener('click', onEvent);
          res.view.addEventListener('mouseover', onEvent);
        }).catch(function () {
          showFallback();
        });
      }

      render('Todos');
      document.querySelectorAll('.seg-btn[data-year="' + year + '"]').forEach(function (b) {
        b.addEventListener('click', function () {
          render(b.getAttribute('data-team'));
        });
      });
    }

    function loadScript(src, onOk, onErr) {
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = onOk;
      s.onerror = onErr;
      document.head.appendChild(s);
    }

    function upgradeToVega() {
      if (typeof vegaEmbed === 'function') {
        mountAltairYear(2024, ROWS_2024);
        mountAltairYear(2025, ROWS_2025);
        return;
      }
      loadScript('https://cdn.jsdelivr.net/npm/vega@5.30.0', function () {
        loadScript('https://cdn.jsdelivr.net/npm/vega-lite@5.21.0', function () {
          loadScript('https://cdn.jsdelivr.net/npm/vega-embed@6.26.0', function () {
            mountAltairYear(2024, ROWS_2024);
            mountAltairYear(2025, ROWS_2025);
          }, function () {});
        }, function () {});
      }, function () {});
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', upgradeToVega);
    } else {
      upgradeToVega();
    }
  })();

(function () {
  'use strict';

  // =========================================================================
  // 1. DATASETS 2024 Y 2025
  // =========================================================================
  const CSV_2024 = `Equipo,Fecha N°,Fecha,Hora,Rival,Estadio,Goles Local,Goles Visita,Resultado,Aforo Autorizado,Público Controlado,% Ocupación,Precio Más Bajo (CLP),Hora decimal,Día de la semana,Tipo de día,Tipo de partido,Franja horaria
Colo-Colo,Fecha 3,2024-03-03,18:00,Huachipato,Estadio Monumental,2,0,Victoria,30000,24927,0.8309,7000,18.0,Domingo,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Colo-Colo,Fecha 4,2024-03-10,18:00,Universidad de Chile,Estadio Monumental,0,1,Derrota,32000,32000,1.0,10000,18.0,Domingo,Fin de semana,Clásico,Tarde-noche (17:00-18:59)
Colo-Colo,Fecha 6,2024-03-30,18:00,Everton,Estadio Monumental,4,1,Victoria,30000,25021,0.834,7000,18.0,Sábado,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Colo-Colo,Fecha 8,2024-04-15,20:30,Cobreloa,Estadio Monumental,0,2,Derrota,30000,27378,0.9126,7000,20.5,Lunes,Día de semana,Regular,Noche (19:00 o más)
Colo-Colo,Fecha 10,2024-04-28,18:00,Unión La Calera,Estadio Monumental,3,1,Victoria,30000,21699,0.7233,7000,18.0,Domingo,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Colo-Colo,Fecha 13,2024-05-19,17:30,Palestino,Estadio Monumental,2,0,Victoria,30000,26600,0.8867,7000,17.5,Domingo,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Colo-Colo,Fecha 15,2024-06-02,17:30,Deportes Copiapó,Estadio Monumental,0,1,Derrota,30000,27325,0.9108,7000,17.5,Domingo,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Colo-Colo,Fecha 16,2024-07-21,17:30,Unión Española,Estadio Monumental,2,1,Victoria,25000,16178,0.6471,7000,17.5,Domingo,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Colo-Colo,Fecha 18,2024-08-03,15:00,O'Higgins,Estadio Monumental,0,0,Empate,30000,17160,0.572,7000,15.0,Sábado,Fin de semana,Regular,Tarde (antes de 17:00)
Colo-Colo,Fecha 20,2024-08-18,15:00,Coquimbo Unido,Estadio Monumental,2,0,Victoria,40000,27994,0.6998,7000,15.0,Domingo,Fin de semana,Regular,Tarde (antes de 17:00)
Colo-Colo,Fecha 21,2024-08-25,15:00,Everton,Estadio Monumental,1,0,Victoria,30000,25021,0.834,7000,15.0,Domingo,Fin de semana,Regular,Tarde (antes de 17:00)
Colo-Colo,Fecha 24,2024-09-15,15:00,Universidad Católica,Estadio Monumental,1,0,Victoria,42000,40198,0.9571,10000,15.0,Domingo,Fin de semana,Clásico,Tarde (antes de 17:00)
Colo-Colo,Fecha 26,2024-09-28,20:00,Cobresal,Estadio Monumental,2,0,Victoria,35000,31551,0.9015,7000,20.0,Sábado,Fin de semana,Regular,Noche (19:00 o más)
Colo-Colo,Fecha 27,2024-10-06,20:00,Audax Italiano,Estadio Monumental,2,1,Victoria,42000,38940,0.9271,7000,20.0,Domingo,Fin de semana,Regular,Noche (19:00 o más)
Colo-Colo,Fecha 29,2024-11-03,18:00,Deportes Iquique,Estadio Monumental,3,0,Victoria,42000,40128,0.9554,7000,18.0,Domingo,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad de Chile,Fecha 2,2024-02-24,18:00,Audax Italiano,Estadio Nacional,1,0,Victoria,32000,31607,0.9877,11000,18.0,Sábado,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad de Chile,Fecha 5,2024-03-16,18:00,O'Higgins,Estadio Nacional,1,0,Victoria,35000,35000,1.0,11000,18.0,Sábado,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad de Chile,Fecha 1,2024-03-25,19:00,Cobresal,Estadio Nacional,2,2,Empate,40000,40000,1.0,11000,19.0,Lunes,Día de semana,Regular,Noche (19:00 o más)
Universidad de Chile,Fecha 7,2024-04-07,20:00,Unión Española,Estadio Nacional,1,0,Victoria,45000,30932,0.6874,11000,20.0,Domingo,Fin de semana,Regular,Noche (19:00 o más)
Universidad de Chile,Fecha 8,2024-04-14,12:30,Coquimbo Unido,Estadio Nacional,1,1,Empate,45000,44892,0.9976,11000,12.5,Domingo,Fin de semana,Regular,Tarde (antes de 17:00)
Universidad de Chile,Fecha 11,2024-05-05,17:30,Deportes Iquique,Estadio Nacional,2,2,Empate,21000,16000,0.7619,11000,17.5,Domingo,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad de Chile,Fecha 13,2024-05-18,17:30,Universidad Católica,Estadio Nacional,1,2,Derrota,45000,44359,0.9858,11000,17.5,Sábado,Fin de semana,Clásico,Tarde-noche (17:00-18:59)
Universidad de Chile,Fecha 14,2024-05-26,17:30,Ñublense,Estadio Nacional,0,0,Empate,45000,40057,0.8902,11000,17.5,Domingo,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad de Chile,Fecha 17,2024-07-28,17:30,Audax Italiano,Estadio Nacional,1,0,Victoria,32000,31607,0.9877,11000,17.5,Domingo,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad de Chile,Fecha 19,2024-08-10,15:00,Colo-Colo,Estadio Nacional,0,0,Empate,45000,44987,0.9997,11000,15.0,Sábado,Fin de semana,Clásico,Tarde (antes de 17:00)
Universidad de Chile,Fecha 21,2024-08-23,18:00,Cobreloa,Estadio Nacional,4,0,Victoria,45000,34690,0.7709,11000,18.0,Viernes,Día de semana,Regular,Tarde-noche (17:00-18:59)
Universidad de Chile,Fecha 22,2024-08-27,18:00,Unión Española,Estadio Nacional,2,0,Victoria,45000,30932,0.6874,11000,18.0,Martes,Día de semana,Regular,Tarde-noche (17:00-18:59)
Universidad de Chile,Fecha 24,2024-09-15,17:30,Palestino,Estadio Nacional,1,0,Victoria,42000,35831,0.8531,11000,17.5,Domingo,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad de Chile,Fecha 27,2024-10-05,17:30,Unión La Calera,Estadio Nacional,1,0,Victoria,45000,41221,0.916,11000,17.5,Sábado,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad de Chile,Fecha 30,2024-11-10,16:00,Everton,Estadio Nacional,1,1,Empate,45000,45000,1.0,11000,16.0,Domingo,Fin de semana,Regular,Tarde (antes de 17:00)
Universidad Católica,Fecha 2,2024-02-23,19:00,Ñublense,Estadio Santa Laura,0,1,Derrota,12000,7300,0.6083,11000,19.0,Viernes,Día de semana,Regular,Noche (19:00 o más)
Universidad Católica,Fecha 4,2024-03-11,19:00,Everton,Estadio Santa Laura,2,4,Derrota,12000,7293,0.6078,11000,19.0,Lunes,Día de semana,Regular,Noche (19:00 o más)
Universidad Católica,Fecha 5,2024-03-17,20:30,Audax Italiano,Estadio Santa Laura,0,0,Empate,10000,6520,0.652,11000,20.5,Domingo,Fin de semana,Regular,Noche (19:00 o más)
Universidad Católica,Fecha 7,2024-04-06,17:30,Cobresal,Estadio Santa Laura,2,0,Victoria,12000,8682,0.7235,11000,17.5,Sábado,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad Católica,Fecha 9,2024-04-20,17:30,Colo-Colo,Estadio Santa Laura,0,1,Derrota,15000,12008,0.8005,13500,17.5,Sábado,Fin de semana,Clásico,Tarde-noche (17:00-18:59)
Universidad Católica,Fecha 12,2024-05-11,17:30,O'Higgins,Estadio Santa Laura,3,2,Victoria,12000,7400,0.6167,11000,17.5,Sábado,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad Católica,Fecha 14,2024-05-25,17:30,Cobreloa,Estadio Santa Laura,4,1,Victoria,13000,11597,0.8921,11000,17.5,Sábado,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad Católica,Fecha 16,2024-07-20,17:30,Unión La Calera,Estadio Santa Laura,2,0,Victoria,12000,7563,0.6302,11000,17.5,Sábado,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad Católica,Fecha 18,2024-08-03,20:00,Palestino,Estadio Santa Laura,1,1,Empate,12000,9196,0.7663,11000,20.0,Sábado,Fin de semana,Regular,Noche (19:00 o más)
Universidad Católica,Fecha 20,2024-08-18,17:30,Audax Italiano,Estadio Santa Laura,2,1,Victoria,12000,6902,0.5752,11000,17.5,Domingo,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad Católica,Fecha 22,2024-08-28,20:30,Cobresal,Estadio Santa Laura,3,1,Victoria,10000,8682,0.8682,11000,20.5,Miércoles,Día de semana,Regular,Noche (19:00 o más)
Universidad Católica,Fecha 23,2024-08-31,17:30,Deportes Iquique,Estadio Santa Laura,2,2,Empate,12000,9143,0.7619,11000,17.5,Sábado,Fin de semana,Regular,Tarde-noche (17:00-18:59)
Universidad Católica,Fecha 25,2024-09-25,20:30,Deportes Copiapó,Estadio Bicentenario La Florida,4,1,Victoria,9000,6507,0.723,11000,20.5,Miércoles,Día de semana,Regular,Noche (19:00 o más)
Universidad Católica,Fecha 28,2024-10-19,18:00,Universidad de Chile,Estadio Santa Laura,1,2,Derrota,15000,15000,1.0,13500,18.0,Sábado,Fin de semana,Clásico,Tarde-noche (17:00-18:59)
Universidad Católica,Fecha 30,2024-11-10,16:00,Coquimbo Unido,Estadio Santa Laura,1,2,Derrota,12000,10458,0.8715,11000,16.0,Domingo,Fin de semana,Regular,Tarde (antes de 17:00)`;

  const CSV_2025 = `Equipo,Fecha N°,Fecha,Hora,Rival,Estadio,Goles Local,Goles Visita,Resultado,Aforo Autorizado,Público Controlado,% Ocupación,Precio Más Bajo (CLP),Puntos
Colo-Colo,Fecha 2,2025-02-24 00:00:00,20.00,O'Higgins,Estadio Monumental,0,1,Derrota,35000,,-,,
Colo-Colo,Fecha 4,2025-02-09 00:00:00,20.30,Everton,Estadio Monumental,2,0,Victoria,35000,,-,,
Colo-Colo,Fecha 6,2025-03-27 00:00:00,18.15,Palestino,Estadio Monumental,1,1,Empate,35000,,-,,
Colo-Colo,Fecha 9,2025-04-26 00:00:00,20.00,Coquimbo Unido,Estadio Monumental,2,0,Victoria,42000,,-,,
Colo-Colo,Fecha 11,2025-05-19 00:00:00,18.00,Ñublense,Estadio Monumental,2,2,Empate,35000,,-,,
Colo-Colo,Fecha 12,2025-05-24 00:00:00,17.30,Unión Española,Estadio Monumental,4,1,Victoria,35000,,-,,
Colo-Colo,Fecha 14,2025-06-17 00:00:00,18.00,Cobresal,Estadio Monumental,4,0,Victoria,35000,,-,,
Colo-Colo,Fecha 16,2025-07-19 00:00:00,15.00,Deportes La Serena,Estadio Monumental,2,1,Victoria,38000,,-,,
Colo-Colo,Fecha 18,2025-08-03 00:00:00,15.00,Huachipato,Estadio Monumental,2,2,Empate,42000,,-,,
Colo-Colo,Fecha 20,2025-08-16 00:00:00,15.00,Universidad Católica,Estadio Monumental,1,4,Derrota,35000,,-,,
Colo-Colo,Fecha 22,2025-08-31 00:00:00,15.00,Universidad de Chile,Estadio Monumental,1,0,Victoria,35000,,-,,
Colo-Colo,Fecha 23,2025-09-26 00:00:00,19.00,Deportes Iquique,Estadio Monumental,4,0,Victoria,35000,,-,,
Colo-Colo,Fecha 25,2025-10-27 00:00:00,18.00,Deportes Limache,Estadio Monumental,2,2,Empate,35000,,-,,
Colo-Colo,Fecha 30,2025-12-07 00:00:00,18.00,Audax Italiano,Estadio Monumental,1,2,Derrota,35000,,-,,
Universidad de Chile,Fecha 1,2025-02-15 00:00:00,20.30,Ñublense,Estadio Nacional,5,0,Victoria,40000,-,-,12000,3
Universidad de Chile,Fecha 2,2025-02-23 00:00:00,20.30,Unión La Calera,Estadio Nacional,1,0,Victoria,40000,-,-,12000,3
Universidad de Chile,Fecha 7,2025-07-12 00:00:00,15.00,Colo-Colo,Estadio Nacional,2,1,Victoria,40000,-,-,12000,3
Universidad de Chile,Fecha 8,2025-04-17 00:00:00,18.00,Deportes La Serena,Estadio Nacional,3,1,Victoria,40000,-,-,12000,3
Universidad de Chile,Fecha 10,2025-05-02 00:00:00,17.30,Universidad Católica,Estadio Nacional,1,0,Victoria,40000,-,-,12000,3
Universidad de Chile,Fecha 11,2025-05-18 00:00:00,18.30,Huachipato,Estadio Nacional,5,1,Victoria,40000,-,-,12000,3
Universidad de Chile,Fecha 13,2025-05-31 00:00:00,15.00,O'Higgins,Estadio Nacional,6,0,Victoria,42000,-,-,12000,3
Universidad de Chile,Fecha 15,2025-06-21 00:00:00,15.00,Deportes Iquique,Estadio Nacional,3,1,Victoria,40000,-,-,12000,3
Universidad de Chile,Fecha 18,2025-08-04 00:00:00,18.00,Cobresal,Estadio Nacional,0,1,Derrota,40000,-,-,12000,0
Universidad de Chile,Fecha 19,2025-08-09 00:00:00,15.00,Unión Española,Estadio Nacional,4,1,Victoria,45000,-,-,16000,3
Universidad de Chile,Fecha 20,2025-08-17 00:00:00,12.30,Audax Italiano,Estadio Nacional,1,3,Derrota,40000,-,-,12000,0
Universidad de Chile,Fecha 21,2025-11-05 00:00:00,17.30,Everton,Estadio Nacional,2,0,Victoria,42000,-,-,12000,3
Universidad de Chile,Fecha 24,2025-10-13 00:00:00,16.00,Palestino,Estadio Nacional,2,1,Victoria,40000,-,-,12000,3
Universidad de Chile,Fecha 27,2025-11-09 00:00:00,17.30,Deportes Limache,Estadio Nacional,4,3,Victoria,40000,-,-,13000,3
Universidad de Chile,Fecha 29,2025-12-02 00:00:00,18.00,Coquimbo Unido,Estadio Nacional,1,1,Empate,45000,-,-,18000,1
Universidad Católica,Fecha 1,2025-02-17 00:00:00,18.00,Audax Italiano,Estadio Santa Laura,3,1,Victoria,12000,-,-,8000,3
Universidad Católica,Fecha 3,2025-03-01 00:00:00,18.00,Deportes Iquique,Estadio Santa Laura,1,0,Victoria,12000,-,-,8000,3
Universidad Católica,Fecha 5,2025-07-06 00:00:00,P/D,Colo-Colo,Estadio Santa Laura,2,0,Victoria,12000,-,-,8000,3
Universidad Católica,Fecha 8,2025-04-19 00:00:00,17.30,Deportes Limache,Estadio San Carlos de Apoquindo,2,1,Victoria,20000,-,-,10000,3
Universidad Católica,Fecha 9,2025-04-25 00:00:00,20.30,Everton,Estadio San Carlos de Apoquindo,6,0,Victoria,20000,-,-,10000,3
Universidad Católica,Fecha 12,2025-05-25 00:00:00,17.30,Deportes La Serena,Estadio San Carlos de Apoquindo,1,3,Derrota,20000,-,-,10000,0
Universidad Católica,Fecha 14,2025-06-14 00:00:00,15.00,Huachipato,Estadio San Carlos de Apoquindo,1,0,Victoria,20000,-,-,10000,3
Universidad Católica,Fecha 17,2025-07-27 00:00:00,15.00,Coquimbo Unido,Estadio San Carlos de Apoquindo,0,3,Derrota,20000,-,-,10000,0
Universidad Católica,Fecha 19,2025-10-09 00:00:00,20.30,Ñublense,Estadio San Carlos de Apoquindo,1,0,Victoria,20000,-,-,10000,3
Universidad Católica,Fecha 21,2025-08-23 00:00:00,20.00,Unión Española,Estadio San Carlos de Apoquindo,2,0,Victoria,20000,-,-,10000,3
Universidad Católica,Fecha 22,2025-08-30 00:00:00,17.30,Cobresal,Estadio San Carlos de Apoquindo,2,1,Victoria,20000,-,-,10000,3
Universidad Católica,Fecha 25,2025-10-26 00:00:00,12.30,Universidad de Chile,Estadio San Carlos de Apoquindo,1,0,Victoria,20000,-,-,10000,3
Universidad Católica,Fecha 26,2025-11-02 00:00:00,17.30,O'Higgins,Estadio San Carlos de Apoquindo,0,2,Derrota,20000,-,-,15000,0
Universidad Católica,Fecha 28,2025-11-22 00:00:00,20.30,Palestino,Estadio San Carlos de Apoquindo,2,1,Victoria,20000,-,-,10000,3
Universidad Católica,Fecha 30,2025-12-06 00:00:00,18.00,Unión La Calera,Estadio San Carlos de Apoquindo,2,1,Victoria,20000,-,-,15000,3`;

  // ORDEN ESTRICTO: 1. Colo-Colo, 2. Universidad de Chile, 3. Universidad Católica
  // COLORES: Colo-Colo Blanco (#FFFFFF), U. de Chile Rojo (#D62828), U. Católica Celeste (#1EAAF1)
  const TEAMS = [
    { name: 'Colo-Colo', short: 'Colo-Colo', color: '#FFFFFF', textColor: '#FFFFFF' },
    { name: 'Universidad de Chile', short: 'U. de Chile', color: '#D62828', textColor: '#ff5c5c' },
    { name: 'Universidad Católica', short: 'U. Católica', color: '#1EAAF1', textColor: '#1EAAF1' }
  ];

  const TEAM_ORDER = TEAMS.map((t) => t.name);
  const TEAM_COLORS = TEAMS.map((t) => t.color);
  const BIG_THREE = new Set(TEAM_ORDER);
  const DAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  function parseCSV(text) {
    const lines = text.trim().split(/\r?\n/);
    const headers = lines[0].split(',');
    return lines.slice(1).map((line) => {
      const cols = line.split(',');
      const row = {};
      headers.forEach((h, i) => {
        row[h.trim()] = (cols[i] || '').trim();
      });

      row.fechaNum = parseInt((row['Fecha N°'] || '').replace(/\D+/g, ''), 10) || 0;
      row.aforoNum = parseInt(row['Aforo Autorizado'], 10) || 0;
      const pubRaw = row['Público Controlado'];
      row.publicoNum = pubRaw && pubRaw !== '-' ? parseInt(pubRaw, 10) : null;
      const ocupRaw = row['% Ocupación'];
      let ocupParsed = ocupRaw && ocupRaw !== '-' ? parseFloat(ocupRaw.replace('%', '').replace(',', '.')) : null;
      if (ocupParsed !== null && !Number.isNaN(ocupParsed) && !ocupRaw.includes('%') && ocupParsed <= 1.05) {
        ocupParsed = ocupParsed * 100;
      }
      row.ocupacionNum = (ocupParsed !== null && !Number.isNaN(ocupParsed)) ? ocupParsed : null;
      row.golesLocalNum = parseInt(row['Goles Local'], 10) || 0;
      row.golesVisitaNum = parseInt(row['Goles Visita'], 10) || 0;
      row.precioNum = row['Precio Más Bajo (CLP)'] ? parseInt(row['Precio Más Bajo (CLP)'], 10) : null;
      row.puntosNum = row['Puntos'] !== undefined && row['Puntos'] !== '' ? parseInt(row['Puntos'], 10) : null;

      if (row['Hora decimal']) {
        row.horaDec = parseFloat(row['Hora decimal']);
      } else if (row['Hora'] && row['Hora'] !== 'P/D') {
        const parts = row['Hora'].replace('.', ':').split(':');
        row.horaDec = parseInt(parts[0], 10) + (parseInt(parts[1] || '0', 10) / 60);
      } else {
        row.horaDec = null;
      }

      row.fechaClean = (row['Fecha'] || '').split(' ')[0];
      const utcDay = new Date(`${row.fechaClean}T12:00:00Z`).getUTCDay();
      row.diaSemana = row['Día de la semana'] || DAY_NAMES[utcDay];
      row.tipoDia = row['Tipo de día'] || ((utcDay === 0 || utcDay === 6) ? 'Fin de semana' : 'Día de semana');
      row.tipoPartido = row['Tipo de partido'] || (BIG_THREE.has(row.Rival) ? 'Clásico' : 'Regular');
      row.horaTexto = row.Hora === 'P/D' ? 'P/D' : `${row.Hora.replace('.', ':')} hrs`;
      row.horaPlot = row.horaDec === null ? 11.7 : row.horaDec;
      row.forma = row.Hora === 'P/D' ? 'P/D' : row.tipoDia;
      row.aforoTexto = `${row.aforoNum.toLocaleString('es-CL')} personas`;

      return row;
    });
  }

  const data2024 = parseCSV(CSV_2024);
  const data2025 = parseCSV(CSV_2025);

  function fmtNum(n) {
    return n.toLocaleString('es-CL');
  }

  function createSVG(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function countBy(arr, key) {
    const map = new Map();
    arr.forEach((item) => {
      const val = item[key] || 'Sin dato';
      map.set(val, (map.get(val) || 0) + 1);
    });
    return Array.from(map.entries());
  }

  // =========================================================================
  // 2. GRAFICOS DE LOGISTICA DE PROGRAMACION (2024 Y 2025 POR SEPARADO)
  // =========================================================================
  function updateInspector(inspectorId, m, year) {
    const inspector = document.getElementById(inspectorId);
    const fields = [
      { l: 'Equipo', v: m.Equipo },
      { l: 'Fecha N°', v: m['Fecha N°'] },
      { l: 'Fecha', v: m.fechaClean },
      { l: 'Hora', v: m.Hora === 'P/D' ? 'P/D (Por definir)' : m.horaTexto },
      { l: 'Rival', v: m.Rival },
      { l: 'Estadio', v: m.Estadio },
      { l: 'Aforo Autorizado', v: m.aforoTexto }
    ];
    if (m.publicoNum !== null && m.ocupacionNum !== null) {
      fields.push({ l: 'Público / Ocupación', v: `${fmtNum(m.publicoNum)} pers. (${m.ocupacionNum.toFixed(1).replace('.', ',')}%)` });
    }
    if (m.precioNum !== null) {
      fields.push({ l: 'Precio más bajo', v: `$${fmtNum(m.precioNum)} CLP` });
    }
    fields.push(
      { l: 'Día / Tipo de día', v: `${m.diaSemana} (${m.tipoDia})` },
      { l: 'Tipo de partido', v: m.tipoPartido }
    );
    if (year === 2024 && m['Franja horaria']) {
      fields.push({ l: 'Franja horaria', v: m['Franja horaria'] });
    }
    inspector.innerHTML = fields.map((f) =>
      `<div><span class="inspector-label">${f.l}</span><span class="inspector-val">${f.v}</span></div>`
    ).join('');
  }

  function renderProgrammingChart(year, data, svgId, inspectorId, filterTeam) {
    const svg = document.getElementById(svgId);
    svg.innerHTML = '';

    const W = 960;
    const H = 440;
    const padL = 164;
    const padR = 32;
    const padT = 30;
    const padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const visibleTeams = filterTeam === 'Todos'
      ? TEAMS
      : TEAMS.filter((t) => t.name === filterTeam);

    const laneGap = 14;
    const laneH = (plotH - laneGap * (visibleTeams.length - 1)) / visibleTeams.length;
    const xForFecha = (fNum) => padL + ((fNum - 1) / 29) * plotW;

    for (let f = 1; f <= 30; f += (f === 1 ? 4 : 5)) {
      const x = xForFecha(f);
      svg.appendChild(createSVG('line', {
        x1: x, y1: padT - 6, x2: x, y2: H - padB + 4,
        stroke: 'rgba(255,255,255,0.1)', 'stroke-width': 1
      }));
      const lbl = createSVG('text', {
        x: x, y: H - 14, 'text-anchor': 'middle',
        fill: 'rgba(255,255,255,0.68)', 'font-size': 11,
        'font-family': 'Verdana, sans-serif'
      });
      lbl.textContent = `Fecha ${f}`;
      svg.appendChild(lbl);
    }

    const x30 = xForFecha(30);
    svg.appendChild(createSVG('line', {
      x1: x30, y1: padT - 6, x2: x30, y2: H - padB + 4,
      stroke: 'rgba(255,255,255,0.1)', 'stroke-width': 1
    }));
    const lbl30 = createSVG('text', {
      x: x30, y: H - 14, 'text-anchor': 'end',
      fill: 'rgba(255,255,255,0.68)', 'font-size': 11,
      'font-family': 'Verdana, sans-serif'
    });
    lbl30.textContent = 'Fecha 30';
    svg.appendChild(lbl30);

    const topNote = createSVG('text', {
      x: padL, y: 16, fill: 'rgba(255,255,255,0.65)', 'font-size': 11,
      'font-family': 'Verdana, sans-serif'
    });
    topNote.textContent = 'Eje Y por pista: Hora de inicio (12:00 a 21:00 hrs) · Eje X: Fecha 1 a Fecha 30';
    svg.appendChild(topNote);

    const hourMin = 12.0;
    const hourMax = 21.0;

    visibleTeams.forEach((team, idx) => {
      const laneTop = padT + idx * (laneH + laneGap);
      const laneBottom = laneTop + laneH;
      const innerTop = laneTop + 14;
      const innerBottom = laneBottom - 16;

      svg.appendChild(createSVG('rect', {
        x: padL, y: laneTop, width: plotW, height: laneH,
        rx: 6, fill: 'rgba(255,255,255,0.025)',
        stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 1
      }));

      const tLabel = createSVG('text', {
        x: padL - 14, y: laneTop + laneH / 2 - 4,
        'text-anchor': 'end', fill: team.textColor,
        'font-size': 13.5, 'font-weight': 700,
        'font-family': 'Telegraf, Verdana, sans-serif'
      });
      tLabel.textContent = team.name;
      svg.appendChild(tLabel);

      const teamMatches = data
        .filter((d) => d.Equipo === team.name)
        .sort((a, b) => a.fechaNum - b.fechaNum);

      const tSub = createSVG('text', {
        x: padL - 14, y: laneTop + laneH / 2 + 13,
        'text-anchor': 'end', fill: 'rgba(255,255,255,0.6)',
        'font-size': 11, 'font-family': 'Verdana, sans-serif'
      });
      tSub.textContent = `${teamMatches.length} partidos`;
      svg.appendChild(tSub);

      const yForHour = (hDec) => {
        if (hDec === null) return innerBottom;
        const ratio = (hDec - hourMin) / (hourMax - hourMin);
        return innerBottom - ratio * (innerBottom - innerTop);
      };

      [20.0, 17.5, 15.0].forEach((hr) => {
        const yRef = yForHour(hr);
        svg.appendChild(createSVG('line', {
          x1: padL, y1: yRef, x2: padL + plotW, y2: yRef,
          stroke: 'rgba(255,255,255,0.09)', 'stroke-dasharray': '3 4', 'stroke-width': 1
        }));
        const hLabel = createSVG('text', {
          x: padL + 6, y: yRef - 3, fill: 'rgba(255,255,255,0.45)',
          'font-size': 9.5, 'font-family': 'Verdana, sans-serif'
        });
        hLabel.textContent = hr === 17.5 ? '17:30' : `${Math.floor(hr)}:00`;
        svg.appendChild(hLabel);
      });

      const validPts = teamMatches
        .filter((m) => m.horaDec !== null)
        .map((m) => `${xForFecha(m.fechaNum).toFixed(1)},${yForHour(m.horaDec).toFixed(1)}`);

      if (validPts.length > 1) {
        svg.appendChild(createSVG('polyline', {
          points: validPts.join(' '),
          fill: 'none',
          stroke: team.color,
          'stroke-width': 2.2,
          'stroke-opacity': 0.8
        }));
      }

      teamMatches.forEach((m) => {
        const cx = xForFecha(m.fechaNum);
        const cy = yForHour(m.horaDec);
        const r = Math.max(4.5, Math.min(9.5, (m.aforoNum / 45000) * 9.5));

        const g = createSVG('g', {
          tabindex: 0,
          role: 'button',
          'aria-label': `${m.Equipo} ${m['Fecha N°']} vs ${m.Rival}, ${m.Hora === 'P/D' ? 'P/D' : m.horaTexto}`,
          style: 'cursor: pointer;'
        });

        if (m.tipoPartido === 'Clásico') {
          g.appendChild(createSVG('circle', {
            cx, cy, r: r + 4,
            fill: 'none', stroke: '#ffd21f', 'stroke-width': 1.8
          }));
        }

        if (m.Hora === 'P/D' || m.tipoDia === 'Día de semana') {
          const size = r + 1.5;
          g.appendChild(createSVG('polygon', {
            points: `${cx},${cy - size} ${cx + size},${cy} ${cx},${cy + size} ${cx - size},${cy}`,
            fill: m.Hora === 'P/D' ? '#000000' : team.color,
            stroke: '#ffffff',
            'stroke-width': 1.8
          }));
        } else {
          g.appendChild(createSVG('circle', {
            cx, cy, r,
            fill: team.color,
            stroke: '#000000',
            'stroke-width': 1.5
          }));
        }

        const showMatch = () => updateInspector(inspectorId, m, year);
        g.addEventListener('mouseenter', showMatch);
        g.addEventListener('click', showMatch);
        g.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            showMatch();
          }
        });

        svg.appendChild(g);
      });
    });
  }

  function renderBarBlock(title, rows, total, colorForIndex) {
    return `
      <div class="summary-block">
        <h4 class="summary-heading">${title}</h4>
        ${rows.map(([label, count], i) => {
          const pct = Math.round((count / total) * 100);
          const color = colorForIndex(label, i);
          return `
            <div class="bar-row">
              <div class="bar-row-head">
                <span class="bar-row-label">${label}</span>
                <span class="bar-row-num">${count} partidos (${pct}%)</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width: ${pct}%; background: ${color};"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderProgrammingSummaries() {
    const s24 = document.getElementById('summary-2024');
    const franjas24 = countBy(data2024, 'Franja horaria').sort((a, b) => b[1] - a[1]);
    const tipoDia24 = countBy(data2024, 'Tipo de día').sort((a, b) => b[1] - a[1]);
    const estadios24 = countBy(data2024, 'Estadio').sort((a, b) => b[1] - a[1]);

    s24.innerHTML =
      renderBarBlock('Franja horaria (2024)', franjas24, data2024.length, (lbl) =>
        lbl.startsWith('Tarde-noche') ? '#ffd21f' : lbl.startsWith('Noche') ? '#D62828' : '#83a426'
      ) +
      renderBarBlock('Tipo de día (2024)', tipoDia24, data2024.length, (lbl) =>
        lbl === 'Fin de semana' ? '#83a426' : '#D62828'
      ) +
      renderBarBlock('Estadio y Aforo Autorizado (2024)', estadios24.map(([est, cnt]) => {
        const caps = data2024.filter((d) => d.Estadio === est).map((d) => d.aforoNum);
        const minC = Math.min(...caps);
        const maxC = Math.max(...caps);
        const range = minC === maxC ? `${fmtNum(minC)} pers.` : `${fmtNum(minC)}–${fmtNum(maxC)} pers.`;
        return [`${est} (${range})`, cnt];
      }), data2024.length, (lbl) =>
        lbl.includes('Monumental') ? '#FFFFFF' : lbl.includes('Nacional') ? '#D62828' : '#1EAAF1'
      );

    const s25 = document.getElementById('summary-2025');
    const horas25 = countBy(data2025, 'Hora').sort((a, b) => b[1] - a[1]);
    const estadios25 = countBy(data2025, 'Estadio').sort((a, b) => b[1] - a[1]);

    s25.innerHTML =
      renderBarBlock('Horarios programados (2025)', horas25.map(([h, c]) => [h === 'P/D' ? 'P/D (Por definir)' : `${h} hrs`, c]), data2025.length, (lbl) =>
        lbl.includes('P/D') ? '#ffffff' : lbl.startsWith('18') || lbl.startsWith('17') ? '#ffd21f' : lbl.startsWith('20') || lbl.startsWith('19') ? '#D62828' : '#83a426'
      ) +
      renderBarBlock('Estadios y Aforo Autorizado (2025)', estadios25.map(([est, cnt]) => {
        const caps = data2025.filter((d) => d.Estadio === est).map((d) => d.aforoNum);
        const minC = Math.min(...caps);
        const maxC = Math.max(...caps);
        const range = minC === maxC ? `${fmtNum(minC)} pers.` : `${fmtNum(minC)}–${fmtNum(maxC)} pers.`;
        return [`${est} (${range})`, cnt];
      }), data2025.length, (lbl) =>
        lbl.includes('Monumental') ? '#FFFFFF' : lbl.includes('Nacional') ? '#D62828' : '#1EAAF1'
      );
  }

  document.querySelectorAll('[data-year]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const yr = btn.getAttribute('data-year');
      const tm = btn.getAttribute('data-team');
      document.querySelectorAll(`[data-year="${yr}"]`).forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (yr === '2024') {
        renderProgrammingChart(2024, data2024, 'svg-prog-2024', 'inspector-2024', tm);
      } else {
        renderProgrammingChart(2025, data2025, 'svg-prog-2025', 'inspector-2025', tm);
      }
    });
  });

  // =========================================================================
  // 3. FACTOR HORARIO + RELOJ DESPERTADOR SINCRONIZADO CON SCROLL
  // =========================================================================
  function normalizeHourLabel(h) {
    if (!h || h === 'P/D') return 'P/D';
    return h.replace('.', ':');
  }

  function renderHoursComparison(view) {
    const container = document.getElementById('hours-comparison-container');
    const titleEl = document.getElementById('hour-chart-title');
    const metaEl = document.getElementById('hour-chart-meta');
    if (!container) return;

    if (view === 'ocupacion') {
      if (titleEl) titleEl.textContent = 'Asistencia y ocupación por hora de inicio';
      if (metaEl) metaEl.textContent = 'Promedio de público y % de ocupación según horario (Temporada 2024 · 45 partidos)';

      const all24 = data2024.filter((d) => d.publicoNum !== null && d.ocupacionNum !== null);
      const hourMap = new Map();
      all24.forEach((d) => {
        const k = normalizeHourLabel(d.Hora);
        if (!hourMap.has(k)) hourMap.set(k, []);
        hourMap.get(k).push(d);
      });

      const hoursSorted = Array.from(hourMap.entries()).sort((a, b) => a[0].localeCompare(b[0]));

      container.innerHTML = hoursSorted.map(([hr, arr]) => {
        const avgPub = Math.round(arr.reduce((s, x) => s + x.publicoNum, 0) / arr.length);
        const avgOcup = (arr.reduce((s, x) => s + x.ocupacionNum, 0) / arr.length);
        const avgOcupStr = avgOcup.toFixed(1).replace('.', ',');
        const barColor = avgOcup >= 90 ? '#83a426' : avgOcup >= 80 ? '#ffd21f' : '#D62828';
        return `
          <div class="hour-row">
            <div class="bar-row-head">
              <span class="hour-row-label tabular">${hr} hrs <span style="color:var(--text-subtle);font-weight:400;">(${arr.length} ${arr.length === 1 ? 'partido' : 'partidos'})</span></span>
              <span class="bar-row-num" style="color:${barColor};">${avgOcupStr}% ocup. · ${fmtNum(avgPub)} pers.</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${Math.min(100, avgOcup)}%;background:${barColor};"></div>
            </div>
          </div>
        `;
      }).join('');
      return;
    }

    if (titleEl) titleEl.textContent = 'Distribución horaria: 2024 vs 2025';
    if (metaEl) metaEl.textContent = 'Cantidad de partidos programados por hora exacta (89 partidos)';

    const map24 = new Map();
    const map25 = new Map();

    data2024.forEach((d) => {
      const k = normalizeHourLabel(d.Hora);
      map24.set(k, (map24.get(k) || 0) + 1);
    });
    data2025.forEach((d) => {
      const k = normalizeHourLabel(d.Hora);
      map25.set(k, (map25.get(k) || 0) + 1);
    });

    const allKeys = Array.from(new Set([...map24.keys(), ...map25.keys()])).sort((a, b) => {
      if (a === 'P/D') return 1;
      if (b === 'P/D') return -1;
      return a.localeCompare(b);
    });

    const maxVal = Math.max(
      ...allKeys.map((k) => Math.max(map24.get(k) || 0, map25.get(k) || 0)),
      1
    );

    container.innerHTML = allKeys.map((k) => {
      const v24 = map24.get(k) || 0;
      const v25 = map25.get(k) || 0;
      const label = k === 'P/D' ? 'P/D' : `${k} hrs`;

      const bar24 = view === '2025' ? '' : `
        <div class="hour-bar-line">
          <span class="hour-year-tag">2024</span>
          <div class="bar-track" style="flex:1;">
            <div class="bar-fill" style="width:${(v24 / maxVal) * 100}%;background:#83a426;"></div>
          </div>
          <span class="tabular hour-count-tag">${v24} part.</span>
        </div>
      `;

      const bar25 = view === '2024' ? '' : `
        <div class="hour-bar-line">
          <span class="hour-year-tag">2025</span>
          <div class="bar-track" style="flex:1;">
            <div class="bar-fill" style="width:${(v25 / maxVal) * 100}%;background:#ffd21f;"></div>
          </div>
          <span class="tabular hour-count-tag">${v25} part.</span>
        </div>
      `;

      return `
        <div class="hour-row">
          <div class="hour-row-label tabular">${label}</div>
          ${bar24}${bar25}
        </div>
      `;
    }).join('');
  }

  document.querySelectorAll('[data-hour-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-hour-view]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderHoursComparison(btn.getAttribute('data-hour-view'));
    });
  });

  const alarmSvg = document.getElementById('alarm-clock-svg');
  const alarmReadout = document.getElementById('alarm-readout');
  const toggleAlarmBtn = document.getElementById('toggle-alarm-btn');
  const hourHand = document.getElementById('alarm-hour-hand');
  const minHand = document.getElementById('alarm-min-hand');
  const secHand = document.getElementById('alarm-sec-hand');
  let alarmRinging = true;

  function updateAlarmFromScroll(progress) {
    // Mapea el scroll de 0 a 1 entre las 12:30 hrs y las 20:30 hrs (480 minutos)
    const totalMinutes = Math.round(12 * 60 + 30 + progress * 480);
    const hh = Math.floor(totalMinutes / 60);
    const mm = totalMinutes % 60;

    const hourAngle = ((hh % 12) + mm / 60) * 30;
    const minAngle = mm * 6;
    const secAngle = (progress * 360 * 16) % 360;

    hourHand.setAttribute('transform', `rotate(${hourAngle.toFixed(1)} 80 88)`);
    minHand.setAttribute('transform', `rotate(${minAngle.toFixed(1)} 80 88)`);
    secHand.setAttribute('transform', `rotate(${secAngle.toFixed(1)} 80 88)`);

    let franja = 'Franja tarde';
    if (hh >= 17 && hh < 19) franja = 'Franja tarde-noche';
    if (hh >= 19) franja = 'Franja nocturna';

    const hhStr = String(hh).padStart(2, '0');
    const mmStr = String(mm).padStart(2, '0');
    alarmReadout.textContent = `${hhStr}:${mmStr} hrs · ${franja}`;
  }

  toggleAlarmBtn.addEventListener('click', () => {
    alarmRinging = !alarmRinging;
    alarmSvg.classList.toggle('alarm-ringing', alarmRinging);
    toggleAlarmBtn.textContent = alarmRinging ? 'Detener timbre' : 'Activar timbre';
  });

  // =========================================================================
  // 1B. GRAFICO 1: AFORO AUTORIZADO Y ASISTENCIA EN LAS GRADAS
  // =========================================================================
  function renderAforoAsistencia(viewMode) {
    const container = document.getElementById('aforo-asistencia-viz');
    const inspector = document.getElementById('aforo-asistencia-inspector');
    if (!container || !inspector) return;

    const subset = viewMode === '2024'
      ? data2024
      : viewMode === '2025'
        ? data2025
        : [...data2024, ...data2025];

    const periodLabel = viewMode === '2024'
      ? 'Temporada 2024'
      : viewMode === '2025'
        ? 'Temporada 2025'
        : '2024 y 2025';

    const stats = TEAMS.map((team) => {
      const m = subset.filter((d) => d.Equipo === team.name);
      const n = m.length;
      const aforos = m.map((d) => d.aforoNum);
      const sumAforo = aforos.reduce((a, b) => a + b, 0);
      const avgAforo = Math.round(sumAforo / n);
      const minAforo = Math.min(...aforos);
      const maxAforo = Math.max(...aforos);
      const pubMatches = m.filter((d) => d.publicoNum !== null);
      const publishedAtt = pubMatches.length;
      const sumPublico = pubMatches.reduce((s, d) => s + d.publicoNum, 0);
      const avgPublico = publishedAtt ? Math.round(sumPublico / publishedAtt) : null;
      const avgOcup = publishedAtt ? (pubMatches.reduce((s, d) => s + d.ocupacionNum, 0) / publishedAtt) : null;
      const stadiums = Array.from(new Set(m.map((d) => d.Estadio.replace('Estadio ', '')))).join(' · ');

      return {
        team,
        n,
        sumAforo,
        avgAforo,
        minAforo,
        maxAforo,
        publishedAtt,
        sumPublico,
        avgPublico,
        avgOcup,
        stadiums,
        pctOfMax: Math.round((avgAforo / 45000) * 100)
      };
    });

    container.innerHTML = stats.map((st, idx) => {
      const rangeStr = st.minAforo === st.maxAforo
        ? `${fmtNum(st.maxAforo)} pers.`
        : `${fmtNum(st.minAforo)}–${fmtNum(st.maxAforo)} pers.`;
      const ocupStr = st.avgOcup !== null ? st.avgOcup.toFixed(1).replace('.', ',') + '%' : '';
      const attBlock = st.avgPublico !== null
        ? `
          <div class="aforo-meter-block">
            <div class="bar-row-head">
              <span class="bar-row-label">Asistencia real prom. (${st.publishedAtt}/${st.n})</span>
              <span class="bar-row-num" style="color:var(--yellow);">${fmtNum(st.avgPublico)} pers. (${ocupStr})</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${Math.min(100, st.avgOcup)}%;background:var(--yellow);"></div>
            </div>
            <div class="price-note">Total medido: ${fmtNum(st.sumPublico)} espectadores</div>
          </div>
        `
        : `
          <div class="aforo-meter-block">
            <div class="bar-row-head">
              <span class="bar-row-label">Asistencia real (Público Controlado)</span>
              <span class="bar-row-num" style="color:var(--text-subtle);">0/${st.n} publ.</span>
            </div>
            <div class="bar-track bar-track--dashed"></div>
            <div class="price-note">Pendiente por portal de transparencia</div>
          </div>
        `;

      return `
        <div class="aforo-club-card" data-aforo-idx="${idx}" tabindex="0" role="button" aria-label="${st.team.name} ${periodLabel}: aforo promedio ${fmtNum(st.avgAforo)} personas">
          <div class="aforo-club-head">
            <span class="aforo-club-name" style="color:${st.team.textColor};">${st.team.name}</span>
            <span class="aforo-club-matches">${st.n} partidos</span>
          </div>
          <div class="aforo-stadium-meta">${st.stadiums}</div>

          <div class="aforo-meter-block">
            <div class="bar-row-head">
              <span class="bar-row-label">Aforo autorizado prom.</span>
              <span class="bar-row-num">${fmtNum(st.avgAforo)} pers.</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${st.pctOfMax}%;background:${st.team.color};"></div>
            </div>
            <div class="price-note">Rango autorizado: ${rangeStr}</div>
          </div>

          ${attBlock}
        </div>
      `;
    }).join('');

    const updateAforoInspector = (st) => {
      const rangeStr = st.minAforo === st.maxAforo
        ? `${fmtNum(st.maxAforo)} pers.`
        : `${fmtNum(st.minAforo)} a ${fmtNum(st.maxAforo)} pers.`;
      const attSummary = st.avgPublico !== null
        ? `${fmtNum(st.avgPublico)} pers. prom. · ${st.avgOcup.toFixed(1).replace('.', ',')}% (${st.publishedAtt}/${st.n} part.)`
        : `0 de ${st.n} publicados (sin dato)`;
      inspector.innerHTML = `
        <div><span class="inspector-label">Equipo (${periodLabel})</span><span class="inspector-val" style="color:${st.team.textColor};">${st.team.name}</span></div>
        <div><span class="inspector-label">Recinto(s) de local</span><span class="inspector-val">${st.stadiums}</span></div>
        <div><span class="inspector-label">Aforo promedio / rango</span><span class="inspector-val">${fmtNum(st.avgAforo)} pers. (${rangeStr})</span></div>
        <div><span class="inspector-label">Cupo acumulado autorizado</span><span class="inspector-val">${fmtNum(st.sumAforo)} entradas en ${st.n} part.</span></div>
        <div><span class="inspector-label">Asistencia real y % ocupación</span><span class="inspector-val" style="color:var(--yellow);">${attSummary}</span></div>
      `;
    };

    const cards = container.querySelectorAll('.aforo-club-card');
    cards.forEach((card) => {
      const idx = parseInt(card.getAttribute('data-aforo-idx'), 10);
      const st = stats[idx];
      const rangeStr = st.minAforo === st.maxAforo
        ? `${fmtNum(st.maxAforo)} pers.`
        : `${fmtNum(st.minAforo)} a ${fmtNum(st.maxAforo)} pers.`;
      const attRow = st.avgPublico !== null
        ? `<div class="hover-tooltip-row"><span class="hover-tooltip-key">Público prom.:</span><span class="hover-tooltip-val" style="color:#ffd21f;">${fmtNum(st.avgPublico)} (${st.avgOcup.toFixed(1).replace('.', ',')}%)</span></div>`
        : `<div class="hover-tooltip-row"><span class="hover-tooltip-key">Público Controlado:</span><span class="hover-tooltip-val" style="color:#ffd21f;">0/${st.n} publicados</span></div>`;
      const tipHtml = `
        <div class="hover-tooltip-title" style="color:${st.team.textColor};">${st.team.name} · ${periodLabel}</div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Recinto(s):</span><span class="hover-tooltip-val">${st.stadiums}</span></div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Aforo promedio:</span><span class="hover-tooltip-val">${fmtNum(st.avgAforo)} pers.</span></div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Rango autorizado:</span><span class="hover-tooltip-val">${rangeStr}</span></div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Cupo total período:</span><span class="hover-tooltip-val">${fmtNum(st.sumAforo)} pers.</span></div>
        ${attRow}
      `;

      const activate = (e) => {
        cards.forEach((c) => c.classList.remove('is-active'));
        card.classList.add('is-active');
        if (e) showHoverTooltip(e, tipHtml);
        updateAforoInspector(st);
      };

      card.addEventListener('mouseenter', activate);
      card.addEventListener('mousemove', activate);
      card.addEventListener('mouseleave', hideHoverTooltip);
      card.addEventListener('focus', () => activate(null));
      card.addEventListener('click', activate);
    });

    const defaultIdx = stats.findIndex((s) => s.avgPublico !== null);
    const activeIdx = defaultIdx >= 0 ? defaultIdx : 0;
    if (cards[activeIdx]) cards[activeIdx].classList.add('is-active');
    updateAforoInspector(stats[activeIdx]);
  }

  document.querySelectorAll('[data-aforo-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-aforo-view]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderAforoAsistencia(btn.getAttribute('data-aforo-view'));
    });
  });

  // =========================================================================
  // 4B. GRAFICO 5: ASISTENCIA DEPENDIENDO DEL RIVAL (TEMPORADA 2024)
  // =========================================================================
  let rivalMetricState = 'ocupacion';
  let rivalTeamState = 'Todos';

  function renderRivalAttendance(metricMode, teamFilter) {
    if (metricMode) rivalMetricState = metricMode;
    if (teamFilter) rivalTeamState = teamFilter;

    const container = document.getElementById('rival-attendance-viz');
    const inspector = document.getElementById('rival-attendance-inspector');
    if (!container || !inspector) return;

    const subset24 = data2024.filter((d) =>
      d.publicoNum !== null &&
      d.ocupacionNum !== null &&
      (rivalTeamState === 'Todos' || d.Equipo === rivalTeamState)
    );
    if (!subset24.length) return;

    const clubAvgPub = Math.round(subset24.reduce((s, d) => s + d.publicoNum, 0) / subset24.length);
    const byRival = new Map();
    subset24.forEach((d) => {
      if (!byRival.has(d.Rival)) byRival.set(d.Rival, []);
      byRival.get(d.Rival).push(d);
    });

    const rows = Array.from(byRival.entries()).map(([rival, matches]) => {
      const n = matches.length;
      const avgPub = Math.round(matches.reduce((s, m) => s + m.publicoNum, 0) / n);
      const avgAforo = Math.round(matches.reduce((s, m) => s + m.aforoNum, 0) / n);
      const avgOcup = matches.reduce((s, m) => s + m.ocupacionNum, 0) / n;
      const isClasico = matches.some((m) => m.tipoPartido === 'Clásico');
      const dates = matches.map((m) => {
        const shortTeam = m.Equipo === 'Universidad de Chile' ? 'U. de Chile' : (m.Equipo === 'Universidad Católica' ? 'U. Católica' : 'Colo-Colo');
        const oStr = m.ocupacionNum.toFixed(1).replace('.', ',');
        return rivalTeamState === 'Todos'
          ? `${shortTeam} (${m['Fecha N°']}: ${fmtNum(m.publicoNum)} · ${oStr}%)`
          : `${m['Fecha N°']} (${m.Hora} · ${m.Resultado} · $${fmtNum(m.precioNum)})`;
      }).join(' · ');
      const prices = Array.from(new Set(matches.filter((m) => m.precioNum !== null).map((m) => `$${fmtNum(m.precioNum)}`))).join(' – ');
      return { rival, n, matches, avgPub, avgAforo, avgOcup, isClasico, dates, prices };
    }).sort((a, b) => rivalMetricState === 'publico' ? (b.avgPub - a.avgPub) : (b.avgOcup - a.avgOcup || b.avgPub - a.avgPub));

    const maxPubScale = Math.max(...rows.map((r) => r.avgPub), 1);

    container.innerHTML = rows.map((r, idx) => {
      const pctBar = rivalMetricState === 'publico'
        ? Math.round((r.avgPub / maxPubScale) * 100)
        : Math.min(100, r.avgOcup);
      const barColor = r.isClasico ? '#ffd21f' : (r.avgOcup >= 88 ? '#83a426' : r.avgOcup >= 78 ? '#1EAAF1' : '#D62828');
      const ocupStr = r.avgOcup.toFixed(1).replace('.', ',') + '%';
      const primaryTxt = rivalMetricState === 'publico'
        ? `${fmtNum(r.avgPub)} pers. (${ocupStr})`
        : `${ocupStr} · ${fmtNum(r.avgPub)} / ${fmtNum(r.avgAforo)}`;

      return `
        <div class="rival-row" data-rival-idx="${idx}" tabindex="0" role="button" aria-label="vs ${r.rival}: ${fmtNum(r.avgPub)} asistentes promedio, ${ocupStr} de ocupación">
          <div class="rival-row-head">
            <span class="rival-name">
              ${r.rival}
              ${r.isClasico ? '<span class="rival-tag-clasico">Clásico</span>' : ''}
              ${r.n > 1 ? `<span style="font-size:11px;color:var(--text-subtle);font-weight:400;">(${r.n} part.)</span>` : ''}
            </span>
            <span class="rival-meta">${primaryTxt}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pctBar}%;background:${barColor};"></div>
          </div>
        </div>
      `;
    }).join('');

    const scopeLabel = rivalTeamState === 'Todos' ? 'Temporada 2024 (45 part.)' : `${rivalTeamState} 2024`;

    const updateRivalInspector = (r) => {
      const diff = r.avgPub - clubAvgPub;
      const diffTxt = `${diff >= 0 ? '+' : ''}${fmtNum(diff)} vs prom. (${fmtNum(clubAvgPub)})`;
      inspector.innerHTML = `
        <div><span class="inspector-label">Rival · ${scopeLabel}</span><span class="inspector-val" style="color:${r.isClasico ? 'var(--yellow)' : 'var(--text)'};">${r.rival}</span></div>
        <div><span class="inspector-label">Público controlado prom.</span><span class="inspector-val">${fmtNum(r.avgPub)} pers. (${diffTxt})</span></div>
        <div><span class="inspector-label">% Ocupación / Aforo prom.</span><span class="inspector-val">${r.avgOcup.toFixed(1).replace('.', ',')}% de ${fmtNum(r.avgAforo)} cupos</span></div>
        <div><span class="inspector-label">Detalle de partidos · Precio mín.</span><span class="inspector-val">${r.dates} · ${r.prices} CLP</span></div>
      `;
    };

    const rowEls = container.querySelectorAll('.rival-row');
    rowEls.forEach((el) => {
      const idx = parseInt(el.getAttribute('data-rival-idx'), 10);
      const r = rows[idx];
      const ocupStr = r.avgOcup.toFixed(1).replace('.', ',') + '%';
      const tipHtml = `
        <div class="hover-tooltip-title" style="color:${r.isClasico ? '#ffd21f' : '#ffffff'};">${scopeLabel} vs ${r.rival}</div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Público controlado:</span><span class="hover-tooltip-val">${fmtNum(r.avgPub)} pers.</span></div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Aforo autorizado:</span><span class="hover-tooltip-val">${fmtNum(r.avgAforo)} pers.</span></div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">% Ocupación:</span><span class="hover-tooltip-val" style="color:#ffd21f;">${ocupStr}</span></div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Precio más bajo:</span><span class="hover-tooltip-val">${r.prices} CLP</span></div>
        <div class="hover-tooltip-note">${r.dates}</div>
      `;

      const activate = (e) => {
        rowEls.forEach((n) => n.classList.remove('is-active'));
        el.classList.add('is-active');
        if (e) showHoverTooltip(e, tipHtml);
        updateRivalInspector(r);
      };

      el.addEventListener('mouseenter', activate);
      el.addEventListener('mousemove', activate);
      el.addEventListener('mouseleave', hideHoverTooltip);
      el.addEventListener('focus', () => activate(null));
      el.addEventListener('click', activate);
    });

    if (rowEls[0]) rowEls[0].classList.add('is-active');
    updateRivalInspector(rows[0]);
  }

  document.querySelectorAll('[data-rival-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-rival-metric]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderRivalAttendance(btn.getAttribute('data-rival-metric'), null);
    });
  });

  document.querySelectorAll('[data-rival-team]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-rival-team]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderRivalAttendance(null, btn.getAttribute('data-rival-team'));
    });
  });

  // =========================================================================
  // 5. PRECIOS (2024 Y 2025 SEPARADOS) + BILLETES VOLANDO Y MONEDAS
  // =========================================================================
  function renderPrice2024() {
    const container = document.getElementById('price-2024-viz');
    if (!container) return;

    const cc24 = data2024.filter((d) => d.Equipo === 'Colo-Colo' && d.precioNum !== null);
    const u24 = data2024.filter((d) => d.Equipo === 'Universidad de Chile' && d.precioNum !== null);
    const uc24 = data2024.filter((d) => d.Equipo === 'Universidad Católica' && d.precioNum !== null);
    const avg = (arr) => Math.round(arr.reduce((s, x) => s + x.precioNum, 0) / arr.length);

    const avgCC = avg(cc24);
    const avgU = avg(u24);
    const avgUC = avg(uc24);

    const sampleRows24 = [
      { club: 'Colo-Colo', match: 'Regular (13 partidos) · Monumental', price: 7000 },
      { club: 'Colo-Colo', match: 'Clásicos (U. de Chile / UC) · Monumental', price: 10000 },
      { club: 'U. de Chile', match: 'Todos los partidos (15/15) · Nacional', price: 11000 },
      { club: 'U. Católica', match: 'Regular (13 partidos) · Santa Laura / La Florida', price: 11000 },
      { club: 'U. Católica', match: 'Clásicos (Colo-Colo / U. de Chile) · Santa Laura', price: 13500 }
    ];

    container.innerHTML = `
      <div class="bar-row">
        <div class="bar-row-head">
          <span class="bar-row-label" style="color: var(--colo); font-weight:700;">Colo-Colo (Estadio Monumental)</span>
          <span class="bar-row-num">Prom. $${fmtNum(avgCC)} CLP</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${(avgCC / 18000) * 100}%;background:var(--colo);"></div></div>
        <p class="price-note">Rango: $7.000 CLP (13 partidos) a $10.000 CLP (clásicos vs U. de Chile y UC)</p>
      </div>

      <div class="bar-row bar-row--spaced">
        <div class="bar-row-head">
          <span class="bar-row-label" style="color: var(--red-bright); font-weight:700;">Universidad de Chile (Estadio Nacional)</span>
          <span class="bar-row-num">$${fmtNum(avgU)} CLP fijo</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${(avgU / 18000) * 100}%;background:var(--red);"></div></div>
        <p class="price-note">Tarifa plana de $11.000 CLP en los 15 partidos de local (incluidos clásicos)</p>
      </div>

      <div class="bar-row bar-row--spaced">
        <div class="bar-row-head">
          <span class="bar-row-label" style="color: var(--celeste); font-weight:700;">Universidad Católica (Santa Laura / La Florida)</span>
          <span class="bar-row-num">Prom. $${fmtNum(avgUC)} CLP</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${(avgUC / 18000) * 100}%;background:var(--celeste);"></div></div>
        <p class="price-note">Rango: $11.000 CLP (13 partidos) a $13.500 CLP (clásicos vs Colo-Colo y U. de Chile)</p>
      </div>

      <table class="price-table" aria-label="Resumen de precios más bajos 2024 en CLP">
        <thead>
          <tr>
            <th>Equipo</th>
            <th>Tramo / Estadio</th>
            <th>Precio Más Bajo (CLP)</th>
          </tr>
        </thead>
        <tbody>
          ${sampleRows24.map((r) => `
            <tr>
              <td>${r.club}</td>
              <td>${r.match}</td>
              <td class="price-cell-highlight">$${fmtNum(r.price)} CLP</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  function renderPrice2025() {
    const container = document.getElementById('price-2025-viz');
    const uChilePrices = data2025.filter((d) => d.Equipo === 'Universidad de Chile' && d.precioNum !== null);
    const ucPrices = data2025.filter((d) => d.Equipo === 'Universidad Católica' && d.precioNum !== null);
    const avg = (arr) => Math.round(arr.reduce((s, x) => s + x.precioNum, 0) / arr.length);

    const highlightRows = [
      ...uChilePrices.filter((d, i) => i === 0 || d.precioNum > 12000).slice(0, 4),
      ...ucPrices.filter((d, i) => i === 0 || i === 3 || d.precioNum >= 15000).slice(0, 4)
    ];

    // ORDEN ESTRICTO: Colo-Colo -> U. de Chile -> U. Católica
    container.innerHTML = `
      <div class="bar-row">
        <div class="bar-row-head">
          <span class="bar-row-label" style="color: var(--colo); font-weight:700;">Colo-Colo (Estadio Monumental)</span>
          <span class="bar-row-num">Sin dato informado en 2025</span>
        </div>
        <div class="bar-track bar-track--dashed"></div>
      </div>

      <div class="bar-row bar-row--spaced">
        <div class="bar-row-head">
          <span class="bar-row-label" style="color: var(--red-bright); font-weight:700;">Universidad de Chile (Estadio Nacional)</span>
          <span class="bar-row-num">Prom. $${fmtNum(avg(uChilePrices))} CLP</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${(avg(uChilePrices) / 18000) * 100}%;background:var(--red);"></div></div>
        <p class="price-note">Rango: $12.000 CLP (12 partidos) a $18.000 CLP (vs Coquimbo Unido)</p>
      </div>

      <div class="bar-row bar-row--spaced">
        <div class="bar-row-head">
          <span class="bar-row-label" style="color: var(--celeste); font-weight:700;">Universidad Católica (Santa Laura → San Carlos)</span>
          <span class="bar-row-num">Prom. $${fmtNum(avg(ucPrices))} CLP</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${(avg(ucPrices) / 18000) * 100}%;background:var(--celeste);"></div></div>
        <p class="price-note">Rango: $8.000 CLP (Santa Laura) → $10.000 a $15.000 CLP (San Carlos)</p>
      </div>

      <table class="price-table" aria-label="Ejemplos de precios más bajos 2025 en CLP">
        <thead>
          <tr>
            <th>Equipo</th>
            <th>Partido / Estadio</th>
            <th>Precio Más Bajo (CLP)</th>
          </tr>
        </thead>
        <tbody>
          ${highlightRows.map((r) => `
            <tr>
              <td>${r.Equipo === 'Universidad de Chile' ? 'U. de Chile' : 'U. Católica'}</td>
              <td>${r['Fecha N°']} vs ${r.Rival} · <span style="color:var(--text-subtle);">${r.Estadio.replace('Estadio ', '')}</span></td>
              <td class="price-cell-highlight">$${fmtNum(r.precioNum)} CLP</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  document.querySelectorAll('[data-price-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-price-tab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.getAttribute('data-price-tab');
      const c24 = document.getElementById('price-card-2024');
      const c25 = document.getElementById('price-card-2025');
      const grid = document.getElementById('price-grid');

      c24.classList.toggle('hidden', mode === '2025');
      c25.classList.toggle('hidden', mode === '2024');
      grid.classList.toggle('single-col', mode !== 'both');
    });
  });

  function spawnMoneyParticles() {
    const layer = document.getElementById('money-layer');
    layer.innerHTML = '';
    const count = 18;
    for (let i = 0; i < count; i++) {
      const isBill = i % 2 === 0;
      const el = document.createElement('div');
      el.className = 'money-particle';
      el.style.left = `${(i / count) * 94 + 2}%`;
      el.style.animationDuration = `${7 + (i % 5) * 1.4}s`;
      el.style.animationDelay = `${-(i * 0.9)}s`;
      el.style.setProperty('--drift', `${(i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 14)}px`);
      el.style.setProperty('--rot', `${(i % 2 === 0 ? 1 : -1) * (160 + i * 15)}deg`);

      if (isBill) {
        const billColor = i % 4 === 0 ? '#83a426' : '#004add';
        const denom = i % 4 === 0 ? '$1.000' : '$10.000';
        el.innerHTML = `
          <svg width="56" height="28" viewBox="0 0 56 28">
            <rect x="1" y="1" width="54" height="26" rx="3" fill="${billColor}" fill-opacity="0.24" stroke="${billColor}" stroke-width="1.5"/>
            <circle cx="28" cy="14" r="6" fill="none" stroke="${billColor}" stroke-width="1"/>
            <text x="28" y="17.5" text-anchor="middle" fill="#ffffff" font-size="8.5" font-family="Verdana, sans-serif" font-weight="bold">${denom}</text>
          </svg>
        `;
      } else {
        el.innerHTML = `
          <svg width="24" height="24" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="#ffd21f" fill-opacity="0.26" stroke="#ffd21f" stroke-width="1.8"/>
            <text x="12" y="15.5" text-anchor="middle" fill="#ffd21f" font-size="10" font-family="Verdana, sans-serif" font-weight="bold">$</text>
          </svg>
        `;
      }
      layer.appendChild(el);
    }
  }

  const moneyLayer = document.getElementById('money-layer');
  const toggleMoneyBtn = document.getElementById('toggle-money-btn');
  let moneyRunning = true;
  toggleMoneyBtn.addEventListener('click', () => {
    moneyRunning = !moneyRunning;
    moneyLayer.classList.toggle('paused', !moneyRunning);
    toggleMoneyBtn.textContent = moneyRunning ? 'Pausar lluvia de dinero' : 'Reanudar lluvia de dinero';
  });

  // =========================================================================
  // TOOLTIP FLOTANTE COMPARTIDO (RESULTADOS Y PUESTA EN COMUN)
  // =========================================================================
  function getHoverTooltip() {
    let tip = document.getElementById('hover-tooltip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'hover-tooltip';
      tip.className = 'hover-tooltip';
      tip.setAttribute('aria-hidden', 'true');
      document.body.appendChild(tip);
    }
    return tip;
  }

  function positionHoverTooltip(e) {
    const tip = getHoverTooltip();
    const pad = 14;
    const rect = tip.getBoundingClientRect();
    let x = (e.clientX || 0) + pad;
    let y = (e.clientY || 0) + pad;
    if (x + rect.width > window.innerWidth - 10) {
      x = Math.max(10, (e.clientX || 0) - rect.width - pad);
    }
    if (y + rect.height > window.innerHeight - 10) {
      y = Math.max(10, (e.clientY || 0) - rect.height - pad);
    }
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  }

  function showHoverTooltip(e, html) {
    const tip = getHoverTooltip();
    tip.innerHTML = html;
    tip.classList.add('visible');
    tip.setAttribute('aria-hidden', 'false');
    if (e && typeof e.clientX === 'number') {
      positionHoverTooltip(e);
    }
  }

  function hideHoverTooltip() {
    const tip = getHoverTooltip();
    tip.classList.remove('visible');
    tip.setAttribute('aria-hidden', 'true');
  }

  // =========================================================================
  // 2. RENDIMIENTO EN CASA VS PROMEDIO DE OCUPACION (SIN LEYENDAS ABAJO)
  // =========================================================================
  function renderResultsComparison(data, containerId, seasonLabel) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const teamStats = TEAMS.map((team) => {
      const matches = data.filter((d) => d.Equipo === team.name);
      const v = matches.filter((d) => d.Resultado === 'Victoria').length;
      const e = matches.filter((d) => d.Resultado === 'Empate').length;
      const d = matches.filter((d) => d.Resultado === 'Derrota').length;
      const tot = matches.length;
      const hasPts = matches.some((m) => m.puntosNum !== null);
      const pts = hasPts ? matches.reduce((s, m) => s + (m.puntosNum || 0), 0) : (v * 3 + e);
      const maxPts = tot * 3;
      const ptsPct = Math.round((pts / maxPts) * 100);
      const avgAforo = Math.round(matches.reduce((s, m) => s + m.aforoNum, 0) / tot);
      const pubMatches = matches.filter((m) => m.ocupacionNum !== null);
      const avgOcup = pubMatches.length
        ? +(pubMatches.reduce((s, m) => s + m.ocupacionNum, 0) / pubMatches.length).toFixed(1)
        : null;
      const avgPub = pubMatches.length
        ? Math.round(pubMatches.reduce((s, m) => s + m.publicoNum, 0) / pubMatches.length)
        : null;
      const estadios = Array.from(new Set(matches.map((m) => m.Estadio.replace('Estadio ', '')))).join(' · ');

      return { team, v, e, d, tot, pts, maxPts, ptsPct, avgAforo, avgOcup, avgPub, estadios };
    });

    container.innerHTML = teamStats.map((st, idx) => {
      const ocupBar = st.avgOcup !== null
        ? `
          <div class="comp-metric-row">
            <span class="comp-metric-label">Prom. ocupación</span>
            <div class="bar-track">
              <div class="bar-fill" style="width:${Math.min(100, st.avgOcup)}%;background:var(--yellow);"></div>
            </div>
            <span class="comp-metric-val" style="color:var(--yellow);">${st.avgOcup.toFixed(1).replace('.', ',')}% (${fmtNum(st.avgPub)})</span>
          </div>
        `
        : `
          <div class="comp-metric-row">
            <span class="comp-metric-label">Prom. ocupación</span>
            <div class="bar-track bar-track--dashed"></div>
            <span class="comp-metric-val" style="color:var(--text-subtle);">Sin dato publ.</span>
          </div>
        `;

      return `
        <div class="result-team-row" data-team-idx="${idx}" tabindex="0" role="button" aria-label="${st.team.name} ${seasonLabel}: ${st.ptsPct}% rendimiento${st.avgOcup !== null ? `, ${st.avgOcup}% ocupación promedio` : ''}">
          <div class="result-team-head">
            <span class="result-team-name" style="color:${st.team.textColor};">${st.team.name}</span>
            <span class="tabular result-team-meta">${st.v}V · ${st.e}E · ${st.d}D</span>
          </div>
          <div class="comp-metric-pair">
            <div class="comp-metric-row">
              <span class="comp-metric-label">Rendimiento (${st.pts} pts)</span>
              <div class="bar-track">
                <div class="bar-fill" style="width:${st.ptsPct}%;background:${st.team.color};"></div>
              </div>
              <span class="comp-metric-val" style="color:${st.team.textColor};">${st.ptsPct}%</span>
            </div>
            ${ocupBar}
          </div>
        </div>
      `;
    }).join('');

    const buildTooltipHtml = (st) => {
      const ocupRow = st.avgOcup !== null
        ? `<div class="hover-tooltip-row"><span class="hover-tooltip-key">Prom. ocupación:</span><span class="hover-tooltip-val" style="color:#ffd21f;">${st.avgOcup.toFixed(1).replace('.', ',')}% (${fmtNum(st.avgPub)} pers.)</span></div>`
        : `<div class="hover-tooltip-row"><span class="hover-tooltip-key">Prom. ocupación:</span><span class="hover-tooltip-val">Sin registro publicado</span></div>`;
      return `
        <div class="hover-tooltip-title" style="color:${st.team.textColor};">${st.team.name} · Temporada ${seasonLabel}</div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Rendimiento local:</span><span class="hover-tooltip-val">${st.ptsPct}% (${st.pts}/${st.maxPts} pts)</span></div>
        ${ocupRow}
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Balance (V-E-D):</span><span class="hover-tooltip-val">${st.v}V · ${st.e}E · ${st.d}D</span></div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Estadio(s):</span><span class="hover-tooltip-val">${st.estadios}</span></div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Aforo prom.:</span><span class="hover-tooltip-val">${fmtNum(st.avgAforo)} pers.</span></div>
      `;
    };

    container.querySelectorAll('.result-team-row').forEach((rowEl) => {
      const idx = parseInt(rowEl.getAttribute('data-team-idx'), 10);
      const st = teamStats[idx];

      rowEl.addEventListener('mouseenter', (e) => {
        container.querySelectorAll('.result-team-row').forEach((r) => r.classList.remove('is-active'));
        rowEl.classList.add('is-active');
        showHoverTooltip(e, buildTooltipHtml(st));
      });
      rowEl.addEventListener('mousemove', (e) => {
        showHoverTooltip(e, buildTooltipHtml(st));
      });
      rowEl.addEventListener('mouseleave', () => {
        rowEl.classList.remove('is-active');
        hideHoverTooltip();
      });
    });
  }

  // =========================================================================
  // 8. PUESTA EN COMUN DE TODOS LOS GRAFICOS: BARRAS TIPO PODIO
  // =========================================================================
  function renderSynthesisSection(viewMode) {
    const stageEl = document.getElementById('synthesis-podium-bars');
    const inspector = document.getElementById('synthesis-inspector');
    if (!stageEl || !inspector) return;

    const subset = viewMode === '2024'
      ? data2024
      : viewMode === '2025'
        ? data2025
        : [...data2024, ...data2025];

    const viewLabel = viewMode === '2024'
      ? 'Temporada 2024 (45 partidos)'
      : viewMode === '2025'
        ? 'Temporada 2025 (44 partidos)'
        : '2024 y 2025 combinados (89 partidos)';

    const perTeam = TEAMS.map((team) => {
      const m = subset.filter((d) => d.Equipo === team.name);
      const n = m.length;
      const wknd = m.filter((d) => d.tipoDia === 'Fin de semana').length;
      const weekday = n - wknd;
      const night = m.filter((d) => d.horaDec !== null && d.horaDec >= 19).length;
      const avgAforo = Math.round(m.reduce((s, d) => s + d.aforoNum, 0) / n);
      const wins = m.filter((d) => d.Resultado === 'Victoria').length;
      const draws = m.filter((d) => d.Resultado === 'Empate').length;
      const losses = m.filter((d) => d.Resultado === 'Derrota').length;
      const pts = m.some((d) => d.puntosNum !== null)
        ? m.reduce((s, d) => s + (d.puntosNum !== null ? d.puntosNum : (d.Resultado === 'Victoria' ? 3 : d.Resultado === 'Empate' ? 1 : 0)), 0)
        : (wins * 3 + draws);
      const maxPts = n * 3;
      const prices = m.filter((d) => d.precioNum !== null).map((d) => d.precioNum);
      const avgPrice = prices.length ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : null;
      const ocups = m.filter((d) => d.ocupacionNum !== null).map((d) => d.ocupacionNum);
      const avgOcup = ocups.length ? +(ocups.reduce((a, b) => a + b, 0) / ocups.length).toFixed(1) : null;
      const clasicos = m.filter((d) => d.tipoPartido === 'Clásico' && d.ocupacionNum !== null);
      const avgClasicoOcup = clasicos.length
        ? +(clasicos.reduce((s, d) => s + d.ocupacionNum, 0) / clasicos.length).toFixed(1)
        : null;

      return {
        team,
        n,
        wknd,
        weekday,
        weekdayPct: Math.round((weekday / n) * 100),
        night,
        nightPct: Math.round((night / n) * 100),
        avgAforo,
        ptsPct: Math.round((pts / maxPts) * 100),
        losses,
        avgPrice,
        avgOcup,
        avgClasicoOcup
      };
    });

    const tot = subset.length;
    const minAforoAll = Math.min(...subset.map((d) => d.aforoNum));
    const maxAforoAll = Math.max(...subset.map((d) => d.aforoNum));
    const aforoGap = maxAforoAll - minAforoAll;

    const weekdayCount = subset.filter((d) => d.tipoDia === 'Día de semana').length;
    const weekdayPct = Math.round((weekdayCount / tot) * 100);
    const nightCount = subset.filter((d) => d.horaDec !== null && d.horaDec >= 19).length;
    const nightPct = Math.round((nightCount / tot) * 100);

    const allPrices = subset.filter((d) => d.precioNum !== null).map((d) => d.precioNum);
    const minPriceAll = allPrices.length ? Math.min(...allPrices) : null;
    const maxPriceAll = allPrices.length ? Math.max(...allPrices) : null;

    const totalPtsPct = Math.round(perTeam.reduce((s, t) => s + t.ptsPct, 0) / perTeam.length);

    const rankedFactors = [
      {
        id: 'aforo',
        tag: 'Techo físico',
        title: 'Aforo autorizado',
        metric: `${fmtNum(aforoGap)} cupos de brecha`,
        score: 96,
        clubs: perTeam.map((t) => ({ team: t.team, val: `${fmtNum(t.avgAforo)} prom.` })),
        note: `De ${fmtNum(minAforoAll)} a ${fmtNum(maxAforoAll)} pers. según recinto; define el máximo de público antes de abrir boletería.`
      },
      {
        id: 'rival',
        tag: 'Atractivo',
        title: 'Rival y clásicos',
        metric: '67,4% a 100% ocup.',
        score: 86,
        clubs: perTeam.map((t) => ({
          team: t.team,
          val: t.avgClasicoOcup !== null ? `${t.avgClasicoOcup.toFixed(1).replace('.', ',')}% en clásicos` : 'Clásicos en tarde'
        })),
        note: 'En 2024 los clásicos superaron el 90%–100% en los tres estadios, mientras rivales de menor arrastre bajaron a 57%–69%.'
      },
      {
        id: 'horario',
        tag: 'Agenda',
        title: 'Horario y día laboral',
        metric: `${weekdayPct}% sem. · ${nightPct}% noche`,
        score: 74,
        clubs: perTeam.map((t) => ({ team: t.team, val: `${t.weekday}/${t.n} sem · ${t.night} noche` })),
        note: 'Los duelos entre 12:30 y 16:00 hrs superaron el 93% de ocupación en 2024; a las 19:00 hrs cayeron a 73,9%.'
      },
      {
        id: 'precio',
        tag: 'Bolsillo',
        title: 'Precio mínimo (CLP)',
        metric: minPriceAll ? `$${fmtNum(minPriceAll)} – $${fmtNum(maxPriceAll)}` : 'Sin dato',
        score: viewMode === '2024' ? 54 : 62,
        clubs: perTeam.map((t) => ({ team: t.team, val: t.avgPrice ? `$${fmtNum(t.avgPrice)} prom.` : 'Sin dato' })),
        note: 'En 2024 Colo-Colo cobró desde $7.000, la U mantuvo $11.000 fijos y la UC llegó a $13.500; en 2025 subió hasta $18.000.'
      },
      {
        id: 'rendimiento',
        tag: 'En cancha',
        title: 'Rendimiento local',
        metric: `${totalPtsPct}% pts en casa`,
        score: 44,
        clubs: perTeam.map((t) => ({
          team: t.team,
          val: t.avgOcup !== null ? `${t.ptsPct}% pts · ${t.avgOcup.toFixed(1).replace('.', ',')}% ocup.` : `${t.ptsPct}% (${t.losses} derr.)`
        })),
        note: 'La U lideró la ocupación en 2024 (90,2%) pese a sumar menos puntos en casa que Colo-Colo (67% vs 76% de rendimiento).'
      }
    ].sort((a, b) => b.score - a.score);

    const updateSynInspector = (factor, rankNum) => {
      inspector.innerHTML = `
        <div><span class="inspector-label">Podio #${rankNum} · ${viewLabel}</span><span class="inspector-val" style="color:var(--yellow);">${factor.title}</span></div>
        ${factor.clubs.map((c) => `<div><span class="inspector-label" style="color:${c.team.textColor};">${c.team.short}</span><span class="inspector-val">${c.val}</span></div>`).join('')}
        <div><span class="inspector-label">Por qué ocupa el ${rankNum}° lugar</span><span class="inspector-val">${factor.note}</span></div>
      `;
    };

    stageEl.innerHTML = rankedFactors.map((f, idx) => {
      const rank = idx + 1;
      const barH = Math.round((f.score / 100) * 185);
      return `
        <div class="podium-bar-col podium-bar-col--${rank}" data-rank-idx="${idx}" tabindex="0" role="button" aria-label="${rank}° lugar: ${f.title}, peso ${f.score} de 100">
          <div class="podium-bar-well">
            <div class="podium-bar-value">${f.score} pts</div>
            <div class="podium-bar-pillar" style="height:${barH}px;">
              <span class="podium-bar-rank">${rank}°</span>
              <span class="podium-bar-tag">${f.tag}</span>
            </div>
          </div>
          <div class="podium-bar-caption">
            <div class="podium-bar-title">${f.title}</div>
            <div class="podium-bar-metric">${f.metric}</div>
          </div>
        </div>
      `;
    }).join('');

    const barCols = stageEl.querySelectorAll('.podium-bar-col');
    barCols.forEach((node) => {
      const idx = parseInt(node.getAttribute('data-rank-idx'), 10);
      const factor = rankedFactors[idx];
      const rank = idx + 1;
      const tipHtml = `
        <div class="hover-tooltip-title">${rank}° Lugar · ${factor.title}</div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Periodo:</span><span class="hover-tooltip-val">${viewLabel}</span></div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Peso comparativo:</span><span class="hover-tooltip-val" style="color:#ffd21f;">${factor.score} / 100</span></div>
        <div class="hover-tooltip-row"><span class="hover-tooltip-key">Indicador:</span><span class="hover-tooltip-val">${factor.metric}</span></div>
        ${factor.clubs.map((c) => `
          <div class="hover-tooltip-row"><span class="hover-tooltip-key" style="color:${c.team.textColor};">${c.team.short}:</span><span class="hover-tooltip-val">${c.val}</span></div>
        `).join('')}
        <div class="hover-tooltip-note">${factor.note}</div>
      `;

      const activate = (e) => {
        barCols.forEach((n) => n.classList.remove('is-active'));
        node.classList.add('is-active');
        if (e) showHoverTooltip(e, tipHtml);
        updateSynInspector(factor, rank);
      };

      node.addEventListener('mouseenter', activate);
      node.addEventListener('mousemove', activate);
      node.addEventListener('mouseleave', hideHoverTooltip);
      node.addEventListener('focus', () => activate(null));
      node.addEventListener('click', activate);
    });

    const firstCol = stageEl.querySelector('.podium-bar-col--1');
    if (firstCol) firstCol.classList.add('is-active');
    updateSynInspector(rankedFactors[0], 1);
  }

  document.querySelectorAll('[data-synthesis-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-synthesis-view]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderSynthesisSection(btn.getAttribute('data-synthesis-view'));
    });
  });

  // =========================================================================
  // 7. HINCHAS CELEBRANDO Y CONFETI AL PITAZO FINAL (90+8')
  // =========================================================================
  function buildCelebratingCrowd() {
    const layer = document.getElementById('crowd-layer');
    const colors = ['#83a426', '#ffd21f', '#D62828', '#1EAAF1', '#ffffff'];
    let html = '';

    const flagPositions = [110, 260, 440, 620, 810, 990, 1110];
    flagPositions.forEach((x, idx) => {
      const c = colors[idx % colors.length];
      html += `
        <g class="flag-wave" style="transform-origin: ${x}px 180px;">
          <line x1="${x}" y1="184" x2="${x}" y2="72" stroke="rgba(255,255,255,0.65)" stroke-width="2.5" />
          <path d="M ${x} 74 Q ${x + 28} 64 ${x + 56} 80 Q ${x + 28} 96 ${x} 102 Z" fill="${c}" fill-opacity="0.88" />
        </g>
      `;
    });

    for (let i = 0; i < 28; i++) {
      const x = 22 + i * 42 + (i % 2 === 0 ? 4 : -4);
      const jersey = colors[i % colors.length];
      const jumpClass = `fan-jump-${(i % 3) + 1}`;
      const scale = 0.88 + (i % 3) * 0.08;
      const baseY = 205 + (i % 2) * 14;

      html += `
        <g class="${jumpClass}" transform="translate(${x}, ${baseY}) scale(${scale})">
          <path d="M -14 -26 L -22 -52 M 14 -26 L 22 -52" stroke="${jersey}" stroke-width="5.5" stroke-linecap="round" />
          <path d="M -12 -32 L 18 -46" stroke="${colors[(i + 1) % colors.length]}" stroke-width="4" stroke-linecap="round" />
          <rect x="-13" y="-34" width="26" height="34" rx="8" fill="${jersey}" stroke="#000000" stroke-width="1.5" />
          <circle cx="0" cy="-46" r="10.5" fill="#ffffff" stroke="#000000" stroke-width="1.5" />
        </g>
      `;
    }
    layer.innerHTML = html;
  }

  const confettiCanvas = document.getElementById('confetti-canvas');
  const cCtx = confettiCanvas && confettiCanvas.getContext ? confettiCanvas.getContext('2d') : null;
  let confettiPieces = [];
  let confettiAnimId = null;

  function launchConfetti() {
    if (!cCtx || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    const rect = confettiCanvas.parentElement.getBoundingClientRect();
    confettiCanvas.width = rect.width;
    confettiCanvas.height = rect.height;

    const palette = ['#83a426', '#ffd21f', '#D62828', '#1EAAF1', '#ffffff'];
    for (let i = 0; i < 75; i++) {
      confettiPieces.push({
        x: Math.random() * confettiCanvas.width,
        y: -10 - Math.random() * 60,
        vx: (Math.random() - 0.5) * 3.5,
        vy: 2.2 + Math.random() * 3.8,
        size: 5 + Math.random() * 6,
        color: palette[i % palette.length],
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.2
      });
    }
    if (!confettiAnimId) animateConfetti();
  }

  function animateConfetti() {
    if (!cCtx) return;
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces = confettiPieces.filter((p) => p.y < confettiCanvas.height + 20);
    confettiPieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      cCtx.save();
      cCtx.translate(p.x, p.y);
      cCtx.rotate(p.rot);
      cCtx.fillStyle = p.color;
      cCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      cCtx.restore();
    });
    if (confettiPieces.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimId = null;
    }
  }

  const celebStage = document.getElementById('celebration-stage');
  let autoCelebrated = false;
  if ('IntersectionObserver' in window && celebStage) {
    const finaleObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !autoCelebrated) {
          autoCelebrated = true;
          launchConfetti();
        }
      });
    }, { threshold: 0.4 });
    finaleObserver.observe(celebStage);
  }

  document.getElementById('celebrate-btn').addEventListener('click', launchConfetti);

  // =========================================================================
  // 8. BARRA DE PROGRESO, CRONOMETRO (0' -> 90+8') Y RELOJ CON EL SCROLL
  // =========================================================================
  const clockMinuteEl = document.getElementById('clock-minute');
  const clockPhaseEl = document.getElementById('clock-phase');
  const mobileClockEl = document.getElementById('mobile-clock');
  const railFill = document.getElementById('rail-fill');
  const railThumb = document.getElementById('rail-thumb');
  const mobileFill = document.getElementById('mobile-progress-fill');

  function updateScrollState() {
    const scrollTop = Math.max(
      window.pageYOffset || 0,
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      (document.body && document.body.scrollTop) || 0
    );
    const fullHeight = Math.max(
      document.documentElement.scrollHeight || 0,
      (document.body && document.body.scrollHeight) || 0
    );
    const viewportH = window.innerHeight || document.documentElement.clientHeight || 800;
    const docH = fullHeight - viewportH;
    const progress = docH > 0 ? Math.max(0, Math.min(1, scrollTop / docH)) : 0;
    const totalMin = Math.round(progress * 98);

    let displayMin = `${totalMin}'`;
    let phase = '1T · JUEGO';
    let isStoppage = false;

    if (totalMin === 0) {
      phase = '1T · INICIO';
    } else if (totalMin >= 43 && totalMin <= 47) {
      phase = 'MEDIO TIEMPO';
    } else if (totalMin > 47 && totalMin <= 90) {
      phase = '2T · JUEGO';
    } else if (totalMin > 90) {
      displayMin = `90+${totalMin - 90}'`;
      phase = 'ADICIÓN';
      isStoppage = true;
    }

    clockMinuteEl.textContent = displayMin;
    mobileClockEl.textContent = `${phase} · ${displayMin}`;
    clockPhaseEl.textContent = phase;
    clockPhaseEl.classList.toggle('stoppage', isStoppage);

    railFill.style.transform = `scaleY(${progress})`;
    railThumb.style.transform = `translate(-50%, ${progress * 280 - 8}px)`;
    mobileFill.style.transform = `scaleX(${progress})`;

    updateAlarmFromScroll(progress);
  }

  document.querySelectorAll('.rail-tick').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ratio = parseFloat(btn.getAttribute('data-scroll'));
      const fullHeight = Math.max(
        document.documentElement.scrollHeight || 0,
        (document.body && document.body.scrollHeight) || 0
      );
      const docH = fullHeight - (window.innerHeight || document.documentElement.clientHeight || 800);
      window.scrollTo({ top: ratio * docH, behavior: 'smooth' });
    });
  });

  window.addEventListener('scroll', updateScrollState, { passive: true });
  document.addEventListener('scroll', updateScrollState, { passive: true });
  window.addEventListener('resize', updateScrollState, { passive: true });

  // =========================================================================
  // INICIALIZACION
  // =========================================================================
  function initApp() {
    renderAforoAsistencia('both');
    renderResultsComparison(data2024, 'results-2024-viz', '2024');
    renderResultsComparison(data2025, 'results-2025-viz', '2025');
    renderProgrammingChart(2024, data2024, 'svg-prog-2024', 'inspector-2024', 'Todos');
    renderProgrammingChart(2025, data2025, 'svg-prog-2025', 'inspector-2025', 'Todos');
    renderProgrammingSummaries();
    renderRivalAttendance('ocupacion', 'Todos');
    renderHoursComparison('ocupacion');
    renderPrice2024();
    renderPrice2025();
    spawnMoneyParticles();
    renderSynthesisSection('all');
    buildCelebratingCrowd();
    updateScrollState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
