// Főoldal 3. szekció: a megvásárolt autó szállítási állomásai, kijelentkezve regisztrációs sávval.
import { Link } from 'react-router';
import { useAuth } from '../../context/AuthContext.jsx';
import './HomeRoute.css';

const SHIPPING_STEPS = ['Megvásárolva', 'Kikötőben', 'Úton', 'Vámkezelés', 'Megérkezett', 'Átvéve'];

function HomeRoute() {
    const { isAuthenticated } = useAuth();

    return (
        <section className="home-route" aria-labelledby="route-title">
            <div className="container">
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
                        <Link to="/register" className="btn btn-light btn-large">
                            Regisztráció
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}

export default HomeRoute;
