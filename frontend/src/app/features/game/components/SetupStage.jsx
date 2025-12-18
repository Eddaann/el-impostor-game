import { useState } from 'react';

const SetupStage = ({ players, onAddPlayer, onRemovePlayer, onClearPlayers, onStartGame, isLoading }) => {
    const [inputValue, setInputValue] = useState('');

    const handleAdd = () => {
        if (onAddPlayer(inputValue)) {
            setInputValue('');
        }
    };

    return (
        <div className="glass-panel animate-fade-in" style={{ maxWidth: '500px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Agrega jugadores</h2>

            <div className="input-group" style={{ display: 'flex', gap: '10px', marginBottom: '2rem' }}>
                <input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                    placeholder="Nombre del jugador..."
                    autoFocus
                />
                <button className="btn-primary btn-icon" onClick={handleAdd}>
                    <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>+</span>
                </button>
            </div>

            <ul className="player-list" style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', textAlign: 'left' }}>
                {players.map((player, index) => (
                    <li key={index} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '10px 15px',
                        background: 'rgba(255,255,255,0.03)',
                        marginBottom: '8px',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.05)'
                    }}>
                        <span style={{ fontWeight: 500 }}>
                            <span style={{ opacity: 0.5, marginRight: '10px' }}>{index + 1}.</span>
                            {player}
                        </span>
                        <button
                            className="btn-secondary"
                            onClick={() => onRemovePlayer(index)}
                            style={{ padding: '4px 8px', fontSize: '0.8rem', opacity: 0.7 }}
                        >
                            ✕
                        </button>
                    </li>
                ))}
                {players.length === 0 && (
                    <li style={{ opacity: 0.5, textAlign: 'center', fontStyle: 'italic' }}>
                        Nadie todavía... ¿Estás solo?
                    </li>
                )}
            </ul>

            {players.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <button
                        className="btn-primary"
                        style={{ width: '100%', opacity: (players.length < 3 || isLoading) ? 0.5 : 1, cursor: (players.length < 3 || isLoading) ? 'not-allowed' : 'pointer' }}
                        onClick={() => !isLoading && players.length >= 3 && onStartGame()}
                    >
                        {isLoading ? "Generando misión secreta... 🤖" : (players.length < 3 ? `Faltan ${3 - players.length} para jugar` : `¡A Jugar! (${players.length})`)}
                    </button>
                    <button
                        className="btn-secondary"
                        style={{ width: '100%', borderColor: 'rgba(255,0,0,0.3)', color: '#ffaaaa' }}
                        onClick={onClearPlayers}
                    >
                        Borrar Todos
                    </button>
                </div>
            )}
        </div>
    );
};

export default SetupStage;
