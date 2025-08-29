// lib/data.ts
import { useLanguage } from '/home/user/quiniela-champions/src/LanguageContext.tsx';

type NestedTranslations = {
  [key: string]: string | NestedTranslations;
};

interface Translations {
  [key: string]: NestedTranslations;
}

export const translations: Translations = {
  ca: {
    // General
    "app.title": "Quiniela Champions",
    "loading": "Carregant...",
    "welcome": "Benvingut/da,",
    "logout": "Tancar sessió",

    // Navigation
    "nav.jornadas": "Jornades",
    "nav.clasificacion": "Classificació",
    "nav.grafico": "Gràfic",
    "nav.regles": "Regles",
    "nav.perfil": "Perfil",

    // Login/Register
    "login.title": "Iniciar sessió",
    "register.title": "Crear Compte",
    "login.email": "Correu electrònic",
    "login.password": "Contrasenya",
    "login.button": "Iniciar sessió",
    "register.firstName": "Nom",
    "register.lastName": "Cognom",
    "register.button": "Registrar-se",
    "login.noAccount": "¿No tens compte? Registra't",
    "register.hasAccount": "¿Ja tens compte? Inicia sessió",
    "login.alert.emptyFields": "Si us plau, introdueix correu electrònic i contrasenya.",
    "register.alert.emptyFields": "Si us plau, completa tots els camps.",
    "register.alert.success": "¡Registre completat! Has iniciat sessió.",
    "login.alert.failed": "Correu electrònic o contrasenya incorrectes.",
    "register.alert.emailExists": "Aquest correu electrònic ja està registrat.",
    "register.alert.error": "Error al registrar. Si us plau, torna-ho a intentar.",

    // Profile
    "profile.title": "Perfil d'usuari",
    "profile.personalData": "Dades personals",
    "profile.firstNameLabel": "Nom",
    "profile.lastNameLabel": "Cognom",
    "profile.languageLabel": "Idioma",
    "profile.updateButton": "Actualitzar perfil",
    "profile.passwordSection": "Canviar contrasenya",
    "profile.currentPassword": "Contrasenya actual",
    "profile.newPassword": "Nova contrasenya",
    "profile.confirmPassword": "Confirmar nova contrasenya",
    "profile.changePasswordButton": "Canviar contrasenya",
    "profile.alert.emptyFields": "Nom i cognom no poden estar buits.",
    "profile.alert.passwordEmptyFields": "Si us plau, omple tots els camps de contrasenya.",
    "profile.alert.passwordMismatch": "Les contrasenyes noves no coincideixen.",
    "profile.alert.updateSuccess": "Perfil actualitzat amb èxit.",
    "profile.alert.updateFailed": "No s'ha pogut actualitzar el perfil.",
    "profile.alert.passwordUpdateSuccess": "Contrasenya actualitzada amb èxit.",
    "profile.alert.passwordUpdateFailed": "Error al canviar la contrasenya. Assegura't que la contrasenya actual és correcta.",

    // Jornadas
    "jornada.closedOverlay": "Jornada tancada!",
    "jornada.predictionPending": "La teva predicció: Pendent",
    "jornada.prediction": "La teva predicció:",
    "jornada.savePredictions": "Guardar Prediccions",
    "jornada.saveResults": "Guardar Resultats",
    "jornada.closeJornada": "Tancar Jornada",
    "jornada.createModal.title": "Crear Nova Jornada",
    "jornada.createModal.name": "Nom de la Jornada",
    "jornada.createModal.type": "Tipus de Jornada",
    "jornada.createModal.date": "Data de la Jornada",
    "jornada.createModal.matches": "Partits",
    "jornada.createModal.addMatch": "+ Afegir Partit",
    "jornada.createModal.cancel": "Cancel·lar",
    "jornada.createModal.createButton": "Crear Jornada",
    "jornada.createModal.alert.emptyFields": "Si us plau, completa tots els camps.",
    "jornada.alert.closeSuccess": "Jornada tancada amb èxit. Els jugadors ja no poden canviar les seves prediccions.",
    "jornada.alert.closeFailed": "No s'ha pogut tancar la jornada.",
    "jornada.alert.createFailed": "No s'ha pogut crear la jornada.",
    "jornada.alert.savePredictionFailed": "No s'ha pogut guardar la predicció.",
    "jornada.alert.saveResultFailed": "No s'ha pogut fixar el resultat.",

    // Clasificacion
    "clasificacion.title": "Classificació",
    "clasificacion.noPlayers": "Encara no hi ha jugadors registrats.",
    "clasificacion.currentUser": "(Tu)",
    "clasificacion.exactMatches": "🎯 Resultats exactes:",
    "clasificacion.outcomeMatches": "⚖️ Acierts 1X2:",
    "clasificacion.points": "Pts",
    "clasificacion.resultsTitle": "Resultats:",

    // Results Viewer
    "results.resultado": "Resultat:",
    "results.noResult": "N/A - N/A",
    "results.noAccuracy": "Sense encert",
    "results.exactMatchPoints": "+{points} Punts! (Marcador exacte)",
    "results.outcomeMatchPoints": "+{points} Punts! (1X2 encertat)",
    "results.finalResult": "Resultat final:",

    // User Predictions View
    "userPredictions.title": "Prediccions de Jugadors",
    "userPredictions.noPrediction": "N/P",

    // Charts
 "chart": {
 "evolutionPoints": {
 "title": "Evolució de la Classificació (punts)",
 "tooltipJornada": "Jornada:",
 "tooltipPoints": "Punts:",
      },
    "chart.evolutionPoints.noData": "Encara no hi ha prou dades per mostrar el gràfic. Es necessita almenys una jornada amb resultats.",
 "evolutionPosition": {
 "title": "Evolució de la Posició",
 "tooltipJornada": "Jornada:",
 "tooltipPosition": "Posició:",
      },
    "chart.evolutionPosition.noData": "Encara no hi ha prou dades per mostrar el gràfic. Es necessita almenys una jornada amb resultats.",
    },

    // Rules
 "rules": {
 "title": "Regles del Joc",
 "scoringSystem": {
 "title": "Sistema de Puntuació",
 "text1": "Els punts s'atorguen al final de cada partit segons la precisió de la teva predicció. Hi ha dues formes de sumar punts:",
 "exactMatch": "Acierto de Marcador Exacto: Adivinas el resultado exacto del partido.",
 "outcomeMatch": "Acierto de 1X2: No aciertas el marcador exacto, pero sí predices correctamente qué equipo gana, o si el partido termina en empate.",
 "text2": "La quantitat de punts varia segons la importància de la jornada:",
      },
 "pointsTable": {
 "title": "Taula de Punts",
 "jornadaType": "Tipus de Jornada",
 "exactScorePoints": "Punts per Marcador Exacte",
 "outcomePoints": "Punts per acierto 1X2",
      },
 "additionalNotes": {
 "title": "Notes Addicionals",
 "note1": "Les prediccions s'han de guardar abans que comenci el primer partit de la jornada. Una vegada que la jornada està en curs, no es poden modificar.",
 "note2": "L'administrador és l'únic que pot fixar els resultats dels partits.",
 "note3": "La classificació s'actualitza automàticament una vegada que els resultats són fixats.",
      },
    },
  },
  es: {
    // General
    "app.title": "Quiniela Champions",
    "loading": "Cargando...",
    "welcome": "Bienvenido/a,",
    "logout": "Cerrar Sesión",

    // Navigation
    "nav.jornadas": "Jornadas",
    "nav.clasificacion": "Clasificación",
    "nav.grafico": "Gráfico",
    "nav.regles": "Reglas",
    "nav.perfil": "Perfil",

    // Login/Register
    "login.title": "Iniciar Sesión",
    "register.title": "Crear Cuenta",
    "login.email": "Email",
    "login.password": "Contraseña",
    "login.button": "Iniciar Sesión",
    "register.firstName": "Nombre",
    "register.lastName": "Apellido",
    "register.button": "Registrarse",
    "login.noAccount": "¿No tienes cuenta? Regístrate",
    "register.hasAccount": "¿Ya tienes una cuenta? Inicia sesión",
    "login.alert.emptyFields": "Por favor, introduce email y contraseña.",
    "register.alert.emptyFields": "Por favor, completa todos los campos.",
    "register.alert.success": "¡Registro completado! Has iniciado sesión.",
    "login.alert.failed": "Email o contraseña incorrectos.",
    "register.alert.emailExists": "Este email ya está registrado.",
    "register.alert.error": "Error al registrar. Por favor, inténtalo de nuevo.",

    // Profile
    "profile.title": "Perfil de Usuario",
    "profile.personalData": "Datos Personales",
    "profile.firstNameLabel": "Nombre",
    "profile.lastNameLabel": "Apellido",
    "profile.languageLabel": "Idioma",
    "profile.updateButton": "Actualizar Perfil",
    "profile.passwordSection": "Cambiar Contraseña",
    "profile.currentPassword": "Contraseña Actual",
    "profile.newPassword": "Nueva Contraseña",
    "profile.confirmPassword": "Confirmar Nueva Contraseña",
    "profile.changePasswordButton": "Cambiar Contraseña",
    "profile.alert.emptyFields": "Nombre y apellido no pueden estar vacíos.",
    "profile.alert.passwordEmptyFields": "Por favor, rellena todos los campos de contraseña.",
    "profile.alert.passwordMismatch": "Las contraseñas nuevas no coinciden.",
    "profile.alert.updateSuccess": "Perfil actualizado con éxito.",
    "profile.alert.updateFailed": "No se pudo actualizar el perfil.",
    "profile.alert.passwordUpdateSuccess": "Contraseña actualizada con éxito.",
    "profile.alert.passwordUpdateFailed": "Error al cambiar la contraseña. Asegúrate de que la contraseña actual es correcta.",

    // Jornadas
    "jornada.closedOverlay": "¡Jornada cerrada!",
    "jornada.predictionPending": "Tu predicción: Pendiente",
    "jornada.prediction": "Tu predicción:",
    "jornada.savePredictions": "Guardar Predicciones",
    "jornada.saveResults": "Guardar Resultados",
    "jornada.closeJornada": "Close Matchday", // Keeping this as is for now based on original code
    "jornada.createModal.title": "Crear Nueva Jornada",
    "jornada.createModal.name": "Nombre de la Jornada",
    "jornada.createModal.type": "Tipo de Jornada",
    "jornada.createModal.date": "Fecha de la Jornada",
    "jornada.createModal.matches": "Partidos",
    "jornada.createModal.addMatch": "+ Añadir Partido",
    "jornada.createModal.cancel": "Cancelar",
    "jornada.createModal.createButton": "Crear Jornada",
    "jornada.createModal.alert.emptyFields": "Por favor, completa todos los campos.",
    "jornada.alert.closeSuccess": "Jornada cerrada con éxito. Los jugadores ya no pueden cambiar sus predicciones.",
    "jornada.alert.closeFailed": "No se pudo cerrar la jornada.",
    "jornada.alert.createFailed": "No se pudo crear la jornada.",
    "jornada.alert.savePredictionFailed": "No se pudo guardar la predicción.",
    "jornada.alert.saveResultFailed": "No se pudo fijar el resultado.",

    // Clasificacion
    "clasificacion.title": "Clasificación",
    "clasificacion.noPlayers": "Aún no hay jugadores registrados.",
    "clasificacion.currentUser": "(Tú)",
    "clasificacion.exactMatches": "🎯 Resultados exactos:",
    "clasificacion.outcomeMatches": "⚖️ Aciertos 1X2:",
    "clasificacion.points": "Pts",
    "clasificacion.resultsTitle": "Resultados:",

    // Results Viewer
    "results.resultado": "Resultado:",
    "results.noResult": "N/A - N/A",
    "results.noAccuracy": "Sin acierto",
    "results.exactMatchPoints": "+{points} Puntos! (Marcador exacto)",
    "results.outcomeMatchPoints": "+{points} Puntos! (1X2 acertado)",
    "results.finalResult": "Resultado final:",

    // User Predictions View
    "userPredictions.title": "Predicciones de Jugadores",
    "userPredictions.noPrediction": "N/P",

    // Charts
 "chart": {
 "evolutionPoints": {
 "title": "Evolución de la clasificación (puntos)",
 "tooltipJornada": "Jornada:",
 "tooltipPoints": "Puntos:",
      },
    "chart.evolutionPoints.noData": "Aún no hay suficientes datos para mostrar el gráfico. Se necesita al menos una jornada con resultados.",
 "evolutionPosition": {
 "title": "Evolución de la Posición",
 "tooltipJornada": "Jornada:",
 "tooltipPosition": "Posición:",
      },
    "chart.evolutionPosition.noData": "Aún no hay suficientes datos para mostrar el gráfico. Se necesita al menos una jornada con resultados.",
    },

    // Rules
 "rules": {
 "title": "Reglas del Juego",
 "scoringSystem": {
 "title": "Sistema de Puntuación",
 "text1": "Los puntos se otorgan al final de cada partido según la precisión de tu predicción. Hay dos formas de sumar puntos:",
 "exactMatch": "Acierto de Marcador Exacto: Adivinas el resultado exacto del partido.",
 "outcomeMatch": "Acierto de 1X2: No aciertas el marcador exacto, pero sí predices correctamente qué equipo gana, o si el partido termina en empate.",
 "text2": "La cantidad de puntos varía según la importancia de la jornada:",
      },
 "pointsTable": {
 "title": "Tabla de Puntos",
 "jornadaType": "Tipo de Jornada",
 "exactScorePoints": "Puntos por Marcador Exacto",
 "outcomePoints": "Puntos por acierto 1X2",
      },
 "additionalNotes": {
 "title": "Notas Adicionales",
 "note1": "Las predicciones deben guardarse antes de que comience el primer partido de la jornada. Una vez que la jornada está en curso, no se pueden modificar.",
 "note2": "El administrador es el único que puede fijar los resultados de los partidos.",
 "note3": "La clasificación se actualiza automáticamente una vez que los resultados son fijados.",
      },
    },
  },
  en: {
    // General
    "app.title": "Champions League Pool",
    "loading": "Loading...",
    "welcome": "Welcome,",
    "logout": "Logout",

    // Navigation
    "nav.jornadas": "Matchdays",
    "nav.clasificacion": "Standings",
    "nav.grafico": "Chart",
    "nav.regles": "Rules",
    "nav.perfil": "Profile",

    // Login/Register
    "login.title": "Login",
    "register.title": "Create Account",
    "login.email": "Email",
    "login.password": "Password",
    "login.button": "Login",
    "register.firstName": "First Name",
    "register.lastName": "Last Name",
    "register.button": "Register",
    "login.noAccount": "Don't have an account? Register",
    "register.hasAccount": "Already have an account? Login",
    "login.alert.emptyFields": "Please enter email and password.",
    "register.alert.emptyFields": "Please fill in all fields.",
    "register.alert.success": "Registration complete! You have been logged in.",
    "login.alert.failed": "Incorrect email or password.",
    "register.alert.emailExists": "This email is already registered.",
    "register.alert.error": "Error during registration. Please try again.",

    // Profile
    "profile.title": "User Profile",
    "profile.personalData": "Personal Data",
    "profile.firstNameLabel": "First Name",
    "profile.lastNameLabel": "Last Name",
    "profile.languageLabel": "Language",
    "profile.updateButton": "Update Profile",
    "profile.passwordSection": "Change Password",
    "profile.currentPassword": "Current Password",
    "profile.newPassword": "New Password",
    "profile.confirmPassword": "Confirm New Password",
    "profile.changePasswordButton": "Change Password",
    "profile.alert.emptyFields": "First name and last name cannot be empty.",
    "profile.alert.passwordEmptyFields": "Please fill in all password fields.",
    "profile.alert.passwordMismatch": "New passwords do not match.",
    "profile.alert.updateSuccess": "Profile updated successfully.",
    "profile.alert.updateFailed": "Could not update profile.",
    "profile.alert.passwordUpdateSuccess": "Password updated successfully.",
    "profile.alert.passwordUpdateFailed": "Error changing password. Please ensure your current password is correct.",

    // Jornadas
    "jornada.closedOverlay": "Matchday Closed!",
    "jornada.predictionPending": "Your prediction: Pending",
    "jornada.prediction": "Your prediction:",
    "jornada.savePredictions": "Save Predictions",
    "jornada.saveResults": "Save Results",
    "jornada.closeJornada": "Close Matchday",
    "jornada.createModal.title": "Create New Matchday",
    "jornada.createModal.name": "Matchday Name",
    "jornada.createModal.type": "Matchday Type",
    "jornada.createModal.date": "Matchday Date",
    "jornada.createModal.matches": "Matches",
    "jornada.createModal.addMatch": "+ Add Match",
    "jornada.createModal.cancel": "Cancel",
    "jornada.createModal.createButton": "Create Matchday",
    "jornada.createModal.alert.emptyFields": "Please fill in all fields.",
    "jornada.alert.closeSuccess": "Matchday closed successfully. Players can no longer change their predictions.",
    "jornada.alert.closeFailed": "Could not close matchday.",
    "jornada.alert.createFailed": "Could not create matchday.",
    "jornada.alert.savePredictionFailed": "Could not save prediction.",
    "jornada.alert.saveResultFailed": "Could not set result.",

    // Clasificacion
    "clasificacion.title": "Standings",
    "clasificacion.noPlayers": "No players registered yet.",
    "clasificacion.currentUser": "(You)",
    "clasificacion.exactMatches": "🎯 Exact results:",
    "clasificacion.outcomeMatches": "⚖️ 1X2 correct:",
    "clasificacion.points": "Pts",
    "clasificacion.resultsTitle": "Results:",

    // Results Viewer
    "results.resultado": "Result:",
    "results.noResult": "N/A - N/A",
    "results.noAccuracy": "No accuracy",
    "results.exactMatchPoints": "+{points} Points! (Exact score)",
    "results.outcomeMatchPoints": "+{points} Points! (1X2 correct)",
    "results.finalResult": "Final Result:",

    // User Predictions View
    "userPredictions.title": "Player Predictions",
    "userPredictions.noPrediction": "N/P",

    // Charts
 "chart": {
 "evolutionPoints": {
 "title": "Standings Evolution (Points)",
 "tooltipJornada": "Matchday:",
 "tooltipPoints": "Points:",
      },
    "chart.evolutionPoints.noData": "Not enough data to show the chart yet. At least one matchday with results is needed.",
 "evolutionPosition": {
 "title": "Position Evolution",
 "tooltipJornada": "Matchday:",
 "tooltipPosition": "Position:",
      },
    "chart.evolutionPosition.noData": "Not enough data to show the chart yet. At least one matchday with results is needed.",
    },

    // Rules
 "rules": {
 "title": "Game Rules",
 "scoringSystem": {
 "title": "Scoring System",
 "text1": "Points are awarded at the end of each match based on the accuracy of your prediction. There are two ways to earn points:",
 "exactMatch": "Exact Score: You predict the exact final score of the match.",
 "outcomeMatch": "1X2 Correct: You don't get the exact score right, but you correctly predict which team wins, or if the match ends in a draw.",
 "text2": "The number of points varies depending on the importance of the matchday:",
      },
 "pointsTable": {
 "title": "Points Table",
 "jornadaType": "Matchday Type",
 "exactScorePoints": "Points for Exact Score",
 "outcomePoints": "Points for 1X2 Correct",
      },
 "additionalNotes": {
 "title": "Additional Notes",
 "note1": "Predictions must be saved before the first match of the matchday begins. Once the matchday is underway, they cannot be changed.",
 "note2": "The administrator is the only one who can set the match results.",
 "note3": "The standings are updated automatically once the results are set.",
      },
    },
  },
};

export type Language = keyof typeof translations; // Keep this type definition

// Modify the t() function to use the language context
export const t = (key: string): string => {
  console.trace('t function called'); // Added for debugging
  const { language } = useLanguage(); // Get language from context
  // console.log('t function called with key:', key, 'in language:', language); // Keep for debugging if needed

  const langTranslations = translations[language] || translations['es']; // Fallback to Spanish at the language level

  // Handle nested keys
  const keys = key.split('.');
  let current: any = langTranslations;

  for (const k of keys) {
    if (current && typeof current === 'object' && current[k] !== undefined) {
      current = current[k];
    } else {
      // If key not found in primary or fallback language, return the key
      return key;
    }
  }

  return typeof current === 'string' ? current : key; // Ensure the final value is a string
};

// Function to get translated text with dynamic values
export const t_dynamic = (key: string, values: { [key: string]: string | number }): string => {
  let translatedText = t(key);
  for (const [placeholder, value] of Object.entries(values)) {
    translatedText = translatedText.replace(`{${placeholder}}`, String(value));
  }
  return translatedText;
};