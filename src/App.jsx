
import './App.css'
import { BrowserRouter,Link,Route,Routes } from 'react-router-dom';
import FetchAllProducts from './components/FetchAllProducts';
import Navbar from './components/Navbar';
import FetchAllUsers from './components/FetchAllUsers';
import SearchInput from './components/SearchInput';
import DeleteProduct from './components/DeleteProduct';
import SaveProduct from './components/SaveProduct';
import UpdateProduct from './components/UpdateProduct';


function App() {
  

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    
      <Routes>
        <Route path="/fetchAllProducts" element={<FetchAllProducts/>}></Route>
        <Route path="/fetchAllUsers" element={<FetchAllUsers/>}></Route>
        <Route path="/searchResult/:query" element={<SearchInput/>}></Route>
        <Route path="/deleteProduct" element={<DeleteProduct/>}></Route>
        <Route path="/saveProduct" element={<SaveProduct/>}></Route>
        <Route path="/updateProduct/:id" element={<UpdateProduct/>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
