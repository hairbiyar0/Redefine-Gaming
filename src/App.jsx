import About from "./components/About";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Features from "./components/features.jsx";
import Story from "./components/Story.jsx";
import Footer from "./components/footer.jsx";

function App() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden">
      <NavBar />
      <Hero />
      <About />
      <Features />
      <Story />
      <Footer />
    </main>
  );
}

export default App;
