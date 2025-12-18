import { useState, useEffect } from 'react';
import './App.css';
import { useGame } from './app/features/game/hooks/useGame';
import SocketService from './app/core/services/socket.service';

// Components
import SetupStage from './app/features/game/components/SetupStage';
import PassPhoneStage from './app/features/game/components/PassPhoneStage';
import RevealStage from './app/features/game/components/RevealStage';
import DebateStage from './app/features/game/components/DebateStage';
import CustomAlert from './app/shared/components/alerts/CustomAlert';

const App = () => {
  const {
    stage,
    players,
    addPlayer,
    removePlayer,
    startGame,
    nextTurn,
    restartGame,
    gameData,
    currentPlayerIndex,
    clearPlayers,
    isLoading
  } = useGame();

  const [alertConfig, setAlertConfig] = useState({ isOpen: false, title: '', message: '', type: 'info' });
  const [viewState, setViewState] = useState('pass'); // 'pass' or 'reveal' within the turn

  useEffect(() => {
    // Initialize Core Services
    SocketService.connect();
    return () => SocketService.disconnect();
  }, []);

  const showAlert = (title, message, type = 'info') => {
    setAlertConfig({ isOpen: true, title, message, type });
  };

  const handleStartGame = async () => {
    const result = await startGame();
    if (!result.success) {
      showAlert('¡Ups!', result.error, 'error');
    } else {
      setViewState('pass');
    }
  };

  const handleRevealResults = () => {
    showAlert(
      'La Verdad',
      `El impostor era: ${players[gameData.impostorIndex]} \n La palabra era: ${gameData.word} \n La categoría era: ${gameData.category}`,
      'info'
    );
  };

  const handleTurnComplete = () => {
    nextTurn();
    setViewState('pass');
  };

  return (
    <div className="app-container">
      <CustomAlert
        {...alertConfig}
        onClose={() => setAlertConfig({ ...alertConfig, isOpen: false })}
      />

      <header style={{ marginBottom: '3rem' }}>
        <h1 className="logo">🕵️‍♂️ El Impostor</h1>
      </header>

      <main style={{ width: '100%', maxWidth: '600px', margin: '0 auto' }}>
        {stage === 'setup' && (
          <SetupStage
            players={players}
            onAddPlayer={addPlayer}
            onRemovePlayer={removePlayer}
            onClearPlayers={clearPlayers}
            onStartGame={handleStartGame}
            isLoading={isLoading}
          />
        )}

        {stage === 'pass' && viewState === 'pass' && (
          <PassPhoneStage
            playerName={players[currentPlayerIndex]}
            onReady={() => setViewState('reveal')}
          />
        )}

        {stage === 'pass' && viewState === 'reveal' && (
          <RevealStage
            playerName={players[currentPlayerIndex]}
            isImpostor={currentPlayerIndex === gameData.impostorIndex}
            word={gameData.word}
            hint={gameData.impostorHint}
            isAI={gameData.isAI}
            onNext={handleTurnComplete}
          />
        )}

        {stage === 'playing' && (
          <DebateStage
            category={gameData.category}
            onRestart={restartGame}
            onRevealResults={handleRevealResults}
          />
        )}
      </main>
    </div>
  );
};

export default App;