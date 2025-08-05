import './App.css';
import Home from './components/Home';
import Header from './components/layouts/Header';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <Router>
    <div className="App">
      <Header/>
      <div className='container container-fluid'>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
      </Routes>
      </div>
    </div>
    </Router>
  );
}

export default App;