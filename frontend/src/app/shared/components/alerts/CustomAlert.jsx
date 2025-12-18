import './CustomAlert.css';

const CustomAlert = ({ isOpen, onClose, title, message, type = 'info' }) => {
    if (!isOpen) return null;

    // Render on top layer
    return (
        <div className="alert-overlay animate-fade-in">
            <div className={`alert-box glass-panel ${type}`}>
                <div className="alert-header">
                    {type === 'error' && <span className="alert-icon">⚠️</span>}
                    {type === 'success' && <span className="alert-icon">✅</span>}
                    {type === 'info' && <span className="alert-icon">ℹ️</span>}
                    <h3>{title}</h3>
                </div>
                <div className="alert-body">
                    <p>{message}</p>
                </div>
                <div className="alert-footer">
                    <button className="btn-primary" onClick={onClose}>Entendido</button>
                </div>
            </div>
        </div>
    );
};

export default CustomAlert;
