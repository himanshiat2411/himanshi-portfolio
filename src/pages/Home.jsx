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
    <Experience />
    <Process />
    <Work />
    <Books />
    <BeforeYouAsk />
  </>
);

export default Home;
