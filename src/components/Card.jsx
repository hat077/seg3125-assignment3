import React from 'react';

const Card = ({ iconValue, isFlipped, appTheme, onClick }) => {
    let cardBackClass = '';
    let cardFrontClass = '';

    if (appTheme === 'Dark') {
        cardBackClass = 'bg-secondary border-secondary';
        cardFrontClass = 'bg-dark border-secondary text-white';
    } else {
        cardBackClass = 'bg-primary border-primary';
        cardFrontClass = 'bg-white border text-dark shadow-sm';
    }

    return (
        <div className="card-perspective w-100" onClick={onClick}>
            <div className={`card-inner d-flex align-items-center justify-content-center ${isFlipped ? 'flipped' : ''}`}>
                <div className={`card-back border d-flex align-items-center justify-content-center ${cardBackClass}`}>
                    <i className="bi bi-question-circle-fill text-white fs-1"></i>
                </div>
                <div className={`card-front border d-flex align-items-center justify-content-center ${cardFrontClass}`}>
                    <i className={`bi bi-${iconValue} fs-1`}></i>
                </div>
            </div>
        </div>
    );
};

export default Card;