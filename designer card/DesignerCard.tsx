import React from 'react';
import './DesignerCard.css';

const DesignerCard: React.FC = () => {
    return (
        <section className="designer-section">
            <div className="container">
                <div className="designer-credit-wrap">
                    <div className="designer-card">
                        <div className="designer-avatar-wrap">
                            <img src="./assets/designer-pfp.jpg" alt="Sheikh Ayaan" className="designer-pfp-img" />
                        </div>
                        <div className="designer-info">
                            <span className="designer-label">Designed by</span>
                            <h5>Sheikh Ayaan</h5>
                            <p>Creative UI/UX Designer | Web Developer</p>
                            <div className="designer-socials">
                                <a href="mailto:sheikhayaan2994@gmail.com" title="Email Sheikh Ayaan">
                                    <i className="fas fa-envelope"></i>
                                </a>
                                <a href="https://www.instagram.com/sheikh_ayaan_/" target="_blank" rel="noopener noreferrer" title="Instagram Profile">
                                    <i className="fab fa-instagram"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DesignerCard;
