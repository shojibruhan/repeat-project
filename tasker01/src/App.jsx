import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import TaskBoard from "./components/task/TaskBoard";

function App() {
  return (
    <>
      <Header />
      <main className="flex flex-col justify-center items-center">
        <HeroSection />
        <TaskBoard />
      </main>

      <Footer />
    </>
  );
}

export default App;
