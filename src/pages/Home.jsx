import BeforeYouAsk from '../components/BeforeYouAsk';
import Books from '../components/Books';
import Experience from '../components/Experience';
import Hero from '../components/Hero';
import Intro from '../components/Intro';
import Process from '../components/Process';
import Work from '../components/work/Work';

const Home = () => (
  <>
    <Hero />
    <Intro />
    <Process />
    <Work />
    <Experience />
    <Books />
    <BeforeYouAsk />
  </>
);

export default Home;
