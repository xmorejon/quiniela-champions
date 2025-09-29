import { useLanguage } from '/home/user/quiniela-champions/src/LanguageContext.tsx';

export type Translations = {
  [key: string]: {
    [key: string]: string; // Keys map directly to strings
  };
};

export const translations: Translations = {
  ca: {
    // General
    "app_title": "Quiniela Champions",
    "loading": "Carregant...",
    "welcome": "Benvingut/da",
    "logout": "Tancar sessió",
    "languageName": "Català",
    "close": "Tancar",

    // Navigation
    "nav_jornadas": "Jornades",
    "nav_clasificacion": "Classificació",
    "nav_grafico": "Gràfic",
    "nav_rules": "Regles",
    "nav_profile": "Perfil",

    // Login/Register
    "login_title": "Iniciar sessió",
    "register_title": "Crear Compte",
    "login_email": "Correu electrònic",
    "login_password": "Contrasenya",
    "login_button": "Iniciar sessió",
    "register_firstName": "Nom",
    "register_lastName": "Cognom",
    "register_button": "Registrar-se",
    "login_noAccount": "¿No tens compte? Registra't",
    "register_hasAccount": "¿Ja tens compte? Inicia sessió",
    "login_alert_emptyFields": "Si us plau, introdueix correu electrònic i contrasenya.",
    "register_alert_emptyFields": "Si us plau, completa tots els camps.",
    "register_alert_success": "¡Registre completat! Has iniciat sessió.",
    "login_alert_failed": "Correu electrònic o contrasenya incorrectes.",
    "register_alert_emailExists": "Aquest correu electrònic ja està registrat.",
    "register_alert_weakPassword": "La contrasenya és massa feble. Si us plau, tria una contrasenya més segura.",
    "register_alert_wrongEmail": "eMail incorrecte",
    "register_alert_error": "Error al registrar. Si us plau, torna-ho a intentar.",

    // Profile
    "profile_title": "Perfil d'usuari",
    "profile_personalData": "Dades personals",
    "profile_firstNameLabel": "Nom",
    "profile_lastNameLabel": "Cognom",
    "profile_languageLabel": "Idioma",
    "profile_updateButton": "Actualitzar perfil",
    "profile_passwordSection": "Canviar contrasenya",
    "profile_currentPassword": "Contrasenya actual",
    "profile_newPassword": "Nova contrasenya",
    "profile_newPasswordIntro": "Introdueix la nueva contrasenya",
    "profile_confirmPasswordPlaceholder": "Confirmar la contrasenya",
    "profile_confirmPassword": "Confirmar nova contrasenya",
    "profile_changePasswordButton": "Canviar contrasenya",
    "profile_alert_emptyFields": "Nom i cognom no poden estar buits.",
    "profile_alert_passwordEmptyFields": "Si us plau, omple tots els camps de contrasenya.",
    "profile_alert_passwordMismatch": "Les contrasenyes noves no coincideixen.",
    "profile_alert_updateSuccess": "Perfil actualitzat amb èxit.",
    "profile_alert_updateFailed": "No s'ha pogut actualitzar el perfil.",
    "profile_alert_passwordUpdateSuccess": "Contrasenya actualitzada amb èxit.",
    "profile_alert_passwordUpdateFailed": "Error al canviar la contrasenya. Assegura't que la contrasenya actual és correcta.",

    // Jornadas
    "jornada_closedOverlay": "Jornada tancada!",
    "jornada_predictionPending": "Pendent",
    "jornada_prediction": "La teva predicció",
    "jornada_savePredictions": "Guardar Prediccions",
    "jornada_saveResults": "Guardar Resultats",
    "jornada_closeJornada": "Tancar Jornada",
    "jornada_createModal_title": "Crear Nova Jornada",
    "jornada_createModal_name": "Nom de la Jornada",
    "jornada_createModal_type": "Tipus de Jornada",
    "jornada_createModal_date": "Data de la Jornada",
    "jornada_createModal_matches": "Partits",
    "jornada_createModal_addMatch": "+ Afegir Partit",
    "jornada_createModal_cancel": "Cancel·lar",
    "jornada_createModal_createButton": "Crear Jornada",
    "jornada_createModal_alert_emptyFields": "Si us plau, completa tots els camps.",
    "jornada_alert_closeSuccess": "Jornada tancada amb èxit. Els jugadors ja no poden canviar les seves prediccions.",
    "jornada_alert_closeFailed": "No s'ha pogut tancar la jornada_",
    "jornada_alert_createFailed": "No s'ha pogut crear la jornada_",
    "jornada_alert_savePredictionFailed": "No s'ha pogut guardar la predicció.",
    "jornada_alert_saveResultFailed": "No s'ha pogut fixar el resultat.",

    // Clasificacion
    "clasificacion_title": "Classificació",
    "clasificacion_noPlayers": "Encara no hi ha jugadors registrats.",
    "clasificacion_currentUser": "(Tu)",
    "clasificacion_exactMatches": "🎯 Resultats exactes:",
    "clasificacion_outcomeMatches": "⚖️ Encerts 1X2:",
    "clasificacion_points": "Pts",
    "clasificacion_resultsTitle": "Resultats",

    // Results Viewer
    "results_resultado": "Resultat",
    "results_noResult": "N/A - N/A",
    "results_noAccuracy": "Sense encert",
    "results_exactMatchPoints": " Punts! (Marcador exacte)",
    "results_outcomeMatchPoints": " Punts! (1X2 encertat)",
    "results_finalResult": "Resultat final:",

    // User Predictions View
    "userPredictions_title": "Prediccions de Jugadors",
    "userPredictions_noPrediction": "N/P",

    // Charts
    "chart_evolution_title": "Evolució de la Classificació",
    "tooltipJornada": "Jornada:",
    "tooltipPoints": "Punts:",
    "tooltipPos": "Posició:",
    "chart_evolution_noData": "Encara no hi ha prou dades per mostrar el gràfic. Es necessita almenys una jornada amb resultats.",
    "chart_evolution_title_pos": "Evolució de la Posició",

    // Rules
    "rules_title": "Regles del Joc",
    "scoringSystem_title": "Sistema de Puntuació",
    "scoringSystem_text1": "Els punts s'atorguen al final de cada partit segons la precisió de la teva predicció. Hi ha dues formes de sumar punts:",
    "scoringSystem_exactMatch_title": "Marcador encertat",
    "scoringSystem_exactMatch_text": "Endevines el resultat exacte del partit.",
    "scoringSystem_outcomeMatch_title": "1X2 encertat",
    "scoringSystem_outcomeMatch_text": "No endevines el marcador exacte, però sí predius correctament l'equip que guanya, o si el partit acaba en empat.",
    "scoringSystem_text2": "La quantitat de punts varia segons la importància de la jornada:",
    
    "pointsTable_title": "Taula de Punts",
    "pointsTable_jornadaType": "Tipus de Jornada",
    "pointsTable_exactScorePoints": "Punts per Marcador Exacte",
    "pointsTable_outcomePoints": "Punts per acierto 1X2",
    
    "additionalNotes_title": "Notes Addicionals",
    "additionalNotes_note1": "Les prediccions s'han de guardar abans que comenci el primer partit de la jornada_ Una vegada que la jornada està en curs, no es poden modificar.",
    "additionalNotes_note2": "L'administrador és l'únic que pot fixar els resultats dels partits.",
    "additionalNotes_note3": "La classificació s'actualitza automàticament una vegada els resultats són fixats.",
  },
  es: {
    // General
    "app_title": "Quiniela Champions",
    "loading": "Cargando...",
    "welcome": "Bienvenido/a",
    "logout": "Cerrar Sesión",
    "languageName": "Español",
    "close": "Cerrar",

    // Navigation
    "nav_jornadas": "Jornadas",
    "nav_clasificacion": "Clasificación",
    "nav_grafico": "Gráfico",
    "nav_rules": "Reglas",
    "nav_profile": "Perfil",

    // Login/Register
    "login_title": "Iniciar Sesión",
    "register_title": "Crear Cuenta",
    "login_email": "Email",
    "login_password": "Contraseña",
    "login_button": "Iniciar Sesión",
    "register_firstName": "Nombre",
    "register_lastName": "Apellido",
    "register_button": "Registrarse",
    "login_noAccount": "¿No tienes cuenta? Regístrate",
    "register_hasAccount": "¿Ya tienes una cuenta? Inicia sesión",
    "login_alert_emptyFields": "Por favor, introduce email y contraseña.",
    "register_alert_emptyFields": "Por favor, completa todos los campos.",
    "register_alert_success": "¡Registro completado! Has iniciado sesión.",
    "login_alert_failed": "Email o contraseña incorrectos.",
    "register_alert_emailExists": "Este email ya está registrado.",
    "register_alert_weakPassword": "La contraseña es demasiado débil. Por favor, elige una contraseña más segura.",
    "register_alert_wrongEmail": "eMail incorrecto",
    "register_alert_error": "Error al registrar. Por favor, inténtalo de nuevo.",

    // Profile
    "profile_title": "Perfil de Usuario",
    "profile_personalData": "Datos Personales",
    "profile_firstNameLabel": "Nombre",
    "profile_lastNameLabel": "Apellido",
    "profile_languageLabel": "Idioma",
    "profile_updateButton": "Actualizar Perfil",
    "profile_passwordSection": "Cambiar Contraseña",
    "profile_currentPassword": "Contraseña Actual",
    "profile_newPassword": "Nueva Contraseña",
    "profile_newPasswordIntro": "Introduce la nueva contraseña",
    "profile_confirmPassword": "Confirmar Nueva Contraseña",
    "profile_confirmPasswordPlaceholder": "Confirmar nueva contraseña",
    "profile_changePasswordButton": "Cambiar Contraseña",
    "profile_alert_emptyFields": "Nombre y apellido no pueden estar vacíos.",
    "profile_alert_passwordEmptyFields": "Por favor, rellena todos los campos de contraseña.",
    "profile_alert_passwordMismatch": "Las contraseñas nuevas no coinciden.",
    "profile_alert_updateSuccess": "Perfil actualizado con éxito.",
    "profile_alert_updateFailed": "No se pudo actualizar el perfil.",
    "profile_alert_passwordUpdateSuccess": "Contraseña actualizada con éxito.",
    "profile_alert_passwordUpdateFailed": "Error al cambiar la contraseña. Asegúrate de que la contraseña actual es correcta.",

    // Jornadas
    "jornada_closedOverlay": "¡Jornada cerrada!",
    "jornada_predictionPending": "Pendiente",
    "jornada_prediction": "Tu predicción",
    "jornada_savePredictions": "Guardar Predicciones",
    "jornada_saveResults": "Guardar Resultados",
    "jornada_closeJornada": "Cerrar Jornada",
    "jornada_createModal_title": "Crear Nueva Jornada",
    "jornada_createModal_name": "Nombre de la Jornada",
    "jornada_createModal_type": "Tipo de Jornada",
    "jornada_createModal_date": "Fecha de la Jornada",
    "jornada_createModal_matches": "Partidos",
    "jornada_createModal_addMatch": "+ Añadir Partido",
    "jornada_createModal_cancel": "Cancelar",
    "jornada_createModal_createButton": "Crear Jornada",
    "jornada_createModal_alert_emptyFields": "Por favor, completa todos los campos.",
    "jornada_alert_closeSuccess": "Jornada cerrada con éxito. Los jugadores ya no pueden cambiar sus predicciones.",
    "jornada_alert_closeFailed": "No se pudo cerrar la jornada_",
    "jornada_alert_createFailed": "No se pudo crear la jornada_",
    "jornada_alert_savePredictionFailed": "No se pudo guardar la predicción.",
    "jornada_alert_saveResultFailed": "No se pudo fijar el resultado.",

    // Clasificacion
    "clasificacion_title": "Clasificación",
    "clasificacion_noPlayers": "Aún no hay jugadores registrados.",
    "clasificacion_currentUser": "(Tú)",
    "clasificacion_exactMatches": "🎯 Resultados exactos:",
    "clasificacion_outcomeMatches": "⚖️ Aciertos 1X2:",
    "clasificacion_points": "Pts",
    "clasificacion_resultsTitle": "Resultados",

    // Results Viewer
    "results_resultado": "Resultado",
    "results_noResult": "N/A - N/A",
    "results_noAccuracy": "Sin acierto",
    "results_exactMatchPoints": " Puntos! (Marcador exacto)",
    "results_outcomeMatchPoints": " Puntos! (1X2 acertado)",
    "results_finalResult": "Resultado final:",

    // User Predictions View
    "userPredictions_title": "Predicciones de Jugadores",
    "userPredictions_noPrediction": "N/P",

    // Charts
    "chart_evolution_title": "Evolución de la clasificación",
    "tooltipJornada": "Jornada:",
    "tooltipPoints": "Puntos:",
    "tooltipPos": "Posición:",
    "chart_evolution_noData": "Aún no hay suficientes datos para mostrar el gráfico. Se necesita al menos una jornada con resultados.",
    "chart_evolution_title_pos": "Evolución de la Posición",

    // Rules

    "rules_title": "Reglas del Juego",
    "scoringSystem_title": "Sistema de Puntuación",
    "scoringSystem_text1": "Los puntos se otorgan al final de cada partido según la precisión de tu predicción. Hay dos formas de sumar puntos:",
    "scoringSystem_exactMatch_title": "Acierto de Marcador",
    "scoringSystem_exactMatch_text": "Adivinas el resultado exacto del partido.",
    "scoringSystem_outcomeMatch_title": "Acierto de 1X2",
    "scoringSystem_outcomeMatch_text": "No aciertas el marcador exacto, pero sí predices correctamente qué equipo gana, o si el partido termina en empate.",
    "scoringSystem_text2": "La cantidad de puntos varía según la importancia de la jornada:",
    
    "pointsTable_title": "Tabla de Puntos",
    "pointsTable_jornadaType": "Tipo de Jornada",
    "pointsTable_exactScorePoints": "Puntos por Marcador Exacto",
    "pointsTable_outcomePoints": "Puntos por acierto 1X2",
    
    "additionalNotes_title": "Notas Adicionales",
    "additionalNotes_note1": "Las predicciones deben guardarse antes de que comience el primer partido de la jornada_ Una vez que la jornada está en curso, no se pueden modificar.",
    "additionalNotes_note2": "El administrador es el único que puede fijar los resultados de los partidos.",
    "additionalNotes_note3": "La clasificación se actualiza automáticamente una vez que los resultados son fijados.",
  },
  en: {
    // General
    "app_title": "Champions League Pool",
    "loading": "Loading...",
    "welcome": "Welcome",
    "logout": "Logout",
    "languageName": "English",
    "close": "Close",

    // Navigation
    "nav_jornadas": "Matchdays",
    "nav_clasificacion": "Standings",
    "nav_grafico": "Chart",
    "nav_rules": "Rules",
    "nav_profile": "Profile",

    // Login/Register
    "login_title": "Login",
    "register_title": "Create Account",
    "login_email": "Email",
    "login_password": "Password",
    "login_button": "Login",
    "register_firstName": "First Name",
    "register_lastName": "Last Name",
    "register_button": "Register",
    "login_noAccount": "Don't have an account? Register",
    "register_hasAccount": "Already have an account? Login",
    "login_alert_emptyFields": "Please enter email and password.",
    "register_alert_emptyFields": "Please fill in all fields.",
    "register_alert_success": "Registration complete! You have been logged in.",
    "login_alert_failed": "Incorrect email or password.",
    "register_alert_emailExists": "This email is already registered.",
    "register_alert_weakPassword": "The password is too weak. Please choose a stronger password.",
    "register_alert_wrongEmail": "Wrong eMail",
    "register_alert_error": "Error during registration. Please try again.",

    // Profile
    "profile_title": "User Profile",
    "profile_personalData": "Personal Data",
    "profile_firstNameLabel": "First Name",
    "profile_lastNameLabel": "Last Name",
    "profile_languageLabel": "Language",
    "profile_updateButton": "Update Profile",
    "profile_passwordSection": "Change Password",
    "profile_currentPassword": "Current Password",
    "profile_newPassword": "New Password",
    "profile_newPasswordIntro": "Add a new password",
    "profile_confirmPasswordPlaceholder": "Confirm New Password",
    "profile_confirmPassword": "Confirm New Password",
    "profile_changePasswordButton": "Change Password",
    "profile_alert_emptyFields": "First name and last name cannot be empty.",
    "profile_alert_passwordEmptyFields": "Please fill in all password fields.",
    "profile_alert_passwordMismatch": "New passwords do not match.",
    "profile_alert_updateSuccess": "Profile updated successfully.",
    "profile_alert_updateFailed": "Could not update profile_",
    "profile_alert_passwordUpdateSuccess": "Password updated successfully.",
    "profile_alert_passwordUpdateFailed": "Error changing password. Please ensure your current password is correct.",

    // Jornadas
    "jornada_closedOverlay": "Matchday Closed!",
    "jornada_predictionPending": "Pending",
    "jornada_prediction": "Your prediction",
    "jornada_savePredictions": "Save Predictions",
    "jornada_saveResults": "Save Results",
    "jornada_closeJornada": "Close Matchday",
    "jornada_createModal_title": "Create New Matchday",
    "jornada_createModal_name": "Matchday Name",
    "jornada_createModal_type": "Matchday Type",
    "jornada_createModal_date": "Matchday Date",
    "jornada_createModal_matches": "Matches",
    "jornada_createModal_addMatch": "+ Add Match",
    "jornada_createModal_cancel": "Cancel",
    "jornada_createModal_createButton": "Create Matchday",
    "jornada_createModal_alert_emptyFields": "Please fill in all fields.",
    "jornada_alert_closeSuccess": "Matchday closed successfully. Players can no longer change their predictions.",
    "jornada_alert_closeFailed": "Could not close matchday.",
    "jornada_alert_createFailed": "Could not create matchday.",
    "jornada_alert_savePredictionFailed": "Could not save prediction.",
    "jornada_alert_saveResultFailed": "Could not set result.",

    // Clasificacion
    "clasificacion_title": "Standings",
    "clasificacion_noPlayers": "No players registered yet.",
    "clasificacion_currentUser": "(You)",
    "clasificacion_exactMatches": "🎯 Exact results:",
    "clasificacion_outcomeMatches": "⚖️ 1X2 correct:",
    "clasificacion_points": "Pts",
    "clasificacion_resultsTitle": "Results",

    // Results Viewer
    "results_resultado": "Result",
    "results_noResult": "N/A - N/A",
    "results_noAccuracy": "No accuracy",
    "results_exactMatchPoints": " Points! (Exact score)",
    "results_outcomeMatchPoints": " Points! (1X2 correct)",
    "results_finalResult": "Final Result:",

    // User Predictions View
    "userPredictions_title": "Player Predictions",
    "userPredictions_noPrediction": "N/P",

    // Charts
    "chart_evolution_title": "Standings Evolution",
    "tooltipJornada": "Matchday:",
    "tooltipPoints": "Points:",
    "tooltipPos": "Position:",
    "chart_evolution_noData": "Not enough data to show the chart yet. At least one matchday with results is needed.",
    "chart_evolution_title_pos": "Position Evolution",

    // Rules
    "rules_title": "Game Rules",
    "scoringSystem_title": "Scoring System",
    "scoringSystem_text1": "Points are awarded at the end of each match based on the accuracy of your prediction. There are two ways to earn points:",
    "scoringSystem_exactMatch_title": "Exact Score",
    "scoringSystem_exactMatch_text": "You predict the exact final score of the match.",
    "scoringSystem_outcomeMatch_title": "1X2 Correct",
    "scoringSystem_outcomeMatch_text": "You don't get the exact score right, but you correctly predict which team wins, or if the match ends in a draw.",
    "scoringSystem_text2": "The number of points varies depending on the importance of the matchday:",
    
    "pointsTable_title": "Points Table",
    "pointsTable_jornadaType": "Matchday Type",
    "pointsTable_exactScorePoints": "Points for Exact Score",
    "pointsTable_outcomePoints": "Points for 1X2 Correct",

    "additionalNotes_title": "Additional Notes",
    "additionalNotes_note1": "Predictions must be saved before the first match of the matchday begins. Once the matchday is underway, they cannot be changed.",
    "additionalNotes_note2": "The administrator is the only one who can set the match results.",
    "additionalNotes_note3": "The standings are updated automatically once the results are set.",

  },
};

export type Language = keyof typeof translations;
""