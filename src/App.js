import './App.css';          
import { Route, Routes } from 'react-router';
import Header from './Components/Header';
import 'bootstrap/dist/css/bootstrap.min.css';
import Cart from './Cart'; 
import Product from './Product';

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path='Cart' element={<Cart />} />
        <Route path='Product' element={<Product />}/>
      </Routes>
      {/* <Cart/> */}
    </div>
  );
}

export default App;
