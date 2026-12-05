// GENERADO por scripts/build-gym-catalog.js — no editar a mano.
// Catálogo basado en openGym (https://github.com/DuarteSantos8/openGym), AGPL-3.0,
// solo con datos de texto (sin sus imágenes, licenciadas aparte).
// Los GIF proceden de Exercises_Dataset (https://github.com/azilRababe/Exercises_Dataset),
// MIT: solo se guardan las URLs de los animaciones, no los archivos.

export type GymDay = 'piernas' | 'pecho' | 'espalda' | 'hombros' | 'brazos' | 'core' | 'cardio' | 'fullbody';

export type GymMachine = {
  id: string;
  name: string;
  day: GymDay;
  group: string;
  icon: string;
};

export type GymExercise = {
  id: string;
  name: string;
  machine: string | null; // id de GymMachine, o null = peso corporal (fallback)
  target: string;
  day: GymDay;
  compound: boolean;
  gif?: string | null; // animación (Exercises_Dataset) si se encontró coincidencia
};

export const GYM_DAYS = [
  {
    "id": "piernas",
    "name": "Piernas",
    "icon": "directions-walk"
  },
  {
    "id": "pecho",
    "name": "Pecho",
    "icon": "fitness-center"
  },
  {
    "id": "espalda",
    "name": "Espalda",
    "icon": "accessibility"
  },
  {
    "id": "hombros",
    "name": "Hombros",
    "icon": "sports-gymnastics"
  },
  {
    "id": "brazos",
    "name": "Brazos",
    "icon": "fitness-center"
  },
  {
    "id": "core",
    "name": "Core",
    "icon": "self-improvement"
  },
  {
    "id": "cardio",
    "name": "Cardio",
    "icon": "directions-run"
  },
  {
    "id": "fullbody",
    "name": "Cuerpo completo",
    "icon": "fitness-center"
  }
] as const;

export const GYM_MACHINES: GymMachine[] = [
  {
    "id": "leg-press",
    "name": "Prensa de piernas",
    "day": "piernas",
    "group": "Piernas",
    "icon": "directions-walk"
  },
  {
    "id": "hack-squat",
    "name": "Sentadilla hack",
    "day": "piernas",
    "group": "Piernas",
    "icon": "directions-walk"
  },
  {
    "id": "squat-machine",
    "name": "Máquina de sentadilla",
    "day": "piernas",
    "group": "Piernas",
    "icon": "directions-walk"
  },
  {
    "id": "belt-squat",
    "name": "Sentadilla con cinturón",
    "day": "piernas",
    "group": "Piernas",
    "icon": "directions-walk"
  },
  {
    "id": "leg-extension",
    "name": "Extensión de cuádriceps",
    "day": "piernas",
    "group": "Piernas",
    "icon": "directions-walk"
  },
  {
    "id": "leg-curl",
    "name": "Curl de pierna",
    "day": "piernas",
    "group": "Piernas",
    "icon": "directions-walk"
  },
  {
    "id": "calf-raise",
    "name": "Máquina de gemelos",
    "day": "piernas",
    "group": "Piernas",
    "icon": "directions-walk"
  },
  {
    "id": "hip-thrust",
    "name": "Máquina de hip thrust",
    "day": "piernas",
    "group": "Piernas",
    "icon": "directions-walk"
  },
  {
    "id": "hip-abduction",
    "name": "Abducción / aducción de cadera",
    "day": "piernas",
    "group": "Piernas",
    "icon": "directions-walk"
  },
  {
    "id": "glute-machine",
    "name": "Patada de glúteo",
    "day": "piernas",
    "group": "Piernas",
    "icon": "directions-walk"
  },
  {
    "id": "chest-press",
    "name": "Press de pecho",
    "day": "pecho",
    "group": "Empuje",
    "icon": "fitness-center"
  },
  {
    "id": "pec-deck",
    "name": "Mariposa (pec deck)",
    "day": "pecho",
    "group": "Empuje",
    "icon": "fitness-center"
  },
  {
    "id": "shoulder-press",
    "name": "Press de hombros",
    "day": "hombros",
    "group": "Empuje",
    "icon": "sports-gymnastics"
  },
  {
    "id": "lateral-raise",
    "name": "Elevación lateral",
    "day": "hombros",
    "group": "Empuje",
    "icon": "sports-gymnastics"
  },
  {
    "id": "triceps-machine",
    "name": "Extensión de tríceps / fondos",
    "day": "brazos",
    "group": "Empuje",
    "icon": "fitness-center"
  },
  {
    "id": "lat-pulldown",
    "name": "Jalón al pecho",
    "day": "espalda",
    "group": "Tirón",
    "icon": "accessibility"
  },
  {
    "id": "seated-row",
    "name": "Remo sentado",
    "day": "espalda",
    "group": "Tirón",
    "icon": "accessibility"
  },
  {
    "id": "t-bar-row",
    "name": "Remo en T",
    "day": "espalda",
    "group": "Tirón",
    "icon": "accessibility"
  },
  {
    "id": "biceps-curl",
    "name": "Curl de bíceps",
    "day": "brazos",
    "group": "Tirón",
    "icon": "fitness-center"
  },
  {
    "id": "back-extension",
    "name": "Hiperextensión de espalda",
    "day": "espalda",
    "group": "Tirón",
    "icon": "accessibility"
  },
  {
    "id": "smith",
    "name": "Máquina Smith",
    "day": "fullbody",
    "group": "Smith y asistidos",
    "icon": "fitness-center"
  },
  {
    "id": "assisted-pullup",
    "name": "Dominadas asistidas",
    "day": "espalda",
    "group": "Smith y asistidos",
    "icon": "accessibility"
  },
  {
    "id": "ab-machine",
    "name": "Máquina de abdominales",
    "day": "core",
    "group": "Otros",
    "icon": "self-improvement"
  },
  {
    "id": "push-sled",
    "name": "Carro de empuje",
    "day": "cardio",
    "group": "Otros",
    "icon": "directions-run"
  },
  {
    "id": "cardio",
    "name": "Cardio (cinta, bici, remo)",
    "day": "cardio",
    "group": "Otros",
    "icon": "directions-run"
  },
  {
    "id": "pilates",
    "name": "Reformer de Pilates",
    "day": "fullbody",
    "group": "Otros",
    "icon": "fitness-center"
  },
  {
    "id": "other",
    "name": "Otras máquinas",
    "day": "fullbody",
    "group": "Otros",
    "icon": "fitness-center"
  }
];

export const GYM_EXERCISES: GymExercise[] = [
  {
    "id": "0009",
    "name": "fondos para pecho asistidos (de rodillas)",
    "machine": "assisted-pullup",
    "target": "Pectoral",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Assisted-Chest-Dip.gif"
  },
  {
    "id": "1222",
    "name": "dominadas asistidas supinas con agarre cerrado",
    "machine": "assisted-pullup",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Close-Grip-Chin-Up.gif"
  },
  {
    "id": "0015",
    "name": "dominadas asistidas con agarre cerrado paralelo",
    "machine": "assisted-pullup",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "0017",
    "name": "dominadas asistidas",
    "machine": "assisted-pullup",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Assisted-Pull-up.gif"
  },
  {
    "id": "1027",
    "name": "prensa de pierna a una pierna asistida",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Lever-Assisted-Leg-Press.gif"
  },
  {
    "id": "1431",
    "name": "dominada supina de pie asistida",
    "machine": "assisted-pullup",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/03/Chin-Up.gif"
  },
  {
    "id": "1432",
    "name": "dominada de pie asistida",
    "machine": "assisted-pullup",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Pull-up.gif"
  },
  {
    "id": "1028",
    "name": "fondos de tríceps de pie asistidos",
    "machine": "assisted-pullup",
    "target": "Tríceps",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Overhand-Triceps-Dip.gif"
  },
  {
    "id": "0019",
    "name": "fondos de tríceps asistidos (de rodillas)",
    "machine": "assisted-pullup",
    "target": "Tríceps",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Overhand-Triceps-Dip.gif"
  },
  {
    "id": "2364",
    "name": "fondos para pecho asistidos con agarre abierto (de rodillas)",
    "machine": "assisted-pullup",
    "target": "Pectoral",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "10193",
    "name": "burpee con empuje de trineo",
    "machine": "push-sled",
    "target": "Sistema cardiovascular",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "2331",
    "name": "bicicleta elíptica",
    "machine": "cardio",
    "target": "Sistema cardiovascular",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "10639",
    "name": "abdominal completo en banco ghd",
    "machine": "back-extension",
    "target": "Abdomen",
    "day": "espalda",
    "compound": false,
    "gif": null
  },
  {
    "id": "4762",
    "name": "extensión de cadera en banco de glúteos e isquios",
    "machine": "back-extension",
    "target": "Glúteos",
    "day": "espalda",
    "compound": false,
    "gif": null
  },
  {
    "id": "4763",
    "name": "abdominal y giro ruso en banco de glúteos e isquios",
    "machine": "back-extension",
    "target": "Oblicuos",
    "day": "espalda",
    "compound": false,
    "gif": null
  },
  {
    "id": "4764",
    "name": "hiperextensión con giro en banco de glúteos e isquios",
    "machine": "back-extension",
    "target": "Columna",
    "day": "espalda",
    "compound": false,
    "gif": null
  },
  {
    "id": "4890",
    "name": "elevación de glúteos e isquios con brazos extendidos",
    "machine": "back-extension",
    "target": "Isquiotibiales",
    "day": "espalda",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/07/Glute-Ham-Raise.gif"
  },
  {
    "id": "4765",
    "name": "hiperextensión a una pierna en banco de glúteos e isquios",
    "machine": "back-extension",
    "target": "Glúteos",
    "day": "espalda",
    "compound": false,
    "gif": null
  },
  {
    "id": "6554",
    "name": "abdominal en máquina glúteo-isquio",
    "machine": "back-extension",
    "target": "Abdomen",
    "day": "espalda",
    "compound": false,
    "gif": null
  },
  {
    "id": "1383",
    "name": "elevación de gemelos en hack",
    "machine": "hack-squat",
    "target": "Gemelos",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Hack-Squat-Calf-Raise.gif"
  },
  {
    "id": "1384",
    "name": "elevación de gemelos a una pierna en hack",
    "machine": "hack-squat",
    "target": "Gemelos",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Hack-Machine-One-Leg-Calf-Raise.gif"
  },
  {
    "id": "5583",
    "name": "abdominal en máquina ab coaster",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/07/Ab-Coaster-Machine.gif"
  },
  {
    "id": "6561",
    "name": "balanceo abdominal en máquina",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": null
  },
  {
    "id": "5349",
    "name": "elevación de pierna con abducción en máquina",
    "machine": "hip-abduction",
    "target": "Abductores",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lying-Leg-Raise.gif"
  },
  {
    "id": "2746",
    "name": "sentadilla con abducción en máquina",
    "machine": "hip-abduction",
    "target": "Abductores",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "2747",
    "name": "empuje de aducción en máquina",
    "machine": "hip-abduction",
    "target": "Aductores",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "1032",
    "name": "curl de bíceps alterno en máquina",
    "machine": "biceps-curl",
    "target": "Bíceps",
    "day": "brazos",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/seated-biceps-curl.gif"
  },
  {
    "id": "1874",
    "name": "extensión de pierna alternada en máquina (con discos)",
    "machine": "leg-extension",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/LEG-EXTENSION.gif"
  },
  {
    "id": "2287",
    "name": "prensa de piernas alternada en máquina",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2015/11/Leg-Press.gif"
  },
  {
    "id": "0571",
    "name": "remo sentado alternado con agarre cerrado en máquina",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "3096",
    "name": "remo sentado alternado con agarre cerrado en máquina (con discos)",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "8375",
    "name": "prensa de piernas angulada en máquina",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2015/11/Leg-Press.gif"
  },
  {
    "id": "9387",
    "name": "prensa de pierna angulada a una pierna en máquina",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Lever-Assisted-Leg-Press.gif"
  },
  {
    "id": "0572",
    "name": "dominadas asistidas supinas",
    "machine": "assisted-pullup",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/03/Chin-Up.gif"
  },
  {
    "id": "2749",
    "name": "prensa de piernas asistida en máquina",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2015/11/Leg-Press.gif"
  },
  {
    "id": "0573",
    "name": "extensión lumbar en máquina",
    "machine": "back-extension",
    "target": "Columna",
    "day": "espalda",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/seated-back-extension.gif"
  },
  {
    "id": "2266",
    "name": "extensión de espalda en máquina v. 2",
    "machine": "back-extension",
    "target": "Columna",
    "day": "espalda",
    "compound": false,
    "gif": null
  },
  {
    "id": "4213",
    "name": "press de pecho con banda elástica en máquina",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Chest-Press.gif"
  },
  {
    "id": "10328",
    "name": "sentadilla búlgara con cinturón en máquina",
    "machine": "belt-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Dumbbell-Bulgarian-Split-Squat.gif"
  },
  {
    "id": "9866",
    "name": "peso muerto con cinturón en máquina (barra recta)",
    "machine": "belt-squat",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "9865",
    "name": "peso muerto con cinturón en máquina (barra V)",
    "machine": "belt-squat",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "9494",
    "name": "peso muerto rumano con cinturón en máquina",
    "machine": "belt-squat",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Romanian-Deadlift.gif"
  },
  {
    "id": "9876",
    "name": "peso muerto rumano con cinturón en máquina (barra recta)",
    "machine": "belt-squat",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "9877",
    "name": "peso muerto rumano con cinturón en máquina (barra V)",
    "machine": "belt-squat",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "11529",
    "name": "peso muerto rumano a una pierna con cinturón en máquina",
    "machine": "belt-squat",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Kettlebell-Single-Leg-Deadlift.gif"
  },
  {
    "id": "2950",
    "name": "sentadilla con cinturón en máquina",
    "machine": "belt-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/01/belt-squat.gif"
  },
  {
    "id": "11055",
    "name": "peso muerto sumo con cinturón en máquina (barra v)",
    "machine": "belt-squat",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "9493",
    "name": "sentadilla sumo con cinturón en máquina",
    "machine": "belt-squat",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-sumo-squat.gif"
  },
  {
    "id": "6514",
    "name": "remo inclinado con agarre neutro en máquina (con apoyo de pecho)",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "6513",
    "name": "remo inclinado en máquina (con apoyo de pecho)",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bent-Over-Row.gif"
  },
  {
    "id": "10866",
    "name": "remo inclinado a un brazo en máquina enfocado en dorsales",
    "machine": "t-bar-row",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "6515",
    "name": "remo inclinado a un brazo con agarre neutro en máquina (con apoyo de pecho)",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "6517",
    "name": "remo inclinado a un brazo con agarre abierto en máquina (con apoyo de pecho)",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "6516",
    "name": "remo inclinado con agarre abierto en máquina (con apoyo de pecho)",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/02/Wide-Grip-Barbell-Bent-Over-Row-Plus.gif"
  },
  {
    "id": "4899",
    "name": "remo inclinado con agarre abierto en máquina (con discos)",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bent-Over-Row.gif"
  },
  {
    "id": "3200",
    "name": "remo inclinado con barra V en máquina",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bent-Over-Row.gif"
  },
  {
    "id": "0575",
    "name": "curl de bíceps en máquina",
    "machine": "biceps-curl",
    "target": "Bíceps",
    "day": "brazos",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/06/Seated-Bicep-Curl-With-Resistance-Band.gif"
  },
  {
    "id": "4336",
    "name": "curl de bíceps en máquina",
    "machine": "biceps-curl",
    "target": "Bíceps",
    "day": "brazos",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Biceps-Curl.gif"
  },
  {
    "id": "1863",
    "name": "jalón trasero en polea con palanca",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/08/Lever-Cable-Rear-Pulldown.gif"
  },
  {
    "id": "1862",
    "name": "press de hombros en polea con palanca",
    "machine": "shoulder-press",
    "target": "Deltoides frontal",
    "day": "hombros",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Shoulder-Press.gif"
  },
  {
    "id": "2289",
    "name": "prensa de gemelos en máquina",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Seated-Calf-Press-on-Leg-Press-Machine.gif"
  },
  {
    "id": "1220",
    "name": "elevación de gemelos en máquina (máquina de press de banca)",
    "machine": "chest-press",
    "target": "Gemelos",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Bench-Press-Machine-Standing-Calf-Raise.gif"
  },
  {
    "id": "1038",
    "name": "sentadilla en silla en máquina",
    "machine": "squat-machine",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0577",
    "name": "press de pecho en máquina",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Chest-Press.gif"
  },
  {
    "id": "0576",
    "name": "press de pecho en máquina (con discos)",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Chest-Press.gif"
  },
  {
    "id": "1455",
    "name": "press de pecho en máquina v. 2",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": null
  },
  {
    "id": "2277",
    "name": "press de pecho en máquina v. 4",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": null
  },
  {
    "id": "6881",
    "name": "jalón al pecho cruzado en máquina",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lat-Pulldown.gif"
  },
  {
    "id": "3344",
    "name": "cruces en máquina",
    "machine": "pec-deck",
    "target": "Pectoral",
    "day": "pecho",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Lever-Crossovers.gif"
  },
  {
    "id": "0578",
    "name": "peso muerto en máquina",
    "machine": "other",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Lever-Deadlift.gif"
  },
  {
    "id": "1300",
    "name": "press de pecho declinado en máquina",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/01/Lever-Decline-Chest-Press.gif"
  },
  {
    "id": "2278",
    "name": "press de pecho declinado en máquina v. 2",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/08/Decline-Chest-Press-Machine.gif"
  },
  {
    "id": "1858",
    "name": "abdominal declinado en máquina",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Decline-Sit-up.gif"
  },
  {
    "id": "1253",
    "name": "elevación de gemelos burro en máquina",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Lever-Donkey-Calf-Raise.gif"
  },
  {
    "id": "0579",
    "name": "jalón frontal en máquina",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Front-Pulldown.gif"
  },
  {
    "id": "1039",
    "name": "sentadilla completa en máquina",
    "machine": "squat-machine",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "6601",
    "name": "press de glúteos en máquina",
    "machine": "glute-machine",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "6733",
    "name": "buenos días en máquina hack squat",
    "machine": "hack-squat",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0580",
    "name": "encogimientos sin agarre en máquina",
    "machine": "other",
    "target": "Trapecios",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Gripless-Shrug.gif"
  },
  {
    "id": "1439",
    "name": "encogimientos sin agarre en máquina v. 2",
    "machine": "other",
    "target": "Trapecios",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "2288",
    "name": "fortalecedor de agarre en máquina",
    "machine": "other",
    "target": "Antebrazos",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "5516",
    "name": "sentadilla hack en máquina",
    "machine": "hack-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/10/Reverse-Hack-Squat.gif"
  },
  {
    "id": "1615",
    "name": "curl predicador con agarre martillo en máquina",
    "machine": "biceps-curl",
    "target": "Bíceps",
    "day": "brazos",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Dumbbell-Preacher-Hammer-Curl.gif"
  },
  {
    "id": "0581",
    "name": "remo alto en máquina",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/06/Lever-High-Row.gif"
  },
  {
    "id": "2662",
    "name": "remo alto en máquina (con discos) v. 2",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "2663",
    "name": "remo alto en máquina (con discos) v. 3",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "2286",
    "name": "extensión de cadera en máquina v. 2",
    "machine": "glute-machine",
    "target": "Glúteos",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "2146",
    "name": "hip thrust en máquina",
    "machine": "hip-thrust",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "7384",
    "name": "hip thrust en máquina (con discos)",
    "machine": "hip-thrust",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "2742",
    "name": "empuje de cadera en máquina (con cajón) v. 2",
    "machine": "hip-thrust",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "2743",
    "name": "empuje de cadera en máquina v. 2",
    "machine": "hip-thrust",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "2147",
    "name": "hip thrust en máquina con banda elástica",
    "machine": "hip-thrust",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "2951",
    "name": "prensa de piernas horizontal en máquina",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/08/Lever-Horizontal-Leg-Press.gif"
  },
  {
    "id": "2611",
    "name": "prensa horizontal a una pierna en máquina",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/08/Lever-Horizontal-Leg-Press.gif"
  },
  {
    "id": "1299",
    "name": "press de pecho inclinado en máquina",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Incline-Chest-Press.gif"
  },
  {
    "id": "2659",
    "name": "press de pecho inclinado en máquina (con discos)",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Incline-Chest-Press.gif"
  },
  {
    "id": "1479",
    "name": "press de pecho inclinado en máquina v. 2",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Incline-Chest-Press.gif"
  },
  {
    "id": "11718",
    "name": "apertura invertida inclinada con pecho apoyado en máquina (con discos)",
    "machine": "pec-deck",
    "target": "Deltoides posterior",
    "day": "pecho",
    "compound": false,
    "gif": null
  },
  {
    "id": "5843",
    "name": "apertura inclinada en máquina",
    "machine": "pec-deck",
    "target": "Pectoral",
    "day": "pecho",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-dumbbell-Fly.gif"
  },
  {
    "id": "1195",
    "name": "press de pecho martillo inclinado en máquina",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Lever-Incline-Hammer-Chest-Press.gif"
  },
  {
    "id": "4371",
    "name": "press de pecho inclinado a un brazo en máquina (con discos)",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/12/One-Arm-Cable-Chest-Press.gif"
  },
  {
    "id": "10867",
    "name": "remo inclinado boca abajo con agarre neutro en máquina",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "10646",
    "name": "remo inclinado boca abajo en máquina",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Incline-Cable-Row.gif"
  },
  {
    "id": "10113",
    "name": "sentadilla isométrica con abducción de cadera en máquina",
    "machine": "hip-abduction",
    "target": "Abductores",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0582",
    "name": "curl femoral de rodillas en máquina",
    "machine": "leg-curl",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Lever-Kneeling-Leg-Curl-.gif"
  },
  {
    "id": "2748",
    "name": "hiperextensión inversa de rodillas en máquina",
    "machine": "glute-machine",
    "target": "Glúteos",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Reverse-Hyperextension-Machine.gif"
  },
  {
    "id": "0583",
    "name": "giro de rodillas en máquina",
    "machine": "ab-machine",
    "target": "Oblicuos",
    "day": "core",
    "compound": false,
    "gif": null
  },
  {
    "id": "1870",
    "name": "jalón lateral en máquina (con discos)",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "0584",
    "name": "elevación lateral en máquina",
    "machine": "lateral-raise",
    "target": "Deltoides lateral",
    "day": "hombros",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Lever-Lateral-Raise.gif"
  },
  {
    "id": "1876",
    "name": "elevación lateral en máquina (con discos)",
    "machine": "lateral-raise",
    "target": "Deltoides lateral",
    "day": "hombros",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lateral-Raise.gif"
  },
  {
    "id": "3343",
    "name": "elevación lateral en máquina v. 2",
    "machine": "lateral-raise",
    "target": "Deltoides lateral",
    "day": "hombros",
    "compound": true,
    "gif": null
  },
  {
    "id": "2665",
    "name": "jalón lateral abierto en máquina",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "0585",
    "name": "extensión de piernas en máquina",
    "machine": "leg-extension",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/LEG-EXTENSION.gif"
  },
  {
    "id": "7327",
    "name": "extensión de piernas en máquina (puntas hacia dentro)",
    "machine": "leg-extension",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "1873",
    "name": "extensión de pierna en máquina (con discos)",
    "machine": "leg-extension",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/LEG-EXTENSION.gif"
  },
  {
    "id": "6523",
    "name": "sentadilla hack lineal en máquina",
    "machine": "hack-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "4214",
    "name": "remo bajo en máquina (con discos)",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Band-Alternating-Low-Row-with-Twist.gif"
  },
  {
    "id": "4062",
    "name": "remo en barra t acostado con banda elástica en máquina",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lever-T-bar-Row.gif"
  },
  {
    "id": "1041",
    "name": "press de pecho acostado en máquina (con discos)",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/08/Lying-Chest-Press-Machine.gif"
  },
  {
    "id": "2276",
    "name": "abdominal acostado en máquina",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Lever-Lying-Crunch.gif"
  },
  {
    "id": "2314",
    "name": "abdominal acostado en máquina v. 2",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": null
  },
  {
    "id": "9676",
    "name": "flexión de rodilla acostado en máquina",
    "machine": "leg-curl",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "0586",
    "name": "curl femoral acostado en máquina",
    "machine": "leg-curl",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/04/Lying-Dumbbell-Leg-Curl.gif"
  },
  {
    "id": "11567",
    "name": "curl de pierna acostado a hiperextensión inversa en máquina",
    "machine": "leg-curl",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/04/Lying-Dumbbell-Leg-Curl.gif"
  },
  {
    "id": "1856",
    "name": "elevación de piernas acostado en máquina (rodillas flexionadas)",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Alternate-Lying-Floor-Leg-Raise.gif"
  },
  {
    "id": "1590",
    "name": "curl de pierna acostado a una pierna en máquina",
    "machine": "leg-curl",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/04/Lying-Dumbbell-Leg-Curl.gif"
  },
  {
    "id": "1194",
    "name": "remo en barra T acostado en máquina",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lever-T-bar-Row.gif"
  },
  {
    "id": "3195",
    "name": "curl femoral 2-1 acostado en máquina",
    "machine": "leg-curl",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/04/Lying-Dumbbell-Leg-Curl.gif"
  },
  {
    "id": "0587",
    "name": "press militar en máquina",
    "machine": "shoulder-press",
    "target": "Deltoides frontal",
    "day": "hombros",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Bodyweight-Military-Press.gif"
  },
  {
    "id": "5326",
    "name": "jalón dorsal con cuerda en máquina multimodo",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "0588",
    "name": "remo sentado con agarre cerrado en máquina",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "3102",
    "name": "remo sentado con agarre cerrado en máquina (con discos)",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "2282",
    "name": "extensión de cuello en máquina (con discos)",
    "machine": "other",
    "target": "Elevador de la escápula",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Lever-Neck-Extension-plate-loaded.gif"
  },
  {
    "id": "2283",
    "name": "flexión lateral izquierda de cuello en máquina (con discos)",
    "machine": "other",
    "target": "Elevador de la escápula",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Lever-Neck-Right-Side-Flexion-plate-loaded.gif"
  },
  {
    "id": "2284",
    "name": "flexión lateral derecha de cuello en máquina (con discos)",
    "machine": "other",
    "target": "Elevador de la escápula",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Lever-Neck-Right-Side-Flexion-plate-loaded.gif"
  },
  {
    "id": "2974",
    "name": "press de pecho a un brazo en máquina (con discos)",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/12/One-Arm-Cable-Chest-Press.gif"
  },
  {
    "id": "5576",
    "name": "press de pecho inclinado a un brazo en máquina (con discos)",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/12/One-Arm-Cable-Chest-Press.gif"
  },
  {
    "id": "1356",
    "name": "remo alto lateral a un brazo en máquina",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/One-arm-Cable-Row.gif"
  },
  {
    "id": "1347",
    "name": "jalón lateral abierto a un brazo en máquina",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/01/Cable-One-Arm-Pulldown.gif"
  },
  {
    "id": "4215",
    "name": "remo bajo a un brazo en máquina (con discos)",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/One-arm-Cable-Row.gif"
  },
  {
    "id": "1235",
    "name": "remo sentado a un brazo en máquina (máquina de remo sentado)",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/One-arm-Cable-Row.gif"
  },
  {
    "id": "0590",
    "name": "press de hombros a un brazo en máquina",
    "machine": "shoulder-press",
    "target": "Deltoides frontal",
    "day": "hombros",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Dumbbell-One-Arm-Shoulder-Press.gif"
  },
  {
    "id": "5815",
    "name": "press de pecho lateral a un brazo en máquina",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/12/One-Arm-Cable-Chest-Press.gif"
  },
  {
    "id": "1571",
    "name": "extensión de pierna a una pierna en máquina",
    "machine": "leg-extension",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/LEG-EXTENSION.gif"
  },
  {
    "id": "6355",
    "name": "press de pecho sentado para exteriores en máquina",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Chest-Press.gif"
  },
  {
    "id": "6356",
    "name": "jalón al pecho sentado para exteriores en máquina",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lat-Pulldown.gif"
  },
  {
    "id": "6354",
    "name": "prensa de piernas sentado para exteriores en máquina",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2015/11/Leg-Press.gif"
  },
  {
    "id": "0591",
    "name": "fondos de tríceps con agarre prono en máquina",
    "machine": "triceps-machine",
    "target": "Tríceps",
    "day": "brazos",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Overhand-Triceps-Dip.gif"
  },
  {
    "id": "7864",
    "name": "extensión de tríceps sobre la cabeza en máquina",
    "machine": "triceps-machine",
    "target": "Tríceps",
    "day": "brazos",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Cable-Rope-Overhead-Triceps-Extension.gif"
  },
  {
    "id": "1029",
    "name": "press de pecho paralelo en máquina",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Chest-Press.gif"
  },
  {
    "id": "1030",
    "name": "apertura en contractora (pec deck) en máquina",
    "machine": "pec-deck",
    "target": "Pectoral",
    "day": "pecho",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Pec-Deck-Fly.gif"
  },
  {
    "id": "4951",
    "name": "sentadilla péndulo en máquina (con discos)",
    "machine": "squat-machine",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/10/Pendulum-Squat.gif"
  },
  {
    "id": "1040",
    "name": "sentadilla pistol en máquina",
    "machine": "squat-machine",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Pistol-Squat.gif"
  },
  {
    "id": "0592",
    "name": "curl predicador en máquina",
    "machine": "biceps-curl",
    "target": "Bíceps",
    "day": "brazos",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Preacher-Curl.gif"
  },
  {
    "id": "1872",
    "name": "curl predicador en máquina (con discos)",
    "machine": "biceps-curl",
    "target": "Bíceps",
    "day": "brazos",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Preacher-Curl.gif"
  },
  {
    "id": "2660",
    "name": "curl predicador en máquina (con discos) v. 2",
    "machine": "biceps-curl",
    "target": "Bíceps",
    "day": "brazos",
    "compound": false,
    "gif": null
  },
  {
    "id": "5299",
    "name": "curl predicador con torso girado en máquina",
    "machine": "biceps-curl",
    "target": "Bíceps",
    "day": "brazos",
    "compound": false,
    "gif": null
  },
  {
    "id": "1614",
    "name": "curl predicador en máquina v. 2",
    "machine": "biceps-curl",
    "target": "Bíceps",
    "day": "brazos",
    "compound": false,
    "gif": null
  },
  {
    "id": "5447",
    "name": "remo sentado con agarre pronado en máquina (con discos)",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "5448",
    "name": "encogimiento con retracción escapular sentado y agarre pronado en máquina (con discos)",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "2285",
    "name": "pullover en máquina",
    "machine": "other",
    "target": "Dorsales",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Lever-Pullover-plate-loaded.gif"
  },
  {
    "id": "4378",
    "name": "remo alto con agarre inverso en máquina (con discos)",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Reverse-Grip-Barbell-Row.gif"
  },
  {
    "id": "2736",
    "name": "jalón lateral con agarre inverso en máquina",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "1616",
    "name": "curl predicador con agarre inverso en máquina",
    "machine": "biceps-curl",
    "target": "Bíceps",
    "day": "brazos",
    "compound": false,
    "gif": null
  },
  {
    "id": "1348",
    "name": "remo vertical con agarre inverso en máquina",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Reverse-Grip-Barbell-Row.gif"
  },
  {
    "id": "0593",
    "name": "hiperextensión inversa en máquina",
    "machine": "glute-machine",
    "target": "Glúteos",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Reverse-Hyperextension-Machine.gif"
  },
  {
    "id": "4174",
    "name": "press de hombros inverso en máquina (con discos)",
    "machine": "shoulder-press",
    "target": "Deltoides posterior",
    "day": "hombros",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Lever-Reverse-Shoulder-Press.gif"
  },
  {
    "id": "1349",
    "name": "remo en T invertido en máquina",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/08/Lever-Reverse-T-Bar-Row.gif"
  },
  {
    "id": "5784",
    "name": "sentadilla hack vertical inversa en máquina",
    "machine": "hack-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/10/Reverse-Hack-Squat.gif"
  },
  {
    "id": "8712",
    "name": "peso muerto rumano en máquina (con discos)",
    "machine": "other",
    "target": "Isquiotibiales",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Romanian-Deadlift.gif"
  },
  {
    "id": "2315",
    "name": "gemelos rotativos en máquina",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "1237",
    "name": "remo en máquina (con discos)",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Cable-Row.gif"
  },
  {
    "id": "5527",
    "name": "apertura posterior inclinado sentado en máquina",
    "machine": "pec-deck",
    "target": "Deltoides posterior",
    "day": "pecho",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/05/Bent-Over-Rear-Delt-Fly-Gymstick.gif"
  },
  {
    "id": "2335",
    "name": "prensa de gemelos sentado en máquina",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Seated-Calf-Press-on-Leg-Press-Machine.gif"
  },
  {
    "id": "7176",
    "name": "prensa de gemelos sentado en máquina v. 2",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0594",
    "name": "elevación de gemelos sentado en máquina",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Seated-Calf-Raise.gif"
  },
  {
    "id": "2666",
    "name": "elevación de gemelos sentado en máquina (con discos) v. 2",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "1452",
    "name": "abdominal sentado en máquina",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Standing-Cable-Crunch.gif"
  },
  {
    "id": "0595",
    "name": "abdominal sentado en máquina (con apoyo de pecho)",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": null
  },
  {
    "id": "2268",
    "name": "abdominal sentado en máquina (almohadilla para manos)",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": null
  },
  {
    "id": "3760",
    "name": "abdominal sentado en máquina v. 2",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": null
  },
  {
    "id": "1451",
    "name": "fondos sentado en máquina",
    "machine": "triceps-machine",
    "target": "Tríceps",
    "day": "brazos",
    "compound": true,
    "gif": null
  },
  {
    "id": "0596",
    "name": "aperturas sentado en máquina",
    "machine": "pec-deck",
    "target": "Pectoral",
    "day": "pecho",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Fly.gif"
  },
  {
    "id": "3881",
    "name": "abdominal completo sentado en máquina",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/07/Full-Crunch-Machine.gif"
  },
  {
    "id": "3759",
    "name": "good morning sentado en máquina",
    "machine": "other",
    "target": "Isquiotibiales",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/10/Dumbbell-Good-Morning.gif"
  },
  {
    "id": "2962",
    "name": "press de hombros sentado con agarre martillo en máquina",
    "machine": "shoulder-press",
    "target": "Deltoides frontal",
    "day": "hombros",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/04/Lever-Shoulder-Press-Hammer-Grip.gif"
  },
  {
    "id": "0597",
    "name": "abducción de cadera sentado en máquina",
    "machine": "hip-abduction",
    "target": "Abductores",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/HiP-ABDUCTION-MACHINE.gif"
  },
  {
    "id": "1869",
    "name": "abducción de cadera sentado en máquina v. 2",
    "machine": "hip-abduction",
    "target": "Abductores",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "0598",
    "name": "aducción de cadera sentado en máquina",
    "machine": "hip-abduction",
    "target": "Aductores",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Cable-Hips-Adduction.gif"
  },
  {
    "id": "1867",
    "name": "aducción de cadera sentado en máquina v. 2",
    "machine": "hip-abduction",
    "target": "Aductores",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "3768",
    "name": "prensa de piernas horizontal sentado en máquina",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/08/Lever-Horizontal-Leg-Press.gif"
  },
  {
    "id": "3882",
    "name": "abdominal lateral izquierdo sentado en máquina",
    "machine": "ab-machine",
    "target": "Oblicuos",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Seated-Side-Crunches.gif"
  },
  {
    "id": "0599",
    "name": "curl femoral sentado en máquina",
    "machine": "leg-curl",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Leg-Curl.gif"
  },
  {
    "id": "8604",
    "name": "curl de piernas sentado en máquina (con discos)",
    "machine": "leg-curl",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Leg-Curl.gif"
  },
  {
    "id": "3386",
    "name": "extensión de piernas sentado en máquina v. 2",
    "machine": "leg-extension",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "7108",
    "name": "extensión de piernas sentado en máquina v. 3",
    "machine": "leg-extension",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "2267",
    "name": "prensa de piernas sentado en máquina",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2015/11/Leg-Press.gif"
  },
  {
    "id": "3385",
    "name": "prensa de piernas sentado en máquina v. 2",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0600",
    "name": "abdominal con elevación de piernas sentado en máquina",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Crunch-With-Leg-Raise.gif"
  },
  {
    "id": "1216",
    "name": "elevación de gemelos sentado a una pierna en máquina",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Hack-Machine-One-Leg-Calf-Raise.gif"
  },
  {
    "id": "1586",
    "name": "curl de pierna sentado a una pierna en máquina",
    "machine": "leg-curl",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Leg-Curl.gif"
  },
  {
    "id": "1573",
    "name": "sentadilla sentado a una pierna en máquina",
    "machine": "squat-machine",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "1572",
    "name": "sentadilla amplia sentado a una pierna en máquina",
    "machine": "squat-machine",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0602",
    "name": "apertura invertida sentado en máquina",
    "machine": "pec-deck",
    "target": "Deltoides posterior",
    "day": "pecho",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Reverse-Fly.gif"
  },
  {
    "id": "0601",
    "name": "apertura invertida sentado en máquina (agarre paralelo)",
    "machine": "pec-deck",
    "target": "Deltoides posterior",
    "day": "pecho",
    "compound": false,
    "gif": null
  },
  {
    "id": "3883",
    "name": "abdominal lateral derecho sentado en máquina",
    "machine": "ab-machine",
    "target": "Oblicuos",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Seated-Side-Crunches.gif"
  },
  {
    "id": "1350",
    "name": "remo sentado en máquina",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Cable-Row.gif"
  },
  {
    "id": "2664",
    "name": "remo sentado en máquina (con discos)",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Cable-Row.gif"
  },
  {
    "id": "2265",
    "name": "remo sentado en máquina v. 2",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "11056",
    "name": "retracción escapular sentado en máquina (con discos)",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Seated-Scapular-Retraction-Exercise.gif"
  },
  {
    "id": "1454",
    "name": "press de hombros sentado en máquina",
    "machine": "shoulder-press",
    "target": "Deltoides frontal",
    "day": "hombros",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Shoulder-Press.gif"
  },
  {
    "id": "7177",
    "name": "prensa de gemelos a una pierna sentado en máquina",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Single-Calf-Raise-on-Leg-Press-Machine.gif"
  },
  {
    "id": "10763",
    "name": "curl de pierna sentado a una pierna en máquina (con discos)",
    "machine": "leg-curl",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Single-Leg-Curl.gif"
  },
  {
    "id": "7107",
    "name": "prensa de una pierna sentado en máquina v. 2",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Lever-Assisted-Leg-Press.gif"
  },
  {
    "id": "1232",
    "name": "sentadilla sentado en máquina",
    "machine": "squat-machine",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/09/Dumbbell-Squat.gif"
  },
  {
    "id": "1385",
    "name": "elevación de gemelos sentado en prensa de piernas en máquina",
    "machine": "leg-press",
    "target": "Gemelos",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Leg-Press-Calf-Raise.gif"
  },
  {
    "id": "1453",
    "name": "giro sentado en máquina",
    "machine": "ab-machine",
    "target": "Oblicuos",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Barbell-Seated-Twist.gif"
  },
  {
    "id": "1574",
    "name": "sentadilla amplia sentado en máquina",
    "machine": "squat-machine",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0603",
    "name": "press de hombros en máquina",
    "machine": "shoulder-press",
    "target": "Deltoides frontal",
    "day": "hombros",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Shoulder-Press.gif"
  },
  {
    "id": "0869",
    "name": "press de hombros en máquina v. 2",
    "machine": "shoulder-press",
    "target": "Deltoides frontal",
    "day": "hombros",
    "compound": true,
    "gif": null
  },
  {
    "id": "2318",
    "name": "press de hombros en máquina v. 3",
    "machine": "shoulder-press",
    "target": "Deltoides frontal",
    "day": "hombros",
    "compound": true,
    "gif": null
  },
  {
    "id": "0604",
    "name": "encogimientos en máquina",
    "machine": "other",
    "target": "Trapecios",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Shrug.gif"
  },
  {
    "id": "1221",
    "name": "encogimientos en máquina (máquina de press de banca)",
    "machine": "chest-press",
    "target": "Trapecios",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bench-Press.gif"
  },
  {
    "id": "1034",
    "name": "abducción lateral de cadera en máquina",
    "machine": "hip-abduction",
    "target": "Abductores",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/04/Lever-Side-Hip-Abduction.gif"
  },
  {
    "id": "1035",
    "name": "aducción lateral de cadera en máquina",
    "machine": "hip-abduction",
    "target": "Aductores",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Lever-Side-Hip-Adduction.gif"
  },
  {
    "id": "8990",
    "name": "apertura posterior a un brazo sentado de lado en máquina",
    "machine": "pec-deck",
    "target": "Deltoides posterior",
    "day": "pecho",
    "compound": false,
    "gif": null
  },
  {
    "id": "9862",
    "name": "curl predicador a un brazo en máquina (con discos)",
    "machine": "biceps-curl",
    "target": "Bíceps",
    "day": "brazos",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/cable-preacher-curls.gif"
  },
  {
    "id": "11309",
    "name": "jalón lateral a un brazo con agarre inverso en máquina (con discos)",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "5178",
    "name": "extensión de pierna a una pierna en máquina (con discos)",
    "machine": "leg-extension",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/07/Single-Leg-Extension.gif"
  },
  {
    "id": "2148",
    "name": "hip thrust a una pierna en máquina",
    "machine": "hip-thrust",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Single-Leg-Hip-Thrust-Jump.gif"
  },
  {
    "id": "9509",
    "name": "elevación de puntas sentado en máquina",
    "machine": "calf-raise",
    "target": "Tibiales",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "1875",
    "name": "sentadilla en máquina (con discos)",
    "machine": "squat-machine",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/09/Dumbbell-Squat.gif"
  },
  {
    "id": "10671",
    "name": "press de pecho sentado en máquina de placas",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Chest-Press.gif"
  },
  {
    "id": "10669",
    "name": "press de pecho inclinado sentado en máquina de placas",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Incline-Chest-Press.gif"
  },
  {
    "id": "10670",
    "name": "press de pecho inclinado sentado a un brazo en máquina de placas",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": null
  },
  {
    "id": "10672",
    "name": "press de pecho sentado a un brazo en máquina de placas",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": null
  },
  {
    "id": "11054",
    "name": "empuje de cadera con piernas escalonadas en máquina (con discos)",
    "machine": "hip-thrust",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0605",
    "name": "elevación de gemelos de pie en máquina",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Standing-Calf-Raise.gif"
  },
  {
    "id": "3758",
    "name": "press de pecho de pie en máquina",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Chest-Press.gif"
  },
  {
    "id": "1031",
    "name": "extensión de cadera de pie en máquina",
    "machine": "glute-machine",
    "target": "Glúteos",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "8847",
    "name": "elevación lateral de pie en máquina",
    "machine": "lateral-raise",
    "target": "Deltoides lateral",
    "day": "hombros",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lateral-Raise.gif"
  },
  {
    "id": "4347",
    "name": "curl de pierna de pie en máquina",
    "machine": "leg-curl",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Leg-Curl.gif"
  },
  {
    "id": "1036",
    "name": "elevación de pierna de pie en máquina",
    "machine": "other",
    "target": "Flexores de cadera",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Lever-Standing-Leg-Raise.gif"
  },
  {
    "id": "9398",
    "name": "apertura de pecho de pie en máquina",
    "machine": "pec-deck",
    "target": "Pectoral",
    "day": "pecho",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Pec-Deck-Fly.gif"
  },
  {
    "id": "1037",
    "name": "patada trasera de pie en máquina",
    "machine": "glute-machine",
    "target": "Glúteos",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "0938",
    "name": "escaladora en máquina",
    "machine": "cardio",
    "target": "Sistema cardiovascular",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "11880",
    "name": "remo en barra T con agarre cerrado en máquina (con discos)",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lever-T-bar-Row.gif"
  },
  {
    "id": "5327",
    "name": "peso muerto rumano en máquina de barra T",
    "machine": "t-bar-row",
    "target": "Isquiotibiales",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "0606",
    "name": "remo en T en máquina",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lever-T-bar-Row.gif"
  },
  {
    "id": "1351",
    "name": "remo en T con agarre inverso en máquina",
    "machine": "t-bar-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/08/Lever-Reverse-T-Bar-Row.gif"
  },
  {
    "id": "10065",
    "name": "rotación de torso en máquina",
    "machine": "ab-machine",
    "target": "Oblicuos",
    "day": "core",
    "compound": false,
    "gif": null
  },
  {
    "id": "1857",
    "name": "abdominal total en máquina",
    "machine": "ab-machine",
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": null
  },
  {
    "id": "1871",
    "name": "fondos de tríceps en máquina (con discos)",
    "machine": "triceps-machine",
    "target": "Tríceps",
    "day": "brazos",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Overhand-Triceps-Dip.gif"
  },
  {
    "id": "0607",
    "name": "extensión de tríceps en máquina",
    "machine": "triceps-machine",
    "target": "Tríceps",
    "day": "brazos",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Tricep-Extension.gif"
  },
  {
    "id": "1033",
    "name": "extensión de tríceps en máquina v. 2",
    "machine": "triceps-machine",
    "target": "Tríceps",
    "day": "brazos",
    "compound": false,
    "gif": null
  },
  {
    "id": "2198",
    "name": "extensión de tríceps en máquina v. 3",
    "machine": "triceps-machine",
    "target": "Tríceps",
    "day": "brazos",
    "compound": false,
    "gif": null
  },
  {
    "id": "5333",
    "name": "rotación de tronco en máquina",
    "machine": "ab-machine",
    "target": "Oblicuos",
    "day": "core",
    "compound": false,
    "gif": null
  },
  {
    "id": "0608",
    "name": "giro en máquina",
    "machine": "ab-machine",
    "target": "Oblicuos",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Barbell-Seated-Twist.gif"
  },
  {
    "id": "1313",
    "name": "remo unilateral en máquina",
    "machine": "seated-row",
    "target": "Espalda alta",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "8799",
    "name": "peso muerto a una pierna en máquina hack squat",
    "machine": "hack-squat",
    "target": "Isquiotibiales",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "9929",
    "name": "sentadilla a una pierna en máquina de sentadilla hack",
    "machine": "hack-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "9848",
    "name": "empuje de cadera de pie en máquina",
    "machine": "hip-thrust",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "1301",
    "name": "press de pecho interno en máquina",
    "machine": "chest-press",
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Inner-Chest-Press-Machine.gif"
  },
  {
    "id": "10854",
    "name": "círculo de brazos en máquina de pilates",
    "machine": "pilates",
    "target": "Deltoides lateral",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10855",
    "name": "expansión de pecho en máquina de pilates",
    "machine": "pilates",
    "target": "Espalda alta",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10658",
    "name": "the hundred en máquina de pilates",
    "machine": "pilates",
    "target": "Abdomen",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10853",
    "name": "long spine en máquina de pilates",
    "machine": "pilates",
    "target": "Columna",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10657",
    "name": "elevación de gemelos acostado en máquina de pilates",
    "machine": "pilates",
    "target": "Gemelos",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10847",
    "name": "rana y círculo de pierna acostado en máquina de pilates",
    "machine": "pilates",
    "target": "Aductores",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10655",
    "name": "extensión de rodilla acostado en máquina de pilates",
    "machine": "pilates",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10656",
    "name": "extensión de rodilla acostado en máquina de pilates sobre talones",
    "machine": "pilates",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10654",
    "name": "extensión de rodilla acostado en máquina de pilates sobre puntas",
    "machine": "pilates",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10849",
    "name": "elevación pélvica acostado en máquina de pilates",
    "machine": "pilates",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10848",
    "name": "carrera acostado en máquina de pilates",
    "machine": "pilates",
    "target": "Gemelos",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10856",
    "name": "overhead en máquina de pilates",
    "machine": "pilates",
    "target": "Abdomen",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10852",
    "name": "apertura rusa en máquina de pilates",
    "machine": "pilates",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "10851",
    "name": "sentadilla rusa en máquina de pilates",
    "machine": "pilates",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "10850",
    "name": "apertura lateral en máquina de pilates",
    "machine": "pilates",
    "target": "Aductores",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "2908",
    "name": "caminata antirrotación hacia delante con trineo",
    "machine": "push-sled",
    "target": "Abdomen",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "2907",
    "name": "empuje hacia atrás con trineo",
    "machine": "push-sled",
    "target": "Cuádriceps",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "2901",
    "name": "curl de bíceps con trineo",
    "machine": "push-sled",
    "target": "Bíceps",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "5143",
    "name": "arrastre de trineo de potencia",
    "machine": "push-sled",
    "target": "Isquiotibiales",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "2909",
    "name": "tirón alto con trineo",
    "machine": "push-sled",
    "target": "Deltoides lateral",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "9939",
    "name": "arrastre de trineo de potencia",
    "machine": "push-sled",
    "target": "Dorsales",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "2563",
    "name": "remo con tirón de trineo de potencia",
    "machine": "push-sled",
    "target": "Espalda alta",
    "day": "cardio",
    "compound": true,
    "gif": null
  },
  {
    "id": "4428",
    "name": "empuje de trineo de potencia",
    "machine": "push-sled",
    "target": "Cuádriceps",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "2904",
    "name": "batwing trasero con trineo",
    "machine": "push-sled",
    "target": "Isquiotibiales",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "2906",
    "name": "arrastre hacia atrás con trineo",
    "machine": "push-sled",
    "target": "Cuádriceps",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "5193",
    "name": "arrastre trasero de trineo de potencia v. 2",
    "machine": "push-sled",
    "target": "Cuádriceps",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "2905",
    "name": "apertura posterior con trineo",
    "machine": "push-sled",
    "target": "Deltoides posterior",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "2830",
    "name": "zancada trasera con trineo",
    "machine": "push-sled",
    "target": "Glúteos",
    "day": "cardio",
    "compound": true,
    "gif": null
  },
  {
    "id": "2902",
    "name": "remo con zancada trasera y trineo",
    "machine": "push-sled",
    "target": "Espalda alta",
    "day": "cardio",
    "compound": true,
    "gif": null
  },
  {
    "id": "2903",
    "name": "zancada trasera con trineo v. 2",
    "machine": "push-sled",
    "target": "Glúteos",
    "day": "cardio",
    "compound": true,
    "gif": null
  },
  {
    "id": "4119",
    "name": "extensión de tríceps en trineo de potencia",
    "machine": "push-sled",
    "target": "Tríceps",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "3856",
    "name": "sentadilla en smith con banda elástica",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/01/Resistance-Band-Overhead-Squat.gif"
  },
  {
    "id": "0673",
    "name": "jalón en máquina con agarre inverso",
    "machine": "lat-pulldown",
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Reverse-Lat-Pulldown.gif"
  },
  {
    "id": "1161",
    "name": "remo (en máquina de remo)",
    "machine": "cardio",
    "target": "Sistema cardiovascular",
    "day": "cardio",
    "compound": true,
    "gif": null
  },
  {
    "id": "2224",
    "name": "prensa de piernas a 45 grados en trineo",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "3616",
    "name": "prensa de piernas a 45 grados con postura cerrada en trineo",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "1425",
    "name": "prensa a una pierna 45° en trineo",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "3617",
    "name": "prensa de piernas a 45 grados con postura abierta en trineo",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0738",
    "name": "prensa de gemelos 45° en trineo",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0739",
    "name": "prensa de piernas 45°",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "1464",
    "name": "prensa de piernas 45° en trineo (vista trasera)",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "1463",
    "name": "prensa de piernas 45° en trineo (vista lateral)",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0740",
    "name": "prensa de piernas 45° abierta en trineo",
    "machine": "leg-press",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "1575",
    "name": "prensa de piernas a 45° con postura cerrada en trineo",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "10198",
    "name": "press negativo alterno a una pierna en trineo",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Lever-Assisted-Leg-Press.gif"
  },
  {
    "id": "6734",
    "name": "prensa de una pierna angulada en trineo",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Lever-Assisted-Leg-Press.gif"
  },
  {
    "id": "1391",
    "name": "prensa de gemelos en prensa de piernas",
    "machine": "leg-press",
    "target": "Gemelos",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Seated-Calf-Press-on-Leg-Press-Machine.gif"
  },
  {
    "id": "0741",
    "name": "sentadilla hack cerrada en trineo",
    "machine": "hack-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0742",
    "name": "elevación de gemelos inclinada hacia adelante en trineo",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "1992",
    "name": "sentadilla hack completa en trineo",
    "machine": "hack-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "7593",
    "name": "prensa de piernas con énfasis en glúteo en trineo",
    "machine": "leg-press",
    "target": "Glúteos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0743",
    "name": "sentadilla hack en máquina",
    "machine": "hack-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "2345",
    "name": "sentadilla hack en trineo, piernas (control de técnica)",
    "machine": "hack-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "2334",
    "name": "prensa de gemelos acostado en trineo",
    "machine": "calf-raise",
    "target": "Gemelos",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "10764",
    "name": "sentadilla a una pierna acostado en trineo",
    "machine": "squat-machine",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0744",
    "name": "sentadilla acostado en trineo",
    "machine": "squat-machine",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "1392",
    "name": "prensa de gemelos a una pierna en prensa de piernas",
    "machine": "leg-press",
    "target": "Gemelos",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Seated-Calf-Press-on-Leg-Press-Machine.gif"
  },
  {
    "id": "1579",
    "name": "sentadilla hack a una pierna en trineo",
    "machine": "hack-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "1583",
    "name": "sentadilla hack inversa en trineo",
    "machine": "hack-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/10/Reverse-Hack-Squat.gif"
  },
  {
    "id": "8660",
    "name": "prensa lateral de piernas en trineo",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "4327",
    "name": "prensa vertical de piernas en trineo",
    "machine": "leg-press",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "4100",
    "name": "sentadilla hack abierta en trineo",
    "machine": "hack-squat",
    "target": "Cuádriceps",
    "day": "piernas",
    "compound": true,
    "gif": null
  },
  {
    "id": "0746",
    "name": "encogimientos por detrás en Smith",
    "machine": "smith",
    "target": "Trapecios",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/03/Behind-The-Back-Barbell-Shrug-Reverse-Barbell-Shrug.gif"
  },
  {
    "id": "5225",
    "name": "encogimientos con agarre abierto tras la espalda en smith",
    "machine": "smith",
    "target": "Trapecios",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "4179",
    "name": "sentadilla completa en smith con banda elástica",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "0747",
    "name": "press por detrás de la nuca en Smith",
    "machine": "smith",
    "target": "Deltoides frontal",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Smith-Machine-Behind-Neck-Press.gif"
  },
  {
    "id": "0748",
    "name": "press de banca en Smith",
    "machine": "smith",
    "target": "Pectoral",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bench-Press.gif"
  },
  {
    "id": "11303",
    "name": "sentadilla en banco en smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/10/dumbbell-bench-squat.gif"
  },
  {
    "id": "0749",
    "name": "good morning con rodillas flexionadas en Smith",
    "machine": "smith",
    "target": "Isquiotibiales",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "5316",
    "name": "remo inclinado con agarre estrecho pronado en smith",
    "machine": "smith",
    "target": "Espalda alta",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "1359",
    "name": "remo inclinado en Smith",
    "machine": "smith",
    "target": "Espalda alta",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bent-Over-Row.gif"
  },
  {
    "id": "11762",
    "name": "remo inclinado en smith (pecho apoyado)",
    "machine": "smith",
    "target": "Espalda alta",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bent-Over-Row.gif"
  },
  {
    "id": "1050",
    "name": "elevación de gemelos en smith (con bloque)",
    "machine": "smith",
    "target": "Gemelos",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Standing-Calf-Raise.gif"
  },
  {
    "id": "1164",
    "name": "elevación de gemelos en smith v. 2",
    "machine": "smith",
    "target": "Gemelos",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "0750",
    "name": "sentadilla en silla con Smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "0751",
    "name": "press de banca con agarre cerrado en Smith",
    "machine": "smith",
    "target": "Tríceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Close-Grip-Bench-Press.gif"
  },
  {
    "id": "6606",
    "name": "zancada de reverencia en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/04/Barbell-Curtsey-Lunge.gif"
  },
  {
    "id": "0752",
    "name": "peso muerto en Smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/09/dumbbell-deadlifts.gif"
  },
  {
    "id": "0753",
    "name": "press de banca declinado en Smith",
    "machine": "smith",
    "target": "Pectoral",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Smith-Machine-Decline-Bench-Press.gif"
  },
  {
    "id": "0754",
    "name": "press declinado con agarre inverso en Smith",
    "machine": "smith",
    "target": "Pectoral",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Reverse-Grip-Incline-Dumbbell-Press.gif"
  },
  {
    "id": "6038",
    "name": "patada de burro en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "4546",
    "name": "curl arrastrado en smith",
    "machine": "smith",
    "target": "Bíceps",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/12/Barbell-Drag-Curl.gif"
  },
  {
    "id": "9042",
    "name": "sentadilla dividida elevada en smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/04/Barbell-Split-Squat.gif"
  },
  {
    "id": "1594",
    "name": "sentadilla frankenstein en smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "6465",
    "name": "hip thrust de rana en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "9041",
    "name": "sentadilla dividida con pierna delantera elevada en smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "1595",
    "name": "sentadilla frontal en smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/front-squat.gif"
  },
  {
    "id": "1433",
    "name": "sentadilla frontal en Smith (agarre de cargada)",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "3281",
    "name": "sentadilla completa en Smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "1519",
    "name": "buenos días en smith desde los pasadores",
    "machine": "smith",
    "target": "Isquiotibiales",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "0755",
    "name": "sentadilla hack en Smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/10/Reverse-Hack-Squat.gif"
  },
  {
    "id": "5142",
    "name": "cargada desde colgado en smith",
    "machine": "smith",
    "target": "Trapecios",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/07/Kettlebell-Hang-Clean.gif"
  },
  {
    "id": "2919",
    "name": "press hexagonal en smith",
    "machine": "smith",
    "target": "Pectoral",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Smith-Machine-Hex-Press.gif"
  },
  {
    "id": "0756",
    "name": "elevación de cadera en Smith",
    "machine": "smith",
    "target": "Abdomen",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "3110",
    "name": "empuje de cadera en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "0757",
    "name": "press de banca inclinado en Smith",
    "machine": "smith",
    "target": "Pectoral",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-Barbell-Bench-Press.gif"
  },
  {
    "id": "10116",
    "name": "press de banca inclinado con agarre cerrado en smith",
    "machine": "smith",
    "target": "Tríceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/04/Incline-Close-Grip-Bench-Press.gif"
  },
  {
    "id": "0758",
    "name": "press inclinado con agarre inverso en Smith",
    "machine": "smith",
    "target": "Pectoral",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Reverse-Grip-Incline-Dumbbell-Press.gif"
  },
  {
    "id": "0759",
    "name": "elevaciones de hombros inclinadas en Smith",
    "machine": "smith",
    "target": "Serrato",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "9385",
    "name": "press jm en smith",
    "machine": "smith",
    "target": "Tríceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bench-Press.gif"
  },
  {
    "id": "3874",
    "name": "empuje de cadera de rodillas en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "1183",
    "name": "patada trasera de rodillas en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "2952",
    "name": "patada trasera de rodillas en smith (con compañero)",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "0884",
    "name": "subida lateral al cajón en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Dumbbell-Lateral-Step-Up.gif"
  },
  {
    "id": "0760",
    "name": "prensa de piernas en Smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2015/11/Leg-Press.gif"
  },
  {
    "id": "1434",
    "name": "sentadilla con barra baja en Smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "0885",
    "name": "elevación acostado de lado en smith (sobre la cadera)",
    "machine": "smith",
    "target": "Abductores",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "1683",
    "name": "curl de bíceps en Smith",
    "machine": "smith",
    "target": "Bíceps",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/06/Seated-Bicep-Curl-With-Resistance-Band.gif"
  },
  {
    "id": "1625",
    "name": "press de banca declinado con agarre cerrado en Smith",
    "machine": "smith",
    "target": "Tríceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Close-Grip-Bench-Press.gif"
  },
  {
    "id": "1752",
    "name": "extensión de tríceps inclinada en Smith",
    "machine": "smith",
    "target": "Tríceps",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "1626",
    "name": "press de banca declinado invertido con agarre cerrado en Smith",
    "machine": "smith",
    "target": "Pectoral",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Barbell-Reverse-Close-grip-Bench-Press.gif"
  },
  {
    "id": "0761",
    "name": "remo cerrado en Smith",
    "machine": "smith",
    "target": "Espalda alta",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "2671",
    "name": "remo cerrado en smith v. 2",
    "machine": "smith",
    "target": "Espalda alta",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "1360",
    "name": "remo a un brazo en Smith",
    "machine": "smith",
    "target": "Espalda alta",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/One-arm-Cable-Row.gif"
  },
  {
    "id": "0886",
    "name": "peso muerto a una pierna en smith",
    "machine": "smith",
    "target": "Isquiotibiales",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "1393",
    "name": "elevación de gemelos a una pierna en el suelo con Smith",
    "machine": "smith",
    "target": "Gemelos",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Hack-Machine-One-Leg-Calf-Raise.gif"
  },
  {
    "id": "4171",
    "name": "rack pull en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/08/barbell-rack-pull.gif"
  },
  {
    "id": "0762",
    "name": "remo para deltoide posterior en Smith",
    "machine": "smith",
    "target": "Deltoides posterior",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/01/Dumbbell-Rear-Delt-Row.gif"
  },
  {
    "id": "5825",
    "name": "zancada hacia atrás en smith v. 2",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "0763",
    "name": "elevación de gemelos inversa en Smith",
    "machine": "smith",
    "target": "Gemelos",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "1394",
    "name": "elevación de gemelos inversa en Smith",
    "machine": "smith",
    "target": "Gemelos",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "1361",
    "name": "remo inclinado con agarre inverso en Smith",
    "machine": "smith",
    "target": "Espalda alta",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/10/Dumbbell-Bent-Over-Reverse-Row.gif"
  },
  {
    "id": "2745",
    "name": "hiperextensión inversa en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Reverse-Hyperextension-Machine.gif"
  },
  {
    "id": "0764",
    "name": "press con agarre inverso en Smith",
    "machine": "smith",
    "target": "Pectoral",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Reverse-Grip-Incline-Dumbbell-Press.gif"
  },
  {
    "id": "4370",
    "name": "elevación de gemelos sentado en smith",
    "machine": "smith",
    "target": "Gemelos",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Standing-Calf-Raise.gif"
  },
  {
    "id": "1395",
    "name": "elevación de gemelos sentado a una pierna en Smith",
    "machine": "smith",
    "target": "Gemelos",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Hack-Machine-One-Leg-Calf-Raise.gif"
  },
  {
    "id": "0765",
    "name": "press de hombros sentado en Smith",
    "machine": "smith",
    "target": "Deltoides frontal",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Shoulder-Press.gif"
  },
  {
    "id": "10863",
    "name": "press de hombros sentado a un brazo con agarre neutro en smith",
    "machine": "smith",
    "target": "Deltoides frontal",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "1426",
    "name": "curl de muñeca sentado en Smith",
    "machine": "smith",
    "target": "Antebrazos",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Dumbbell-Wrist-Curl.gif"
  },
  {
    "id": "0766",
    "name": "press de hombros en Smith",
    "machine": "smith",
    "target": "Deltoides frontal",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Shoulder-Press.gif"
  },
  {
    "id": "0767",
    "name": "encogimientos de hombros en Smith",
    "machine": "smith",
    "target": "Trapecios",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Dumbbell-Shrug.gif"
  },
  {
    "id": "3945",
    "name": "remo inclinado a un brazo en smith",
    "machine": "smith",
    "target": "Espalda alta",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bent-Over-Row.gif"
  },
  {
    "id": "0768",
    "name": "sentadilla búlgara en Smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "0769",
    "name": "zancada de sprint en Smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "0770",
    "name": "sentadilla en Smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/09/Dumbbell-Squat.gif"
  },
  {
    "id": "1596",
    "name": "sentadilla al banco en smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/10/dumbbell-bench-squat.gif"
  },
  {
    "id": "11053",
    "name": "empuje de cadera con piernas escalonadas en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "8800",
    "name": "peso muerto rumano con postura escalonada en smith",
    "machine": "smith",
    "target": "Isquiotibiales",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "0771",
    "name": "curl de muñeca de pie atrás en Smith",
    "machine": "smith",
    "target": "Antebrazos",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Behind-The-Back-Barbell-Wrist-Curl.gif"
  },
  {
    "id": "0772",
    "name": "press militar de pie por detrás de la cabeza en Smith",
    "machine": "smith",
    "target": "Deltoides frontal",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/05/Standing-Behind-Head-Military-Press.gif"
  },
  {
    "id": "0773",
    "name": "elevación de gemelos de pie en Smith",
    "machine": "smith",
    "target": "Gemelos",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Leg-Press-Calf-Raise.gif"
  },
  {
    "id": "0774",
    "name": "press militar de pie en Smith",
    "machine": "smith",
    "target": "Deltoides frontal",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Bodyweight-Military-Press.gif"
  },
  {
    "id": "1224",
    "name": "press de hombros de pie en smith",
    "machine": "smith",
    "target": "Deltoides frontal",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Shoulder-Press.gif"
  },
  {
    "id": "11879",
    "name": "subida al banco en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Barbell-Step-Up.gif"
  },
  {
    "id": "1597",
    "name": "peso muerto con piernas rígidas en smith",
    "machine": "smith",
    "target": "Isquiotibiales",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "6796",
    "name": "sentadilla sumo en silla en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-sumo-squat.gif"
  },
  {
    "id": "7374",
    "name": "peso muerto sumo en smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/09/dumbbell-sumo-deadlift.gif"
  },
  {
    "id": "3142",
    "name": "sentadilla sumo en Smith",
    "machine": "smith",
    "target": "Glúteos",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-sumo-squat.gif"
  },
  {
    "id": "1396",
    "name": "elevación de puntas en Smith",
    "machine": "smith",
    "target": "Tibiales",
    "day": "fullbody",
    "compound": false,
    "gif": null
  },
  {
    "id": "11568",
    "name": "sentadilla búlgara unilateral desde déficit en smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Dumbbell-Bulgarian-Split-Squat.gif"
  },
  {
    "id": "0775",
    "name": "remo al mentón en Smith",
    "machine": "smith",
    "target": "Deltoides lateral",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Cable-Upright-Row.gif"
  },
  {
    "id": "1308",
    "name": "press de banca con agarre abierto en Smith",
    "machine": "smith",
    "target": "Pectoral",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/07/Wide-Grip-Barbell-Bench-Press.gif"
  },
  {
    "id": "1309",
    "name": "press de banca declinado con agarre abierto en Smith",
    "machine": "smith",
    "target": "Pectoral",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/07/Wide-Grip-Barbell-Bench-Press.gif"
  },
  {
    "id": "5223",
    "name": "encogimientos con agarre abierto en smith",
    "machine": "smith",
    "target": "Trapecios",
    "day": "fullbody",
    "compound": true,
    "gif": null
  },
  {
    "id": "1598",
    "name": "sentadilla zercher en smith",
    "machine": "smith",
    "target": "Cuádriceps",
    "day": "fullbody",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Zercher-Squat.gif"
  },
  {
    "id": "0798",
    "name": "caminata en bicicleta fija",
    "machine": "cardio",
    "target": "Sistema cardiovascular",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "8702",
    "name": "empuje de torque tank",
    "machine": "push-sled",
    "target": "Cuádriceps",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "9608",
    "name": "caminar hacia atrás en cinta",
    "machine": "cardio",
    "target": "Sistema cardiovascular",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "3666",
    "name": "caminata en cinta inclinada",
    "machine": "cardio",
    "target": "Sistema cardiovascular",
    "day": "cardio",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Incline-Treadmill.gif"
  },
  {
    "id": "0001",
    "name": "abdominal 3/4",
    "machine": null,
    "target": "Abdomen",
    "day": "core",
    "compound": false,
    "gif": null
  },
  {
    "id": "5265",
    "name": "abdominal bicicleta con giro a 45 grados",
    "machine": null,
    "target": "Oblicuos",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/01/Bicycle-Twisting-Crunch.gif"
  },
  {
    "id": "4937",
    "name": "extensión de cadera a 45 grados enfocada en glúteos",
    "machine": null,
    "target": "Glúteos",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "9314",
    "name": "extensión de cadera a 45 grados con énfasis en glúteo v. 2",
    "machine": null,
    "target": "Glúteos",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "5813",
    "name": "hiperextensión a 45 grados (brazos frente al pecho)",
    "machine": null,
    "target": "Columna",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "1465",
    "name": "hiperextensión a 45 grados (brazos frente al pecho) (vista lateral)",
    "machine": null,
    "target": "Columna",
    "day": "piernas",
    "compound": false,
    "gif": null
  },
  {
    "id": "8895",
    "name": "aducción escapular en extensión de espalda a 45 grados",
    "machine": null,
    "target": "Columna",
    "day": "espalda",
    "compound": false,
    "gif": null
  },
  {
    "id": "5699",
    "name": "flexión lateral a 45 grados",
    "machine": null,
    "target": "Oblicuos",
    "day": "core",
    "compound": false,
    "gif": null
  },
  {
    "id": "0002",
    "name": "flexión lateral a 45°",
    "machine": null,
    "target": "Oblicuos",
    "day": "core",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/09/standing-side-bend.gif"
  },
  {
    "id": "3531",
    "name": "golpes alternados",
    "machine": null,
    "target": "Sistema cardiovascular",
    "day": "hombros",
    "compound": false,
    "gif": null
  },
  {
    "id": "4436",
    "name": "paso lateral alterno",
    "machine": null,
    "target": "Sistema cardiovascular",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "10729",
    "name": "bicicleta acuática",
    "machine": null,
    "target": "Sistema cardiovascular",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "3293",
    "name": "dominada arquero",
    "machine": null,
    "target": "Dorsales",
    "day": "espalda",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/01/Archer-Pull-up.gif"
  },
  {
    "id": "3294",
    "name": "flexión arquero",
    "machine": null,
    "target": "Pectoral",
    "day": "pecho",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/07/Archer-Push-Up.gif"
  },
  {
    "id": "6014",
    "name": "elevación de brazos con paso en el lugar",
    "machine": null,
    "target": "Sistema cardiovascular",
    "day": "hombros",
    "compound": false,
    "gif": null
  },
  {
    "id": "2355",
    "name": "colgado con piernas flexionadas (arm slingers)",
    "machine": null,
    "target": "Abdomen",
    "day": "hombros",
    "compound": false,
    "gif": null
  },
  {
    "id": "4229",
    "name": "carrera assault",
    "machine": null,
    "target": "Sistema cardiovascular",
    "day": "cardio",
    "compound": false,
    "gif": null
  },
  {
    "id": "3297",
    "name": "back lever",
    "machine": null,
    "target": "Espalda alta",
    "day": "espalda",
    "compound": false,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2023/06/Back-Lever.gif"
  },
  {
    "id": "0129",
    "name": "fondos en banco (rodillas flexionadas)",
    "machine": null,
    "target": "Tríceps",
    "day": "brazos",
    "compound": true,
    "gif": null
  },
  {
    "id": "2346",
    "name": "fondos en banco, espalda y brazos (control de técnica)",
    "machine": null,
    "target": "Tríceps",
    "day": "brazos",
    "compound": true,
    "gif": null
  },
  {
    "id": "1399",
    "name": "fondos en banco en el suelo",
    "machine": null,
    "target": "Tríceps",
    "day": "brazos",
    "compound": true,
    "gif": null
  },
  {
    "id": "3019",
    "name": "dominadas en banco",
    "machine": null,
    "target": "Dorsales",
    "day": "espalda",
    "compound": true,
    "gif": null
  },
  {
    "id": "0134",
    "name": "flexión lateral con rodilla flexionada",
    "machine": null,
    "target": "Pectoral",
    "day": "pecho",
    "compound": false,
    "gif": null
  },
  {
    "id": "4060",
    "name": "flexión con bird dog",
    "machine": null,
    "target": "Pectoral",
    "day": "pecho",
    "compound": false,
    "gif": null
  },
  {
    "id": "3906",
    "name": "flexión de rodillas con remo con peso corporal",
    "machine": null,
    "target": "Pectoral",
    "day": "pecho",
    "compound": true,
    "gif": "https://fitnessprogramer.com/wp-content/uploads/2022/01/Kneeling-Push-up.gif"
  }
];
