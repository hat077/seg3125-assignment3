import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const VictoryScreen = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const { time, mismatches, difficulty, cardsTheme, appTheme } = location.state || {
        time: 0,
        mismatches: 0,
        difficulty: 'Level 1 - Doubles',
        cardsTheme: 'Tech Geometric Shapes',
        appTheme: 'Light'
    };

    const formatTime = (totalSeconds) => {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    const isDark = appTheme === 'Dark';
    const bgWrapperClass = isDark ? 'bg-dark text-white' : 'text-dark';
    const cardClass = isDark ? 'bg-secondary border-secondary text-white' : 'bg-white text-dark';
    const customStyle = isDark ? {} : { backgroundColor: '#F0FDF4' };

    const handlePlayAgain = () => {
        navigate('/game-board', {
            state: { difficulty, cardsTheme, appTheme }
        });
    };

    const handleReturnToMenu = () => {
        navigate('/');
    };

    return (
        <div className={`container-fluid min-vh-100 d-flex flex-column align-items-center justify-content-center p-4 ${bgWrapperClass}`} style={customStyle}>
            <div className="text-center mb-4">
                <div className="mb-2">
                    <i className="bi bi-trophy-fill text-warning" style={{ fontSize: '5rem' }}></i>
                </div>
                <h1 className={`display-4 fw-bold mb-2 ${!isDark ? 'text-success' : ''}`}>
                    Daily Exercise Complete!
                </h1>
                <p className="lead px-3 mx-auto" style={{ maxWidth: '600px' }}>
                    Fantastic job! Your cognitive training is complete for today. Keep up the amazing work!
                </p>
            </div>
            <div className="row g-3 justify-content-center w-100 mb-5" style={{ maxWidth: '600px' }}>
                <div className="col-12 col-sm-6">
                    <div className={`card p-4 text-center shadow border-2 h-100 ${cardClass}`}>
                        <div className="small text-uppercase tracking-wider text-muted mb-2 fw-bold">Total Time</div>
                        <div className={`display-5 fw-bold font-monospace ${!isDark ? 'text-success' : ''}`}>
                            {formatTime(time)}
                        </div>
                    </div>
                </div>
                <div className="col-12 col-sm-6">
                    <div className={`card p-4 text-center shadow border-2 h-100 ${cardClass}`}>
                        <div className="small text-uppercase tracking-wider text-muted mb-2 fw-bold">Mistakes Made</div>
                        <div className={`display-5 fw-bold font-monospace ${!isDark ? 'text-success' : ''}`}>
                            {mismatches}
                        </div>
                    </div>
                </div>
            </div>
            <div className="d-flex flex-column flex-sm-row gap-3 w-100 justify-content-center" style={{ maxWidth: '540px' }}>
                <button onClick={handlePlayAgain} type="button" className="btn btn-success btn-lg px-4 py-3 fw-bold flex-grow-1 shadow-sm">
                    Play Another Round
                </button>
                <button onClick={handleReturnToMenu} type="button" className={`btn btn-lg px-4 py-3 fw-medium flex-grow-1 shadow-sm ${isDark ? 'btn-outline-light' : 'btn-outline-secondary bg-white text-dark'}`}>
                    Return to Menu
                </button>
            </div>
        </div>
    );
}

export default VictoryScreen;