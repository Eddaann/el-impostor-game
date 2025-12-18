import { useState } from 'react';

const RevealStage = ({ playerName, isImpostor, word, hint, onNext, isAI }) => {
    const [isRevealing, setIsRevealing] = useState(false);

    return (
        <div className="glass-panel animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>Hola, {playerName}</h3>
                {isAI && (
                    <span style={{
                        background: 'linear-gradient(45deg, #00f3ff, #ff00ff)',
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '0.7rem',
                        fontWeight: 'bold',
                        boxShadow: '0 2px 10px rgba(0,243,255,0.3)'
                    }}>
                        ✨ AI GENERATED
                    </span>
                )}
            </div>

            <div
                className="reveal-area"
                style={{
                    userSelect: 'none',
                    marginBottom: '2rem',
                    position: 'relative',
                    height: '250px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}
            >
                <button
                    style={{
                        width: '200px',
                        height: '200px',
                        borderRadius: '50%',
                        background: isRevealing
                            ? (isImpostor ? 'radial-gradient(circle, #ff0055 0%, #550011 100%)' : 'radial-gradient(circle, #00f3ff 0%, #005555 100%)')
                            : '#1a1a1a', // Dark generic
                        border: `2px solid ${isRevealing ? (isImpostor ? '#ff0055' : '#00f3ff') : '#444'}`,
                        boxShadow: isRevealing ? `0 0 40px ${isImpostor ? '#ff0055' : '#00f3ff'}66` : 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        outline: 'none',
                        transform: isRevealing ? 'scale(1.1)' : 'scale(1)'
                    }}
                    onMouseDown={() => setIsRevealing(true)}
                    onMouseUp={() => setIsRevealing(false)}
                    onMouseLeave={() => setIsRevealing(false)}
                    onTouchStart={() => setIsRevealing(true)}
                    onTouchEnd={() => setIsRevealing(false)}
                >
                    {isRevealing ? (
                        isImpostor ? (
                            <>
                                <span style={{ fontSize: '3rem' }}>👺</span>
                                <p style={{ margin: '5px 0', fontWeight: 'bold' }}>IMPOSTOR</p>
                                <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>Pista: {hint}</p>
                            </>
                        ) : (
                            <>
                                <span style={{ fontSize: '3rem' }}>✅</span>
                                <p style={{ margin: '5px 0', fontSize: '0.8rem' }}>La palabra es:</p>
                                <h3 style={{ margin: 0, fontSize: '1.5rem', textTransform: 'uppercase' }}>{word}</h3>
                            </>
                        )
                    ) : (
                        <>
                            <span style={{ fontSize: '3rem' }}>👁️</span>
                            <p style={{ marginTop: '10px', opacity: 0.7 }}>Mantén presionado</p>
                        </>
                    )}
                </button>
            </div>

            <button className="btn-secondary" onClick={onNext} style={{ width: '100%' }}>
                Ya vi mi rol, borrar ➡️
            </button>
        </div>
    );
};

export default RevealStage;
