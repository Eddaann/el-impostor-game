const PassPhoneStage = ({ playerName, onReady }) => {
    return (
        <div className="glass-panel animate-fade-in" style={{ padding: '3rem 2rem' }}>
            <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '1rem' }}>Dale el teléfono a:</p>

            <h1 style={{
                fontSize: '3.5rem',
                marginBottom: '3rem',
                textShadow: '0 0 20px rgba(0, 243, 255, 0.4)',
                color: '#fff'
            }}>
                {playerName}
            </h1>

            <div style={{ height: '2px', background: 'rgba(255,255,255,0.1)', width: '50%', margin: '0 auto 3rem auto' }}></div>

            <button className="btn-primary" onClick={onReady}>
                Soy {playerName} 🙋‍♂️
            </button>
        </div>
    );
};

export default PassPhoneStage;
