import { BrowserRouter,  Navigate,  Route, Routes } from 'react-router-dom';
import './App.css'
import './index.css'
import HomePage from './pages/HomePage';
import Pricing from './pages/Pricing';
import PageNotFound from './pages/PageNotFound';
import AppLayout from './pages/AppLayout';
import Login from './pages/Login';
import Citylist from './components/Citylist';
import CountryList from './components/CountryList';
import City from './components/city';
import Form from './components/Form';
import { CitiesProvider } from './contexts/CitiesContext';
import About from './pages/About';

function App() {
  

  return (
    <CitiesProvider> 
    <BrowserRouter>
            <Routes>
            <Route path='/' element={<HomePage/>} />
              <Route path='about' element={<About/>} />
              <Route path='pricing' element={<Pricing/>} />
              <Route path='app' element={<AppLayout/>}>
                 <Route index element={<Navigate replace to="cities"/>}/>
                 <Route path='cities' element={<Citylist />}/>
                  <Route  path='cities/:id' element={<City/>}/>
                 <Route path='countries' element={<CountryList />}/>
                 <Route path='form' element={<Form/>}/>
              </Route>
              <Route path='login' element={<Login/>} />
              <Route path='*' element={<PageNotFound/>} />
            </Routes>
    </BrowserRouter>
    </CitiesProvider>
  );
}
export default App
