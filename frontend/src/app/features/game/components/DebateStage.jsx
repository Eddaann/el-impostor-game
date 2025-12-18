const DebateStage = ({ onRestart, onRevealResults }) => {
    return (
        <div className="glass-panel animate-fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>⏱️ ¡A DEBATIR!</h1>

            <p style={{ marginBottom: '2rem', lineHeight: '1.6' }}>
                Hagan preguntas, analicen las caras y encuentren al mentiroso.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button className="btn-secondary" onClick={onRevealResults}>
                    Ver Resultado (Terminar)
                </button>

                <button className="btn-primary" onClick={onRestart}>
                    Nueva Partida
                </button>
            </div>
        </div>
    );
};

export default DebateStage;
