import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useLanguage } from './LanguageContext';
import { translations } from '/home/user/quiniela-champions/lib/data.ts';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';


// Define the shape of your AppContext
interface AppContextType {
  t: (key: string) => string;
  language: string;
  setLanguage: (lang: string) => void;
  loggedInUser: UserProfile | null;
  authReady: boolean;
  users: UserProfile[];
  jornadas: Jornada[];
  predictions: Prediction[];
  isAdmin: boolean;
  finishedJornadas: Jornada[];
  upcomingOrCurrentJornadas: Jornada[];
  pastJornadaIndex: number;
  setPastJornadaIndex: React.Dispatch<React.SetStateAction<number>>;
  activeView: string;
  setActiveView: React.Dispatch<React.SetStateAction<string>>;
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleLogin: (email: string, password: string) => Promise<void>;
  handleLogout: () => Promise<void>;
  handleRegister: (newUser: any) => Promise<void>;
  handleUpdateProfile: (profileData: any) => Promise<void>;
  handleUpdatePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  handlePredictionChange: (matchId: string, score: { teamA: number; teamB: number; }) => Promise<void>;
  handleResultChange: (jornadaId: string, updatedMatches: any) => Promise<void>;
  handleCloseJornada: (jornadaId: string) => Promise<void>;
  handleCreateJornada: (newJornadaData: any) => Promise<void>;
}

// Create the context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Create the provider component
export const AppProvider = ({ children }) => {
    // Consume LanguageContext unconditionally
    const { language, setLanguage } = useLanguage();
    
    const t = (key: string): string => {
        const languageTranslations = translations[language];

        if (languageTranslations && languageTranslations[key] !== undefined) {
            return languageTranslations[key];
        } else {
            // Fallback to the key if not found or not a string
            return key;
        }
    };

    // --- State from App component ---
    const [loggedInUser, setLoggedInUser] = useState<UserProfile | null>(null);
    const [authReady, setAuthReady] = useState(false);
    const [users, setUsers] = useState<UserProfile[]>([]);
    const [jornadas, setJornadas] = useState<Jornada[]>([]);
    const [predictions, setPredictions] = useState<Prediction[]>([]);

    const [activeView, setActiveView] = useState('jornadas');
    const [isModalOpen, setIsModalOpen] = useState(false);

    //If at least 1 result is given, we consider it for statistics
    const finishedJornadas = useMemo(() => jornadas.filter(j => j.matches.some(m => m.result)), [jornadas]);
    //const finishedJornadas = useMemo(() => jornadas.filter(j => j.matches.length > 0 && j.matches.every(m => m.result)), [jornadas]);
    const [pastJornadaIndex, setPastJornadaIndex] = useState(-1);

    //We consider the Jornada as Current/Upcoming when there are pending results (!every results are set)
    //const upcomingOrCurrentJornadas = useMemo(() => jornadas.filter(j => !j.matches.some(m => m.result)), [jornadas]);
    const upcomingOrCurrentJornadas = useMemo(() => jornadas.filter(j => !j.matches.every(m => m.result)), [jornadas]);

    const isAdmin = loggedInUser?.isAdmin || false;

    // Filter out viewers from the main user list
    const activePlayers = useMemo(() => users.filter(user => !user.isViewer), [users]);

    // --- Effects from App component ---
    useEffect(() => {
        if (finishedJornadas.length > 0) {
            setPastJornadaIndex(finishedJornadas.length - 1);
        }
    }, [finishedJornadas]);
    
    {/* Listen to Firebase Auth state */}
    useEffect(() => {
        const unsubscribe = firebase.auth().onAuthStateChanged(async (user) => {
            if (user) {
                const userDocRef = firebase.firestore().collection('users').doc(user.uid);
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
        const unsubUsers = firebase.firestore().collection("users").onSnapshot((snapshot) => {
            const userList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }) as UserProfile);
            setUsers(userList);
        });

        const unsubJornadas = firebase.firestore().collection("jornadas").onSnapshot((snapshot) => {
            const jornadaList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }) as Jornada).sort((a, b) => a.date.toMillis() - b.date.toMillis());
            setJornadas(jornadaList);
        });

        const unsubPredictions = firebase.firestore().collection("predictions").onSnapshot((snapshot) => {
            const predictionList = snapshot.docs.map(doc => doc.data() as Prediction);
            setPredictions(predictionList);
        });

        return () => {
            unsubUsers();
            unsubJornadas();
            unsubPredictions();
        };
    }, []);

    {/* Update language context when loggedInUser changes */}
    useEffect(() => {
        if (loggedInUser) {
            setLanguage(loggedInUser?.language || 'ca'); // Set language from user profile or default\
        }
    }, [loggedInUser, setLanguage]);

    // --- Handlers from App component ---
    const handleLogin = async (email, password) => {
        try {
            await firebase.auth().signInWithEmailAndPassword(email, password);
        } catch (error) {
            console.error("Login failed:", error);
            alert("Email o contraseña incorrectos.");
        }
    };

    const handleLogout = async () => {
        await firebase.auth().signOut();
    };

    const handleRegister = async (newUser) => {
        try {

            const userCredential = await firebase.auth().createUserWithEmailAndPassword(newUser.email, newUser.password);
            const user = userCredential.user;

            if (user) {
                const userProfile: Omit<UserProfile, 'id'> = {
                    email: newUser.email,
                    firstName: newUser.firstName,
                    lastName: newUser.lastName,
                    isAdmin: false,
                    isViewer: false,
                    language: 'ca', // Set default language to Catalan
                };
                await firebase.firestore().collection("users").doc(user.uid).set(userProfile);
                alert('¡Registro completado! Has iniciado sesión.');
            }
        } catch (error) {
            console.error("Registration Error:", error.code);
            if (error.code === 'auth/email-already-in-use') {
                alert(t('register_alert_emailExists'));
            } else if (error.code === 'auth/weak-password'){
                alert(t('register_alert_weakPassword'));
            } else if (error.code === 'auth/invalid-email') {
                alert(t('register_alert_wrongEmail'));
            } else {
                alert(t('register_alert_error'));
            }
        }
    };

    const handleUpdateProfile = async (profileData) => {
        if (!loggedInUser) return;
        const userDocRef = firebase.firestore().collection('users').doc(loggedInUser.id);
        try {
            await userDocRef.update(profileData);
            // Update local state after successful Firestore update to trigger re-render
            setLoggedInUser(prevUser => prevUser ? { ...prevUser, ...profileData } : null);
            alert(t('alerts.profileUpdateSuccess'));
        } catch (error) {
            console.error("Error updating profile:", error);
            alert('No se pudo actualizar el perfil.');
        }
    };

    const handleUpdatePassword = async (currentPassword, newPassword) => {
        const user = firebase.auth().currentUser;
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
        if (!loggedInUser || loggedInUser.isViewer) return;
        
        const predictionId = `${loggedInUser.id}_${matchId}`;
        const prediction: Prediction = { playerId: loggedInUser.id, matchId, score };
        try {
            await firebase.firestore().collection("predictions").doc(predictionId).set(prediction);
        } catch(error) {
            console.error('Error saving prediction:', error);
            alert("No se pudo guardar la predicción.");
        }
    };

    const handleResultChange = async (jornadaId, updatedMatches) => {
        const jornadaRef = firebase.firestore().collection('jornadas').doc(jornadaId);

        try {
            await jornadaRef.update({ matches: updatedMatches });
            window.location.reload();
        } catch (error) {
            console.error('Error updating result: ', error);
            alert("No se pudo guardar el resultado.");
        }
     };

    const handleCloseJornada = async (jornadaId: string) => {
        const jornadaRef = firebase.firestore().collection('jornadas').doc(jornadaId);
        try {
            await jornadaRef.update({ isClosed: true });
            alert('Jornada cerrada con éxito.');
        } catch (error) {
            console.error("Error closing jornada:", error);
            alert('No se pudo cerrar la jornada.');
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
            await firebase.firestore().collection("jornadas").add(newJornada);
        } catch(error) {
            console.error('Error creating jornada:', error);
            alert("No se pudo crear la jornada.");
        }
    };


    const contextValue: AppContextType = {
        t,
        language,
        setLanguage,
        loggedInUser,
        authReady,
        users: activePlayers,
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
    };

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
};

// Custom hook to consume the AppContext
export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

// You will need to define or import UserProfile, Jornada, Prediction, and translations objects
// For now, you can add placeholder types if needed:
interface UserProfile { id: string; email: string; firstName: string; lastName: string; isAdmin: boolean; language?: string; isViewer?: boolean; }
interface Match { id: string; teamA: string; teamB: string; result?: { teamA: number; teamB: number }; }
interface Jornada { id: string; name: string; type: string; matches: Match[]; date: any; isClosed?: boolean; }
interface Prediction { playerId: string; matchId: string; score: { teamA: number; teamB: number }; }
