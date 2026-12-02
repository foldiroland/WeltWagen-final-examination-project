// Fogadóoldal: fejléc (belépés / bejelentkezett felhasználó neve), három szekció, lábléc.
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import logo from '../assets/logo.jpg';
import './Home.css';

const FEATURES = [
    {
        title: 'Ajánlatok egy helyen',
        text: 'Több ország aukciós és hirdetési oldalainak járművei egységes formában, alvázszám alapján kiszűrt ismétlődésekkel.',
        icon: (
            <>
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </>
        )
    },
    {
        title: 'Teljes költség előre',
        text: 'Aukciós díj, szállítás, vám, ÁFA és regisztráció egyetlen becslésben, még a licit előtt.',
        icon: (
            <>
                <rect x="4" y="2" width="16" height="20" rx="2" />
                <path d="M8 6h8" />
                <path d="M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
            </>
        )
    },
    {
        title: 'Élő licitálás',
        text: 'Követed a licit állapotát, beállíthatsz automatikus licitet a maximumodig, és szólunk, ha túllicitáltak.',
        icon: (
            <>
                <path d="m14.5 12.5-8 8a2.12 2.12 0 1 1-3-3l8-8" />
                <path d="m16 16 6-6" />
                <path d="m8 8 6-6" />
                <path d="m9 7 8 8" />
                <path d="m21 11-8-8" />
            </>
        )
    },
    {
        title: 'Szállításkövetés',
        text: 'A megvásárolt autó útja, a fuvarlevelek és a számlák egy felületen, a kikötőtől az átvételig.',
        icon: (
            <>
                <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
                <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76" />
                <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
                <path d="M12 10v4" />
                <path d="M12 2v3" />
            </>
        )
    }
];

const SHIPPING_STEPS = ['Megvásárolva', 'Kikötőben', 'Úton', 'Vámkezelés', 'Megérkezett', 'Átvéve'];

function Home() {
    const { user, isAuthenticated, logout } = useAuth();

    return (
        <div className="home">
            <header className="home-header">
                <div className="home-container home-header-inner">
                    <Link to="/" className="home-wordmark" aria-label="WeltWagen főoldal">
                        <span className="home-wordmark-stripes" aria-hidden="true" />
                        WeltWagen
                    </Link>

                    {isAuthenticated ? (
                        <div className="home-header-actions">
                            <span className="home-user" data-testid="header-user">
                                <span className="home-user-avatar" aria-hidden="true">
                                    {user.name?.trim().charAt(0).toUpperCase()}
                                </span>
                                <span className="home-user-name" title={user.name}>{user.name}</span>
                            </span>
                            <button type="button" className="home-btn home-btn-ghost" onClick={logout} aria-label="Kijelentkezés" title="Kijelentkezés">
                                <span className="home-btn-long">Kijelentkezés</span>
                                <svg className="home-btn-icon" viewBox="0 0 24 24" width="20" height="20" fill="none"
                                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <path d="m16 17 5-5-5-5" />
                                    <path d="M21 12H9" />
                                </svg>
                            </button>
                        </div>
                    ) : (
                        <div className="home-header-actions">
                            <Link to="/register" className="home-header-link">Regisztráció</Link>
                            <Link to="/login" className="home-btn home-btn-primary">Bejelentkezés</Link>
                        </div>
                    )}
                </div>
            </header>

            <main>
                <section className="home-hero">
                    <div className="home-container home-hero-inner">
                        <div className="home-hero-text">
                            <h1>
                                Importálj okosabban.
                                <span> Láss mindent egy helyen.</span>
                            </h1>
                            <p className="home-lead">
                                A WeltWagen összegyűjti a külföldi autóaukciók és hirdetések ajánlatait, és már licitálás
                                előtt megmutatja, mennyibe kerül az autó Magyarországon, forgalomba helyezve.
                            </p>
                            <p className="home-sources">
                                Források az USA-ból, Japánból, Dubajból és Európából.
                            </p>
                            {!isAuthenticated && (
                                <div className="home-hero-actions">
                                    <Link to="/register" className="home-btn home-btn-primary home-btn-large">
                                        Fiók létrehozása
                                    </Link>
                                    <Link to="/login" className="home-text-link">
                                        Már van fiókod? Bejelentkezés
                                    </Link>
                                </div>
                            )}
                        </div>
                        <img
                            className="home-hero-logo"
                            src={logo}
                            alt=""
                            width="1536"
                            height="1024"
                        />
                    </div>
                </section>

                <section className="home-features" aria-labelledby="features-title">
                    <div className="home-container">
                        <h2 id="features-title">Minden, ami az importhoz kell</h2>
                        <p className="home-section-lead">
                            Nem csak az autó árát látod, hanem a teljes utat a licittől a kapudig.
                        </p>
                        <ul className="home-feature-grid">
                            {FEATURES.map((feature) => (
                                <li key={feature.title} className="home-feature">
                                    <span className="home-feature-icon" aria-hidden="true">
                                        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
                                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            {feature.icon}
                                        </svg>
                                    </span>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="home-route" aria-labelledby="route-title">
                    <div className="home-container">
                        <h2 id="route-title">Az autó útja az átvételig</h2>
                        <p className="home-section-lead">
                            A megvásárolt jármű minden állomását egy felületen követed.
                        </p>
                        <ol className="home-steps">
                            {SHIPPING_STEPS.map((step) => (
                                <li key={step}>
                                    <span className="home-step-dot" aria-hidden="true" />
                                    {step}
                                </li>
                            ))}
                        </ol>
                        {!isAuthenticated && (
                            <div className="home-route-cta">
                                <p>Hozd létre a fiókodat, és kezdd el figyelni az ajánlatokat.</p>
                                <Link to="/register" className="home-btn home-btn-light home-btn-large">
                                    Regisztráció
                                </Link>
                            </div>
                        )}
                    </div>
                </section>
            </main>

            <footer className="home-footer">
                <div className="home-container">
                    WeltWagen vizsgaremek – Földi Roland, Bakos Dominik
                </div>
            </footer>
        </div>
    );
}

export default Home;
