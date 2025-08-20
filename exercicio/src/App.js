import './App.css';
import Header from './components/Header';
import Cartao from './components/Cartao';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <h1>Componentes</h1>
      <Header />
      <Cartao nome = "Gatinho"
              profissão = "Animal fofo"
              descrição = "Tras amor, carinho e felicidade"
              foto = "https://inaturalist-open-data.s3.amazonaws.com/photos/129658776/original.jpg"/>
      <Footer />
    </div>
  );
}

export default App;
