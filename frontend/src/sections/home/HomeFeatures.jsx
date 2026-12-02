// Főoldal 2. szekció: a platform fő funkciói kártyákon.
import './HomeFeatures.css';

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

function HomeFeatures() {
    return (
        <section className="home-features" aria-labelledby="features-title">
            <div className="container">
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
    );
}

export default HomeFeatures;
