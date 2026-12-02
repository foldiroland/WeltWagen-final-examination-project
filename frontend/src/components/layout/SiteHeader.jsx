// Oldalfejléc: logófelirat, jobbra belépés / regisztráció, bejelentkezve a felhasználó neve és kijelentkezés.
import { Link } from 'react-router';
import { useAuth } from '../../context/AuthContext.jsx';
import './SiteHeader.css';

function SiteHeader() {
    const { user, isAuthenticated, logout } = useAuth();

    return (
        <header className="site-header">
            <div className="container site-header-inner">
                <Link to="/" className="site-wordmark" aria-label="WeltWagen főoldal">
                    <span className="site-wordmark-stripes" aria-hidden="true" />
                    WeltWagen
                </Link>

                {isAuthenticated ? (
                    <div className="site-header-actions">
                        <span className="site-user" data-testid="header-user">
                            <span className="site-user-avatar" aria-hidden="true">
                                {user.name?.trim().charAt(0).toUpperCase()}
                            </span>
                            <span className="site-user-name" title={user.name}>{user.name}</span>
                        </span>
                        <button type="button" className="btn btn-ghost site-logout" onClick={logout}
                            aria-label="Kijelentkezés" title="Kijelentkezés">
                            <span className="site-logout-text">Kijelentkezés</span>
                            <svg className="site-logout-icon" viewBox="0 0 24 24" width="20" height="20" fill="none"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <path d="m16 17 5-5-5-5" />
                                <path d="M21 12H9" />
                            </svg>
                        </button>
                    </div>
                ) : (
                    <div className="site-header-actions">
                        <Link to="/register" className="site-header-link">Regisztráció</Link>
                        <Link to="/login" className="btn btn-primary">Bejelentkezés</Link>
                    </div>
                )}
            </div>
        </header>
    );
}

export default SiteHeader;
