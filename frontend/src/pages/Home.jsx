// Fogadóoldal: fejléc, három szekció (hero, funkciók, szállítási útvonal), lábléc.
import SiteHeader from '../components/layout/SiteHeader.jsx';
import SiteFooter from '../components/layout/SiteFooter.jsx';
import HomeHero from '../sections/home/HomeHero.jsx';
import HomeFeatures from '../sections/home/HomeFeatures.jsx';
import HomeRoute from '../sections/home/HomeRoute.jsx';
import './Home.css';

function Home() {
    return (
        <div className="home">
            <SiteHeader />
            <main>
                <HomeHero />
                <HomeFeatures />
                <HomeRoute />
            </main>
            <SiteFooter />
        </div>
    );
}

export default Home;
