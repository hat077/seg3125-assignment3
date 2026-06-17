import { useState } from 'react';

const StatsHeader = ({ appTheme, difficulty, time, mismatches }) => {
    let headerClass = '';
    let textClass = '';

    const formatTime = (totalSeconds) => {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(seconds).padStart(2, '0');
        return `${formattedMinutes}:${formattedSeconds}`;
    };

    if (appTheme === 'Light') {
        headerClass = 'bg-white border-bottom shadow-sm text-dark';
        textClass = 'text-muted';
    } else {
        headerClass = 'bg-dark border-secondary text-white';
        textClass = 'text-white-50';
    }

    return (
        <div className={`row w-100 mx-0 align-items-center py-3 px-4 border-bottom ${headerClass}`}>
            <div className="col-4 text-start">
                <h5 className="fw-bold text-uppercase small tracking-wider text-primary mb-0">{difficulty}</h5>
            </div>
            <div className="col-4 text-center">
                <div className={`small text-uppercase tracking-wide ${textClass}`}>Time</div>
                <div className="fs-3 fw-bold font-monospace">{formatTime(time)}</div>
            </div>
            <div className="col-4 text-end">
                <div className={`small text-uppercase tracking-wide ${textClass}`}>Mismatches</div>
                <div className="fs-3 fw-bold text-danger">{mismatches}</div>
            </div>
        </div>
    );
}

export default StatsHeader;