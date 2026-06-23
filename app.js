
"use strict";

const QUESTIONS = [
  {
    "id": "B01",
    "topic": "basicos",
    "badge": "V,E",
    "prompt": "En un grafo <b>G=(V,E)</b>, ¿qué representan V y E?",
    "options": [
      "V son vértices y E son aristas",
      "V son valores y E ecuaciones",
      "V son vectores y E entradas",
      "V son variables y E exponentes"
    ],
    "answer": 0,
    "explanation": "V es el conjunto de vértices y E el conjunto de aristas."
  },
  {
    "id": "B02",
    "topic": "basicos",
    "badge": "simple",
    "prompt": "Una gráfica simple se caracteriza porque:",
    "options": [
      "No tiene lazos ni aristas paralelas",
      "Todos sus vértices tienen grado 1",
      "Tiene exactamente un ciclo",
      "Todas sus aristas son dirigidas"
    ],
    "answer": 0,
    "explanation": "Las gráficas simples no tienen lazos ni aristas múltiples."
  },
  {
    "id": "B03",
    "topic": "basicos",
    "badge": "multi",
    "prompt": "En un multigrafo puede ocurrir que:",
    "options": [
      "Haya varias aristas entre dos vértices",
      "No existan caminos",
      "Todos los grados sean cero",
      "Toda arista sea un lazo"
    ],
    "answer": 0,
    "explanation": "Los multigrafos permiten aristas paralelas."
  },
  {
    "id": "B04",
    "topic": "basicos",
    "badge": "dir",
    "prompt": "En un grafo dirigido, una arista de a hacia b indica que:",
    "options": [
      "El sentido permitido es de a hacia b",
      "También existe automáticamente de b a a",
      "La arista no tiene orientación",
      "a y b son iguales"
    ],
    "answer": 0,
    "explanation": "La orientación importa en grafos dirigidos."
  },
  {
    "id": "M01",
    "topic": "matrices",
    "badge": "Aij",
    "prompt": "Si A es la matriz de adyacencia, la entrada a<sub>ij</sub> cuenta:",
    "options": [
      "Aristas de v_i a v_j",
      "El costo mínimo global",
      "El número total de vértices",
      "La altura del árbol"
    ],
    "answer": 0,
    "explanation": "La entrada (i,j) indica cuántas aristas conectan esos vértices."
  },
  {
    "id": "M02",
    "topic": "matrices",
    "badge": "A²",
    "prompt": "El elemento (i,j) de A² cuenta:",
    "options": [
      "Caminos de longitud 2 de v_i a v_j",
      "Ciclos de Euler",
      "Vértices terminales",
      "Pesos negativos"
    ],
    "answer": 0,
    "explanation": "Las potencias de A cuentan caminos por longitud."
  },
  {
    "id": "M03",
    "topic": "matrices",
    "badge": "costo",
    "prompt": "En una matriz de costos, ∞ suele indicar:",
    "options": [
      "No hay arista directa",
      "El peso es cero",
      "Hay un lazo",
      "La ruta es óptima"
    ],
    "answer": 0,
    "explanation": "∞ o vacío indica ausencia de conexión directa."
  },
  {
    "id": "M04",
    "topic": "matrices",
    "badge": "sim",
    "prompt": "La matriz de adyacencia de un grafo no dirigido simple es:",
    "options": [
      "Simétrica",
      "Siempre diagonal",
      "Siempre nula",
      "No cuadrada"
    ],
    "answer": 0,
    "explanation": "Si hay arista i-j, también hay arista j-i."
  },
  {
    "id": "K01",
    "topic": "completos",
    "badge": "Kn",
    "prompt": "¿Cuántas aristas tiene K<sub>n</sub>?",
    "options": [
      "n(n−1)/2",
      "n²",
      "2n",
      "n−1"
    ],
    "answer": 0,
    "explanation": "En K_n se conectan todos los pares de vértices."
  },
  {
    "id": "K02",
    "topic": "completos",
    "badge": "K5",
    "prompt": "¿Cuántas aristas tiene K<sub>5</sub>?",
    "options": [
      "10",
      "5",
      "20",
      "8"
    ],
    "answer": 0,
    "explanation": "5·4/2=10."
  },
  {
    "id": "K03",
    "topic": "completos",
    "badge": "Euler K",
    "prompt": "K<sub>n</sub> tiene ciclo de Euler cuando:",
    "options": [
      "n es impar",
      "n es par",
      "n=2 únicamente",
      "Nunca"
    ],
    "answer": 0,
    "explanation": "En K_n cada grado es n−1; debe ser par, luego n impar."
  },
  {
    "id": "K04",
    "topic": "completos",
    "badge": "Ham K",
    "prompt": "Si n≥3, K<sub>n</sub>:",
    "options": [
      "Tiene ciclo hamiltoniano",
      "No tiene caminos",
      "Es siempre árbol",
      "No es conexo"
    ],
    "answer": 0,
    "explanation": "En un grafo completo con n≥3 se puede formar un ciclo que visite todos los vértices."
  },
  {
    "id": "P01",
    "topic": "bipartitos",
    "badge": "bip",
    "prompt": "Un grafo bipartito tiene sus vértices divididos en:",
    "options": [
      "Dos conjuntos ajenos y las aristas cruzan entre ellos",
      "Tres conjuntos iguales",
      "Un solo conjunto de hojas",
      "Ciclos impares solamente"
    ],
    "answer": 0,
    "explanation": "La bipartición separa los vértices en dos partes."
  },
  {
    "id": "P02",
    "topic": "bipartitos",
    "badge": "Km,n",
    "prompt": "¿Cuántas aristas tiene K<sub>m,n</sub>?",
    "options": [
      "mn",
      "m+n",
      "m(n−1)/2",
      "m²+n²"
    ],
    "answer": 0,
    "explanation": "Cada vértice de una parte se conecta con todos los de la otra."
  },
  {
    "id": "P03",
    "topic": "bipartitos",
    "badge": "K2,3",
    "diagram": "bipartite23",
    "prompt": "El grafo mostrado corresponde a:",
    "options": [
      "K_{2,3}",
      "K_5",
      "Un árbol binario completo",
      "Un ciclo de Euler"
    ],
    "answer": 0,
    "explanation": "Tiene dos vértices en una parte y tres en la otra, todos conectados entre partes."
  },
  {
    "id": "P04",
    "topic": "bipartitos",
    "badge": "Euler Km,n",
    "prompt": "K<sub>m,n</sub> tiene ciclo de Euler si:",
    "options": [
      "m y n son pares",
      "m y n son impares",
      "m=n siempre",
      "m=1 siempre"
    ],
    "answer": 0,
    "explanation": "Los grados son n y m; todos deben ser pares."
  },
  {
    "id": "D01",
    "topic": "dijkstra",
    "badge": "A→Z",
    "diagram": "shortest1",
    "prompt": "En el grafo, ¿cuál es el costo mínimo de A a Z?",
    "options": [
      "6",
      "7",
      "8",
      "11"
    ],
    "answer": 0,
    "explanation": "A-B-C-D-Z suma 2+1+2+1=6."
  },
  {
    "id": "D02",
    "topic": "dijkstra",
    "badge": "local",
    "diagram": "localFail",
    "prompt": "Si se elige siempre la arista local más barata desde A, ¿qué puede pasar?",
    "options": [
      "Puede fallar frente al mínimo global",
      "Siempre funciona",
      "Produce un árbol binario",
      "Garantiza ciclo de Euler"
    ],
    "answer": 0,
    "explanation": "El camino local puede sumar 102, mientras otro camino suma 8."
  },
  {
    "id": "D03",
    "topic": "dijkstra",
    "badge": "A→D",
    "diagram": "shortest2",
    "prompt": "En el grafo, ¿cuál es el costo mínimo de A a D?",
    "options": [
      "5",
      "7",
      "9",
      "10"
    ],
    "answer": 0,
    "explanation": "A-B-C-D cuesta 1+2+2=5."
  },
  {
    "id": "D04",
    "topic": "dijkstra",
    "badge": "peso",
    "prompt": "Dijkstra estándar se usa con seguridad cuando los pesos son:",
    "options": [
      "No negativos",
      "Todos negativos",
      "Complejos",
      "Solo impares"
    ],
    "answer": 0,
    "explanation": "La corrección estándar requiere pesos no negativos."
  },
  {
    "id": "E01",
    "topic": "euler",
    "badge": "Euler",
    "prompt": "Un ciclo de Euler recorre:",
    "options": [
      "Cada arista exactamente una vez",
      "Cada vértice exactamente una vez",
      "Solo las hojas",
      "Solo aristas de peso mínimo"
    ],
    "answer": 0,
    "explanation": "Euler se centra en aristas."
  },
  {
    "id": "E02",
    "topic": "euler",
    "badge": "criterio",
    "prompt": "Un grafo conexo tiene ciclo de Euler si:",
    "options": [
      "Todos los vértices tienen grado par",
      "Todos los grados son impares",
      "Tiene n−1 aristas",
      "Es necesariamente completo"
    ],
    "answer": 0,
    "explanation": "Criterio clásico de Euler para ciclo cerrado."
  },
  {
    "id": "E03",
    "topic": "euler",
    "badge": "camino E",
    "prompt": "Un grafo conexo tiene trayectoria euleriana abierta si:",
    "options": [
      "Tiene exactamente dos vértices de grado impar",
      "Todos los vértices son aislados",
      "Tiene un solo vértice",
      "No tiene aristas"
    ],
    "answer": 0,
    "explanation": "Dos impares permiten iniciar en uno y terminar en el otro."
  },
  {
    "id": "E04",
    "topic": "euler",
    "badge": "impares",
    "prompt": "En todo grafo, el número de vértices de grado impar es:",
    "options": [
      "Par",
      "Impar siempre",
      "Cero siempre",
      "Igual al número de aristas"
    ],
    "answer": 0,
    "explanation": "Es consecuencia del lema del apretón de manos."
  },
  {
    "id": "T01",
    "topic": "arboles",
    "badge": "árbol",
    "prompt": "Un árbol es un grafo:",
    "options": [
      "Conexo y acíclico",
      "Completo y dirigido",
      "Con todos los grados pares",
      "Con lazos"
    ],
    "answer": 0,
    "explanation": "Árbol = conectado + sin ciclos."
  },
  {
    "id": "T02",
    "topic": "arboles",
    "badge": "n−1",
    "prompt": "Todo árbol con n vértices tiene:",
    "options": [
      "n−1 aristas",
      "n aristas",
      "n(n−1)/2 aristas",
      "2n aristas"
    ],
    "answer": 0,
    "explanation": "Es una caracterización fundamental de árboles."
  },
  {
    "id": "T03",
    "topic": "arboles",
    "badge": "único",
    "prompt": "En un árbol, entre dos vértices existe:",
    "options": [
      "Un único camino simple",
      "Infinitos caminos simples",
      "Siempre un ciclo",
      "Una arista directa"
    ],
    "answer": 0,
    "explanation": "La unicidad de caminos caracteriza a los árboles."
  },
  {
    "id": "T04",
    "topic": "arboles",
    "badge": "hoja",
    "prompt": "Un vértice terminal u hoja en un árbol tiene grado:",
    "options": [
      "1",
      "2",
      "0 siempre",
      "n"
    ],
    "answer": 0,
    "explanation": "En árboles con más de un vértice, una hoja tiene grado 1."
  },
  {
    "id": "N01",
    "topic": "narios",
    "badge": "bin",
    "prompt": "En un árbol binario, cada padre tiene como máximo:",
    "options": [
      "2 hijos",
      "3 hijos",
      "4 hijos",
      "n hijos"
    ],
    "answer": 0,
    "explanation": "Binario significa máximo dos hijos."
  },
  {
    "id": "N02",
    "topic": "narios",
    "badge": "ter",
    "prompt": "En un árbol ternario, cada padre tiene como máximo:",
    "options": [
      "3 hijos",
      "2 hijos",
      "1 hijo",
      "10 hijos"
    ],
    "answer": 0,
    "explanation": "Ternario significa máximo tres hijos."
  },
  {
    "id": "N03",
    "topic": "narios",
    "badge": "raíz",
    "prompt": "En un árbol con raíz, la raíz es:",
    "options": [
      "El vértice inicial de referencia",
      "Siempre una hoja",
      "Un ciclo",
      "Una arista"
    ],
    "answer": 0,
    "explanation": "La raíz organiza niveles, padres e hijos."
  },
  {
    "id": "N04",
    "topic": "narios",
    "badge": "nivel",
    "prompt": "El nivel de un vértice mide:",
    "options": [
      "Su distancia desde la raíz",
      "Su número de aristas totales",
      "El peso máximo",
      "La cantidad de ciclos"
    ],
    "answer": 0,
    "explanation": "El nivel se cuenta por distancia a la raíz."
  },
  {
    "id": "G01",
    "topic": "decision",
    "badge": "dec",
    "prompt": "En un árbol de decisión, las aristas representan usualmente:",
    "options": [
      "Alternativas o eventos posibles",
      "Solo pesos negativos",
      "Lazos",
      "Aristas paralelas obligatorias"
    ],
    "answer": 0,
    "explanation": "Cada rama representa una decisión o evento."
  },
  {
    "id": "G02",
    "topic": "decision",
    "badge": "prob",
    "prompt": "Si las aristas que salen de un nodo son probabilidades, deben sumar:",
    "options": [
      "1",
      "0",
      "2",
      "n"
    ],
    "answer": 0,
    "explanation": "Las probabilidades de alternativas excluyentes y completas suman 1."
  },
  {
    "id": "G03",
    "topic": "decision",
    "badge": "juego",
    "prompt": "En un árbol de juegos, cada nivel representa:",
    "options": [
      "Un turno o etapa del juego",
      "Un grado impar",
      "Un árbol de expansión",
      "Una matriz diagonal"
    ],
    "answer": 0,
    "explanation": "Los niveles organizan los turnos."
  },
  {
    "id": "G04",
    "topic": "decision",
    "badge": "hojas",
    "prompt": "En un árbol de juegos, las hojas pueden representar:",
    "options": [
      "Victoria, derrota o empate",
      "Solamente grados pares",
      "Solo vértices aislados",
      "Matrices de incidencia"
    ],
    "answer": 0,
    "explanation": "Las hojas son estados finales."
  },
  {
    "id": "S01",
    "topic": "mst",
    "badge": "MST1",
    "diagram": "mst1",
    "prompt": "En el grafo ponderado, ¿cuál es el peso del árbol de expansión mínima?",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "answer": 0,
    "explanation": "Se toman AC=1, CB=2 y BD=4. Total 7."
  },
  {
    "id": "S02",
    "topic": "mst",
    "badge": "MST2",
    "diagram": "mst2",
    "prompt": "En el grafo cuadrado con lados de peso 2 y diagonales de peso 3, un MST pesa:",
    "options": [
      "6",
      "7",
      "8",
      "10"
    ],
    "answer": 0,
    "explanation": "Se toman tres lados de peso 2. Total 6."
  },
  {
    "id": "S03",
    "topic": "mst",
    "badge": "MST3",
    "diagram": "mst3",
    "prompt": "En el grafo ponderado, ¿cuál arista debe escogerse primero con Kruskal?",
    "options": [
      "E-F de peso 1",
      "B-C de peso 7",
      "A-B de peso 4",
      "C-E de peso 6"
    ],
    "answer": 0,
    "explanation": "Kruskal inicia con la arista de menor peso disponible."
  },
  {
    "id": "S04",
    "topic": "mst",
    "badge": "ciclo",
    "prompt": "Al construir un árbol de expansión mínima, se debe evitar:",
    "options": [
      "Formar ciclos",
      "Conectar vértices",
      "Usar pesos",
      "Tener n−1 aristas"
    ],
    "answer": 0,
    "explanation": "Un árbol no puede tener ciclos."
  },
  {
    "id": "S05",
    "topic": "mst",
    "badge": "n−1",
    "prompt": "Un árbol de expansión de un grafo con n vértices tiene:",
    "options": [
      "n−1 aristas",
      "n aristas",
      "n² aristas",
      "0 aristas"
    ],
    "answer": 0,
    "explanation": "Todo árbol con n vértices tiene n−1 aristas."
  },
  {
    "id": "S06",
    "topic": "mst",
    "badge": "Prim",
    "prompt": "La idea de Prim consiste en:",
    "options": [
      "Hacer crecer un árbol desde un vértice agregando aristas baratas que conecten nuevos vértices",
      "Ordenar todas las aristas y tomar ciclos",
      "Elegir siempre aristas negativas",
      "Buscar un ciclo hamiltoniano"
    ],
    "answer": 0,
    "explanation": "Prim crece desde un árbol parcial conectado."
  },
  {
    "id": "S07",
    "topic": "mst",
    "badge": "Kruskal",
    "prompt": "La idea de Kruskal consiste en:",
    "options": [
      "Ordenar aristas por peso y agregarlas si no forman ciclo",
      "Partir de un vértice fijo únicamente",
      "Ignorar pesos",
      "Elegir la ruta más larga"
    ],
    "answer": 0,
    "explanation": "Kruskal selecciona aristas en orden creciente evitando ciclos."
  },
  {
    "id": "R01",
    "topic": "mixtas",
    "badge": "Euler/Ham",
    "prompt": "Euler se enfoca en aristas, mientras Hamilton se enfoca en:",
    "options": [
      "Vértices",
      "Pesos negativos",
      "Matrices nulas",
      "Lazos"
    ],
    "answer": 0,
    "explanation": "Hamilton visita vértices exactamente una vez."
  },
  {
    "id": "R02",
    "topic": "mixtas",
    "badge": "K4",
    "diagram": "complete4",
    "prompt": "Sobre K<sub>4</sub>, es correcto decir:",
    "options": [
      "Tiene 6 aristas y no tiene ciclo de Euler",
      "Tiene 4 aristas y es árbol",
      "Es bipartita",
      "Tiene todos los grados pares"
    ],
    "answer": 0,
    "explanation": "K4 tiene grado 3 en cada vértice, por eso no tiene ciclo de Euler."
  },
  {
    "id": "R03",
    "topic": "mixtas",
    "badge": "árbol/bip",
    "prompt": "Todo árbol es:",
    "options": [
      "Bipartito",
      "Completo si n≥4",
      "Con ciclo de Euler",
      "Dirigido necesariamente"
    ],
    "answer": 0,
    "explanation": "Todo árbol puede colorearse con dos colores."
  },
  {
    "id": "R04",
    "topic": "mixtas",
    "badge": "conexo",
    "prompt": "Si un grafo no es conexo, entonces no puede tener:",
    "options": [
      "Árbol de expansión",
      "Vértices",
      "Aristas",
      "Matriz de adyacencia"
    ],
    "answer": 0,
    "explanation": "Un árbol de expansión debe conectar todos los vértices."
  },
  {
    "id": "X01",
    "topic": "basicos",
    "badge": "grado",
    "prompt": "El grado de un vértice cuenta:",
    "options": [
      "Las aristas incidentes en él",
      "Los vértices no conectados",
      "La altura del árbol",
      "El número de componentes"
    ],
    "answer": 0,
    "explanation": "El grado cuenta incidencias."
  },
  {
    "id": "X02",
    "topic": "matrices",
    "badge": "A3",
    "prompt": "A³ permite contar:",
    "options": [
      "Caminos de longitud 3",
      "Aristas mínimas",
      "Hojas",
      "Probabilidades"
    ],
    "answer": 0,
    "explanation": "A^r cuenta caminos de longitud r."
  },
  {
    "id": "X03",
    "topic": "completos",
    "badge": "K6",
    "prompt": "¿Cuántas aristas tiene K₆?",
    "options": [
      "15",
      "12",
      "6",
      "30"
    ],
    "answer": 0,
    "explanation": "6·5/2=15."
  },
  {
    "id": "X04",
    "topic": "bipartitos",
    "badge": "K3,4",
    "prompt": "¿Cuántas aristas tiene K₃,₄?",
    "options": [
      "12",
      "7",
      "9",
      "16"
    ],
    "answer": 0,
    "explanation": "3·4=12."
  },
  {
    "id": "X05",
    "topic": "dijkstra",
    "badge": "global",
    "prompt": "La ruta más corta se decide comparando:",
    "options": [
      "Costos acumulados",
      "Solo el primer peso",
      "Número de colores",
      "Altura del árbol"
    ],
    "answer": 0,
    "explanation": "Importa el costo total acumulado."
  },
  {
    "id": "X06",
    "topic": "euler",
    "badge": "paridad",
    "prompt": "Para revisar Euler, conviene mirar:",
    "options": [
      "La paridad de los grados",
      "El color de los nodos",
      "El orden alfabético",
      "La forma del tablero"
    ],
    "answer": 0,
    "explanation": "Euler depende de grados pares o impares."
  },
  {
    "id": "X07",
    "topic": "arboles",
    "badge": "ciclo",
    "prompt": "Si a un árbol se le agrega una arista entre dos vértices existentes:",
    "options": [
      "Se crea un ciclo",
      "Deja de ser conexo",
      "Pierde vértices",
      "Tiene menos aristas"
    ],
    "answer": 0,
    "explanation": "Ya había un camino único, la nueva arista cierra ciclo."
  },
  {
    "id": "X08",
    "topic": "narios",
    "badge": "hojas",
    "prompt": "En árboles con raíz, un vértice sin hijos es:",
    "options": [
      "Hoja",
      "Padre de la raíz",
      "Ciclo",
      "Arista múltiple"
    ],
    "answer": 0,
    "explanation": "Una hoja no tiene descendientes directos."
  },
  {
    "id": "X09",
    "topic": "decision",
    "badge": "raíz juego",
    "prompt": "En un árbol de juegos, la raíz representa:",
    "options": [
      "La posición inicial",
      "El empate final",
      "Una matriz nula",
      "Una arista paralela"
    ],
    "answer": 0,
    "explanation": "La raíz es el estado inicial."
  },
  {
    "id": "X10",
    "topic": "mst",
    "badge": "min",
    "prompt": "Un MST minimiza:",
    "options": [
      "La suma de pesos de sus aristas",
      "El número de vértices",
      "La cantidad de colores",
      "La diagonal de la matriz"
    ],
    "answer": 0,
    "explanation": "El objetivo es costo total mínimo."
  },
  {
    "id": "X11",
    "topic": "basicos",
    "badge": "grado",
    "prompt": "El grado de un vértice cuenta:",
    "options": [
      "Las aristas incidentes en él",
      "Los vértices no conectados",
      "La altura del árbol",
      "El número de componentes"
    ],
    "answer": 0,
    "explanation": "El grado cuenta incidencias."
  },
  {
    "id": "X12",
    "topic": "matrices",
    "badge": "A3",
    "prompt": "A³ permite contar:",
    "options": [
      "Caminos de longitud 3",
      "Aristas mínimas",
      "Hojas",
      "Probabilidades"
    ],
    "answer": 0,
    "explanation": "A^r cuenta caminos de longitud r."
  },
  {
    "id": "X13",
    "topic": "completos",
    "badge": "K6",
    "prompt": "¿Cuántas aristas tiene K₆?",
    "options": [
      "15",
      "12",
      "6",
      "30"
    ],
    "answer": 0,
    "explanation": "6·5/2=15."
  },
  {
    "id": "X14",
    "topic": "bipartitos",
    "badge": "K3,4",
    "prompt": "¿Cuántas aristas tiene K₃,₄?",
    "options": [
      "12",
      "7",
      "9",
      "16"
    ],
    "answer": 0,
    "explanation": "3·4=12."
  },
  {
    "id": "X15",
    "topic": "dijkstra",
    "badge": "global",
    "prompt": "La ruta más corta se decide comparando:",
    "options": [
      "Costos acumulados",
      "Solo el primer peso",
      "Número de colores",
      "Altura del árbol"
    ],
    "answer": 0,
    "explanation": "Importa el costo total acumulado."
  },
  {
    "id": "X16",
    "topic": "euler",
    "badge": "paridad",
    "prompt": "Para revisar Euler, conviene mirar:",
    "options": [
      "La paridad de los grados",
      "El color de los nodos",
      "El orden alfabético",
      "La forma del tablero"
    ],
    "answer": 0,
    "explanation": "Euler depende de grados pares o impares."
  },
  {
    "id": "X17",
    "topic": "arboles",
    "badge": "ciclo",
    "prompt": "Si a un árbol se le agrega una arista entre dos vértices existentes:",
    "options": [
      "Se crea un ciclo",
      "Deja de ser conexo",
      "Pierde vértices",
      "Tiene menos aristas"
    ],
    "answer": 0,
    "explanation": "Ya había un camino único, la nueva arista cierra ciclo."
  },
  {
    "id": "X18",
    "topic": "narios",
    "badge": "hojas",
    "prompt": "En árboles con raíz, un vértice sin hijos es:",
    "options": [
      "Hoja",
      "Padre de la raíz",
      "Ciclo",
      "Arista múltiple"
    ],
    "answer": 0,
    "explanation": "Una hoja no tiene descendientes directos."
  },
  {
    "id": "X19",
    "topic": "decision",
    "badge": "raíz juego",
    "prompt": "En un árbol de juegos, la raíz representa:",
    "options": [
      "La posición inicial",
      "El empate final",
      "Una matriz nula",
      "Una arista paralela"
    ],
    "answer": 0,
    "explanation": "La raíz es el estado inicial."
  },
  {
    "id": "X20",
    "topic": "mst",
    "badge": "min",
    "prompt": "Un MST minimiza:",
    "options": [
      "La suma de pesos de sus aristas",
      "El número de vértices",
      "La cantidad de colores",
      "La diagonal de la matriz"
    ],
    "answer": 0,
    "explanation": "El objetivo es costo total mínimo."
  },
  {
    "id": "X21",
    "topic": "basicos",
    "badge": "grado",
    "prompt": "El grado de un vértice cuenta:",
    "options": [
      "Las aristas incidentes en él",
      "Los vértices no conectados",
      "La altura del árbol",
      "El número de componentes"
    ],
    "answer": 0,
    "explanation": "El grado cuenta incidencias."
  },
  {
    "id": "X22",
    "topic": "matrices",
    "badge": "A3",
    "prompt": "A³ permite contar:",
    "options": [
      "Caminos de longitud 3",
      "Aristas mínimas",
      "Hojas",
      "Probabilidades"
    ],
    "answer": 0,
    "explanation": "A^r cuenta caminos de longitud r."
  },
  {
    "id": "X23",
    "topic": "completos",
    "badge": "K6",
    "prompt": "¿Cuántas aristas tiene K₆?",
    "options": [
      "15",
      "12",
      "6",
      "30"
    ],
    "answer": 0,
    "explanation": "6·5/2=15."
  },
  {
    "id": "X24",
    "topic": "bipartitos",
    "badge": "K3,4",
    "prompt": "¿Cuántas aristas tiene K₃,₄?",
    "options": [
      "12",
      "7",
      "9",
      "16"
    ],
    "answer": 0,
    "explanation": "3·4=12."
  },
  {
    "id": "X25",
    "topic": "dijkstra",
    "badge": "global",
    "prompt": "La ruta más corta se decide comparando:",
    "options": [
      "Costos acumulados",
      "Solo el primer peso",
      "Número de colores",
      "Altura del árbol"
    ],
    "answer": 0,
    "explanation": "Importa el costo total acumulado."
  },
  {
    "id": "X26",
    "topic": "euler",
    "badge": "paridad",
    "prompt": "Para revisar Euler, conviene mirar:",
    "options": [
      "La paridad de los grados",
      "El color de los nodos",
      "El orden alfabético",
      "La forma del tablero"
    ],
    "answer": 0,
    "explanation": "Euler depende de grados pares o impares."
  },
  {
    "id": "X27",
    "topic": "arboles",
    "badge": "ciclo",
    "prompt": "Si a un árbol se le agrega una arista entre dos vértices existentes:",
    "options": [
      "Se crea un ciclo",
      "Deja de ser conexo",
      "Pierde vértices",
      "Tiene menos aristas"
    ],
    "answer": 0,
    "explanation": "Ya había un camino único, la nueva arista cierra ciclo."
  },
  {
    "id": "X28",
    "topic": "narios",
    "badge": "hojas",
    "prompt": "En árboles con raíz, un vértice sin hijos es:",
    "options": [
      "Hoja",
      "Padre de la raíz",
      "Ciclo",
      "Arista múltiple"
    ],
    "answer": 0,
    "explanation": "Una hoja no tiene descendientes directos."
  },
  {
    "id": "X29",
    "topic": "decision",
    "badge": "raíz juego",
    "prompt": "En un árbol de juegos, la raíz representa:",
    "options": [
      "La posición inicial",
      "El empate final",
      "Una matriz nula",
      "Una arista paralela"
    ],
    "answer": 0,
    "explanation": "La raíz es el estado inicial."
  },
  {
    "id": "X30",
    "topic": "mst",
    "badge": "min",
    "prompt": "Un MST minimiza:",
    "options": [
      "La suma de pesos de sus aristas",
      "El número de vértices",
      "La cantidad de colores",
      "La diagonal de la matriz"
    ],
    "answer": 0,
    "explanation": "El objetivo es costo total mínimo."
  },
  {
    "id": "X31",
    "topic": "basicos",
    "badge": "grado",
    "prompt": "El grado de un vértice cuenta:",
    "options": [
      "Las aristas incidentes en él",
      "Los vértices no conectados",
      "La altura del árbol",
      "El número de componentes"
    ],
    "answer": 0,
    "explanation": "El grado cuenta incidencias."
  },
  {
    "id": "X32",
    "topic": "matrices",
    "badge": "A3",
    "prompt": "A³ permite contar:",
    "options": [
      "Caminos de longitud 3",
      "Aristas mínimas",
      "Hojas",
      "Probabilidades"
    ],
    "answer": 0,
    "explanation": "A^r cuenta caminos de longitud r."
  },
  {
    "id": "X33",
    "topic": "completos",
    "badge": "K6",
    "prompt": "¿Cuántas aristas tiene K₆?",
    "options": [
      "15",
      "12",
      "6",
      "30"
    ],
    "answer": 0,
    "explanation": "6·5/2=15."
  },
  {
    "id": "C01",
    "topic": "conexidad",
    "badge": "conexo",
    "prompt": "Un grafo es conexo cuando:",
    "options": [
      "Existe un camino entre cada par de vértices",
      "Todos los grados son pares",
      "Tiene exactamente n aristas",
      "No tiene matriz de adyacencia"
    ],
    "answer": 0,
    "explanation": "Conexidad significa que cualquier par de vértices puede comunicarse mediante un camino."
  },
  {
    "id": "C02",
    "topic": "conexidad",
    "badge": "comp",
    "prompt": "Una componente conexa es:",
    "options": [
      "Una subgráfica conexa maximal",
      "Un vértice de grado cero únicamente",
      "Un ciclo hamiltoniano",
      "Una arista con peso mínimo"
    ],
    "answer": 0,
    "explanation": "Las componentes son las partes máximas conectadas del grafo."
  },
  {
    "id": "C03",
    "topic": "conexidad",
    "badge": "aislado",
    "prompt": "Un vértice aislado tiene grado:",
    "options": [
      "0",
      "1",
      "2",
      "n−1"
    ],
    "answer": 0,
    "explanation": "No incide en ninguna arista."
  },
  {
    "id": "C04",
    "topic": "conexidad",
    "badge": "puente",
    "prompt": "Una arista puente es una arista cuya eliminación:",
    "options": [
      "Aumenta el número de componentes conexas",
      "Siempre crea un ciclo",
      "Hace completo al grafo",
      "No cambia nada"
    ],
    "answer": 0,
    "explanation": "Un puente es crítico para la conectividad."
  },
  {
    "id": "H01",
    "topic": "hamilton",
    "badge": "Ham",
    "prompt": "Un ciclo hamiltoniano visita:",
    "options": [
      "Cada vértice exactamente una vez y regresa al inicio",
      "Cada arista exactamente una vez",
      "Solo vértices de grado impar",
      "Solo hojas"
    ],
    "answer": 0,
    "explanation": "Hamilton se enfoca en vértices, no en aristas."
  },
  {
    "id": "H02",
    "topic": "hamilton",
    "badge": "tray H",
    "prompt": "Una trayectoria hamiltoniana:",
    "options": [
      "Visita todos los vértices exactamente una vez",
      "Recorre todas las aristas dos veces",
      "Existe solo en árboles binarios",
      "Debe cerrar en el vértice inicial"
    ],
    "answer": 0,
    "explanation": "La trayectoria hamiltoniana no necesariamente regresa al inicio."
  },
  {
    "id": "H03",
    "topic": "hamilton",
    "badge": "Km,n H",
    "prompt": "K<sub>m,n</sub> tiene ciclo hamiltoniano cuando:",
    "options": [
      "m=n y m,n≥2",
      "m y n son pares siempre",
      "m=1 siempre",
      "Nunca"
    ],
    "answer": 0,
    "explanation": "En un ciclo bipartito se alternan las dos partes, por lo que deben tener igual tamaño."
  },
  {
    "id": "H04",
    "topic": "hamilton",
    "badge": "K_n H",
    "prompt": "Para n≥3, K<sub>n</sub> tiene:",
    "options": [
      "Ciclo hamiltoniano",
      "Solo trayectoria euleriana abierta",
      "Ninguna arista",
      "Exactamente n−1 aristas"
    ],
    "answer": 0,
    "explanation": "En un completo se puede ordenar cualquier ciclo que visite todos los vértices."
  },
  {
    "id": "W01",
    "topic": "caminos",
    "badge": "camino",
    "prompt": "Un camino en un grafo es:",
    "options": [
      "Una sucesión de vértices conectados por aristas",
      "Una matriz diagonal",
      "Un árbol con raíz únicamente",
      "Una arista aislada sin vértices"
    ],
    "answer": 0,
    "explanation": "Los caminos modelan rutas entre vértices."
  },
  {
    "id": "W02",
    "topic": "caminos",
    "badge": "ciclo",
    "prompt": "Un ciclo es un camino que:",
    "options": [
      "Inicia y termina en el mismo vértice",
      "No tiene aristas",
      "Tiene todos los vértices aislados",
      "Siempre es bipartito completo"
    ],
    "answer": 0,
    "explanation": "Un ciclo cerrado vuelve al vértice inicial."
  },
  {
    "id": "W03",
    "topic": "caminos",
    "badge": "simple",
    "prompt": "Una trayectoria simple se caracteriza por:",
    "options": [
      "No repetir vértices",
      "Tener solo pesos pares",
      "Ser siempre completa",
      "Tener lazos obligatorios"
    ],
    "answer": 0,
    "explanation": "En una trayectoria simple no se repiten vértices."
  },
  {
    "id": "W04",
    "topic": "caminos",
    "badge": "long",
    "prompt": "La longitud de un camino no ponderado se mide por:",
    "options": [
      "Número de aristas recorridas",
      "Número de colores",
      "Número de componentes",
      "Valor de la diagonal"
    ],
    "answer": 0,
    "explanation": "En grafos no ponderados, la longitud suele ser el número de aristas."
  },
  {
    "id": "R11",
    "topic": "representacion",
    "badge": "inc",
    "prompt": "La matriz de incidencia relaciona:",
    "options": [
      "Vértices con aristas",
      "Pesos con probabilidades",
      "Árboles con raíces únicamente",
      "Colores con ciclos"
    ],
    "answer": 0,
    "explanation": "Sus filas y columnas representan vértices y aristas según la convención."
  },
  {
    "id": "R12",
    "topic": "representacion",
    "badge": "ady",
    "prompt": "La matriz de adyacencia representa:",
    "options": [
      "Qué vértices están conectados entre sí",
      "La hora militar del sistema",
      "La altura de un árbol solamente",
      "La nota final"
    ],
    "answer": 0,
    "explanation": "Registra las conexiones entre pares de vértices."
  },
  {
    "id": "R13",
    "topic": "representacion",
    "badge": "ponderado",
    "prompt": "En una representación ponderada, cada arista tiene:",
    "options": [
      "Un costo, distancia, tiempo o peso",
      "Un color obligatorio",
      "Un padre e hijo",
      "Una contraseña"
    ],
    "answer": 0,
    "explanation": "Los pesos modelan costos, tiempos, distancias o riesgos."
  },
  {
    "id": "R14",
    "topic": "representacion",
    "badge": "dirigido",
    "prompt": "En la matriz de un grafo dirigido, puede ocurrir que:",
    "options": [
      "a_ij sea distinto de a_ji",
      "Siempre sea simétrica",
      "Solo tenga ceros",
      "No sea cuadrada"
    ],
    "answer": 0,
    "explanation": "La orientación rompe la simetría en general."
  }
];
const TOPICS = {
  "basicos": {
    "label": "Grafos básicos",
    "icon": "●—●",
    "color": "#25d0ff"
  },
  "conexidad": {
    "label": "Conexidad",
    "icon": "⛓",
    "color": "#34d399"
  },
  "caminos": {
    "label": "Caminos y ciclos",
    "icon": "↝",
    "color": "#38bdf8"
  },
  "matrices": {
    "label": "Matrices",
    "icon": "A²",
    "color": "#a78bfa"
  },
  "representacion": {
    "label": "Representación de grafos",
    "icon": "A/M",
    "color": "#818cf8"
  },
  "completos": {
    "label": "Grafos completos",
    "icon": "Kₙ",
    "color": "#f97316"
  },
  "bipartitos": {
    "label": "Bipartitos",
    "icon": "Kₘ,ₙ",
    "color": "#facc15"
  },
  "dijkstra": {
    "label": "Camino más corto",
    "icon": "D",
    "color": "#22c55e"
  },
  "euler": {
    "label": "Euler",
    "icon": "E",
    "color": "#fb7185"
  },
  "hamilton": {
    "label": "Hamilton",
    "icon": "H",
    "color": "#f472b6"
  },
  "arboles": {
    "label": "Árboles",
    "icon": "Y",
    "color": "#84cc16"
  },
  "narios": {
    "label": "Binarios y ternarios",
    "icon": "2/3",
    "color": "#14b8a6"
  },
  "decision": {
    "label": "Decisión y juegos",
    "icon": "♟",
    "color": "#60a5fa"
  },
  "mst": {
    "label": "Árbol expansión mínima",
    "icon": "MST",
    "color": "#10b981"
  },
  "mixtas": {
    "label": "Retos mixtos",
    "icon": "★",
    "color": "#c084fc"
  }
};


const BETTER_OPTIONS = {
  B01: [
    "V es el conjunto de vértices y E el conjunto de aristas",
    "V es el conjunto de vértices y E el conjunto de arcos dirigidos únicamente",
    "V es el conjunto de vecinos y E el conjunto de entradas de la matriz",
    "V es el conjunto de valores y E el conjunto de ecuaciones del grafo"
  ],
  B02: [
    "No tiene lazos ni aristas paralelas",
    "No tiene lazos, pero puede tener aristas paralelas",
    "Tiene exactamente una arista entre cada par de vértices y además lazos",
    "Es dirigido y con pesos en todas sus aristas"
  ],
  M01: [
    "El número de aristas de v_i a v_j",
    "El número de caminos de longitud 2 de v_i a v_j",
    "El grado total del vértice v_i",
    "El costo mínimo entre v_i y v_j"
  ],
  M02: [
    "El número de caminos de longitud 2 de v_i a v_j",
    "El número de caminos de longitud 1 de v_i a v_j",
    "El número de caminos de longitud 3 de v_i a v_j",
    "El grado del vértice v_j"
  ],
  M03: [
    "Que no existe arista directa entre esos vértices",
    "Que existe una arista de costo cero",
    "Que existe un lazo en el vértice",
    "Que la ruta ya es óptima"
  ],
  M04: [
    "Simétrica",
    "Antisimétrica",
    "Triangular superior siempre",
    "Rectangular de tamaño m×n"
  ],
  K03: [
    "n es impar",
    "n es par",
    "n es primo",
    "n es potencia de 2"
  ],
  P04: [
    "m y n son pares",
    "m y n son impares",
    "m=n y ambos impares",
    "m+n es impar"
  ],
  D04: [
    "No negativos",
    "Negativos o cero indistintamente",
    "Todos iguales a -1",
    "Complejos o imaginarios"
  ],
  E01: [
    "Cada arista exactamente una vez",
    "Cada vértice exactamente una vez",
    "Cada vértice al menos dos veces",
    "Solo las aristas de peso mínimo"
  ],
  E02: [
    "Todos los vértices tienen grado par",
    "Todos los vértices tienen grado impar",
    "Exactamente dos vértices tienen grado impar",
    "Tiene el mismo número de vértices y aristas"
  ],
  E03: [
    "Tiene exactamente dos vértices de grado impar",
    "Todos los vértices tienen grado par",
    "Tiene exactamente un vértice de grado impar",
    "Todos los vértices tienen grado 1"
  ],
  X01: [
    "Las aristas incidentes en él",
    "Los vértices adyacentes en segundo nivel",
    "Los caminos mínimos que pasan por él",
    "Los componentes conexos del grafo"
  ],
  X11: [
    "Las aristas incidentes en él",
    "Los vértices adyacentes en segundo nivel",
    "Los caminos mínimos que pasan por él",
    "Los componentes conexos del grafo"
  ],
  X02: [
    "Caminos de longitud 3",
    "Caminos de longitud 2",
    "Aristas incidentes en un vértice",
    "Componentes conexas del grafo"
  ],
  X03: [
    "15",
    "12",
    "10",
    "20"
  ],
  X04: [
    "12",
    "10",
    "7",
    "14"
  ],
  X05: [
    "Costos acumulados",
    "Solo el primer peso de salida",
    "Únicamente el número de aristas",
    "Solo el último peso del camino"
  ],
  X06: [
    "La paridad de los grados",
    "La suma de las entradas de la diagonal",
    "La cantidad de hojas del árbol",
    "La altura de la raíz"
  ],
  R01: [
    "Vértices",
    "Pesos negativos",
    "Matrices nulas",
    "Árboles de expansión"
  ],
  R04: [
    "Árbol de expansión",
    "Matriz de adyacencia",
    "Subgrafos inducidos",
    "Vértices aislados"
  ]
};
QUESTIONS.forEach(q => { if(BETTER_OPTIONS[q.id]) q.options = BETTER_OPTIONS[q.id].slice(); });


const ADVANCED_QUESTIONS_BY_CATEGORY = {
  fundamentos: [
    {id:"AF01", topic:"basicos", badge:"apretón", prompt:"Sea \\(G=(V,E)\\) un grafo simple no dirigido. La suma de los grados de todos los vértices satisface:", options:["\\(\\sum_{v\\in V} \\deg(v)=2|E|\\)","\\(\\sum_{v\\in V} \\deg(v)=|E|\\)","\\(\\sum_{v\\in V} \\deg(v)=|V|+|E|\\)","\\(\\sum_{v\\in V} \\deg(v)=2|V|\\)"], answer:0, explanation:"Por el lema del apretón de manos, cada arista aporta 2 a la suma de grados."},
    {id:"AF02", topic:"basicos", badge:"máximo", prompt:"Si \\(G\\) es un grafo simple con \\(n\\) vértices, el número máximo posible de aristas es:", options:["\\(\\frac{n(n-1)}{2}\\)","\\(n(n-1)\\)","\\(2n\\)","\\(n+1\\)"], answer:0, explanation:"El máximo se alcanza en el grafo completo \\(K_n\\), donde cada par de vértices determina una arista."},
    {id:"AF03", topic:"basicos", badge:"complemento", prompt:"Si \\(G\\) es simple y \\(\\overline{G}\\) es su complemento, entonces para cada vértice \\(v\\):", options:["\\(\\deg_G(v)+\\deg_{\\overline{G}}(v)=n-1\\)","\\(\\deg_G(v)\\deg_{\\overline{G}}(v)=n-1\\)","\\(\\deg_G(v)-\\deg_{\\overline{G}}(v)=n-1\\)","\\(\\deg_G(v)+\\deg_{\\overline{G}}(v)=n\\)"], answer:0, explanation:"En un grafo simple, cada vértice puede conectarse con los otros \\(n-1\\) vértices."},
    {id:"AF04", topic:"basicos", badge:"dirigido", prompt:"Si \\(D=(V,A)\\) es un digrafo con conjunto de arcos \\(A\\), entonces la suma de los grados de salida cumple:", options:["\\(\\sum_{v\\in V} \\deg^+(v)=|A|\\)","\\(\\sum_{v\\in V} \\deg^+(v)=2|A|\\)","\\(\\sum_{v\\in V} \\deg^+(v)=|V|\\)","\\(\\sum_{v\\in V} \\deg^+(v)=|A|-1\\)"], answer:0, explanation:"Cada arco sale de exactamente un vértice, por eso la suma de grados de salida es \\(|A|\\)."},
    {id:"AF05", topic:"basicos", badge:"matriz dir", prompt:"En la matriz de adyacencia \\(A=(a_{ij})\\) de un grafo dirigido, puede ocurrir que:", options:["\\(a_{ij}\\neq a_{ji}\\)","\\(A\\) nunca sea cuadrada", "todas las entradas diagonales deban ser 1", "\\(A\\) sea siempre simétrica"], answer:0, explanation:"La orientación rompe la simetría en general: puede pasar que \\(a_{ij}=1\\) pero \\(a_{ji}=0\\)."},
    {id:"AF06", topic:"basicos", badge:"incidencia", prompt:"En un grafo simple no dirigido, cada columna de la matriz de incidencia asociada a una arista no lazo tiene suma:", options:["\\(2\\)","\\(1\\)","\\(0\\)","\\(|V|\\)"], answer:0, explanation:"Cada arista incide en exactamente dos vértices distintos, por eso la columna tiene dos unos."},
    {id:"AF07", topic:"basicos", badge:"aislado/hoja", prompt:"¿Cuál afirmación es correcta en un grafo no dirigido?", options:["Un vértice aislado tiene grado \\(0\\) y una hoja tiene grado \\(1\\)","Un vértice aislado tiene grado \\(1\\) y una hoja grado \\(0\\)","Todo vértice de grado \\(1\\) es aislado", "Un vértice aislado y una hoja tienen siempre el mismo grado"], answer:0, explanation:"Aislado significa sin aristas incidentes; hoja significa grado 1."},
    {id:"AF08", topic:"basicos", badge:"subgrafo", prompt:"Si \\(H\\) es subgrafo de \\(G\\), entonces necesariamente:", options:["\\(V(H)\\subseteq V(G)\\) y \\(E(H)\\subseteq E(G)\\)","\\(V(H)=V(G)\\) y \\(E(H)=E(G)\\)","\\(|V(H)|>|V(G)|\\)","\\(H\\) debe ser completo"], answer:0, explanation:"Un subgrafo se obtiene conservando parte de los vértices y aristas del grafo original."},
    {id:"AF09", topic:"basicos", badge:"regular", prompt:"Si \\(G\\) es \\(r\\)-regular con \\(n\\) vértices, entonces el número de aristas es:", options:["\\(\\frac{nr}{2}\\)","\\(nr\\)","\\(n+r\\)","\\(\\frac{n+r}{2}\\)"], answer:0, explanation:"La suma de grados es \\(nr\\), y al dividir entre 2 se obtiene \\(|E|\\)."},
    {id:"AF10", topic:"basicos", badge:"completo", prompt:"En el grafo completo \\(K_n\\), el grado de cada vértice es:", options:["\\(n-1\\)","\\(n\\)","\\(2n\\)","\\(1\\)"], answer:0, explanation:"Cada vértice se conecta con todos los demás vértices del grafo."}
  ],
  matrices: [
    {id:"AM01", topic:"matrices", badge:"a_ij", prompt:"Si \\(A=(a_{ij})\\) es la matriz de adyacencia de un digrafo, la entrada \\(a_{ij}\\) representa:", options:["El número de arcos de \\(v_i\\) hacia \\(v_j\\)","El grado total de \\(v_i\\)","La longitud del camino mínimo entre \\(v_i\\) y \\(v_j\\)","La posición de \\(v_j\\) en la lista de adyacencia"], answer:0, explanation:"Por definición, \\(a_{ij}\\) cuenta arcos desde \\(v_i\\) hasta \\(v_j\\)."},
    {id:"AM02", topic:"matrices", badge:"A^2", prompt:"Para una matriz de adyacencia \\(A\\), la entrada \\((A^2)_{ij}\\) cuenta:", options:["Caminatas de longitud \\(2\\) de \\(v_i\\) a \\(v_j\\)","Caminatas de longitud \\(1\\) de \\(v_i\\) a \\(v_j\\)","El grado de \\(v_j\\)","El número de componentes conexas"], answer:0, explanation:"Las potencias de la matriz de adyacencia cuentan caminatas por longitud."},
    {id:"AM03", topic:"matrices", badge:"A^3", prompt:"En un grafo simple no dirigido, \\(\\operatorname{tr}(A^3)\\) está relacionado con:", options:["El número de triángulos del grafo", "El número de vértices aislados", "El número de puentes", "La cantidad de árboles de expansión"], answer:0, explanation:"Cada triángulo aporta 6 a \\(\\operatorname{tr}(A^3)\\), así que \\(\\operatorname{tr}(A^3)/6\\) cuenta triángulos."},
    {id:"AM04", topic:"matrices", badge:"simetría", prompt:"La matriz de adyacencia de un grafo simple no dirigido es simétrica porque:", options:["\\(a_{ij}=a_{ji}\\) para todo \\(i,j\\)","Todos los vértices tienen el mismo grado", "La diagonal principal es nula", "El grafo es necesariamente completo"], answer:0, explanation:"Si existe la arista \\(v_i v_j\\), entonces también existe \\(v_j v_i\\), por lo cual la matriz es simétrica."},
    {id:"AM05", topic:"matrices", badge:"fila", prompt:"En un grafo simple no dirigido, la suma de la fila \\(i\\) en la matriz de adyacencia es:", options:["\\(\\deg(v_i)\\)","El número total de aristas", "La longitud del ciclo más corto", "\\(|V|\\)"], answer:0, explanation:"La fila \\(i\\) registra las adyacencias del vértice \\(v_i\\)."},
    {id:"AM06", topic:"matrices", badge:"A^2_{ii}", prompt:"Si el grafo es simple y no dirigido, entonces \\((A^2)_{ii}\\) coincide con:", options:["\\(\\deg(v_i)\\)","\\(|E|\\)","La cantidad de triángulos que pasan por \\(v_i\\)","\\(0\\) siempre"], answer:0, explanation:"Cada vecino de \\(v_i\\) aporta una caminata cerrada de longitud 2 que sale y vuelve a \\(v_i\\)."},
    {id:"AM07", topic:"matrices", badge:"costos", prompt:"En una matriz de costos, escribir \\(\\infty\\) en la entrada \\((i,j)\\) suele significar que:", options:["No existe arista directa de \\(v_i\\) a \\(v_j\\)","La arista tiene costo cero", "La ruta entre \\(v_i\\) y \\(v_j\\) es óptima", "Existe un lazo en \\(v_i\\)"], answer:0, explanation:"El símbolo \\(\\infty\\) se usa como convención para ausencia de conexión directa."},
    {id:"AM08", topic:"matrices", badge:"entrada/salida", prompt:"Si \\(A=(a_{ij})\\) es la matriz de un digrafo, entonces la suma de la fila \\(i\\) y de la columna \\(i\\) representan, respectivamente:", options:["\\(\\deg^+(v_i)\\) y \\(\\deg^-(v_i)\\)","\\(\\deg^-(v_i)\\) y \\(\\deg^+(v_i)\\)","El grado total y el número de componentes", "El número de ciclos y de caminos hamiltonianos"], answer:0, explanation:"La fila cuenta salidas desde \\(v_i\\) y la columna cuenta entradas hacia \\(v_i\\)."},
    {id:"AM09", topic:"matrices", badge:"alcance", prompt:"Si para algún \\(k\\ge 1\\) se cumple \\((A^k)_{ij}>0\\), entonces podemos concluir que:", options:["Existe una caminata de longitud \\(k\\) de \\(v_i\\) a \\(v_j\\)","Existe un camino euleriano", "\\(v_i\\) y \\(v_j\\) son adyacentes", "El grafo es completo"], answer:0, explanation:"Las potencias de \\(A\\) detectan caminatas de longitud exacta \\(k\\)."},
    {id:"AM10", topic:"matrices", badge:"laplaciana", prompt:"Si \\(L=D-A\\) es la matriz laplaciana de un grafo simple, entonces cada suma por fila de \\(L\\) es:", options:["\\(0\\)","\\(1\\)","\\(|E|\\)","Igual al grado máximo"], answer:0, explanation:"La diagonal aporta el grado y las entradas fuera de la diagonal restan las adyacencias; por eso cada fila suma 0."}
  ],
  conexidad: [
    {id:"AR01", topic:"conexidad", badge:"componentes", prompt:"Un grafo no dirigido es conexo si y solo si:", options:["Existe un camino entre cualquier par de vértices", "Todos sus vértices tienen el mismo grado", "Tiene exactamente un ciclo", "Su matriz de adyacencia es diagonal"], answer:0, explanation:"La conexidad se define por la existencia de caminos entre todos los pares de vértices."},
    {id:"AR02", topic:"caminos", badge:"camino/trayecto", prompt:"¿Cuál enunciado es correcto?", options:["Todo camino es una caminata, pero no toda caminata es un camino", "Toda caminata es un ciclo", "Todo trayecto debe repetir vértices", "Todo camino tiene longitud 0"], answer:0, explanation:"Una caminata puede repetir vértices o aristas; un camino, en cambio, evita repeticiones de vértices."},
    {id:"AR03", topic:"dijkstra", badge:"Dijkstra", prompt:"El algoritmo de Dijkstra produce distancias correctas cuando todos los pesos de las aristas son:", options:["No negativos", "Negativos", "Complejos", "Irracionales"], answer:0, explanation:"La hipótesis de pesos no negativos es esencial para la corrección del algoritmo."},
    {id:"AR04", topic:"dijkstra", badge:"greedy", prompt:"En un grafo ponderado, elegir siempre la arista localmente más barata desde el vértice actual puede fallar porque:", options:["El costo total del camino depende de la suma acumulada, no solo de una decisión local", "Todo camino mínimo debe tener el mismo número de aristas", "Las aristas baratas siempre generan ciclos", "El algoritmo greedy solo sirve en árboles completos"], answer:0, explanation:"La optimalidad global no se deduce de una única decisión local."},
    {id:"AR05", topic:"conexidad", badge:"puente", prompt:"Una arista \\(e\\) es un puente cuando:", options:["Al eliminarla aumenta el número de componentes conexas", "Su peso es el menor del grafo", "Pertenece a todo ciclo del grafo", "Conecta un vértice consigo mismo"], answer:0, explanation:"Un puente es una arista crítica para la conexidad."},
    {id:"AR06", topic:"conexidad", badge:"articulación", prompt:"Un vértice de articulación es aquel cuya eliminación:", options:["Aumenta el número de componentes conexas", "Disminuye el número de aristas en exactamente 1", "Vuelve completo al grafo", "Obliga a que todos los grados sean pares"], answer:0, explanation:"Los vértices de articulación son críticos para mantener conectividad."},
    {id:"AR07", topic:"caminos", badge:"BFS", prompt:"En un grafo no ponderado, el recorrido BFS desde un vértice fuente permite hallar:", options:["Caminos de menor número de aristas desde la fuente", "Un ciclo hamiltoniano siempre", "Pesos mínimos en cualquier grafo ponderado", "La matriz laplaciana del grafo"], answer:0, explanation:"BFS explora por niveles y calcula distancias en número de aristas."},
    {id:"AR08", topic:"caminos", badge:"ciclo", prompt:"La longitud mínima de un ciclo simple en un grafo no dirigido es:", options:["\\(3\\)","\\(1\\)","\\(2\\)","\\(0\\)"], answer:0, explanation:"Un ciclo simple necesita al menos tres vértices distintos."},
    {id:"AR09", topic:"dijkstra", badge:"distancia", prompt:"Si \\(d(u,v)=1\\) para todo par de vértices distintos \\(u,v\\), entonces el grafo debe ser:", options:["Completo", "Bipartito completo", "Un árbol", "No conexo"], answer:0, explanation:"Toda pareja de vértices es adyacente, que es precisamente la definición de grafo completo."},
    {id:"AR10", topic:"conexidad", badge:"componente", prompt:"Si un grafo tiene exactamente \\(k\\) componentes conexas, entonces puede describirse como:", options:["La unión disjunta de \\(k\\) subgrafos conexos máximos", "Un único árbol con \\(k\\) hojas", "Un grafo completo con \\(k\\) vértices", "Un digrafo con \\(k\\) arcos"], answer:0, explanation:"Las componentes conexas son los subgrafos conexos máximos del grafo."}
  ],
  euler: [
    {id:"AE01", topic:"euler", badge:"Euler ciclo", prompt:"Un grafo conexo tiene ciclo de Euler si y solo si:", options:["Todos sus vértices tienen grado par", "Todos sus vértices tienen grado impar", "Tiene exactamente dos vértices de grado impar", "Es completo"], answer:0, explanation:"Criterio clásico de Euler para circuito cerrado."},
    {id:"AE02", topic:"euler", badge:"Euler camino", prompt:"Un grafo conexo tiene trayectoria euleriana abierta si y solo si:", options:["Tiene exactamente dos vértices de grado impar", "Tiene exactamente un vértice de grado impar", "Todos los grados son pares", "No tiene ciclos"], answer:0, explanation:"La trayectoria comienza en un impar y termina en el otro."},
    {id:"AE03", topic:"hamilton", badge:"Hamilton", prompt:"Si \\(n\\ge 3\\), el grafo completo \\(K_n\\) siempre:", options:["Tiene ciclo hamiltoniano", "Carece de caminos simples", "Es un árbol", "Tiene exactamente dos vértices de grado impar"], answer:0, explanation:"Basta recorrer los vértices en cualquier orden cíclico."},
    {id:"AE04", topic:"hamilton", badge:"K_{m,n}", prompt:"El grafo bipartito completo \\(K_{m,n}\\) tiene ciclo hamiltoniano exactamente cuando:", options:["\\(m=n\\ge 2\\)","\\(m+n\\) es impar", "\\(m=1\\)","\\(m\\) y \\(n\\) son pares"], answer:0, explanation:"En un ciclo hamiltoniano de un bipartito deben alternarse las dos partes, por lo que deben tener igual tamaño."},
    {id:"AE05", topic:"hamilton", badge:"grado 1", prompt:"Si un grafo tiene un vértice de grado \\(1\\), entonces no puede tener:", options:["Un ciclo hamiltoniano", "Una trayectoria simple", "Un árbol de expansión", "Una matriz de adyacencia"], answer:0, explanation:"En un ciclo hamiltoniano cada vértice debe participar con dos aristas del ciclo."},
    {id:"AE06", topic:"euler", badge:"impares", prompt:"En cualquier grafo no dirigido, el número de vértices de grado impar es:", options:["Par", "Impar", "Siempre 0", "Igual a \\(|E|\\)"], answer:0, explanation:"Consecuencia inmediata del lema del apretón de manos."},
    {id:"AE07", topic:"hamilton", badge:"Dirac", prompt:"Un criterio suficiente clásico para que un grafo simple con \\(n\\ge 3\\) sea hamiltoniano es que:", options:["\\(\\deg(v)\\ge n/2\\) para todo vértice \\(v\\)","Todos los grados sean impares", "Tenga \\(n-1\\) aristas", "Sea bipartito"], answer:0, explanation:"Este es el teorema de Dirac."},
    {id:"AE08", topic:"euler", badge:"K_n", prompt:"El grafo completo \\(K_n\\) tiene ciclo de Euler exactamente cuando:", options:["\\(n\\) es impar", "\\(n\\) es par", "\\(n=2\\)", "\\(n\\) es primo"], answer:0, explanation:"En \\(K_n\\) todos los grados valen \\(n-1\\), que deben ser pares."},
    {id:"AE09", topic:"euler", badge:"K_{m,n}", prompt:"El grafo \\(K_{m,n}\\) tiene ciclo de Euler cuando:", options:["\\(m\\) y \\(n\\) son pares", "\\(m=n\\ge 2\\)","\\(m+n\\) es impar", "\\(m=n=1\\)"], answer:0, explanation:"En \\(K_{m,n}\\), los grados de un lado son \\(n\\) y los del otro son \\(m\\); todos deben ser pares."},
    {id:"AE10", topic:"hamilton", badge:"diferencia", prompt:"La diferencia conceptual correcta entre Euler y Hamilton es que:", options:["Euler se enfoca en recorrer aristas; Hamilton en visitar vértices", "Euler y Hamilton son exactamente el mismo problema", "Hamilton solo existe en grafos dirigidos", "Euler solo existe en árboles"], answer:0, explanation:"Euler controla aristas, Hamilton controla vértices."}
  ],
  arboles: [
    {id:"AA01", topic:"arboles", badge:"árbol", prompt:"Una caracterización correcta de un árbol es:", options:["Es un grafo conexo y acíclico", "Es un grafo completo y bipartito", "Tiene todos los grados pares", "Posee exactamente un ciclo"], answer:0, explanation:"La definición estructural de árbol es conectividad más ausencia de ciclos."},
    {id:"AA02", topic:"arboles", badge:"n-1", prompt:"Si un árbol tiene \\(n\\) vértices, entonces necesariamente tiene:", options:["\\(n-1\\) aristas", "\\(n\\) aristas", "\\(2n\\) aristas", "\\(\\frac{n(n-1)}{2}\\) aristas"], answer:0, explanation:"Es una caracterización básica de árboles finitos."},
    {id:"AA03", topic:"arboles", badge:"único camino", prompt:"En un árbol, entre dos vértices cualesquiera existe:", options:["Un único camino simple", "Exactamente dos caminos simples", "Siempre un ciclo", "Ningún camino"], answer:0, explanation:"La unicidad del camino simple caracteriza a los árboles."},
    {id:"AA04", topic:"arboles", badge:"agregar arista", prompt:"Si a un árbol se le agrega una arista entre dos vértices ya existentes, entonces:", options:["Se crea exactamente un ciclo simple", "El grafo deja de ser conexo", "Todos los grados se vuelven pares", "Se obtienen dos componentes conexas"], answer:0, explanation:"Como ya había un camino único entre esos vértices, la nueva arista cierra un único ciclo."},
    {id:"AA05", topic:"arboles", badge:"quitar arista", prompt:"Si se elimina una arista de un árbol, el resultado es:", options:["Un grafo desconectado con exactamente dos componentes", "Otro árbol con el mismo número de vértices", "Un grafo completo", "Un ciclo"], answer:0, explanation:"Toda arista de un árbol es un puente."},
    {id:"AA06", topic:"narios", badge:"binario lleno", prompt:"En un árbol binario lleno con \\(i\\) vértices internos, el número de hojas es:", options:["\\(i+1\\)","\\(2i\\)","\\(i-1\\)","\\(2i+1\\)"], answer:0, explanation:"Relación clásica de árboles binarios llenos."},
    {id:"AA07", topic:"narios", badge:"nivel", prompt:"En un árbol con raíz, el nivel de un vértice suele definirse como:", options:["Su distancia a la raíz", "Su grado en el árbol", "El número de hojas por debajo de él", "La cantidad de hermanos"], answer:0, explanation:"El nivel mide cuántas aristas lo separan de la raíz."},
    {id:"AA08", topic:"narios", badge:"hoja", prompt:"En un árbol no trivial, una hoja es un vértice de grado:", options:["\\(1\\)","\\(0\\)","\\(2\\)","Variable, pero siempre par"], answer:0, explanation:"En árboles con al menos dos vértices, las hojas tienen grado 1."},
    {id:"AA09", topic:"decision", badge:"probabilidad", prompt:"En un árbol de decisión probabilístico, las probabilidades asignadas a las ramas que salen de un mismo nodo deben sumar:", options:["\\(1\\)","\\(0\\)","\\(2\\)","El número de hojas"], answer:0, explanation:"Las ramas representan alternativas exhaustivas y mutuamente excluyentes."},
    {id:"AA10", topic:"decision", badge:"juegos", prompt:"En un árbol de juegos, las hojas representan típicamente:", options:["Estados finales como victoria, derrota o empate", "Únicamente vértices de grado par", "Matrices de incidencia", "Aristas paralelas"], answer:0, explanation:"Las hojas son posiciones terminales del juego."}
  ],
  mst: [
    {id:"AT01", topic:"completos", badge:"K_n", prompt:"El número de aristas del grafo completo \\(K_n\\) es:", options:["\\(\\frac{n(n-1)}{2}\\)","\\(n(n-1)\\)","\\(n+1\\)","\\(2n\\)"], answer:0, explanation:"En \\(K_n\\) cada par de vértices define una arista."},
    {id:"AT02", topic:"bipartitos", badge:"K_{m,n}", prompt:"El número de aristas del grafo bipartito completo \\(K_{m,n}\\) es:", options:["\\(mn\\)","\\(m+n\\)","\\(m^2+n^2\\)","\\(\\frac{m+n}{2}\\)"], answer:0, explanation:"Cada vértice de una parte se conecta con todos los de la otra parte."},
    {id:"AT03", topic:"mst", badge:"Kruskal", prompt:"La regla básica del algoritmo de Kruskal consiste en:", options:["Ordenar las aristas por peso e ir agregándolas si no forman ciclo", "Crecer desde un vértice fijo agregando la arista más barata incidente", "Eliminar las aristas más pesadas de cada ciclo", "Buscar primero un ciclo hamiltoniano"], answer:0, explanation:"Kruskal construye el MST añadiendo aristas en orden creciente evitando ciclos."},
    {id:"AT04", topic:"mst", badge:"Prim", prompt:"La idea central del algoritmo de Prim es:", options:["Hacer crecer un árbol conectado desde un vértice inicial mediante aristas de peso mínimo", "Ordenar todas las aristas globalmente y unir componentes sin importar conectividad", "Escoger siempre la arista de mayor peso", "Construir primero una matriz de incidencia"], answer:0, explanation:"Prim mantiene un árbol conectado parcial y añade un nuevo vértice cada vez."},
    {id:"AT05", topic:"mst", badge:"n-1", prompt:"Todo árbol de expansión de un grafo conexo con \\(n\\) vértices tiene:", options:["\\(n-1\\) aristas", "\\(n\\) aristas", "\\(n+1\\) aristas", "\\(2n-1\\) aristas"], answer:0, explanation:"Todo árbol con \\(n\\) vértices tiene exactamente \\(n-1\\) aristas."},
    {id:"AT06", topic:"mst", badge:"evitar ciclos", prompt:"Durante la construcción de un árbol de expansión mínima, se debe evitar:", options:["Formar ciclos", "Conectar nuevos vértices", "Usar aristas de peso pequeño", "Obtener un subgrafo conexo"], answer:0, explanation:"Un árbol no contiene ciclos."},
    {id:"AT07", topic:"mst", badge:"único MST", prompt:"Si todos los pesos de las aristas de un grafo conexo son distintos, entonces el MST es:", options:["Único", "Siempre inexistente", "Un grafo completo", "Necesariamente euleriano"], answer:0, explanation:"La unicidad del MST se sigue del criterio de cortes/ciclos con pesos distintos."},
    {id:"AT08", topic:"mixtas", badge:"árbol bip", prompt:"Todo árbol es necesariamente:", options:["Bipartito", "Completo", "Euleriano", "No conexo"], answer:0, explanation:"Al no tener ciclos, en particular no tiene ciclos impares, así que es bipartito."},
    {id:"AT09", topic:"mixtas", badge:"ciclo impar", prompt:"Una caracterización clásica de los grafos bipartitos es que:", options:["No contienen ciclos impares", "Todos sus vértices tienen grado par", "Son completos", "Siempre tienen MST único"], answer:0, explanation:"Un grafo es bipartito si y solo si no contiene ciclos impares."},
    {id:"AT10", topic:"mst", badge:"cuadrado", prompt:"En un cuadrado con lados de peso \\(2\\) y diagonales de peso \\(3\\), el peso de un MST es:", options:["\\(6\\)","\\(7\\)","\\(8\\)","\\(9\\)"], answer:0, explanation:"Basta escoger tres lados del cuadrado: \\(2+2+2=6\\)."}
  ]
};

const TRIVIAL_CATEGORIES = [
  {
    key: "fundamentos",
    label: "Fundamentos",
    short: "F",
    color: "#ff595e",
    topics: ["basicos", "representacion"],
    description: "Vértices, aristas, tipos de grafos y formas de representación."
  },
  {
    key: "matrices",
    label: "Matrices",
    short: "M",
    color: "#ffca3a",
    topics: ["matrices"],
    description: "Matriz de adyacencia, costos, potencias y lectura de entradas."
  },
  {
    key: "conexidad",
    label: "Conexidad y rutas",
    short: "R",
    color: "#8ac926",
    topics: ["conexidad", "caminos", "dijkstra"],
    description: "Conexidad, caminos, ciclos y camino más corto."
  },
  {
    key: "euler",
    label: "Euler y Hamilton",
    short: "E",
    color: "#1982c4",
    topics: ["euler", "hamilton"],
    description: "Caminos eulerianos, circuitos, ciclos hamiltonianos y condiciones."
  },
  {
    key: "arboles",
    label: "Árboles",
    short: "A",
    color: "#6a4c93",
    topics: ["arboles", "narios", "decision"],
    description: "Árboles, árboles binarios, ternarios, de decisión y de juegos."
  },
  {
    key: "mst",
    label: "MST y mixtas",
    short: "T",
    color: "#00bbf9",
    topics: ["mst", "bipartitos", "completos", "mixtas"],
    description: "Kruskal, Prim, grafos completos, bipartitos y retos integrados."
  }
];

const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => [...root.querySelectorAll(q)];
const pad = n => String(n).padStart(2, "0");
const fmtTime = sec => `${pad(Math.floor(sec/60))}:${pad(sec%60)}`;
const stripHtml = html => {
  const div = document.createElement("div");
  div.innerHTML = html || "";
  return div.textContent || div.innerText || "";
};
const escapeCsv = value => `"${String(value ?? "").replaceAll('"','""')}"`;
const ballLabel = ball => {
  if(!ball) return "--";
  const cat = ball.category || TRIVIAL_CATEGORIES.find(c => c.key === ball.categoryKey) || TRIVIAL_CATEGORIES[0];
  return `${cat.short}${String(ball.ballNumber).padStart(2, "0")}`;
};
const ballLongLabel = ball => {
  if(!ball) return "--";
  const cat = ball.category || TRIVIAL_CATEGORIES.find(c => c.key === ball.categoryKey) || TRIVIAL_CATEGORIES[0];
  return `Letra ${cat.short} · Número ${String(ball.ballNumber).padStart(2, "0")}`;
};

const state = {
  unlocked: false,
  started: false,
  cancelled: false,
  ended: false,
  blocked: false,
  playerName: "Jugador 1",
  sessionSeconds: 3600,
  questionSeconds: 60,
  elapsed: 0,
  elapsedTimer: null,
  questionTimer: null,
  questionRemaining: 0,
  questionStatus: "idle",
  deck: [],
  drawn: [],
  current: null,
  isDrawing: false,
  ballRevealed: false,
  answered: 0,
  correct: 0,
  warnings: 0,
  logs: [],
  securityEvents: [],
  allowFullscreenExit: false,
  figures: Array.from({length:3}, (_,i)=>({ id:i, name:`Figura ${i+1}`, completed:false, wedges:Object.fromEntries(TRIVIAL_CATEGORIES.map(c=>[c.key,false])) })),
  categoryStats: Object.fromEntries(TRIVIAL_CATEGORIES.map(c=>[c.key, {asked:0, correct:0}])),
  lastViolationAt: 0,
  reportAutoDownloaded: false
};

function currentTeacherPassword(){
  return "";
}

function isValidTeacherPassword(value){
  // Modo práctica libre: no hay contraseña.
  return true;
}

function setViewportVars(){
  const viewport = window.visualViewport;
  const width = Math.round(viewport?.width || window.innerWidth || document.documentElement.clientWidth || 1280);
  const height = Math.round(viewport?.height || window.innerHeight || document.documentElement.clientHeight || 720);
  document.documentElement.style.setProperty("--app-vw", `${width}px`);
  document.documentElement.style.setProperty("--app-vh", `${height}px`);
}

function fullscreenElement(){
  return document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement || null;
}

function requestFullscreenSafe(){
  const target = document.documentElement;
  const fn = target.requestFullscreen || target.webkitRequestFullscreen || target.msRequestFullscreen;
  if(!fn) {
    toast("Tu navegador no permite pantalla completa automática. Puedes maximizar la ventana.");
    return Promise.resolve(false);
  }
  if(fullscreenElement()) return Promise.resolve(true);
  try {
    return Promise.resolve(fn.call(target, {navigationUI:"hide"}))
      .then(() => { setViewportVars(); return true; })
      .catch(() => {
        toast("Para pantalla completa, usa el botón Pantalla completa o maximiza la ventana.");
        return false;
      });
  } catch(e) {
    toast("Para pantalla completa, usa el botón Pantalla completa o maximiza la ventana.");
    return Promise.resolve(false);
  }
}

function exitFullscreenSafe(){
  const fn = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
  if(fullscreenElement() && fn){
    try { return Promise.resolve(fn.call(document)).catch(()=>false); } catch(e) { return Promise.resolve(false); }
  }
  return Promise.resolve(false);
}

function updateFullscreenButton(){
  const btn = $("#fullscreenBtn");
  if(!btn) return;
  if(document.body.classList.contains("game-active")){
    btn.textContent = fullscreenElement() ? "Pantalla completa activa" : "Regresar a pantalla completa";
  } else {
    btn.textContent = "Pantalla completa";
  }
}

function backToMenu(){
  clearInterval(state.elapsedTimer);
  clearInterval(state.questionTimer);
  $("#questionModal")?.classList.add("hidden");
  $("#drawAnimationModal")?.classList.add("hidden");
  $("#figureModal")?.classList.add("hidden");
  state.current = null;
  state.isDrawing = false;
  state.ballRevealed = false;
  state.questionStatus = "idle";
  state.questionRemaining = 0;
  state.started = false;
  state.blocked = false;
  state.ended = false;
  exitFullscreenSafe();
  showScreen("setupScreen");
  updateFullscreenButton();
  toast("Volviste al menú principal.");
}

function replayGame(){
  resetAll();
}

function showScreen(id){
  $$(".screen").forEach(s => s.classList.remove("active"));
  $(`#${id}`).classList.add("active");
  document.body.classList.toggle("game-active", id === "gameScreen");
  setViewportVars();
  updateFullscreenButton();
}

function toast(message){
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"), 2600);
}

function tickClock(){
  const d = new Date();
  const dateText = d.toLocaleDateString("es-CO", {weekday:"short", day:"2-digit", month:"short"});
  $("#dateText").textContent = dateText;
  $("#clockText").textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
setInterval(tickClock, 1000);
tickClock();
setViewportVars();
window.addEventListener("resize", setViewportVars);
window.visualViewport?.addEventListener("resize", setViewportVars);
document.addEventListener("fullscreenchange", () => { setViewportVars(); updateFullscreenButton(); });
document.addEventListener("webkitfullscreenchange", () => { setViewportVars(); updateFullscreenButton(); });

function setupStars(){
  const canvas = $("#starCanvas");
  const ctx = canvas.getContext("2d");
  let stars = [];
  const resize = () => {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    stars = Array.from({length: Math.min(140, Math.floor(innerWidth/9))}, () => ({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height,
      r: Math.random()*2.2 + .4,
      a: Math.random()*0.7 + .2,
      v: Math.random()*0.25 + .08
    }));
  };
  const draw = () => {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(const s of stars){
      s.y += s.v * devicePixelRatio;
      if(s.y > canvas.height) { s.y = -10; s.x = Math.random()*canvas.width; }
      ctx.globalAlpha = s.a;
      ctx.beginPath();
      ctx.arc(s.x,s.y,s.r*devicePixelRatio,0,Math.PI*2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  };
  addEventListener("resize", resize);
  resize();
  draw();
}

function renderSetup(){
  $("#categoryPreview").innerHTML = TRIVIAL_CATEGORIES.map(c => `
    <div class="category-card" style="--cat:${c.color}">
      <b>${c.short} · ${c.label}</b>
      <span>${c.description}</span>
    </div>
  `).join("");
}

function topicToCategory(topic){
  return TRIVIAL_CATEGORIES.find(c => c.topics.includes(topic)) || TRIVIAL_CATEGORIES[0];
}

function questionsByCategory(cat){
  if(ADVANCED_QUESTIONS_BY_CATEGORY[cat.key]) return ADVANCED_QUESTIONS_BY_CATEGORY[cat.key];
  return QUESTIONS.filter(q => cat.topics.includes(q.topic));
}

function shuffle(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

function buildDeck(){
  const deck = [];
  const figureCycle = [0,1,2,0,1,2,0,1,2,2];
  for(const cat of TRIVIAL_CATEGORIES){
    let pool = shuffle(questionsByCategory(cat));
    if(pool.length === 0) pool = shuffle(QUESTIONS);
    for(let i=0;i<10;i++){
      const q = pool[i % pool.length];
      deck.push({
        ballNumber: deck.length + 1,
        categoryKey: cat.key,
        category: cat,
        targetFigure: figureCycle[i],
        originalQuestion: q
      });
    }
  }
  return shuffle(deck).map((b, idx) => ({...b, ballNumber: idx+1}));
}

function startGame(){
  state.playerName = $("#playerName").value.trim() || "Jugador 1";
  state.sessionSeconds = parseInt($("#sessionMinutes").value, 10) * 60;
  state.questionSeconds = parseInt($("#questionSeconds").value, 10);
  state.elapsed = 0;
  state.started = true;
  state.cancelled = false;
  state.ended = false;
  state.blocked = false;
  state.deck = buildDeck();
  state.drawn = [];
  state.current = null;
  state.isDrawing = false;
  state.ballRevealed = false;
  state.answered = 0;
  state.correct = 0;
  state.warnings = 0;
  state.logs = [];
  state.securityEvents = [];
  state.questionStatus = "idle";
  state.questionRemaining = 0;
  state.reportAutoDownloaded = false;
  state.figures = Array.from({length:3}, (_,i)=>({ id:i, name:`Figura ${i+1}`, completed:false, wedges:Object.fromEntries(TRIVIAL_CATEGORIES.map(c=>[c.key,false])) }));
  state.categoryStats = Object.fromEntries(TRIVIAL_CATEGORIES.map(c=>[c.key, {asked:0, correct:0}]));
  showScreen("gameScreen");
  requestFullscreenSafe();
  $("#finishBtn").disabled = false;
  startElapsedTimer();
  renderGame();
  toast("Práctica libre iniciada en pantalla completa adaptable.");
}

function startElapsedTimer(){
  clearInterval(state.elapsedTimer);
  state.elapsedTimer = setInterval(() => {
    if(state.started && !state.ended && !state.cancelled && !state.blocked){
      state.elapsed++;
      updateDashboard();
    }
  }, 1000);
}

async function drawBall(){
  if(state.blocked || state.cancelled || state.ended || state.isDrawing) return;
  if(state.current) {
    toast("Primero termina la pregunta actual.");
    return;
  }
  if(state.deck.length === 0) {
    finishGame("Se jugaron las 60 balotas.");
    return;
  }

  const ball = state.deck.shift();
  const prepared = prepareQuestion(ball.originalQuestion);
  state.current = {...ball, question: prepared, startedAt: new Date().toISOString(), timeLimit: state.questionSeconds};
  state.drawn.push({ballNumber: ball.ballNumber, categoryKey: ball.categoryKey, targetFigure: ball.targetFigure, status:"pending"});
  state.categoryStats[ball.categoryKey].asked++;
  state.isDrawing = true;
  state.ballRevealed = false;

  $("#drawBtn").disabled = true;
  renderGame();

  await playBallDrawAnimation(ball);

  if(state.ended || state.cancelled || !state.current) return;
  state.isDrawing = false;
  state.ballRevealed = true;
  renderGame();
  openQuestionModal();
  startQuestionTimer();
}

function delay(ms){
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function playBallDrawAnimation(ball){
  const cat = ball.category || TRIVIAL_CATEGORIES.find(c => c.key === ball.categoryKey) || TRIVIAL_CATEGORIES[0];
  const label = ballLabel(ball);
  const stage = $("#boardLotteryStage");
  const machine = $("#drawMachineBoard");
  const flyingBall = $("#flyingBallBoard");
  const finalBadge = $("#drawnBallBadgeBoard");
  const text = $("#boardAnimText");

  if(!stage || !machine || !flyingBall || !finalBadge) return;

  stage.classList.remove("running");
  machine.classList.remove("revealed", "spinning");
  finalBadge.classList.add("hidden");
  finalBadge.classList.remove("revealed");
  finalBadge.textContent = label;
  flyingBall.textContent = "?";
  flyingBall.style.setProperty("--cat", cat.color);
  finalBadge.style.setProperty("--cat", cat.color);
  $("#wheelBall").textContent = "Balotera girando";
  $("#wheelCategory").textContent = "Primero observa el giro, luego aparecerá la balota y después la pregunta.";
  if(text) text.innerHTML = `Se está mezclando la balotera. La balota saldrá con su <b>letra y número</b> antes de abrir la pregunta de <b>${cat.label}</b>.`;

  void stage.offsetWidth;
  machine.classList.add("spinning");
  stage.classList.add("running");

  await delay(2100);
  if(state.ended || state.cancelled) return;

  flyingBall.textContent = label;
  machine.classList.remove("spinning");
  machine.classList.add("revealed");
  $("#wheelBall").textContent = `Balota ${label}`;
  $("#wheelCategory").textContent = `${cat.short} · ${cat.label} · ${state.figures[ball.targetFigure].name}`;
  if(text) text.innerHTML = `Salió la balota <b>${label}</b>. Ahora se abrirá la pregunta con notación matemática en <b>LaTeX + MathJax</b>.`;
  finalBadge.classList.remove("hidden");
  finalBadge.classList.add("revealed");
  state.ballRevealed = true;
  renderGame();

  await delay(1400);
  stage.classList.remove("running");
}


function prepareQuestion(q){
  const options = q.options.map((text, index) => ({text, originalIndex:index, correct:index === q.answer}));
  return {...q, shuffledOptions: shuffle(options)};
}


function enhanceMathMarkup(text){
  if(text === null || text === undefined) return "";
  let s = String(text);

  // Mantener expresiones LaTeX ya escritas por el banco avanzado.
  const hasAuthoredLatex = /\\\(|\\\[/.test(s);

  // Conversión básica de HTML a LaTeX cuando aplique.
  s = s.replace(/([A-Za-z])<sup>(.*?)<\/sup>/g, (_, a, b) => `\\(${a}^{${b}}\\)`);
  s = s.replace(/([A-Za-z])<sub>(.*?)<\/sub>/g, (_, a, b) => `\\(${a}_{${b}}\\)`);

  // Algunos símbolos escritos con subíndices Unicode.
  s = s.replace(/K₆/g, '\\(K_6\\)')
       .replace(/K₅/g, '\\(K_5\\)')
       .replace(/K₄/g, '\\(K_4\\)')
       .replace(/K₃,₄/g, '\\(K_{3,4}\\)');

  // Si el texto ya trae LaTeX correcto, no aplicar heurísticas extra para evitar anidamientos.
  if(hasAuthoredLatex){
    s = s.replace(/\\\[(.+?)\\\]/gs, '<span class="latex-block">\\[$1\\]</span>');
    return s;
  }

  // Heurísticas solo para textos simples del banco legado.
  const reps = [
    [/<b>\s*G\s*=\s*\(V,E\)\s*<\/b>/g, '\\(G=(V,E)\\)'],
    [/\bG\s*=\s*\(V,E\)\b/g, '\\(G=(V,E)\\)'],
    [/\bA\(G\)\b/g, '\\(A(G)\\)'],
    [/\bdeg\(([^)]+)\)/g, '\\(\\deg($1)\\)'],
    [/\|V\|/g, '\\(|V|\\)'],
    [/\|E\|/g, '\\(|E|\\)'],
    [/\bO\(([^)]+)\)/g, '\\(O($1)\\)'],
    [/\(i,j\)/g, '\\((i,j)\\)'],
    [/\b([A-Za-z])_\{?([A-Za-z0-9,+\-]+)\}?/g, '\\($1_{$2}\\)'],
    [/\b([A-Za-z])\^\{?([A-Za-z0-9,+\-]+)\}?/g, '\\($1^{$2}\\)']
  ];
  reps.forEach(([pattern, replacement]) => { s = s.replace(pattern, replacement); });
  s = s.replace(/>=/g, '\\(\\ge\\)').replace(/<=/g, '\\(\\le\\)').replace(/!=/g, '\\(\\neq\\)');
  s = s.replace(/\\\[(.+?)\\\]/gs, '<span class="latex-block">\\[$1\\]</span>');
  return s;
}

function latexExprToHtml(expr){
  let s = expr;
  s = s.replace(/\\left|\\right/g, '');
  s = s.replace(/\\operatorname\{([^}]+)\}/g, '$1');
  s = s.replace(/\\deg/g, 'deg');
  s = s.replace(/\\to/g, '→');
  s = s.replace(/\\neq/g, '≠');
  s = s.replace(/\\ge/g, '≥');
  s = s.replace(/\\le/g, '≤');
  s = s.replace(/\\infty/g, '∞');
  s = s.replace(/\\cdot/g, '·');
  s = s.replace(/\\sum_\{([^}]*)\}\^\{([^}]*)\}/g, '∑<sub>$1</sub><sup>$2</sup>');
  s = s.replace(/\\sum_\{([^}]*)\}/g, '∑<sub>$1</sub>');
  s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="frac"><span class="frac-top">$1</span><span class="frac-bar"></span><span class="frac-bottom">$2</span></span>');
  s = s.replace(/([A-Za-z0-9\)\]])_\{([^{}]+)\}/g, '$1<sub>$2</sub>');
  s = s.replace(/([A-Za-z0-9\)\]])_([A-Za-z0-9]+)/g, '$1<sub>$2</sub>');
  s = s.replace(/([A-Za-z0-9\)\]])\^\{([^{}]+)\}/g, '$1<sup>$2</sup>');
  s = s.replace(/([A-Za-z0-9\)\]])\^([A-Za-z0-9]+)/g, '$1<sup>$2</sup>');
  return `<span class="math-fallback">${s}</span>`;
}

function applyMathFallback(root){
  if(!root) return;
  const convert = (txt) => txt
    .replace(/\\\[(.+?)\\\]/gs, (_, expr) => `<span class="latex-block">${latexExprToHtml(expr)}</span>`)
    .replace(/\\\((.+?)\\\)/gs, (_, expr) => latexExprToHtml(expr));
  ['qPrompt','qOptions','qFeedback'].forEach(id => {
    const el = root.querySelector ? root.querySelector(`#${id}`) : null;
    if(el) el.innerHTML = convert(el.innerHTML);
  });
}

function typesetMath(root){
  if(!root) return Promise.resolve();
  if(window.MathJax && window.MathJax.typesetClear && window.MathJax.typesetPromise){
    try { window.MathJax.typesetClear([root]); } catch(e) {}
    return window.MathJax.typesetPromise([root]).catch(() => { applyMathFallback(root); });
  }
  applyMathFallback(root);
  return Promise.resolve();
}


function getQuestionHint(q, categoryKey){
  const p = stripHtml(q.prompt || "").toLowerCase();
  const hintMap = [
    [/suma de los grados/, 'Recuerda el lema del apretón de manos: cada arista contribuye dos veces a la suma de grados en grafos no dirigidos.'],
    [/número máximo.*aristas/, 'Piensa en el caso extremo: el grafo simple con más aristas posibles es el completo.'],
    [/complemento/, 'Cada vértice se puede conectar con los otros n−1 vértices; reparte esas conexiones entre el grafo y su complemento.'],
    [/grados de salida|digrafo.*grados de salida/, 'Cada arco sale de un único vértice. Suma cuántas salidas aportan todos los arcos.'],
    [/incidencia/, 'Observa cuántos vértices toca cada arista no lazo en un grafo simple no dirigido.'],
    [/aislado|hoja/, 'Distingue entre no tener aristas incidentes y tener exactamente una.'],
    [/r-regular|regular/, 'Si todos los vértices tienen el mismo grado, suma primero todos los grados y luego divide entre 2.'],
    [/matriz de adyacencia.*dirigido|a_\{?ij\}?|a\_\{?ij\}?/, 'Interpreta la entrada como información local entre v_i y v_j: presencia, cantidad o dirección de aristas.'],
    [/a\^2|\(a\^2\)|\(a\^2\)_|\(a\^3\)|tr\(a\^3\)|operatorname\{tr\}/, 'Las potencias de la matriz de adyacencia cuentan caminatas: A^k registra caminatas de longitud k.'],
    [/simétrica/, 'En grafos no dirigidos la relación de adyacencia no depende del orden de los vértices.'],
    [/fila|columna/, 'Piensa qué cuenta una fila y qué cuenta una columna: salidas, entradas o adyacencias del vértice correspondiente.'],
    [/laplaciana|l=d-a/, 'En L=D−A, la diagonal aporta el grado y fuera de la diagonal se restan las adyacencias.'],
    [/conexo|conexidad/, 'La idea clave es la existencia de caminos entre pares de vértices o la descomposición en componentes.'],
    [/dijkstra/, 'Dijkstra funciona con pesos no negativos porque las distancias tentativas nunca deben mejorar al cerrar un vértice.'],
    [/puente/, 'Imagina quitar la arista y revisa si el grafo se rompe en más componentes.'],
    [/articulación/, 'Ahora piensa en eliminar un vértice completo y observar si aumenta el número de componentes.'],
    [/bfs/, 'BFS explora por niveles, así que optimiza el número de aristas en grafos no ponderados.'],
    [/ciclo simple/, 'Un ciclo simple necesita volver al inicio sin repetir vértices intermedios.'],
    [/trayectoria euler|ciclo de euler|euleriano|euleriana/, 'Para Euler concéntrate en las aristas y revisa la paridad de los grados.'],
    [/hamilton/, 'Para Hamilton piensa en visitar vértices exactamente una vez; no basta con controlar grados pares.'],
    [/k_\{?m,n\}?|bipartito completo/, 'En un grafo bipartito, un ciclo alterna entre las dos partes. Eso restringe sus tamaños y/o paridades.'],
    [/dirac/, 'Recuerda un criterio suficiente de Hamiltonicidad basado en un grado mínimo grande.'],
    [/árbol|arbol/, 'Usa la caracterización: conexo y sin ciclos; además recuerda la relación n−1 para las aristas.'],
    [/agrega una arista/, 'En un árbol ya existe un camino único entre dos vértices; la nueva arista cierra exactamente un ciclo.'],
    [/elimina una arista/, 'Toda arista de un árbol es un puente.'],
    [/binario lleno/, 'Relaciona vértices internos y hojas en un árbol binario lleno.'],
    [/nivel de un vértice|distancia a la raíz|raiz/, 'Mide cuántas aristas separan al vértice de la raíz.'],
    [/probabilístico|probabilidades/, 'Las ramas salientes de un nodo de decisión representan casos exhaustivos.'],
    [/kruskal/, 'Kruskal ordena aristas por peso y solo incorpora una si no crea ciclo.'],
    [/prim/, 'Prim hace crecer un árbol conectado desde una semilla, agregando un nuevo vértice por vez.'],
    [/árbol de expansión mínima|mst/, 'Un MST conecta todos los vértices, no tiene ciclos y minimiza el peso total.'],
    [/bipartito/, 'Usa la caracterización por 2-coloración o ausencia de ciclos impares.'],
    [/cuadrado.*diagonales/, 'Compara el costo de usar lados frente a diagonales para conectar los cuatro vértices sin formar ciclo.']
  ];
  for (const [rx, hint] of hintMap){
    if(rx.test(p)) return hint;
  }
  const generic = {
    fundamentos: 'Revisa la definición formal y busca la propiedad estructural básica involucrada en la pregunta.',
    matrices: 'Piensa qué objeto matricial se está interpretando: entrada, fila, columna o potencia de la matriz.',
    conexidad: 'Analiza si el problema trata sobre existencia de caminos, componentes o criterios de camino mínimo.',
    euler: 'Diferencia si el criterio habla de aristas (Euler) o de vértices (Hamilton) y usa la condición clásica adecuada.',
    arboles: 'Usa que un árbol es conexo y acíclico; entre dos vértices hay un camino único.',
    mst: 'Busca la condición de conexión mínima sin ciclos o la estructura especial del grafo propuesto.'
  };
  return generic[categoryKey] || 'Identifica la definición central y la propiedad estructural que se está evaluando.';
}

function toggleQuestionHint(forceShow=false){
  const box = $("#qHint");
  const btn = $("#hintBtn");
  if(!box || !btn || !state.current) return;
  const shouldShow = forceShow || box.classList.contains("hidden");
  if(shouldShow){
    const hint = state.current.question.hint || getQuestionHint(state.current.question, state.current.categoryKey);
    state.current.question.hint = hint;
    box.innerHTML = `<b>Pista:</b> ${enhanceMathMarkup(hint)}`;
    box.classList.remove("hidden");
    btn.textContent = "Ocultar pista";
    typesetMath($("#questionModal"));
  } else {
    box.classList.add("hidden");
    btn.textContent = "Ver pista";
  }
}

function startQuestionTimer(){
  clearInterval(state.questionTimer);
  state.questionRemaining = state.questionSeconds;
  if(state.questionSeconds <= 0){
    state.questionStatus = "free";
    updateQuestionTimerUI();
    return;
  }
  state.questionStatus = "running";
  state.questionTimer = setInterval(() => {
    if(state.questionStatus !== "running" || state.blocked) return;
    state.questionRemaining--;
    updateQuestionTimerUI();
    if(state.questionRemaining <= 0){
      handleAnswer(null, true);
    }
  }, 1000);
  updateQuestionTimerUI();
}

function pauseQuestion(){
  if(state.questionStatus !== "running") return;
  state.questionStatus = "paused";
  updateQuestionTimerUI();
}

function resumeQuestion(){
  if(state.questionStatus !== "paused") return;
  state.questionStatus = "running";
  updateQuestionTimerUI();
}

function stopQuestion(){
  if(!state.current || state.questionStatus === "answered" || state.questionStatus === "idle") return;
  state.questionStatus = "stopped";
  clearInterval(state.questionTimer);
  updateQuestionTimerUI();
  toast("Tiempo detenido por el docente. La pregunta sigue activa.");
}

function updateQuestionTimerUI(){
  const text = state.questionStatus === "idle" ? "--" : (state.questionSeconds <= 0 ? "Libre" : fmtTime(Math.max(0,state.questionRemaining)));
  $("#questionTimerText").textContent = text;
  $("#modalTimer").textContent = text;
  const pct = state.questionSeconds ? Math.max(0, Math.min(100, state.questionRemaining/state.questionSeconds*100)) : 100;
  $("#questionBar").style.width = `${pct}%`;
  const canRun = !!state.current && state.questionStatus === "running";
  const canPause = !!state.current && state.questionStatus === "paused";
  $("#pauseQuestionBtn").disabled = !canRun;
  $("#modalPauseBtn").disabled = !canRun;
  $("#resumeQuestionBtn").disabled = !canPause;
  $("#modalResumeBtn").disabled = !canPause;
  const timerActive = !!state.current && state.questionSeconds > 0 && !["idle","answered"].includes(state.questionStatus);
  $("#stopQuestionBtn").disabled = !timerActive;
  $("#modalStopBtn").disabled = !timerActive;
}

function openQuestionModal(){
  const cur = state.current;
  const q = cur.question;
  const cat = cur.category;
  $("#qCategory").textContent = `${cat.short} · ${cat.label}`;
  $("#qCategory").style.setProperty("--cat", cat.color);
  $("#qTitle").textContent = `Balota ${cur.ballNumber} · ${state.figures[cur.targetFigure].name}`;
  const modalBadge = $("#modalBallBadge");
  if(modalBadge) modalBadge.textContent = ballLabel(cur);
  $("#qPrompt").innerHTML = enhanceMathMarkup(q.prompt);
  const diagram = q.diagram ? diagramSvg(q.diagram) : "";
  $("#diagramWrap").classList.toggle("hidden", !diagram);
  $("#diagramWrap").innerHTML = diagram;
  $("#qFeedback").className = "q-feedback hidden";
  $("#qFeedback").innerHTML = "";
  $("#qHint").classList.add("hidden");
  $("#qHint").innerHTML = "";
  $("#hintBtn").textContent = "Ver pista";
  $("#continueBtn").classList.add("hidden");
  $("#qOptions").innerHTML = q.shuffledOptions.map((o,i) => `
    <button type="button" class="option-btn" data-index="${i}">
      <b>${String.fromCharCode(65+i)}</b>
      <span>${enhanceMathMarkup(o.text)}</span>
    </button>
  `).join("");
  $("#questionModal").classList.remove("hidden");
  $("#drawBtn").disabled = true;
  requestAnimationFrame(() => {
    typesetMath($("#questionModal"));
    setTimeout(() => typesetMath($("#questionModal")), 220);
  });
}



function closeQuestionModal(){
  $("#questionModal").classList.add("hidden");
}

function handleAnswer(selectedIndex, timedOut=false){
  if(!state.current || state.questionStatus === "answered") return;
  clearInterval(state.questionTimer);
  state.questionStatus = "answered";
  const cur = state.current;
  const q = cur.question;
  let correct = false;
  let selectedText = "Sin respuesta";
  if(selectedIndex !== null && selectedIndex !== undefined){
    const selected = q.shuffledOptions[selectedIndex];
    correct = !!selected.correct;
    selectedText = stripHtml(selected.text);
  }
  if(timedOut){
    selectedText = "Tiempo agotado";
  }
  state.answered++;
  if(correct){
    state.correct++;
    state.categoryStats[cur.categoryKey].correct++;
    fillWedge(cur.targetFigure, cur.categoryKey);
  }
  const drawnRecord = state.drawn.find(d => d.ballNumber === cur.ballNumber);
  if(drawnRecord) drawnRecord.status = correct ? "correct" : "wrong";
  const log = {
    number: state.answered,
    ball: cur.ballNumber,
    category: cur.category.label,
    figure: state.figures[cur.targetFigure].name,
    prompt: stripHtml(q.prompt),
    selected: selectedText,
    correct,
    explanation: stripHtml(q.explanation || ""),
    timeRemaining: state.questionRemaining,
    timestamp: new Date().toLocaleString("es-CO")
  };
  state.logs.push(log);

  $$(".option-btn", $("#qOptions")).forEach((btn,i) => {
    const opt = q.shuffledOptions[i];
    btn.disabled = true;
    if(opt.correct) btn.classList.add("correct");
    if(i === selectedIndex && !opt.correct) btn.classList.add("wrong");
  });
  const fb = $("#qFeedback");
  const hintText = q.hint || getQuestionHint(q, cur.categoryKey);
  fb.className = `q-feedback ${correct ? "good" : "bad"}`;
  fb.innerHTML = correct
    ? `<b>Correcto.</b> ${enhanceMathMarkup(q.explanation || "")}<div class="feedback-tip"><b>Idea clave:</b> ${enhanceMathMarkup(hintText)}</div>`
    : `<b>${timedOut ? "Tiempo agotado." : "Incorrecto."}</b> ${enhanceMathMarkup(q.explanation || "")}<div class="feedback-tip"><b>Pista para recordar:</b> ${enhanceMathMarkup(hintText)}</div>`;
  requestAnimationFrame(() => {
    typesetMath(fb);
    setTimeout(() => typesetMath(fb), 140);
  });
  $("#continueBtn").classList.remove("hidden");
  updateDashboard();
  renderFigures();
  renderBallRail();
  renderLog();

  if(correct){
    const fig = state.figures[cur.targetFigure];
    if(!fig.completed && isFigureComplete(fig)){
      fig.completed = true;
      renderFigures();
      setTimeout(() => showFigureCompleted(fig), 500);
    }
  }

  if(state.figures.every(f => f.completed)){
    $("#finishBtn").disabled = false;
  }
  if(state.drawn.length >= 60 || state.deck.length === 0){
    $("#finishBtn").disabled = false;
  }
  updateQuestionTimerUI();
}

function continueAfterQuestion(){
  const shouldFinish = state.figures.every(f => f.completed) || state.drawn.length >= 60 || state.deck.length === 0;
  closeQuestionModal();
  state.current = null;
  state.isDrawing = false;
  state.ballRevealed = false;
  state.questionStatus = "idle";
  state.questionRemaining = 0;
  $("#drawBtn").disabled = shouldFinish;
  if(shouldFinish){
    finishGame(state.figures.every(f => f.completed) ? "Se completaron las 3 figuras." : "Se jugaron las 60 balotas.");
  } else {
    renderGame();
  }
}

function fillWedge(figureIndex, categoryKey){
  const fig = state.figures[figureIndex];
  fig.wedges[categoryKey] = true;
}

function isFigureComplete(fig){
  return TRIVIAL_CATEGORIES.every(c => fig.wedges[c.key]);
}

function completedFigures(){
  return state.figures.filter(f => f.completed).length;
}

function grade(){
  const accuracy = state.answered ? state.correct/state.answered : 0;
  return Math.min(5, 2*accuracy + completedFigures());
}

function showFigureCompleted(fig){
  if(state.ended) return;
  $("#figureMessage").innerHTML = `<b>${fig.name}</b> ya tiene las seis categorías del tablero tipo Trivial Pursuit.`;
  $("#figureModal").classList.remove("hidden");
}

function renderGame(){
  renderLegend();
  renderFigures();
  renderBallRail();
  renderLog();
  updateDashboard();
  updateWheel();
}

function updateDashboard(){
  $("#liveGrade").textContent = grade().toFixed(2);
  $("#correctText").textContent = state.correct;
  $("#answeredText").textContent = state.answered;
  $("#warningsText").textContent = "Libre";
  $("#elapsedText").textContent = fmtTime(state.elapsed);
  $("#ballCountText").textContent = `${state.drawn.length}/60`;
  $("#figuresText").textContent = `${completedFigures()}/3`;
  const elapsedPct = state.sessionSeconds ? Math.min(100, state.elapsed/state.sessionSeconds*100) : 0;
  $("#elapsedBar").style.width = `${elapsedPct}%`;
  $("#ballsBar").style.width = `${state.drawn.length/60*100}%`;
  $("#figuresBar").style.width = `${completedFigures()/3*100}%`;
  if(state.current) updateQuestionTimerUI();
}

function updateWheel(){
  const cur = state.current;
  const revealed = !!cur && (!state.isDrawing || state.ballRevealed);
  const cat = revealed ? cur.category : null;
  const label = revealed ? ballLabel(cur) : "--";
  $("#currentBall").textContent = revealed ? label : (state.isDrawing ? "..." : "--");
  $("#currentBall").classList.toggle("revealing", revealed && state.ballRevealed);
  if(!state.isDrawing && !revealed){
    $("#wheelBall").textContent = "Balotera lista";
    $("#wheelCategory").textContent = "Presiona “Sacar balota”, observa la balotera y luego responde la pregunta.";
    const text = $("#boardAnimText");
    if(text) text.innerHTML = "La balota se mostrará con su <b>letra y número</b> antes de abrir la pregunta. Las expresiones matemáticas se renderizan con <b>LaTeX + MathJax</b>.";
  }
  $$(".legend-item").forEach(el => el.classList.toggle("active", cat && el.dataset.key === cat.key));
}


function renderLegend(){
  $("#categoryLegend").innerHTML = TRIVIAL_CATEGORIES.map(c => `
    <div class="legend-item" data-key="${c.key}" style="--cat:${c.color}">
      <span class="legend-swatch"></span>
      <div><b>${c.short} · ${c.label}</b><br><small>${c.description}</small></div>
    </div>
  `).join("");
}

function renderFigures(){
  $("#figuresPanel").innerHTML = state.figures.map(fig => `
    <div class="figure-card ${fig.completed ? "complete" : ""}">
      <div class="figure-top">
        <b>${fig.name}</b>
        <span>${Object.values(fig.wedges).filter(Boolean).length}/6</span>
      </div>
      <div class="cheese">
        ${TRIVIAL_CATEGORIES.map(c => `
          <div class="wedge ${fig.wedges[c.key] ? "filled" : ""}" title="${c.label}" style="--cat:${c.color}">${c.short}</div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function renderBallRail(){
  const drawnByNumber = new Map(state.drawn.map(d => [d.ballNumber, d]));
  const all = [...state.drawn, ...state.deck.map(d => ({ballNumber:d.ballNumber, categoryKey:d.categoryKey, status:"future"}))]
    .sort((a,b)=>a.ballNumber-b.ballNumber);
  $("#ballRail").innerHTML = all.map(b => {
    const cat = TRIVIAL_CATEGORIES.find(c=>c.key===b.categoryKey) || TRIVIAL_CATEGORIES[0];
    const status = b.status === "correct" ? "correct" : b.status === "wrong" ? "wrong" : drawnByNumber.has(b.ballNumber) ? "drawn" : "";
    const label = `${cat.short}${String(b.ballNumber).padStart(2,"0")}`;
    return `<div class="rail-ball ${b.status !== "future" ? "drawn" : ""} ${status}" style="--cat:${cat.color}" title="${label} · ${cat.label}">${b.ballNumber}</div>`;
  }).join("");
}

function renderLog(){
  if(state.logs.length === 0){
    $("#gameLog").textContent = "Aún no se ha sacado ninguna balota.";
    return;
  }
  $("#gameLog").innerHTML = [...state.logs].reverse().slice(0,12).map(l => `
    <div class="log-item">
      <b>Balota ${l.ball}</b> · ${l.category} · ${l.figure} ·
      ${l.correct ? "✅ acierto" : "❌ incorrecta"}<br>
      <small>${l.prompt}</small>
    </div>
  `).join("");
}

function showLockFeedback(message){
  $("#lockFeedback").textContent = message;
}

async function unlockInitial(){
  state.unlocked = true;
  showScreen("setupScreen");
  renderSetup();
  toast("Modo práctica libre activado.");
}

function backToLock(){
  // En práctica libre no hay pantalla de acceso; este botón solo vuelve a la configuración.
  showScreen("setupScreen");
}

function maybeSecurityViolation(reason){
  // Modo práctica libre: cambiar de pestaña, salir de pantalla completa,
  // imprimir, usar atajos o abrir el menú contextual nunca bloquea el juego.
  return;
}

function securityViolation(reason){
  return;
}

async function unlockSecurity(){
  state.blocked = false;
  document.body.classList.remove("security-locked");
  $("#securityModal").classList.add("hidden");
  toast("Modo práctica libre: no hay bloqueo.");
}

function cancelQuiz(reason){
  // Conservado solo por compatibilidad con versiones antiguas; ya no se usa.
  finishGame(reason || "Partida finalizada.");
}


function registerCurrentQuestionAsUnanswered(reason="Partida finalizada por el docente."){
  if(!state.current || state.questionStatus === "answered") return;
  clearInterval(state.questionTimer);
  const cur = state.current;
  const q = cur.question;
  state.questionStatus = "answered";
  state.answered++;
  const drawnRecord = state.drawn.find(d => d.ballNumber === cur.ballNumber);
  if(drawnRecord) drawnRecord.status = "wrong";
  const log = {
    number: state.answered,
    ball: cur.ballNumber,
    category: cur.category.label,
    figure: state.figures[cur.targetFigure].name,
    prompt: stripHtml(q.prompt),
    selected: "Partida finalizada sin respuesta",
    correct: false,
    explanation: stripHtml(q.explanation || ""),
    timeRemaining: Math.max(0, state.questionRemaining || 0),
    timestamp: new Date().toLocaleString("es-CO"),
    closureReason: reason
  };
  state.logs.push(log);
  updateDashboard();
  renderFigures();
  renderBallRail();
  renderLog();
}

function finishGame(reason="Partida finalizada."){
  if(state.ended && state.reportAutoDownloaded) return;
  registerCurrentQuestionAsUnanswered(reason);
  $("#securityModal").classList.add("hidden");
  $("#drawAnimationModal")?.classList.add("hidden");
  $("#questionModal").classList.add("hidden");
  $("#figureModal").classList.add("hidden");
  state.isDrawing = false;
  state.ballRevealed = false;
  document.body.classList.remove("security-locked");
  state.ended = true;
  state.blocked = false;
  clearInterval(state.elapsedTimer);
  clearInterval(state.questionTimer);
  state.allowFullscreenExit = true;
  $("#drawBtn").disabled = true;
  $("#finishBtn").disabled = true;
  generateReport(reason);
  showScreen("reportScreen");
  downloadPdfReport(reason, true);
  exitFullscreenSafe();
  updateFullscreenButton();
}

function generateReport(reason){
  const accuracy = state.answered ? (state.correct/state.answered*100) : 0;
  const figCount = completedFigures();
  const finalGrade = grade();
  const categoryRows = TRIVIAL_CATEGORIES.map(c => {
    const s = state.categoryStats[c.key];
    const pct = s.asked ? Math.round(s.correct/s.asked*100) : 0;
    return `<tr><td>${c.label}</td><td>${s.asked}</td><td>${s.correct}</td><td>${pct}%</td></tr>`;
  }).join("");
  const logRows = state.logs.map(l => `
    <tr>
      <td>${l.number}</td>
      <td>${l.ball}</td>
      <td>${l.category}</td>
      <td>${l.figure}</td>
      <td>${l.correct ? "Acierto" : "Incorrecta"}</td>
      <td>${l.selected}</td>
      <td>${l.prompt}</td>
    </tr>
  `).join("");
  const secRows = state.securityEvents.length ? state.securityEvents.map(e => `
    <tr><td>${e.time}</td><td>${e.warning}/3</td><td>${e.reason}</td></tr>
  `).join("") : `<tr><td colspan="3">No se registraron advertencias de seguridad.</td></tr>`;
  const weakest = [...TRIVIAL_CATEGORIES].sort((a,b) => {
    const sa = state.categoryStats[a.key], sb = state.categoryStats[b.key];
    const pa = sa.asked ? sa.correct/sa.asked : 1;
    const pb = sb.asked ? sb.correct/sb.asked : 1;
    return pa - pb;
  }).slice(0,2).map(c=>c.label).join(" y ");
  $("#reportContent").innerHTML = `
    <h1>Informe final · Bingo Trivial Pursuit</h1>
    <p><b>Estudiante/equipo:</b> ${state.playerName}</p>
    <p><b>Resultado:</b> ${reason}</p>
    <p><b>Fecha:</b> ${new Date().toLocaleString("es-CO")}</p>
    <div class="report-grid">
      <div class="report-stat"><span>Nota final</span><b>${finalGrade.toFixed(2)}/5.0</b></div>
      <div class="report-stat"><span>Aciertos</span><b>${state.correct}/${state.answered}</b></div>
      <div class="report-stat"><span>Precisión</span><b>${accuracy.toFixed(1)}%</b></div>
      <div class="report-stat"><span>Figuras</span><b>${figCount}/3</b></div>
      <div class="report-stat"><span>Balotas jugadas</span><b>${state.drawn.length}/60</b></div>
      <div class="report-stat"><span>Tiempo jugado</span><b>${fmtTime(state.elapsed)}</b></div>
      <div class="report-stat"><span>Modo</span><b>Práctica libre</b></div>
      <div class="report-stat"><span>Estado</span><b>Válido</b></div>
    </div>
    <h2>Cálculo de la nota</h2>
    <p>
      Nota = 2 × tasa de aciertos + número de figuras completadas.
      En esta partida: 2 × ${state.answered ? (state.correct/state.answered).toFixed(3) : "0.000"} + ${figCount}
      = <b>${grade().toFixed(2)}</b>.
    </p>
    <h2>Desempeño por categoría</h2>
    <table class="report-table"><thead><tr><th>Categoría</th><th>Preguntas</th><th>Aciertos</th><th>Precisión</th></tr></thead><tbody>${categoryRows}</tbody></table>
    <h2>Plan de mejora</h2>
    <div class="plan-box">
      <b>Recomendación principal:</b> reforzar ${weakest || "las categorías con menor precisión"}.
      Repasar definiciones, hacer dos ejercicios de lectura de grafos por matriz de adyacencia,
      resolver un ejemplo de camino mínimo con Dijkstra y comparar Prim/Kruskal en al menos dos grafos ponderados.
    </div>
    <h2>Modo de práctica</h2>
    <div class="plan-box">Esta versión no usa contraseñas, bloqueos, advertencias ni anulación automática. El informe registra únicamente el desempeño académico de la práctica.</div>
    <h2>Registro de preguntas</h2>
    <table class="report-table"><thead><tr><th>#</th><th>Balota</th><th>Categoría</th><th>Figura</th><th>Resultado</th><th>Respuesta</th><th>Pregunta</th></tr></thead><tbody>${logRows || `<tr><td colspan="7">No hubo preguntas respondidas.</td></tr>`}</tbody></table>
  `;
}


function cleanPdfText(value){
  return String(value ?? "")
    .replaceAll("×", "x")
    .replaceAll("·", "-")
    .replaceAll("≤", "<=")
    .replaceAll("≥", ">=")
    .replaceAll("−", "-")
    .replaceAll("–", "-")
    .replaceAll("—", "-")
    .replaceAll("∞", "infinito")
    .replaceAll("✓", "ok")
    .replaceAll("✗", "x")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function wrapPdfLine(text, maxChars=92){
  const clean = cleanPdfText(text);
  if(clean.length <= maxChars) return [clean];
  const words = clean.split(" ");
  const lines = [];
  let line = "";
  for(const word of words){
    if((line + " " + word).trim().length > maxChars){
      if(line) lines.push(line);
      line = word.length > maxChars ? word.slice(0, maxChars) : word;
    } else {
      line = (line + " " + word).trim();
    }
  }
  if(line) lines.push(line);
  return lines;
}

function pdfEscape(text){
  return cleanPdfText(text).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildPdfLines(reason){
  const accuracy = state.answered ? (state.correct/state.answered*100) : 0;
  const figCount = completedFigures();
  const finalGrade = grade();
  const lines = [];
  lines.push({text:"Informe final - Bingo Trivial Pursuit", size:18, gap:22});
  lines.push({text:`Estudiante/equipo: ${state.playerName}`, size:11});
  lines.push({text:`Resultado: ${reason}`, size:11});
  lines.push({text:`Fecha: ${new Date().toLocaleString("es-CO")}`, size:11, gap:18});
  lines.push({text:`Nota final: ${finalGrade.toFixed(2)}/5.0`, size:14, gap:18});
  lines.push({text:`Aciertos: ${state.correct}/${state.answered} | Precision: ${accuracy.toFixed(1)}% | Figuras: ${figCount}/3 | Balotas jugadas: ${state.drawn.length}/60`, size:10});
  lines.push({text:`Tiempo jugado: ${fmtTime(state.elapsed)} | Modo: Practica libre | Estado: Valido`, size:10, gap:18});
  lines.push({text:"Calculo de la nota", size:13, gap:16});
  lines.push({text:`Nota = 2 x tasa de aciertos + numero de figuras completadas. En esta partida: 2 x ${state.answered ? (state.correct/state.answered).toFixed(3) : "0.000"} + ${figCount} = ${grade().toFixed(2)}.`, size:10, gap:18});
  lines.push({text:"Desempeno por categoria", size:13, gap:16});
  TRIVIAL_CATEGORIES.forEach(c => {
    const s = state.categoryStats[c.key];
    const pct = s.asked ? (s.correct/s.asked*100).toFixed(1) : "0.0";
    lines.push({text:`- ${c.label}: ${s.correct}/${s.asked} aciertos (${pct}%)`, size:10});
  });
  const weakest = [...TRIVIAL_CATEGORIES].sort((a,b) => {
    const sa = state.categoryStats[a.key], sb = state.categoryStats[b.key];
    const pa = sa.asked ? sa.correct/sa.asked : 1;
    const pb = sb.asked ? sb.correct/sb.asked : 1;
    return pa - pb;
  }).slice(0,2).map(c=>c.label).join(" y ");
  lines.push({text:"Plan de mejora", size:13, gap:16});
  lines.push({text:`Reforzar ${weakest || "las categorias con menor precision"}. Repasar definiciones, hacer ejercicios con matriz de adyacencia, resolver caminos minimos con Dijkstra y comparar Prim/Kruskal en grafos ponderados.`, size:10, gap:18});
  lines.push({text:"Modo de practica", size:13, gap:16});
  lines.push({text:"Version libre: sin contrasenas, bloqueos, advertencias ni anulacion automatica.", size:10, gap:18});
  lines.push({text:"Registro de preguntas", size:13, gap:16});
  if(state.logs.length){
    state.logs.forEach(l => {
      lines.push({text:`${l.number}. Balota ${l.ball} | ${l.category} | ${l.figure} | ${l.correct ? "Acierto" : "Incorrecta"}`, size:9});
      lines.push({text:`Respuesta: ${l.selected}`, size:9});
      lines.push({text:`Pregunta: ${l.prompt}`, size:9});
      if(l.explanation) lines.push({text:`Explicacion: ${l.explanation}`, size:9, gap:14});
    });
  } else {
    lines.push({text:"No hubo preguntas respondidas.", size:10});
  }
  return lines;
}

function makePdfBlob(items){
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const marginX = 42;
  const bottom = 52;
  let y = pageHeight - 50;
  const pages = [[]];
  const addPage = () => { pages.push([]); y = pageHeight - 50; };
  const addText = (text, size=10, gap=13, indent=0) => {
    const maxChars = Math.max(32, Math.floor(98 - indent*1.6 - Math.max(0,size-10)*4));
    for(const line of wrapPdfLine(text, maxChars)){
      if(y < bottom) addPage();
      const x = marginX + indent;
      pages[pages.length-1].push(`BT /F1 ${size} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td (${pdfEscape(line)}) Tj ET`);
      y -= gap;
    }
  };
  items.forEach(item => addText(item.text, item.size || 10, item.gap || 13, item.indent || 0));
  pages.forEach((cmds, index) => {
    cmds.push(`BT /F1 8 Tf 500.00 28.00 Td (Pagina ${index+1}/${pages.length}) Tj ET`);
  });

  const objects = [];
  const addObj = body => { objects.push(body); return objects.length; };
  const catalogId = addObj("<< /Type /Catalog /Pages 2 0 R >>");
  const pagesId = addObj("PAGES_PLACEHOLDER");
  const fontId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const pageIds = [];
  const streamIds = [];
  for(const page of pages){
    const stream = page.join("\n");
    const streamId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageId = addObj(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${streamId} 0 R >>`);
    streamIds.push(streamId);
    pageIds.push(pageId);
  }
  objects[pagesId-1] = `<< /Type /Pages /Kids [${pageIds.map(id=>`${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((body, i) => {
    offsets.push(pdf.length);
    pdf += `${i+1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefAt = pdf.length;
  pdf += `xref\n0 ${objects.length+1}\n0000000000 65535 f \n`;
  for(let i=1;i<=objects.length;i++) pdf += `${String(offsets[i]).padStart(10,"0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length+1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefAt}\n%%EOF`;
  return new Blob([pdf], {type:"application/pdf"});
}

function downloadPdfReport(reason="Partida finalizada.", automatic=false){
  if(automatic && state.reportAutoDownloaded) return;
  const items = buildPdfLines(reason);
  const blob = makePdfBlob(items);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = new Date().toISOString().slice(0,19).replace(/[T:]/g,"-");
  a.href = url;
  a.download = `informe-bingo-trivial-grafos-${stamp}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  if(automatic) state.reportAutoDownloaded = true;
  toast(automatic ? "Informe PDF descargado automaticamente." : "Informe PDF descargado.");
}

function downloadCsv(){
  const rows = [
    ["#", "Balota", "Categoria", "Figura", "Resultado", "Respuesta", "Pregunta", "Explicacion", "Fecha"],
    ...state.logs.map(l => [l.number,l.ball,l.category,l.figure,l.correct?"Acierto":"Incorrecta",l.selected,l.prompt,l.explanation,l.timestamp])
  ];
  const csv = rows.map(r => r.map(escapeCsv).join(",")).join("\n");
  const blob = new Blob([csv], {type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "informe-bingo-trivial-grafos.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function resetAll(){
  state.allowFullscreenExit = true;
  location.reload();
}

function diagramSvg(key){
  const common=`font-family='Inter, Arial' font-size='13' font-weight='800' text-anchor='middle'`;
  const node=(x,y,l)=>`<circle cx='${x}' cy='${y}' r='18' fill='#0b1026' stroke='#8dfbff' stroke-width='2'/><text x='${x}' y='${y+5}' ${common} fill='white'>${l}</text>`;
  const edge=(x1,y1,x2,y2,w)=>`<line x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}' stroke='#64748b' stroke-width='4' stroke-linecap='round'/><text x='${(x1+x2)/2}' y='${(y1+y2)/2-8}' ${common} fill='#b45309'>${w}</text>`;
  const diagrams={
    shortest1:`<svg viewBox='0 0 430 190'>${edge(55,95,135,40,2)}${edge(55,95,210,105,5)}${edge(135,40,210,105,1)}${edge(135,40,290,40,4)}${edge(210,105,290,40,2)}${edge(210,105,350,150,6)}${edge(290,40,350,150,1)}${node(55,95,'A')}${node(135,40,'B')}${node(210,105,'C')}${node(290,40,'D')}${node(350,150,'Z')}</svg>`,
    localFail:`<svg viewBox='0 0 430 170'>${edge(60,85,160,35,1)}${edge(160,35,290,35,100)}${edge(290,35,370,85,1)}${edge(60,85,180,135,4)}${edge(180,135,370,85,4)}${node(60,85,'A')}${node(160,35,'B')}${node(290,35,'C')}${node(180,135,'D')}${node(370,85,'Z')}</svg>`,
    shortest2:`<svg viewBox='0 0 430 170'>${edge(60,85,145,40,1)}${edge(145,40,255,40,2)}${edge(255,40,365,85,2)}${edge(60,85,200,135,6)}${edge(200,135,365,85,3)}${edge(60,85,365,85,10)}${node(60,85,'A')}${node(145,40,'B')}${node(255,40,'C')}${node(365,85,'D')}${node(200,135,'E')}</svg>`,
    mst1:`<svg viewBox='0 0 430 190'>${edge(80,55,220,55,3)}${edge(80,55,150,145,1)}${edge(220,55,150,145,2)}${edge(220,55,330,145,4)}${edge(150,145,330,145,5)}${node(80,55,'A')}${node(220,55,'B')}${node(150,145,'C')}${node(330,145,'D')}</svg>`,
    mst2:`<svg viewBox='0 0 430 190'>${edge(100,45,310,45,2)}${edge(310,45,310,145,2)}${edge(310,145,100,145,2)}${edge(100,145,100,45,2)}${edge(100,45,310,145,3)}${edge(310,45,100,145,3)}${node(100,45,'A')}${node(310,45,'B')}${node(310,145,'C')}${node(100,145,'D')}</svg>`,
    mst3:`<svg viewBox='0 0 430 190'>${edge(60,95,130,40,4)}${edge(60,95,130,150,3)}${edge(130,40,230,40,2)}${edge(130,150,230,150,6)}${edge(230,40,350,95,5)}${edge(230,150,350,95,1)}${edge(130,40,130,150,7)}${edge(230,40,230,150,2)}${node(60,95,'A')}${node(130,40,'B')}${node(130,150,'C')}${node(230,40,'D')}${node(230,150,'E')}${node(350,95,'F')}</svg>`,
    bipartite23:`<svg viewBox='0 0 430 190'>${[65,125].map(y=>[60,95,130].map(y2=>`<line x1='145' y1='${y}' x2='295' y2='${y2}' stroke='#64748b' stroke-width='3'/>`).join('')).join('')}${node(145,65,'u1')}${node(145,125,'u2')}${node(295,60,'v1')}${node(295,95,'v2')}${node(295,130,'v3')}</svg>`,
    complete4:`<svg viewBox='0 0 430 190'>${edge(115,50,315,50,'')}${edge(315,50,315,145,'')}${edge(315,145,115,145,'')}${edge(115,145,115,50,'')}${edge(115,50,315,145,'')}${edge(315,50,115,145,'')}${node(115,50,'1')}${node(315,50,'2')}${node(315,145,'3')}${node(115,145,'4')}</svg>`
  };
  return diagrams[key] || "";
}

function bindEvents(){
  const on = (selector, event, handler) => {
    const el = $(selector);
    if(el) el.addEventListener(event, handler);
  };

  on("#unlockBtn", "click", unlockInitial);
  on("#backLockBtn", "click", backToLock);
  on("#startBtn", "click", startGame);
  on("#drawBtn", "click", drawBall);
  on("#fullscreenBtn", "click", requestFullscreenSafe);
  on("#menuBtn", "click", backToMenu);
  on("#replayBtn", "click", replayGame);
  on("#finishBtn", "click", () => finishGame("El jugador finalizó la práctica."));
  on("#modalFinishBtn", "click", () => finishGame("El jugador finalizó la práctica durante una pregunta."));
  on("#pauseQuestionBtn", "click", pauseQuestion);
  on("#resumeQuestionBtn", "click", resumeQuestion);
  on("#stopQuestionBtn", "click", stopQuestion);
  on("#modalPauseBtn", "click", pauseQuestion);
  on("#modalResumeBtn", "click", resumeQuestion);
  on("#modalStopBtn", "click", stopQuestion);
  on("#hintBtn", "click", () => toggleQuestionHint(false));
  on("#continueBtn", "click", continueAfterQuestion);
  const optionsBox = $("#qOptions");
  if(optionsBox){
    optionsBox.addEventListener("click", (event) => {
      const btn = event.target.closest(".option-btn");
      if(!btn || btn.disabled) return;
      const index = parseInt(btn.dataset.index, 10);
      if(Number.isFinite(index)) handleAnswer(index, false);
    });
  }
  on("#closeFigureBtn", "click", () => $("#figureModal").classList.add("hidden"));
  on("#securityUnlockBtn", "click", unlockSecurity);
  on("#printBtn", "click", () => downloadPdfReport("Descarga manual del informe.", false));
  on("#csvBtn", "click", downloadCsv);
  on("#menuReportBtn", "click", backToMenu);
  on("#resetBtn", "click", resetAll);

  // Se solicita pantalla completa para el juego, pero no se registran listeners de bloqueo:
  // si el estudiante sale de pantalla completa o cambia de pestaña, la práctica continúa.
}

if("serviceWorker" in navigator){
  window.addEventListener("load", () => navigator.serviceWorker.register("service-worker.js").catch(()=>{}));
}

setupStars();
renderSetup();
bindEvents();
updateFullscreenButton();
