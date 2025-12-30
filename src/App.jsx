import "./App.css";
import Header from "./components/Header/Header";
import Title from "./components/Title/Title";
import PropertyList from "./components/PropertyList/PropertyList";
import Footer from "./components/Footer/Footer";


const App = () => {
  return (
    <div>
      <Header />
      
      <main>
        <Title />
        <PropertyList />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;