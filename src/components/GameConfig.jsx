import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const GameConfig = ({ appTheme, setAppTheme }) => {
    const [difficulty, setDifficulty] = useState(null);
    const [cardsTheme, setCardsTheme] = useState(null);
    const [showError, setShowError] = useState(false);
    const navigate = useNavigate();
    let bgClass = '';
    let cardBgClass = '';

    const handleContinue = (e) => {
        e.preventDefault();
        if (!difficulty || !appTheme || !cardsTheme) {
            setShowError(true);
        } else {
            setShowError(false);
            const difficultyLevels = {
                'doubles': 'Level 1 - Doubles',
                'triples': 'Level 2 - Triples',
                'quadruples': 'Level 3 - Quadruples'
            };
            const appThemes = {
                'light': 'Light',
                'dark': 'Dark'
            };
            const cardThemes = {
                'geometric': 'Tech Geometric Shapes',
                'fruits-food': 'Fresh Fruits & Food',
                'nature': 'Nature'
            };
            navigate('/game-board', {
                state: {
                    difficulty: difficultyLevels[difficulty],
                    appTheme: appThemes[appTheme],
                    cardsTheme: cardThemes[cardsTheme]
                }
            });
        }
    }

    if (appTheme === 'dark') {
        bgClass = 'bg-dark text-white';
        cardBgClass = 'bg-secondary border-secondary text-white';
    } else {
        bgClass = 'bg-light text-dark';
        cardBgClass = 'bg-white text-dark';
    }

    return (
        <div className={`container-fluid min-vh-100 d-flex flex-column align-items-center justify-content-center p-4 ${bgClass}`}>
            <header className="text-center mb-4">
                <h1 className={`display-4 fw-bold mb-2 ${appTheme === 'light' ? 'text-dark' : 'text-white'}`}>Synapse</h1>
                <p className={`lead ${appTheme === 'light' ? 'text-dark' : 'text-white'}`}>Configure your cognitive experience below.</p>
            </header>
            <form className={`card p-4 shadow-lg w-100 ${cardBgClass}`} style={{ maxWidth: '540px' }} onSubmit={handleContinue}>
                <div className="mb-4">
                    <label className={`form-label fw-bold small text-uppercase tracking-wider d-block mb-2 ${appTheme === 'dark' ? 'text-white' : 'text-dark'}`}>1. Select Screen Theme</label>
                    <div className="btn-group w-100">
                        <button onClick={() => setAppTheme('light')} type="button" className={`${appTheme === 'light' ? 'btn btn-primary' : appTheme === 'dark' ? 'btn btn-outline-light' : 'btn btn-outline-secondary'}`}>Light</button>
                        <button onClick={() => setAppTheme('dark')} type="button" className={`${appTheme === 'dark' ? 'btn btn-primary' : appTheme === 'dark' ? 'btn btn-outline-light' : 'btn btn-outline-secondary'}`}>Dark</button>
                    </div>
                </div>
                <div className="mb-4">
                    <label className={`form-label fw-bold small text-uppercase tracking-wider d-block mb-2 ${appTheme === 'dark' ? 'text-white' : 'text-dark'}`}>2. Select Difficulty Level</label>
                    <div className="d-flex gap-2">
                        <button type="button" className={`flex-grow-1 py-3 btn ${difficulty === 'doubles' ? 'btn-primary' : appTheme === 'dark' ? 'btn-outline-light' : 'btn-outline-secondary'}`} onClick={() => setDifficulty('doubles')}>
                            Level 1 - Doubles
                        </button>
                        <button type="button" className={`flex-grow-1 py-3 btn ${difficulty === 'triples' ? 'btn-primary' : appTheme === 'dark' ? 'btn-outline-light' : 'btn-outline-secondary'}`} onClick={() => setDifficulty('triples')}>
                            Level 2 - Triples
                        </button>
                        <button type="button" className={`flex-grow-1 py-3 btn ${difficulty === 'quadruples' ? 'btn-primary' : appTheme === 'dark' ? 'btn-outline-light' : 'btn-outline-secondary'}`} onClick={() => setDifficulty('quadruples')}>
                            Level 3 - Quadruples
                        </button>
                    </div>
                </div>
                <div className="mb-4">
                    <label className={`form-label fw-bold small text-uppercase tracking-wider d-block mb-2 ${appTheme === 'dark' ? 'text-white' : 'text-dark'}`}>3. Select Card Set</label>
                    <select className={`form-select py-2 ${appTheme === 'dark' ? 'bg-dark text-white border-secondary' : ''}`} value={cardsTheme || ""} onChange={(e) => setCardsTheme(e.target.value)}>
                        <option value="" disabled>Choose Images...</option>
                        <option value="geometric">Tech Geometric Shapes</option>
                        <option value="fruits-food">Fresh Fruits & Food</option>
                        <option value="nature">Nature</option>
                    </select>
                </div>
                {showError && <div className="alert alert-danger text-center py-2 mb-3">Please complete all configuration selections before launching.</div>}
                <button className="btn btn-success btn-lg w-100 py-3 fw-bold shadow-sm" type="submit">Initialize Game Matrix →</button>
            </form>
        </div>
    );
}

export default GameConfig;