import { useState } from 'react';
import Card from './components/Card.jsx';
import GameBoard from './components/GameBoard.jsx';
import GameConfig from './components/GameConfig.jsx';
import StatsHeader from './components/StatsHeader.jsx';
import VictoryScreen from './components/VictoryScreen.jsx';
import { Route, Routes } from 'react-router-dom';

function App() {
    const [appTheme, setAppTheme] = useState('light');

    return (
        <Routes>
            <Route path="/" element={<GameConfig appTheme={appTheme} setAppTheme={setAppTheme} />} />
            <Route path="/game-board" element={<GameBoard appTheme={appTheme} />} />
            <Route path="/stats-header" element={<StatsHeader />} />
            <Route path="/card" element={<Card />} />
            <Route path="/victory-screen" element={<VictoryScreen />} />
        </Routes>
    )
}

export default App