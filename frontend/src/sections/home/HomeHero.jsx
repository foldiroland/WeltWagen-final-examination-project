// Főoldal 1. szekció: szlogen, rövid leírás, regisztrációs gomb (kijelentkezve) és a logó.
import { Link } from 'react-router';
import { useAuth } from '../../context/AuthContext.jsx';
import logo from '../../assets/logo.jpg';
import './HomeHero.css';

function HomeHero() {
    const { isAuthenticated } = useAuth();

    return (
        <section className="home-hero">
            <div className="container home-hero-inner">
                <div>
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
                            <Link to="/register" className="btn btn-primary btn-large">
                                Fiók létrehozása
                            </Link>
                            <Link to="/login" className="text-link">
                                Már van fiókod? Bejelentkezés
                            </Link>
                        </div>
                    )}
                </div>
                <img className="home-hero-logo" src={logo} alt="" width="1536" height="1024" />
            </div>
        </section>
    );
}

export default HomeHero;
