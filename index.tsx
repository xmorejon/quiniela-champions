/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { registerSW } from 'virtual:pwa-register';
import { LanguageProvider, useLanguage } from '/home/user/quiniela-champions/src/LanguageContext.tsx';
import React, { useState, useMemo } from 'react';
import { AppProvider, useAppContext } from './src/app-context.tsx';
import { createRoot } from 'react-dom/client';
import firebase from 'firebase/compat/app';
import { translations } from './lib/data.ts';
import 'firebase/compat/auth'; 
console.log('Translations object immediately after import:', translations);
console.log('Type of translations object immediately after import:', typeof translations);
import 'firebase/compat/firestore';
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";


registerSW({ immediate: true });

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
    //Display as soon as 1 result is set in Jornada
    const finishedJornadas = jornadas.filter(j => j.matches.some(m => m.result));
    //const finishedJornadas = jornadas.filter(j => j.matches.length > 0 && j.matches.every(m => m.result));
    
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
    const { t } = useAppContext();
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
            alert(t('login_alert_emptyFields'));
            return;
        }
        onLogin(loginEmail, loginPassword);
    };

    const loginTitle = isRegisterView ? t('register_title') : t('app_title');
    const toggleButtonText = isRegisterView ? t('register_hasAccount') : t('login_noAccount');

    const handleRegisterSubmit = (e) => {
        e.preventDefault();
        if (!regFirstName || !regLastName || !regEmail || !regPassword) {
            alert(t('alerts.fillAllFields'));
            return;
        }
        onRegister({ firstName: regFirstName, lastName: regLastName, email: regEmail, password: regPassword });
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1>{loginTitle}</h1>
                {isRegisterView ? (
                    <form onSubmit={handleRegisterSubmit} className="login-form">
                        <input type="text" placeholder={t('register_firstName')} value={regFirstName} onChange={e => setRegFirstName(e.target.value)} required />
                        <input type="text" placeholder={t('register_lastName')} value={regLastName} onChange={e => setRegLastName(e.target.value)} required />
                        <input type="email" placeholder={t('login_email')} value={regEmail} onChange={e => setRegEmail(e.target.value)} required />
                        <input type="password" placeholder={t('login_password')} value={regPassword} onChange={e => setRegPassword(e.target.value)} required />
                        <button type="submit" className="primary">{t('register_button')}</button>
                    </form>
                ) : (
                    <form onSubmit={handleLoginSubmit} className="login-form">
                        <input type="email" placeholder={t('login_email')} value={loginEmail} onChange={e => setLoginEmail(e.target.value)} required />
                        <input type="password" placeholder={t('login_password')} value={loginPassword} onChange={e => setLoginPassword(e.target.value)} required />
                        <button type="submit" className="primary">{t('login_button')}</button>
                    </form>
                )}
                <button onClick={() => setIsRegisterView(!isRegisterView)} className="form-toggle">
                    {toggleButtonText}
                </button>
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
    predictions: Prediction[];
    isAdmin: boolean;
}

 const MatchCard: React.FC<MatchCardProps> = ({ match, jornadaType, jornadaId, loggedInUser, predictions, onPredictionChange, onResultChange, isAdmin, ...rest }) => {
    const { t } = useAppContext();
    const isPast = !!match.result;

    // Find the parent jornada to check if it's closed
    const parentJornada = useMemo(() => predictions.find(p => p.matchId === match.id)?.jornada, [predictions, match.id]); // Assuming prediction objects have a jornada reference for now, will adjust later
    const playerPrediction = predictions.find(p => p.playerId === loggedInUser.id && p.matchId === match.id); // Add check for undefined predictions array
    const [predictionA, setPredictionA] = useState(playerPrediction?.score?.teamA ?? ''); // Ensure default is '' for empty input
    const [predictionB, setPredictionB] = useState(playerPrediction?.score?.teamB ?? '');
    
    const [resultA, setResultA] = useState(match.result?.teamA ?? '');
    const [resultB, setResultB] = useState(match.result?.teamB ?? '');
    
    let pointsInfo = { points: 0, message: t('results_noAccuracy') };
    if (isPast && !isAdmin && playerPrediction) {
        const isExactMatch = predictionA !== '' && predictionB !== '' && match.result && Number(predictionA) === match.result.teamA && Number(predictionB) === match.result.teamB; // Add checks for undefined and empty strings
        const isOutcomeMatch = getMatchOutcome(playerPrediction.score) === getMatchOutcome(match.result);

        if (isExactMatch) {
            const points = POINTS_MAP[jornadaType];
            pointsInfo = { points, message: `+${points} ${t('results_exactMatchPoints')}` };
        } else if (isOutcomeMatch) {
            const points = OUTCOME_POINTS_MAP[jornadaType];
            pointsInfo = { points, message: `+${points} ${t('results_outcomeMatchPoints')}` };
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
                {!loggedInUser.isViewer && (
                <div className="match-prediction" data-match-id={match.id}> {/* Add data attribute for identification */}
                    <input type="number" value={predictionA} onChange={e => setPredictionA(parseInt(e.target.value))} placeholder="-" min="0" disabled={isPast || parentJornada?.isClosed} />
                    <span>-</span>
                    <input type="number" value={predictionB} onChange={e => setPredictionB(parseInt(e.target.value))} placeholder="-" min="0" disabled={isPast || parentJornada?.isClosed} /> 
                </div>
                )}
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
                    <span className="points">
                    {t('results_resultado')}: {match.result ? `${match.result.teamA} - ${match.result.teamB}` : 'N/A - N/A'}
                    </span>
                </div>
            )}

            <div className="match-footer">
                {isPast ? (
                    <span className="points" style={{ color: pointsInfo.points > 0 ? 'green' : 'gray' }}>
                        {t('jornada_prediction')}: {playerPrediction?.score ? `${playerPrediction.score.teamA} - ${playerPrediction.score.teamB}` : 'N/A - N/A'}. {pointsInfo.message}
                    </span>
                ) : (
                    <span className="status">{t('jornada_prediction')}: {playerPrediction?.score ? `${playerPrediction.score.teamA} - ${playerPrediction.score.teamB}` : t('jornada_predictionPending')}</span>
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
    const { t } = useAppContext();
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
                    <button onClick={handleCloseClick}>{t('jornada_closeJornada')}</button>
                )}
            </div>
            {isClosed && <div className="jornada-closed-overlay">{t('jornada_closedOverlay')}</div>} {/* Overlay for closed jornadas */}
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
                            isAdmin={isAdmin} // Pass isAdmin to MatchCard
                        />
                ))}
            </div>
            
            {!isClosed && ( // Only show save predictions button if not closed
                <div className="jornada-footer">
                    <button onClick={handleSavePredictions} className="primary">{t('jornada_savePredictions')}</button>
                </div>
            )}
            {loggedInUser.isAdmin && !jornada.matches.every(match => match.result) && (
                <div className="jornada-footer">
                    <button onClick={handleSaveResults} className="primary">{t('jornada_saveResults')}</button>
                </div>
            )}
        </div> 
    );
};

const UserPredictionView: React.FC<UserPredictionViewProps> = ({ jornada, allUserPredictions, users, jornadaType }) => {
    const { t } = useAppContext();
    const players = users;

    return (
        <div className="user-predictions-view">
            <h3>{t('userPredictions_title')}</h3>
            <div className="results-body">
                {jornada.matches.map(match => (
                    <div key={match.id} className="results-match-card">
                        <div className="match-teams">
                            <span>{match.teamA}</span>
                            <span className="match-final-result">{t('vs')}</span>
                            <span>{match.teamB}</span>
                        </div>
                        <ul className="predictions-list">
                            {players.map(player => {
                                const prediction = allUserPredictions.find(p => p.playerId === player.id && p.matchId === match.id);
                                return (
                                    <li key={player.id} className="prediction-item">
                                        <span className="prediction-player-name">{player.firstName} {player.lastName}</span>
                                        <span className="player-prediction">
                                            {prediction ? `${prediction.score.teamA} - ${prediction.score.teamB}` : t('userPredictions_noPrediction')}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

const ClasificacionChart = ({ users, jornadas, predictions }) => {
    const { t } = useAppContext();
    const chartData = useMemo(() => calculateEvolutionData(users, jornadas, predictions), [users, jornadas, predictions]);
    const [tooltip, setTooltip] = useState(null);

    const colors = ['#e032ff', '#39e3b1', '#ffc107', '#03a9f4', '#ff5722', '#673ab7'];
    const JITTER_STRENGTH = 8; // Vertical pixel offset for overlapping points

    if (chartData.labels.length < 1) {
        return (
            <div className="chart-container">
                <h2>{t('chart_evolution_title')}</h2>
                <p>{t('chart_evolution_noData')}</p>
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
        // Adjust tooltip position to be relative to the chart container
        const chartWrapper = e.currentTarget.closest('.chart-wrapper');
        if (chartWrapper) {
            const rect = chartWrapper.getBoundingClientRect();
            setTooltip({ ...data, x: e.clientX - rect.left + 10, y: e.clientY - rect.top - 10 });
        }
    };

    const handleMouseOut = () => {
        setTooltip(null);
    };

    return (
        <div className="chart-container">
            <h2>{t('chart_evolution_title')}</h2>
            <div className="chart-legend">
                {chartData.datasets.map((dataset, i) => (
                    <div key={dataset.id} className="legend-item">
                        <span className="legend-color" style={{ backgroundColor: colors[i % colors.length] }}></span>
                        <span>{dataset.label}</span>
                    </div>
                ))}
            </div>
            <div className="chart-wrapper" style={{ position: 'relative' }}>
                 {tooltip && (
                    <div className="chart-tooltip" style={{ position: 'absolute', left: tooltip.x, top: tooltip.y, pointerEvents: 'none' }}>
                        <strong>{tooltip.label}</strong>
                        <div>{t('tooltipJornada')} {tooltip.jornada}</div>
                        <div>{t('tooltipPoints')} {tooltip.score}</div>
                    </div>
                )}
                <TransformWrapper>
                    <TransformComponent>
                        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="chart-title">
                             <title id="chart-title">{t('chart_evolution_title')}</title>
                            {/* FIX 1: Use Math.round() for integer score labels */}
                            {Array.from({ length: 5 }).map((_, i) => {
                                const y = height - padding - (i * (height - padding * 2)) / 4;
                                const score = (i * yAxisMax) / 4;
                                return (
                                    <g key={i} className="grid-line">
                                        <line x1={padding} y1={y} x2={width - padding} y2={y} />
                                        <text x={padding - 10} y={y + 5} textAnchor="end">{Math.round(score)}</text>
                                    </g>
                                )
                            })}
                             {chartData.labels.map((label, i) => (
                                 <text key={i} x={getX(i)} y={height - padding + 25} textAnchor="middle">{label}</text>
                             ))}
                            {/* Draw polylines without jitter */}
                            {chartData.datasets.map((dataset, i) => (
                                <polyline
                                    key={dataset.id}
                                    fill="none"
                                    stroke={colors[i % colors.length]}
                                    strokeWidth="3"
                                    points={dataset.data.map((score, j) => `${getX(j)},${getY(score)}`).join(' ')}
                                />
                            ))}
                            {/* FIX 2: Draw circles with jitter to prevent overlap */}
                            {chartData.labels.map((_, j) => {
                                const pointsAtJornada = chartData.datasets.map((dataset, i) => ({
                                    score: dataset.data[j],
                                    color: colors[i % colors.length],
                                    dataset,
                                    j,
                                    id: `${dataset.id}-${j}`
                                }));

                                const occupiedY = {}; // Tracks positions for this specific jornada (column)

                                return pointsAtJornada.map(point => {
                                    if (point.score === undefined) return null; // Don't render if score is missing
                                    
                                    const cx = getX(point.j);
                                    let cy = getY(point.score);
                                    const originalCy = cy;

                                    // Check if this Y position is occupied and apply jitter
                                    if (occupiedY[originalCy]) {
                                        cy = cy - JITTER_STRENGTH * occupiedY[originalCy];
                                        occupiedY[originalCy]++;
                                    } else {
                                        occupiedY[originalCy] = 1;
                                    }

                                    return (
                                        <circle
                                            key={point.id}
                                            cx={cx}
                                            cy={cy}
                                            r="5"
                                            fill={point.color}
                                            stroke="var(--secondary-bg)"
                                            strokeWidth="2"
                                            onMouseOver={(e) => handleMouseOver(e, { label: point.dataset.label, jornada: chartData.labels[point.j], score: point.score })}
                                            onMouseOut={handleMouseOut}
                                            style={{ cursor: 'pointer' }}
                                        />
                                    );
                                });
                            })}
                        </svg>
                    </TransformComponent>
                </TransformWrapper>
            </div>
        </div>
    );
};


const PosicionChart = ({ users, jornadas, predictions }) => {
    const { t } = useAppContext();
    const [tooltip, setTooltip] = useState(null);
    const chartData = useMemo(() => {
        const players = users;
        //Display as soon as 1 result is set in Jornada
        const finishedJornadas = jornadas.filter(j => j.matches.some(m => m.result));
        //const finishedJornadas = jornadas.filter(j => j.matches.length > 0 && j.matches.every(m => m.result));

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

    const colors = ['#e032ff', '#39e3b1', '#ffc107', '#03a9f4', '#ff5722', '#673ab7'];

    if (chartData.labels.length < 1) {
        return (
            <div className="chart-container">
                <h2>{t('chart_evolution_title_pos')}</h2>
                <p>{t('chart_evolution_noData')}</p>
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
            <h2>{t('chart_evolution_title_pos')}</h2>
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
                        <div>{t('tooltipJornada')} {tooltip.jornada}</div>
                        <div>{t('tooltipPos')} {tooltip.position}</div>
                    </div>
                )}
                <TransformWrapper>
                    <TransformComponent>
                        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="chart-title">
                             <title id="chart-title">{t('chart_evolution_title_pos')}</title>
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
                    </TransformComponent>
                </TransformWrapper>
            </div>
        </div>
    );
};

const CreateJornadaModal = ({ onClose, onCreate }) => {
    const { t } = useAppContext();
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
            alert(t('jornada_createModal_alert_emptyFields'));
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{t('jornada_createModal_title')}</h2>
                    <button onClick={onClose}>{t('close')}</button>
                </div>
                <div className="modal-body">
                    <div className="form-group">
                        <label htmlFor="jornadaName">{t('jornada_createModal_name')}</label>
                        <input id="jornadaName" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Ex: Jornada 3"/>
                    </div>
                     <div className="form-group">
                        <label htmlFor="jornadaType">{t('jornada_createModal_type')}</label>
                        <select id="jornadaType" value={type} onChange={e => setType(e.target.value as JornadaType)}>
                            {Object.keys(POINTS_MAP).map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                     <div className="form-group">
                        <label htmlFor="jornadaDate">{t('jornada_createModal_date')}</label>
                        <input id="jornadaDate" type="date" value={date} onChange={e => setDate(e.target.value)} required/>
                    </div>
                    <div className="form-group">
                        <label>{t('jornada_createModal_matches')}</label>
                        {matches.map((match, index) => (
                           <div key={index} className="match-inputs">
                               <input type="text" value={match.teamA} onChange={e => handleMatchChange(index, 'teamA', e.target.value)} placeholder="Equipo A"/>
                               <span>VS</span>
                               <input type="text" value={match.teamB} onChange={e => handleMatchChange(index, 'teamB', e.target.value)} placeholder="Equipo B"/>
                           </div>
                        ))}
                        <button onClick={handleAddMatch}>{t('jornada_createModal_addMatch')}</button>
                    </div>
                </div>
                <div className="modal-footer">
                    <button onClick={onClose}>{t('jornada_createModal_cancel')}</button>
                    <button onClick={handleSubmit} className="primary">{t('jornada_createModal_createButton')}</button>
                </div>
            </div>
        </div>
    );
};

const RulesView = () => {
    const { t } = useAppContext();
    return (
        <div className="rules-view">
            <h2>{t('rules_title')}</h2>
            <div className="rules-section">
                <h3>{t('scoringSystem_title')}</h3>
                <p>{t('scoringSystem_text1')}</p>
                <ul>
                    <li><strong>{t('scoringSystem_exactMatch_title')}:</strong> {t('scoringSystem_exactMatch_text')}</li>
                    <li><strong>{t('scoringSystem_outcomeMatch_title')}:</strong> {t('scoringSystem_outcomeMatch_text')}</li>
                </ul>
                <p>{t('scoringSystem_text2')}</p>
            </div>
            <div className="rules-section">
                <h3>{t('pointsTable_title')}</h3>
                <table className="rules-table"><thead><tr>
                            <th>{t('pointsTable_jornadaType')}</th>
                            <th>{t('pointsTable_exactScorePoints')}</th>
                            <th>{t('pointsTable_outcomePoints')}</th>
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
                <h3>{t('additionalNotes_title')}</h3>
                <ul>
                    <li>{t('additionalNotes_note1')}</li>
                    <li>{t('additionalNotes_note2')}</li>
                    <li>{t('additionalNotes_note3')}</li>
                </ul>
            </div>
        </div>
    );
};

const Clasificacion = ({ users, loggedInUser, jornadas, predictions, pastJornadaIndex, setPastJornadaIndex }) => {
    const { t } = useAppContext();
    const scores = useMemo(() => calculateScores(users, jornadas, predictions), [users, jornadas, predictions]);
    
    //Display as soon as 1 result is set in Jornada
    const finishedJornadas = useMemo(() => jornadas.filter(j => j.matches.some(m => m.result)), [jornadas]);
    //const finishedJornadas = jornadas.filter(j => j.matches.length > 0 && j.matches.every(m => m.result));

    // We will use this same component to display past results, but the main Jornadas view will handle current predictions
    // The results-viewer-container logic was moved to the Jornadas view 

    return (
        <div className="classification-page">
            <div className="leaderboard">
                <h2>{t('clasificacion_title')}</h2>
                {scores.length > 0 ? (
                    <ol className="leaderboard-list">
                        {scores.map((player, index) => (
                            <li key={player.id} className={`leaderboard-item ${player.id === loggedInUser.id ? 'current-user' : ''}`}>
                                <span className="player-rank">#{index + 1}</span>
                                <div className="player-name-and-stats">
                                    <span className="player-name">{player.firstName} {player.id === loggedInUser.id ? t('clasificacion_currentUser') : ''}</span>
                                    <div className="player-stats"> 
                                        <span>{t('clasificacion_exactMatches')} {player.exactMatches}</span>
                                        <span>{t('clasificacion_outcomeMatches')} {player.outcomeMatches}</span>
                                    </div>
                                </div>
                                <span className="player-score">{player.score} {t('clasificacion_points')}</span>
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
                        <h3>{t('clasificacion_resultsTitle')}: {finishedJornadas[pastJornadaIndex]?.name}</h3>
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
    const { t } = useAppContext();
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
                            <span className="prediction-player-name">{player.firstName} {player.lastName}</span> 
                            <span className="player-prediction">
                                {prediction ? `${prediction.score.teamA} - ${prediction.score.teamB}` : t('userPredictions_noPrediction')}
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

    // Consume all necessary values and functions from AppContext
    const context = useAppContext();
    const {
        loggedInUser,
        authReady,
        users,
        jornadas,
        predictions,
        isAdmin,
        finishedJornadas,
        upcomingOrCurrentJornadas,
        pastJornadaIndex,
        setPastJornadaIndex,
        activeView,
        setActiveView,
        isModalOpen,
        setIsModalOpen,
        handleLogin,
        handleLogout,
        handleRegister,
        handleUpdateProfile,
        handleUpdatePassword,
        handlePredictionChange,
        handleResultChange,
        handleCloseJornada,
        handleCreateJornada,
    } = context; // Destructure from the context object
    const { t } = useAppContext();
    const ProfileView = ({ user, onUpdateProfile, onUpdatePassword, }) => {

        const [firstName, setFirstName] = useState(user.firstName);
        const [lastName, setLastName] = useState(user.lastName);
        const [currentPassword, setCurrentPassword] = useState('');
        const [newPassword, setNewPassword] = useState('');
        const [confirmPassword, setConfirmPassword] = useState('');
        const [selectedLanguage, setSelectedLanguage] = useState(user.language || 'ca');

        const handleProfileSubmit = (e) => {
            e.preventDefault();
            if (!firstName || !lastName) {
                alert(t('profile_alert_emptyFields'));
                return;
            }
            onUpdateProfile({ firstName, lastName, language: selectedLanguage });
        };

        const handlePasswordSubmit = (e) => {
            e.preventDefault();
            if (!currentPassword || !newPassword || !confirmPassword) {
                alert(t('profile_alert_passwordEmptyFields'));
                return;
            }
            if (newPassword !== confirmPassword) {
                alert(t('profile_alert_passwordMismatchh'));
                return;
            }
            onUpdatePassword(currentPassword, newPassword);
            // Reset fields after attempt
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        };
    
        //console.log('ProfileView: translations at start:', translations);
        //console.log('ProfileView: typeof translations at start:', typeof translations);

        return (
            <div className="profile-view">
                <h2>{t('profile_title')}</h2>
                <div className="profile-section">
                    <h3>{t('profile_personalData')}</h3>
                    <form onSubmit={handleProfileSubmit}>
                        <div className="form-group">
                            <label htmlFor="firstName">{t('profile_firstNameLabel')}</label>
                            <input id="firstName" type="text" value={firstName} onChange={e => setFirstName(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="lastName">{t('profile_lastNameLabel')}</label>
                            <input id="lastName" type="text" value={lastName} onChange={e => setLastName(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="language">{t('profile_languageLabel')}</label>
                            {console.log('ProfileView: translations before Object.keys:', translations)}
                            {console.log('ProfileView: typeof translations before Object.keys:', typeof translations)}
                            <select id="language" value={selectedLanguage} onChange={e => setSelectedLanguage(e.target.value)}>
                                {Object.keys(translations).map(langKey => (
                                    <option key={langKey} value={langKey}>{translations[langKey].languageName}</option>
                                ))}
                            </select>
                        </div>
                        <button type="submit" className="primary">{t('profile_updateButton')}</button>
                    </form>
                </div>
                <div className="profile-section">
                    <h3>{t('profile_passwordSection')}</h3>
                    <form onSubmit={handlePasswordSubmit}>
                        <div className="form-group">
                            <label htmlFor="newPassword">{t('profile_newPassword')}</label>
                            <input id="newPassword" type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder={t('profile_newPasswordIntro')} /> {/* Use t() without language */}
                        </div>
                        <div className="form-group">
                            <label htmlFor="confirmPassword">{t('profile_confirmPassword')}</label>
                            <input id="confirmPassword" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder={t('profile_confirmPasswordPlaceholder')} />
                        </div>
                        <button type="submit" className="primary">{t('profile_changePasswordButton')}</button>
                    </form>
                </div>
            </div>
        );
    };
    
    if (!authReady) {
        return <div>Loading...</div>; // Or a loading spinner
    }

    if (!loggedInUser) {
        return <LoginScreen onLogin={handleLogin} onRegister={handleRegister} />; // Show login if no user is logged in after auth is ready
    }

    return (
        <div>
            <header className="app-header">
            <div className="header-top">
                <h1>{t('app_title')}</h1>
                <div className="header-user-info">
                    <span>{t('welcome')}, <strong>{loggedInUser.firstName}</strong></span>
                    <button onClick={handleLogout}>{t('logout')}</button>
                </div>
            </div>
            <nav className="navigation">
                    <button onClick={() => setActiveView('jornadas')} className={activeView === 'jornadas' ? 'active' : ''}>{t('nav_jornadas')}</button>
                    <button onClick={() => setActiveView('clasificacion')} className={activeView === 'clasificacion' ? 'active' : ''}>{t('nav_clasificacion')}</button>
                    <button onClick={() => setActiveView('grafico')} className={activeView === 'grafico' ? 'active' : ''}>{t('nav_grafico')}</button>
                    <button onClick={() => setActiveView('reglas')} className={activeView === 'reglas' ? 'active' : ''}>{t('nav_rules')}</button>
                    <button onClick={() => setActiveView('perfil')} className={activeView === 'perfil' ? 'active' : ''}>{t('nav_profile')}</button>
                </nav>
            </header>

            <main>
                {isAdmin && activeView === 'jornadas' && (
                    <div className="admin-panel">
                        <button className="primary" onClick={() => setIsModalOpen(true)}>+ {t('jornada_createModal_title')}</button>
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
                                {/* Display user predictions if jornada is closed and NO results are submitted */}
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
                                    <h3>{t('clasificacion_resultsTitle')}: {finishedJornadas[pastJornadaIndex]?.name}</h3>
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
                    <br></br>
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
}

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(<LanguageProvider><AppProvider><App /></AppProvider></LanguageProvider>);
}