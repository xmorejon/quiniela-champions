/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useMemo, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';


// --- FIREBASE CONFIG ---
const firebaseConfig = {
  apiKey: "AIzaSyAhe9axUjl5ia1-y-3-yXyMKO3tVgyTLoI",
  authDomain: "quinielachampions-b7d3b.firebaseapp.com",
  projectId: "quinielachampions-b7d3b",
  storageBucket: "quinielachampions-b7d3b.firebasestorage.app",
  messagingSenderId: "681746890529",
  appId: "1:681746890529:web:5be7213b31da9ca485c860"
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();


// --- TYPE DEFINITIONS ---
type JornadaType = "Fase de Liga" | "Play-offs" | "Octavos" | "Quartos" | "Semis" | "Final";

interface UserProfile {
  id: string; // auth.currentUser.uid
  email: string;
  firstName: string;
  lastName: string;
  isAdmin: boolean;
  language?: string; // Add the language field
}

interface Match {
  id: string;
  teamA: string;
  teamB: string;
  result?: { teamA: number; teamB: number };
}

interface Jornada {
  id: string;
  name: string;
  type: JornadaType;
  matches: Match[];
  date: firebase.firestore.Timestamp;
  isClosed?: boolean; // Add isClosed property
}

interface Prediction {
  playerId: string;
  matchId: string;
  score: { teamA: number; teamB: number };
}

// Points for exact score
const POINTS_MAP: Record<JornadaType, number> = {
  "Fase de Liga": 8,
  "Play-offs": 20,
  "Octavos": 30,
  "Quartos": 40,
  "Semis": 50,
  "Final": 75,
};

// Points for correct outcome (winner/draw)
const OUTCOME_POINTS_MAP: Record<JornadaType, number> = {
  "Fase de Liga": 4,
  "Play-offs": 10,
  "Octavos": 15,
  "Quartos": 20,
  "Semis": 25,
  "Final": 40,
};


// --- HELPER FUNCTIONS ---
const getMatchOutcome = (score: { teamA: number; teamB: number }) => {
    if (score.teamA > score.teamB) return 'WIN_A';
    if (score.teamB > score.teamA) return 'WIN_B';
    return 'DRAW';
};

const calculateScores = (users: UserProfile[], jornadas: Jornada[], predictions: Prediction[]) => {
  const players = users;
  const scores = players.map(player => {
    let totalScore = 0;
    let exactMatches = 0;
    let outcomeMatches = 0;

    jornadas.forEach(jornada => {
      jornada.matches.forEach(match => {
        if (match.result) {
          const prediction = predictions.find(p => p.playerId === player.id && p.matchId === match.id);
          if (prediction) {
            if (prediction.score.teamA === match.result.teamA && prediction.score.teamB === match.result.teamB) {
 totalScore += POINTS_MAP[jornada.type] || 0; // Add check for undefined POINTS_MAP
              exactMatches++;
            } 
            else if (getMatchOutcome(prediction.score) === getMatchOutcome(match.result)) {
                totalScore += OUTCOME_POINTS_MAP[jornada.type];
                outcomeMatches++;
            }
          }
        }
      });
    });
    return { ...player, name: `${player.firstName} ${player.lastName}`, score: totalScore, exactMatches, outcomeMatches };
  });
  return scores.sort((a, b) => b.score - a.score);
};

const calculateEvolutionData = (users: UserProfile[], jornadas: Jornada[], predictions: Prediction[]) => {
    const players = users;
    const finishedJornadas = jornadas.filter(j => j.matches.some(m => m.result));
    
    const labels = finishedJornadas.map(j => j.name);
    const datasets = players.map(player => {
        let cumulativeScore = 0;
        const data = finishedJornadas.map(jornada => {
             jornada.matches.forEach(match => {
                if (match.result) {
                    const prediction = predictions.find(p => p.playerId === player.id && p.matchId === match.id);
                    if (prediction) {
                        if (prediction.score.teamA === match.result.teamA && prediction.score.teamB === match.result.teamB) {
 cumulativeScore += POINTS_MAP[jornada.type] || 0; // Add check for undefined POINTS_MAP
                        } else if (getMatchOutcome(prediction.score) === getMatchOutcome(match.result)) {
 cumulativeScore += OUTCOME_POINTS_MAP[jornada.type] || 0; // Add check for undefined OUTCOME_POINTS_MAP
                        }
                    }
                }
            });
            return cumulativeScore;
        });
        
        const cumulativeData = [];
        let runningTotal = 0;
        finishedJornadas.forEach((jornada, jornadaIndex) => {
            let jornadaScore = 0;
            jornada.matches.forEach(match => {
                 if (match.result) {
                    const prediction = predictions.find(p => p.playerId === player.id && p.matchId === match.id);
                    if (prediction) {
                        if (prediction.score.teamA === match.result.teamA && prediction.score.teamB === match.result.teamB) {
 jornadaScore += POINTS_MAP[jornada.type] || 0; // Add check for undefined POINTS_MAP
                        } else if (getMatchOutcome(prediction.score) === getMatchOutcome(match.result)) {
 jornadaScore += OUTCOME_POINTS_MAP[jornada.type] || 0; // Add check for undefined OUTCOME_POINTS_MAP
                        }
                    }
                }
            });
            runningTotal += jornadaScore;
            cumulativeData.push(runningTotal);
        });

        return {
            label: `${player.firstName} ${player.lastName}`,
            data: cumulativeData,
            id: player.id
        };
    });

    return { labels, datasets };
};

// --- COMPONENTS ---

const LoginScreen = ({ onLogin, onRegister }) => {
    const [isRegisterView, setIsRegisterView] = useState(false);
    
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');

    const [regFirstName, setRegFirstName] = useState('');
    const [regLastName, setRegLastName] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [regPassword, setRegPassword] = useState('');

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        if (!loginEmail || !loginPassword) {
            alert('Por favor, introduce email y contraseña.');
            return;
        }
        onLogin(loginEmail, loginPassword);
    };

    const handleRegisterSubmit = (e) => {
        e.preventDefault();
        if (!regFirstName || !regLastName || !regEmail || !regPassword) {
            alert('Por favor, completa todos los campos.');
            return;
        }
        onRegister({ firstName: regFirstName, lastName: regLastName, email: regEmail, password: regPassword });
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1>{isRegisterView ? 'Crear Cuenta' : 'Quiniela Champions'}</h1>
                {isRegisterView ? (
                    <form onSubmit={handleRegisterSubmit} className="login-form">
                        <input type="text" placeholder="Nombre" value={regFirstName} onChange={e => setRegFirstName(e.target.value)} required />
                        <input type="text" placeholder="Apellido" value={regLastName} onChange={e => setRegLastName(e.target.value)} required />
                        <input type="email" placeholder="Email" value={regEmail} onChange={e => setRegEmail(e.target.value)} required />
                        <input type="password" placeholder="Contraseña" value={regPassword} onChange={e => setRegPassword(e.target.value)} required />
                        <button type="submit" className="primary">Registrarse</button>
                    </form>
                ) : (
                    <form onSubmit={handleLoginSubmit} className="login-form">
                        <input type="email" placeholder="Email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} required />
                        <input type="password" placeholder="Contraseña" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} required />
                        <button type="submit" className="primary">Iniciar Sesión</button>
                    </form>
                )}
                <button onClick={() => setIsRegisterView(!isRegisterView)} className="form-toggle">
                    {isRegisterView ? '¿Ya tienes una cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
                </button>
            </div>
        </div>
    );
};


const ProfileView = ({ user, onUpdateProfile, onUpdatePassword }) => {
    const [firstName, setFirstName] = useState(user.firstName);
    const [lastName, setLastName] = useState(user.lastName);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    // Initialize language state with user's language or default to 'ca'
    const [selectedLanguage, setSelectedLanguage] = useState(user.language || 'ca'); 


    const handleProfileSubmit = (e) => {
        e.preventDefault();
        if (!firstName || !lastName) {
            alert('Nombre y apellido no pueden estar vacíos.');
            return;
        }
        // Include selectedLanguage in the update
        onUpdateProfile({ firstName, lastName, language: selectedLanguage });
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        if (!currentPassword || !newPassword || !confirmPassword) {
            alert('Por favor, rellena todos los campos de contraseña.');
            return;
        }
        if (newPassword !== confirmPassword) {
            alert('Las contraseñas nuevas no coinciden.');
            return;
        }
        onUpdatePassword(currentPassword, newPassword);
        // Reset fields after attempt
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    return (
        <div className="profile-view">
            <h2>Perfil de Usuario</h2>
            <div className="profile-section">
                <h3>Datos Personales</h3>
                <form onSubmit={handleProfileSubmit}>
                    <div className="form-group">
                        <label htmlFor="firstName">Nombre</label>
                        <input id="firstName" type="text" value={firstName} onChange={e => setFirstName(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="lastName">Apellido</label>
                        <input id="lastName" type="text" value={lastName} onChange={e => setLastName(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="language">Idioma</label>
                        <select id="language" value={selectedLanguage} onChange={e => setSelectedLanguage(e.target.value)}>
                            <option value="ca">Català</option>
                            <option value="es">Español</option>
                            <option value="en">English</option>
                        </select>
                    </div>
                    <button type="submit" className="primary">Actualizar Perfil</button>
                </form>
            </div>
             <div className="profile-section">
                <h3>Cambiar Contraseña</h3>
                <form onSubmit={handlePasswordSubmit}>
                     <div className="form-group">
                        <label htmlFor="currentPassword">Contraseña Actual</label>
                        <input id="currentPassword" type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} />
                    </div>
                     <div className="form-group">
                        <label htmlFor="newPassword">Nueva Contraseña</label>
                        <input id="newPassword" type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
                    </div>
                     <div className="form-group">
                        <label htmlFor="confirmPassword">Confirmar Nueva Contraseña</label>
                        <input id="confirmPassword" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                    </div>
                    <button type="submit" className="primary">Cambiar Contraseña</button>
                </form>
            </div>
        </div>
    );
};

interface MatchCardProps extends React.HTMLAttributes<HTMLDivElement> {
    match: Match;
    jornadaType: JornadaType;
    jornadaId: string;
    loggedInUser: UserProfile;
    onPredictionChange: (matchId: string, score: { teamA: number; teamB: number; }) => void;
    onResultChange: (jornadaId: string, matchId: string, result: { teamA: number; teamB: number; }) => void;
    predictions: Prediction[]; // Add predictions to the interface
}

    const MatchCard: React.FC<MatchCardProps> = ({ match, jornadaType, jornadaId, loggedInUser, predictions, onPredictionChange, onResultChange, ...rest }) => {
    const isPast = !!match.result;
    // Find the parent jornada to check if it's closed
    const parentJornada = useMemo(() => predictions.find(p => p.matchId === match.id)?.jornada, [predictions, match.id]); // Assuming prediction objects have a jornada reference for now, will adjust later
    const isAdmin = loggedInUser.isAdmin;
    
    const playerPrediction = predictions.find(p => p.playerId === loggedInUser.id && p.matchId === match.id); // Add check for undefined predictions array
    const [predictionA, setPredictionA] = useState(playerPrediction?.score?.teamA ?? ''); // Ensure default is '' for empty input
    const [predictionB, setPredictionB] = useState(playerPrediction?.score?.teamB ?? '');
    
    const [resultA, setResultA] = useState(match.result?.teamA ?? '');
    const [resultB, setResultB] = useState(match.result?.teamB ?? '');


    let pointsInfo = { points: 0, message: 'Sin acierto' };
    if (isPast && !isAdmin && playerPrediction) {
        const isExactMatch = predictionA !== '' && predictionB !== '' && match.result && Number(predictionA) === match.result.teamA && Number(predictionB) === match.result.teamB; // Add checks for undefined and empty strings
        const isOutcomeMatch = getMatchOutcome(playerPrediction.score) === getMatchOutcome(match.result);

        if (isExactMatch) {
            const points = POINTS_MAP[jornadaType];
            pointsInfo = { points, message: `+${points} Puntos! (Marcador exacto)` };
        } else if (isOutcomeMatch) {
            const points = OUTCOME_POINTS_MAP[jornadaType];
            pointsInfo = { points, message: `+${points} Puntos! (1X2 acertado)` };
        }
    }


 return (
        <div className="match-card" data-match-id={match.id}> {/* Add data attribute for identification */}
            <div className="match-info">
                <span>{match.teamA}</span>
                <strong>VS</strong>
                <span>{match.teamB}</span>
            </div>

            {!isPast ? (
                <>
                {/* Prediction inputs for everyone on upcoming/current matches */}
                <div className="match-prediction" data-match-id={match.id}> {/* Add data attribute for identification */}
                    <input type="number" value={predictionA} onChange={e => setPredictionA(parseInt(e.target.value))} placeholder="-" min="0" disabled={isPast || parentJornada?.isClosed} />
                    <span>-</span>
                    <input type="number" value={predictionB} onChange={e => setPredictionB(parseInt(e.target.value))} placeholder="-" min="0" disabled={isPast || parentJornada?.isClosed} />
                </div>
                {/* Result inputs for admins on upcoming/current matches */}
                {isAdmin && (
                    <div className="match-result">
                        <span>***</span>
                        <input type="number" value={resultA} onChange={e => setResultA(parseInt(e.target.value))} placeholder="-" min="0" />
                        <span>-</span>
                        <input type="number" value={resultB} onChange={e => setResultB(e.target.value)} placeholder="-" min="0" />
                        <span>***</span>
                    </div>
                )}
                </>
            ) : ( // Display results and prediction status for past matches
                <div className="match-result">
 <span className="points" style={{ color: pointsInfo.points > 0 ? 'green' : 'gray' }}>
 Resultado: {match.result ? `${match.result.teamA} - ${match.result.teamB}` : 'N/A - N/A'}. {pointsInfo.message}
 </span>
                </div>
            )}

            <div className="match-footer">
 {isPast ? (
 <span className="points" style={{ color: pointsInfo.points > 0 ? 'green' : 'gray' }}>
 Resultado: {match.result ? `${match.result.teamA} - ${match.result.teamB}` : 'N/A - N/A'}. {pointsInfo.message}
 </span>
 ) : (
                    <span className="status">Tu predicción: {playerPrediction?.score ? `${playerPrediction.score.teamA} - ${playerPrediction.score.teamB}` : 'Pendiente'}</span>
 )}
                 {isAdmin && isPast && (
                     <span className="status">Resultado final: {match.result.teamA} - {match.result.teamB}</span>
                 )}
            </div>
        </div>
    );
};
interface JornadaCardProps {
    jornada: Jornada;
    loggedInUser: UserProfile;
    jornadaPredictions: Prediction[]; // Predictions specifically for this jornada
    isAdmin: boolean; // Add isAdmin prop
    predictions: Prediction[];
    onPredictionChange: (matchId: string, score: { teamA: number; teamB: number; }) => void;
    onResultChange: (jornadaId: string, matchId: string, result: { teamA: number; teamB: number; }) => void;
    onCloseJornada: (jornadaId: string) => void; // Add onCloseJornada prop
}

interface UserPredictionViewProps {
    jornada: Jornada;
    allUserPredictions: Prediction[];
    users: UserProfile[];
    jornadaType: JornadaType;
}


const JornadaCard: React.FC<JornadaCardProps> = ({ jornada, loggedInUser, isAdmin, jornadaPredictions, onPredictionChange, onResultChange, onCloseJornada }) => {
    const isClosed = jornada.isClosed; // Assuming a 'isClosed' field on Jornada
    const handleSavePredictions = () => {
        const predictionsToSave: { matchId: string; score: { teamA: number; teamB: number } }[] = [];
        const jornadaElement = document.getElementById(`jornada-${jornada.id}`); // Get the specific jornada element
        
        if (jornadaElement) {
            jornadaElement.querySelectorAll('.match-prediction').forEach(predictionElement => {
                const matchId = predictionElement.getAttribute('data-match-id');
                const inputA = predictionElement.querySelector('input:nth-of-type(1)') as HTMLInputElement;
                const inputB = predictionElement.querySelector('input:nth-of-type(2)') as HTMLInputElement;
    
                if (matchId && inputA && inputB && inputA.value !== '' && inputB.value !== '') {
                    predictionsToSave.push({
                        matchId: matchId,
                        score: { teamA: Number(inputA.value), teamB: Number(inputB.value) }
                    });
                }
            });
        }

        predictionsToSave.forEach(prediction => {
            onPredictionChange(prediction.matchId, prediction.score);
        });
    };

    const handleSaveResults = () => {
        const resultsToSave: { matchId: string; result: { teamA: number; teamB: number } }[] = [];
        const jornadaElement = document.getElementById(`jornada-${jornada.id}`);

        if (jornadaElement) {
            jornadaElement.querySelectorAll('.match-result').forEach(resultElement => {
                // Find the parent .match-card to get the match ID
                const matchCardElement = resultElement.closest('.match-card');
                const matchId = matchCardElement?.getAttribute('data-match-id'); // Use optional chaining and data attribute

                const inputA = resultElement.querySelector('input:nth-of-type(1)') as HTMLInputElement;
                const inputB = resultElement.querySelector('input:nth-of-type(2)') as HTMLInputElement;

                if (matchId && inputA && inputB && inputA.value !== '' && inputB.value !== '') {
                    resultsToSave.push({
                        matchId: matchId,
                        result: { teamA: Number(inputA.value), teamB: Number(inputB.value) }
                    });
                }
            });
        }

        // Create updated matches array with new results
        const updatedMatches = jornada.matches.map(match => {
            const savedResult = resultsToSave.find(r => r.matchId === match.id);
            return savedResult ? { ...match, result: savedResult.result } : match;
        });
        onResultChange(jornada.id, updatedMatches); // Call once with the complete updated matches
    };

    const handleCloseClick = () => {
        onCloseJornada(jornada.id);
    };

    return (
        <div className="jornada-card" id={`jornada-${jornada.id}`}> {/* Add ID for easy selection */}
            <div className="jornada-header">
                <h2>{jornada.name}</h2>
                <p>{jornada.date.toDate().toLocaleDateString()}</p>
                {/* Conditional rendering for navigation in Jornadas view */}
                {isAdmin && !isClosed && ( // Conditionally render the close button for admin on open jornadas
                    <button onClick={handleCloseClick}>Close Matchday</button>
                )}
            </div>
            {isClosed && <div className="jornada-closed-overlay">Jornada cerrada!</div>} {/* Overlay for closed jornadas */}
            <div>
                {jornada.matches.map(match => (
                    <MatchCard 
                        key={match.id} 
                        match={match} 
                        jornadaType={jornada.type}
                        jornadaId={jornada.id}
                        loggedInUser={loggedInUser}
                        predictions={jornadaPredictions} // Pass only relevant predictions
                        onPredictionChange={onPredictionChange} // Keep this for individual match updates if needed later
                        onResultChange={onResultChange}
                    />
                ))}
            </div>
            {!isClosed && ( // Only show save predictions button if not closed
                <div className="jornada-footer">
                    <button onClick={handleSavePredictions} className="primary">Guardar Predicciones</button>
                </div>
            )}
            {loggedInUser.isAdmin && jornada.matches.some(match => !match.result) && (
                <div className="jornada-footer">
                    <button onClick={handleSaveResults} className="primary">Guardar Resultados</button>
                </div>
            )}

        </div> 
    );
};

const UserPredictionView: React.FC<UserPredictionViewProps> = ({ jornada, allUserPredictions, users, jornadaType }) => {
    // Group predictions by user
    const predictionsByUser = allUserPredictions.reduce((acc, prediction) => {
        if (!acc[prediction.playerId]) {
            acc[prediction.playerId] = [];
        }
        acc[prediction.playerId].push(prediction);
        return acc;
    }, {} as Record<string, Prediction[]>);

    return (
        <div className="user-predictions-view">
            <h3>Predicciones de Jugadores</h3>
            {users.map(user => {
                const userPredictions = predictionsByUser[user.id] || [];
                // Only show users who actually made predictions for this jornada
                if (userPredictions.length === 0) return null; 

                return (
                    <div key={user.id} className="user-predictions-block">
                        <h4>{user.firstName} {user.lastName}</h4>
                        <div className="user-predictions-matches">
                            {jornada.matches.map(match => {
                                const prediction = userPredictions.find(p => p.matchId === match.id);
                                return (
                                    <div key={match.id} className="user-prediction-item">
                                        <span>{match.teamA} vs {match.teamB}:</span>
                                        <span className="tab"></span>
                                        <span>{prediction ? `${prediction.score.teamA} - ${prediction.score.teamB}` : 'N/P'}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

const ClasificacionChart = ({ users, jornadas, predictions }) => {
    const chartData = useMemo(() => calculateEvolutionData(users, jornadas, predictions), [users, jornadas, predictions]);
    const [tooltip, setTooltip] = useState(null);

    const colors = ['#e032ff', '#39e3b1', '#ffc107', '#03a9f4', '#ff5722', '#673ab7'];

    if (chartData.labels.length < 1) {
        return (
            <div className="chart-container">
                <h2>Evolución de la clasificación (puntos)</h2>
                <p>Aún no hay suficientes datos para mostrar el gráfico. Se necesita al menos una jornada con resultados.</p>
            </div>
        )
    }

    const width = 700;
    const height = 400;
    const padding = 60;
    const allScores = chartData.datasets.flatMap(d => d.data);
    const maxScore = Math.max(...allScores, 0);
    const yAxisMax = Math.ceil((maxScore + 1) / 25) * 25 || 25;

    const getX = (index) => padding + (index / (chartData.labels.length - 1 || 1)) * (width - padding * 2);
    const getY = (score) => height - padding - (score / yAxisMax) * (height - padding * 2);

    const handleMouseOver = (e, data) => {
        setTooltip({ ...data, x: e.clientX, y: e.clientY });
    };

    const handleMouseOut = () => {
        setTooltip(null);
    };

    return (
        <div className="chart-container">
            <h2>Evolución de la Clasificación</h2>
            <div className="chart-legend">
                {chartData.datasets.map((dataset, i) => (
                    <div key={dataset.id} className="legend-item">
                        <span className="legend-color" style={{ backgroundColor: colors[i % colors.length] }}></span>
                        <span>{dataset.label}</span>
                    </div>
                ))}
            </div>
            <div className="chart-wrapper">
                 {tooltip && (
                    <div className="chart-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
                        <strong>{tooltip.label}</strong>
                        <div>Jornada: {tooltip.jornada}</div>
                        <div>Puntos: {tooltip.score}</div>
                    </div>
                )}
                <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="chart-title">
                     <title id="chart-title">Gráfico de evolución de puntuaciones</title>
                    {Array.from({ length: 5 }).map((_, i) => {
                        const y = height - padding - (i * (height - padding * 2)) / 4;
                        const score = (i * yAxisMax) / 4;
                        return (
                            <g key={i} className="grid-line">
                                <line x1={padding} y1={y} x2={width - padding} y2={y} />
                                <text x={padding - 10} y={y + 5} textAnchor="end">{score}</text>
                            </g>
                        )
                    })}
                     {chartData.labels.map((label, i) => (
                         <text key={i} x={getX(i)} y={height - padding + 25} textAnchor="middle">{label}</text>
                     ))}
                    {chartData.datasets.map((dataset, i) => (
                        <polyline
                            key={dataset.id}
                            fill="none"
                            stroke={colors[i % colors.length]}
                            strokeWidth="3"
                            points={dataset.data.map((score, j) => `${getX(j)},${getY(score)}`).join(' ')}
                        />
                    ))}
                     {chartData.datasets.map((dataset, i) =>
                        dataset.data.map((score, j) => (
                            <circle
                                key={`${dataset.id}-${j}`}
                                cx={getX(j)}
                                cy={getY(score)}
                                r="5"
                                fill={colors[i % colors.length]}
                                stroke="var(--secondary-bg)"
                                strokeWidth="2"
                                onMouseOver={(e) => handleMouseOver(e, { label: dataset.label, jornada: chartData.labels[j], score: score })}
                                onMouseOut={handleMouseOut}
                                style={{ cursor: 'pointer' }}
                            />
                        ))
                    )}
                </svg>
            </div>
        </div>
    );
}

const PosicionChart = ({ users, jornadas, predictions }) => {
    const chartData = useMemo(() => {
        const players = users;
        const finishedJornadas = jornadas.filter(j => j.matches.some(m => m.result));

        const labels = finishedJornadas.map(j => j.name);
        const datasets = players.map(player => {
            const data = finishedJornadas.map(jornada => {
                const scoresAtJornada = calculateScores(users, jornadas.filter(j => j.date.toMillis() <= jornada.date.toMillis()), predictions);
                const playerRank = scoresAtJornada.findIndex(p => p.id === player.id);
                // Use 1-based index for position, or scores.length + 1 if not found (shouldn't happen with current logic)
                return playerRank !== -1 ? playerRank + 1 : users.length + 1;
            });

            return {
                label: `${player.firstName} ${player.lastName}`,
                data: data,
                id: player.id
            };
        });

        return { labels, datasets };
    }, [users, jornadas, predictions]);

     const [tooltip, setTooltip] = useState(null);

    const colors = ['#e032ff', '#39e3b1', '#ffc107', '#03a9f4', '#ff5722', '#673ab7'];

    if (chartData.labels.length < 1) {
        return (
            <div className="chart-container">
                <h2>Evolución de la clasificación (posición)</h2>
                <p>Aún no hay suficientes datos para mostrar el gráfico. Se necesita al menos una jornada con resultados.</p>
            </div>
        )
    }

     const width = 700;
    const height = 400;
    const padding = 60;
    // Y-axis max is the number of players + 1 for some padding/visual separation
    const yAxisMax = users.length + 1; 

    const getX = (index) => padding + (index / (chartData.labels.length - 1 || 1)) * (width - padding * 2);
    // Invert Y-axis for position (lower number = higher on chart)
    const getY = (position) => height - padding - ((yAxisMax - position) / yAxisMax) * (height - padding * 2);

    const handleMouseOver = (e, data) => {
        setTooltip({ ...data, x: e.clientX, y: e.clientY });
    };

    const handleMouseOut = () => {
        setTooltip(null);
    };

    return (
        <div className="chart-container">
            <h2>Evolución de la Posición</h2>
            <div className="chart-legend">
                {chartData.datasets.map((dataset, i) => (
                    <div key={dataset.id} className="legend-item">
                        <span className="legend-color" style={{ backgroundColor: colors[i % colors.length] }}></span>
                        <span>{dataset.label}</span>
                    </div>
                ))}
            </div>
            <div className="chart-wrapper">
                 {tooltip && (
                    <div className="chart-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
                        <strong>{tooltip.label}</strong>
                        <div>Jornada: {tooltip.jornada}</div>
                        <div>Posición: {tooltip.position}</div>
                    </div>
                )}
                <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="chart-title">
                     <title id="chart-title">Gráfico de evolución de posición</title>
                     {/* Y-axis labels for positions */}
                    {Array.from({ length: users.length }).map((_, i) => {
                        const position = i + 1; // 1st, 2nd, 3rd, etc.
                        const y = getY(position);
                        return (
                            <g key={i} className="grid-line">
                                <line x1={padding} y1={y} x2={width - padding} y2={y} />
                                <text x={padding - 10} y={y + 5} textAnchor="end">{`${position}º`}</text>
                            </g>
                        )
                    })}
                     {chartData.labels.map((label, i) => (
                         <text key={i} x={getX(i)} y={height - padding + 25} textAnchor="middle">{label}</text>
                     ))}
                    {chartData.datasets.map((dataset, i) => (
                        <polyline
                            key={dataset.id}
                            fill="none"
                            stroke={colors[i % colors.length]}
                            strokeWidth="3"
                            points={dataset.data.map((position, j) => `${getX(j)},${getY(position)}`).join(' ')}
                        />
                    ))}
                     {chartData.datasets.map((dataset, i) =>
                        dataset.data.map((position, j) => (
                            <circle
                                key={`${dataset.id}-${j}`}
                                cx={getX(j)}
                                cy={getY(position)}
                                r="5"
                                fill={colors[i % colors.length]}
                                stroke="var(--secondary-bg)"
                                strokeWidth="2"
                                onMouseOver={(e) => handleMouseOver(e, { label: dataset.label, jornada: chartData.labels[j], position: position })}
                                onMouseOut={handleMouseOut}
                                style={{ cursor: 'pointer' }}
                            />
                        ))
                    )}
                </svg>
            </div>
        </div>
    );
}

const CreateJornadaModal = ({ onClose, onCreate }) => {
    const [name, setName] = useState('');
    const [type, setType] = useState<JornadaType>('Fase de Liga');
    const [date, setDate] = useState('');
    const [matches, setMatches] = useState([{ teamA: '', teamB: '' }]);

    const handleAddMatch = () => {
        setMatches([...matches, { teamA: '', teamB: '' }]);
    };
    
    const handleMatchChange = (index, field, value) => {
        const newMatches = [...matches];
        newMatches[index][field] = value;
        setMatches(newMatches);
    };

    const handleSubmit = () => {
        if (name && date && matches.every(m => m.teamA && m.teamB)) {
            const selectedDate = firebase.firestore.Timestamp.fromDate(new Date(date));
            onCreate({ name, type, matches, date: selectedDate });
            onClose();
        } else {
            alert('Por favor, completa todos los campos.');
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Crear Nueva Jornada</h2>
                    <button onClick={onClose}>&times;</button>
                </div>
                <div className="modal-body">
                    <div className="form-group">
                        <label htmlFor="jornadaName">Nombre de la Jornada</label>
                        <input id="jornadaName" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Ej: Jornada 3"/>
                    </div>
                     <div className="form-group">
                        <label htmlFor="jornadaType">Tipo de Jornada</label>
                        <select id="jornadaType" value={type} onChange={e => setType(e.target.value as JornadaType)}>
                            {Object.keys(POINTS_MAP).map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                     <div className="form-group">
                        <label htmlFor="jornadaDate">Fecha de la Jornada</label>
                        <input id="jornadaDate" type="date" value={date} onChange={e => setDate(e.target.value)} required/>
                    </div>
                    <div className="form-group">
                        <label>Partidos</label>
                        {matches.map((match, index) => (
                           <div key={index} className="match-inputs">
                               <input type="text" value={match.teamA} onChange={e => handleMatchChange(index, 'teamA', e.target.value)} placeholder="Equipo A"/>
                               <span>VS</span>
                               <input type="text" value={match.teamB} onChange={e => handleMatchChange(index, 'teamB', e.target.value)} placeholder="Equipo B"/>
                           </div>
                        ))}
                        <button onClick={handleAddMatch}>+ Añadir Partido</button>
                    </div>
                </div>
                <div className="modal-footer">
                    <button onClick={onClose}>Cancelar</button>
                    <button onClick={handleSubmit} className="primary">Crear Jornada</button>
                </div>
            </div>
        </div>
    );
}

 const RulesView = () => {
    return (
        <div className="rules-view">
            <h2>Reglas del Juego</h2>
            <div className="rules-section">
                <h3>Sistema de Puntuación</h3>
                <p>Los puntos se otorgan al final de cada partido según la precisión de tu predicción. Hay dos formas de sumar puntos:</p>
                <ul>
                    <li><strong>Acierto de Marcador Exacto:</strong> Adivinas el resultado exacto del partido.</li>
                    <li><strong>Acierto de 1X2:</strong> No aciertas el marcador exacto, pero sí predices correctamente qué equipo gana, o si el partido termina en empate.</li>
                </ul>
                <p>La cantidad de puntos varía según la importancia de la jornada:</p>
            </div>
            <div className="rules-section">
                <h3>Tabla de Puntos</h3>
                <table className="rules-table">
                    <thead>
                        <tr>
                            <th>Tipo de Jornada</th>
                            <th>Puntos por Marcador Exacto</th>
                            <th>Puntos por acierto 1X2</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.keys(POINTS_MAP).map(jornadaType => (
                            <tr key={jornadaType}>
                                <td>{jornadaType}</td>
                                <td>{POINTS_MAP[jornadaType as JornadaType]}</td>
                                <td>{OUTCOME_POINTS_MAP[jornadaType as JornadaType]}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
             <div className="rules-section">
                <h3>Notas Adicionales</h3>
                <ul>
                    <li>Las predicciones deben guardarse antes de que comience el primer partido de la jornada. Una vez que la jornada está en curso, no se pueden modificar.</li>
                    <li>El administrador es el único que puede fijar los resultados de los partidos.</li>
                    <li>La clasificación se actualiza automáticamente una vez que los resultados son fijados.</li>
                </ul>
            </div>
        </div>
    );
};

const Clasificacion = ({ users, loggedInUser, jornadas, predictions, pastJornadaIndex, setPastJornadaIndex }) => {
    const scores = useMemo(() => calculateScores(users, jornadas, predictions), [users, jornadas, predictions]);
    
    const finishedJornadas = useMemo(() => jornadas.filter(j => j.matches.some(m => m.result)), [jornadas]);
    // We will use this same component to display past results, but the main Jornadas view will handle current predictions
    // The results-viewer-container logic was moved to the Jornadas view

    return (
        <div className="classification-page">
            <div className="leaderboard">
                <h2>Clasificación</h2>
                {scores.length > 0 ? (
                    <ol className="leaderboard-list">
                        {scores.map((player, index) => (
                            <li key={player.id} className={`leaderboard-item ${player.id === loggedInUser.id ? 'current-user' : ''}`}>
                                <span className="player-rank">#{index + 1}</span>
                                <div className="player-name-and-stats">
                                    <span className="player-name">{player.firstName} {player.id === loggedInUser.id ? '(Tú)' : ''}</span>
                                    <div className="player-stats">
                                        <span>🎯 Resultados exactos: {player.exactMatches}</span>
                                        <span>⚖️ Aciertos 1X2: {player.outcomeMatches}</span>
                                    </div>
                                </div>
                                <span className="player-score">{player.score} Pts</span>
                            </li>
                        ))}
                    </ol>
                ) : (
                    <p style={{textAlign: 'center', color: 'var(--text-secondary)'}}>Aún no hay jugadores registrados.</p>
                )}
            </div>
            {/* Past Jornadas Results */}
            {(finishedJornadas.length > 0) && (
                            <div className="results-viewer-container">
                                <div className="results-header">
                                    <button 
                                        onClick={() => setPastJornadaIndex(i => i - 1)} 
                                        disabled={pastJornadaIndex <= 0}>
                                        &lt;
                                    </button>
                                    <h3> Resultados: {finishedJornadas[pastJornadaIndex]?.name}</h3>
                                    <span>{finishedJornadas[pastJornadaIndex]?.date && `${finishedJornadas[pastJornadaIndex]?.date.toDate().toLocaleDateString()}`}</span>
                                    <button 
                                        onClick={() => setPastJornadaIndex(i => i + 1)} 
                                        disabled={pastJornadaIndex >= finishedJornadas.length - 1}>
                                        &gt;
                                    </button>
                                </div>
                                <div className="results-body">
                                    {finishedJornadas[pastJornadaIndex]?.matches?.map(match => (
                                        <PastMatchCard
                                            key={match.id}
                                            match={match}
                                            jornadaType={finishedJornadas[pastJornadaIndex].type} predictions={predictions} users={users} />
                                    ))}
                                </div>
                            </div>
                        )}
        </div>
    );
};

const getPredictionStatus = (prediction: Prediction | undefined, match: Match, jornadaType: JornadaType) => {
    if (!prediction || !match.result) return { message: '', points: 0, class: '' };

    const isExactMatch = prediction.score && match.result && prediction.score.teamA === match.result.teamA && prediction.score.teamB === match.result.teamB; 
    if (isExactMatch) {
        const points = POINTS_MAP[jornadaType] || 0; 
        return { message: `+${points} pts`, points, class: 'exact-match' };
    }

    const isOutcomeMatch = prediction.score && match.result && getMatchOutcome(prediction.score) === getMatchOutcome(match.result); 
    if (isOutcomeMatch) {
        const points = OUTCOME_POINTS_MAP[jornadaType];
        return { message: `+${points} pts`, points, class: 'outcome-match' };
    }
    
    return { message: '0 pts', points: 0, class: 'miss' };
};

interface PastMatchCardProps {
    match: Match;
    jornadaType: JornadaType;
    predictions: Prediction[];
    users: UserProfile[];
}

const PastMatchCard: React.FC<PastMatchCardProps> = ({ match, jornadaType, predictions, users }) => {
    const players = users;

    return (
        <div key={match.id} className="results-match-card">
            <div className="match-teams">
                <span>{match.teamA}</span>
                <span className="match-final-result">{match.result ? `${match.result.teamA} - ${match.result.teamB}` : 'N/A - N/A'}</span>
                <span>{match.teamB}</span>
            </div>
            <ul className="predictions-list">
                {players.map(player => {
                    const prediction = predictions.find(p => p.playerId === player.id && p.matchId === match.id);
                    const status = getPredictionStatus(prediction, match, jornadaType);
                    return (
                        <li key={player.id} className={`prediction-item ${status.class}`}>
                            <span className="prediction-player-name">{player.firstName}</span>
                            <span className="player-prediction"> 
                                {prediction ? `${prediction.score.teamA} - ${prediction.score.teamB}` : 'N/P'}
                            </span>
                            <span className="prediction-points">{status.message}</span>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};


const App = () => {
    const [users, setUsers] = useState<UserProfile[]>([]);
    const [jornadas, setJornadas] = useState<Jornada[]>([]);
    const [predictions, setPredictions] = useState<Prediction[]>([]);
    const [loggedInUser, setLoggedInUser] = useState<UserProfile | null>(null);
    const [authReady, setAuthReady] = useState(false);
    
    const [activeView, setActiveView] = useState('jornadas');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const finishedJornadas = useMemo(() => jornadas.filter(j => j.matches.some(m => m.result)), [jornadas]);
    const upcomingOrCurrentJornadas = useMemo(() => jornadas.filter(j => !j.matches.some(m => m.result)), [jornadas]);
    const [pastJornadaIndex, setPastJornadaIndex] = useState(finishedJornadas.length > 0 ? finishedJornadas.length - 1 : -1);

    {/* Listen to Firebase Auth state */}
    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (user) => {
            if (user) {
                const userDocRef = db.collection('users').doc(user.uid);
                try {
                    const docSnap = await userDocRef.get();
                    if (docSnap.exists) {                        
                        setLoggedInUser({ id: user.uid, ...docSnap.data() } as UserProfile);
                    } else {
                         console.error("User document not found for UID:", user.uid);
                         setLoggedInUser(null);
                    }
                } catch (error) {
                    console.error("Error fetching user document:", error);
                    setLoggedInUser(null);
                }
            } else {
                setLoggedInUser(null);
            }
            setAuthReady(true);
        });
        return () => unsubscribe();
    }, []);

    {/* Listen to Firestore collections */}
    useEffect(() => {
        const unsubUsers = db.collection("users").onSnapshot((snapshot) => {
            const userList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }) as UserProfile);
            setUsers(userList);
 });

        const unsubJornadas = db.collection("jornadas").onSnapshot((snapshot) => {
            const jornadaList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }) as Jornada).sort((a, b) => a.date.toMillis() - b.date.toMillis());
            setJornadas(jornadaList);
        });

        const unsubPredictions = db.collection("predictions").onSnapshot((snapshot) => {
            const predictionList = snapshot.docs.map(doc => doc.data() as Prediction);
            setPredictions(predictionList);
        });

        return () => {
            unsubUsers();
            unsubJornadas();
            unsubPredictions();
        };
    }, []);
    
    {/* Update pastJornadaIndex when finishedJornadas changes */}
    useEffect(() => {
        setPastJornadaIndex(finishedJornadas.length > 0 ? finishedJornadas.length - 1 : -1);
    }, [finishedJornadas]);



    const handleLogin = async (email, password) => {
        try {
            await auth.signInWithEmailAndPassword(email, password);
        } catch (error) {
            console.error("Login failed:", error);
            alert("Email o contraseña incorrectos.");
        }
    };

    const handleRegister = async (newUser) => {
        try {
            const usersSnapshot = await db.collection('users').get();
            const isAdmin = usersSnapshot.empty; // First user to register becomes admin

            const userCredential = await auth.createUserWithEmailAndPassword(newUser.email, newUser.password);
            const user = userCredential.user;

            if (user) {
                const userProfile: Omit<UserProfile, 'id'> = {
                    email: newUser.email,
                    firstName: newUser.firstName,
                    lastName: newUser.lastName,
                    isAdmin: isAdmin,
                };
                await db.collection("users").doc(user.uid).set(userProfile);
                alert('¡Registro completado! Has iniciado sesión.');
            }
        } catch (error) {
             console.error("Registration Error:", error.code);
             if (error.code === 'auth/email-already-in-use') {
                 alert('Este email ya está registrado.');
             } else {
                 alert('Error al registrar. Por favor, inténtalo de nuevo.');
             }
        }
    };

    const handleLogout = async () => {
        await auth.signOut();
    };

    const handleUpdateProfile = async ({ firstName, lastName, language }) => {
        if (!loggedInUser) return;
        const userDocRef = db.collection('users').doc(loggedInUser.id);
        try {
            await userDocRef.update({ firstName, lastName, language });
            // Update local state after successful Firestore update to trigger re-render
            setLoggedInUser(prevUser => prevUser ? { ...prevUser, firstName, lastName, language } : null);
            // Show alert after state update
            alert('Perfil actualizado con éxito.');
        } catch (error) {
            console.error("Error updating profile:", error);
            alert('No se pudo actualizar el perfil.');
        }
    };

    const handleUpdatePassword = async (currentPassword, newPassword) => {
        const user = auth.currentUser;
        if (!user || !user.email) return;
        const credential = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
        try {
            await user.reauthenticateWithCredential(credential);
            await user.updatePassword(newPassword);
            alert('Contraseña actualizada con éxito.');
        } catch (error) {
            console.error("Password update failed:", error);
            alert('Error al cambiar la contraseña. Asegúrate de que la contraseña actual es correcta.');
        }
    };

    const handlePredictionChange = async (matchId, score) => {
        if (!loggedInUser) return;
        const predictionId = `${loggedInUser.id}_${matchId}`;
        const prediction: Prediction = { playerId: loggedInUser.id, matchId, score };
        try {
            await db.collection("predictions").doc(predictionId).set(prediction);
        } catch(error) {
            console.error("Error saving prediction:", error);
            alert("No se pudo guardar la predicción.");
        }
    };
    
    const handleResultChange = async (jornadaId, updatedMatches) => {
        const jornadaRef = db.collection('jornadas').doc(jornadaId);
 
        try {
            await jornadaRef.update({ matches: updatedMatches });
        } catch (error) {
             console.error("Error updating result: ", error);
             alert("No se pudo fijar el resultado.");
        }
     };

    const handleCloseJornada = async (jornadaId: string) => {
        const jornadaRef = db.collection('jornadas').doc(jornadaId);
        try {
            await jornadaRef.update({ isClosed: true });
            alert('Jornada cerrada con éxito. Los jugadores ya no pueden cambiar sus predicciones.');
        } catch (error) {
            console.error("Error closing jornada:", error);
            alert("No se pudo cerrar la jornada.");
        }
    };
     
    const handleCreateJornada = async (newJornadaData) => {
        const newJornada: Omit<Jornada, 'id'> = {
            name: newJornadaData.name,
            type: newJornadaData.type,
            date: newJornadaData.date,
            matches: newJornadaData.matches.map((m, i) => ({
                id: `m${Date.now() + i}`,
                ...m,
            })),
            isClosed: false, // New jornadas are initially open
        };
        try {
            await db.collection("jornadas").add(newJornada);
        } catch(error) {
            console.error("Error creating jornada:", error);
            alert("No se pudo crear la jornada.");
        }
    };

    if (!authReady) {
        return <div className="loading-container">Cargando...</div>;
    }

    if (!loggedInUser) {
        return <LoginScreen onLogin={handleLogin} onRegister={handleRegister} />;
    }

    const isAdmin = loggedInUser.isAdmin;

    return (
        <div>
            <header className="app-header">
                <div className="header-top">
                    <h1>Quiniela Champions</h1>
                    <div className="header-user-info">
                        <span>Bienvenido, <strong>{loggedInUser.firstName}</strong></span>
                        <button onClick={handleLogout}>Cerrar Sesión</button>
                    </div>
                </div>
                <nav className="navigation">
                    <button onClick={() => setActiveView('jornadas')} className={activeView === 'jornadas' ? 'active' : ''}>Jornadas</button>
                    <button onClick={() => setActiveView('clasificacion')} className={activeView === 'clasificacion' ? 'active' : ''}>Clasificación</button>
                    <button onClick={() => setActiveView('grafico')} className={activeView === 'grafico' ? 'active' : ''}>Gráfico</button>
                    <button onClick={() => setActiveView('reglas')} className={activeView === 'reglas' ? 'active' : ''}>Reglas</button>
                    <button onClick={() => setActiveView('perfil')} className={activeView === 'perfil' ? 'active' : ''}>Perfil</button>
                </nav>
            </header>

            <main>
                {isAdmin && activeView === 'jornadas' && (
                    <div className="admin-panel">
                        <button className="primary" onClick={() => setIsModalOpen(true)}>+ Crear Nueva Jornada</button>
                    </div>
                )}
                {isModalOpen && <CreateJornadaModal onClose={() => setIsModalOpen(false)} onCreate={handleCreateJornada}/>}
                
                {/*Jornadas Section*/}
                {activeView === 'jornadas' && (
                    <div className="jornadas-section">
                        {/* Upcoming-Current Jornadas */}
                         {upcomingOrCurrentJornadas.length > 0 && (
                            <div className="upcoming-jornadas">
                                {upcomingOrCurrentJornadas.map(jornada => (
                                    <JornadaCard 
                                        key={jornada.id}
                                        jornada={jornada}
                                        isAdmin={isAdmin}
                                        loggedInUser={loggedInUser}
                                        // Filter predictions for the current jornada and attach the jornada object
                                        jornadaPredictions={predictions.filter(p => jornada.matches.some(m => m.id === p.matchId)).map(p => ({...p, jornada}))} 
                                        onCloseJornada={handleCloseJornada}
                                        onPredictionChange={handlePredictionChange}
                                        onResultChange={handleResultChange} // Admin can set results here too
                                    />
                                ))}
                                 {/* Display user predictions if jornada is closed and results are not submitted */}
                                 {upcomingOrCurrentJornadas.length > 0 && upcomingOrCurrentJornadas[0].isClosed && !upcomingOrCurrentJornadas[0].matches.some(m => m.result) && (
                                    <UserPredictionView 
                                        jornada={upcomingOrCurrentJornadas[0]} 
                                        allUserPredictions={predictions} // Pass all predictions, the component will filter
                                        users={users}
                                        jornadaType={upcomingOrCurrentJornadas[0].type} />
                                 )}
                                 <br></br>
                            </div>
                         )}

                        {/* Past Jornadas Results */}
                        {(finishedJornadas.length > 0) && (
                            <div className="results-viewer-container">
                                <div className="results-header">
                                    <button 
                                        onClick={() => setPastJornadaIndex(i => i - 1)} 
                                        disabled={pastJornadaIndex <= 0}>
                                        &lt;
                                    </button>
                                    <h3>Resultados: {finishedJornadas[pastJornadaIndex]?.name}</h3>
                                    <span>{finishedJornadas[pastJornadaIndex]?.date && `${finishedJornadas[pastJornadaIndex]?.date.toDate().toLocaleDateString()}`}</span>
                                    <button 
                                        onClick={() => setPastJornadaIndex(i => i + 1)} 
                                        disabled={pastJornadaIndex >= finishedJornadas.length - 1}>
                                        &gt;
                                    </button>
                                </div>
                                <div className="results-body">
                                    {finishedJornadas[pastJornadaIndex]?.matches?.map(match => (
                                        <PastMatchCard
                                            key={match.id}
                                            match={match}
                                            jornadaType={finishedJornadas[pastJornadaIndex].type} predictions={predictions} users={users} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
                {activeView === 'clasificacion' && (
 <Clasificacion 
 users={users} 
 loggedInUser={loggedInUser} 
 jornadas={jornadas} 
 predictions={predictions} 
 pastJornadaIndex={pastJornadaIndex} 
 setPastJornadaIndex={setPastJornadaIndex} />
                )}
                 {activeView === 'grafico' && (
                    <>
                    <ClasificacionChart users={users} jornadas={jornadas} predictions={predictions} />
                    <PosicionChart users={users} jornadas={jornadas} predictions={predictions} />
                    </>
                )}
                 {activeView === 'reglas' && (
                    <RulesView />
                )}
                 {activeView === 'perfil' && (
                    <ProfileView user={loggedInUser} onUpdateProfile={handleUpdateProfile} onUpdatePassword={handleUpdatePassword} />
                )}
            </main>
        </div>
    );
};

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}