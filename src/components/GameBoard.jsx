import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import StatsHeader from './StatsHeader';
import Card from './Card';

const CARD_THEMES = {
    'Tech Geometric Shapes': ['triangle', 'square', 'circle', 'diamond', 'star', 'hexagon'],
    'Fresh Fruits & Food': ['apple', 'egg-fried', 'cup-straw', 'cake2', 'cookie', 'emoji-smile-fill'],
    'Nature': ['sun-fill', 'tree-fill', 'flower1', 'cloud-lightning-fill', 'moon-stars-fill', 'water']
};

const GameBoard = () => {
    const [time, setTime] = useState(0);
    const [mismatches, setMismatches] = useState(0);
    const [matchedValues, setMatchedValues] = useState([]);
    const [cards, setCards] = useState([]);
    const [selectedCards, setSelectedCards] = useState([]);
    const [isWaiting, setIsWaiting] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    const { difficulty, cardsTheme, appTheme: initialTheme } = location.state || {
        difficulty: 'Level 1 - Doubles',
        cardsTheme: 'Tech Geometric Shapes',
        appTheme: 'Light'
    };

    let matchCount = 2;
    if (difficulty === 'Level 2 - Triples') matchCount = 3;
    if (difficulty === 'Level 3 - Quadruples') matchCount = 4;

    useEffect(() => {
        const interval = setInterval(() => {
            setTime((prev) => prev + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const baseIcons = CARD_THEMES[cardsTheme] || CARD_THEMES['Tech Geometric Shapes'];
        let deck = [];

        for (let i = 0; i < 6; i++) {
            for (let m = 0; m < matchCount; m++) {
                deck.push({
                    id: 0,
                    value: baseIcons[i]
                });
            }
        }

        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const temp = deck[i];
            deck[i] = deck[j];
            deck[j] = temp;
        }

        const initializedDeck = deck.map((card, index) => ({
            ...card,
            id: index
        }));

        setCards(initializedDeck);
    }, [difficulty, cardsTheme, matchCount]);

    useEffect(() => {
        const totalCardsNeeded = 6 * matchCount;
        if (matchedValues.length === 6 && cards.length === totalCardsNeeded) {
            navigate('/victory-screen', {
                state: {
                    time,
                    mismatches,
                    difficulty,
                    cardsTheme,
                    appTheme: initialTheme
                }
            });
        }
    }, [matchedValues, cards, matchCount, time, mismatches, difficulty, cardsTheme, initialTheme, navigate]);

    const handleCardClick = (index) => {
        if (
            isWaiting || 
            selectedCards.includes(index) || 
            matchedValues.includes(cards[index].value)
        ) {
            return;
        }

        const newSelection = [...selectedCards, index];
        setSelectedCards(newSelection);

        if (newSelection.length === matchCount) {
            const firstCardValue = cards[newSelection[0]].value;
            const isMatch = newSelection.every((idx) => cards[idx].value === firstCardValue);

            if (isMatch) {
                setMatchedValues((prev) => [...prev, firstCardValue]);
                setSelectedCards([]);
            } else {
                setIsWaiting(true);
                setMismatches((prev) => prev + 1);
                setTimeout(() => {
                    setSelectedCards([]);
                    setIsWaiting(false);
                }, 1200);
            }
        }
    };

    const columnSizeClass = matchCount === 2 ? 'col-3' : 'col-2';

    return (
        <div className={`${initialTheme === 'Dark' ? 'bg-dark text-white min-vh-100 d-flex flex-column' : 'bg-light text-dark min-vh-100 d-flex flex-column'}`}>
            <StatsHeader
                appTheme={initialTheme}
                difficulty={difficulty}
                time={time}
                mismatches={mismatches}
            />
            <main className="container my-auto py-4 d-flex justify-content-center align-items-center flex-grow-1">
                <div className="row g-3 justify-content-center w-100" style={{ maxWidth: '960px' }}>
                    {cards.map((card, index) => {
                        const isFlipped = selectedCards.includes(index) || matchedValues.includes(card.value);
                        return (
                            <div key={card.id} className={columnSizeClass}>
                                <Card
                                    iconValue={card.value}
                                    isFlipped={isFlipped}
                                    appTheme={initialTheme}
                                    onClick={() => handleCardClick(index)}
                                />
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
};

export default GameBoard;