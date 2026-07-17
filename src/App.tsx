import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import Advantages from './components/Advantages/Advantages';
import Roadmap from './components/Roadmap/Roadmap';
import Mission from './components/Mission/Mission';
import FAQ from './components/FAQ/FAQ';
import CTABanner from './components/CTABanner/CTABanner';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Advantages />
        <Roadmap />
        <Mission />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}

export default App;
