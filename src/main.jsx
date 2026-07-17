import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import Singleproduct from './pages/Singleproduct.jsx';

import Productcontextprovider from './Contexts/Productcontextprovider.jsx';  



createRoot(document.getElementById('root')).render(
  <Productcontextprovider>
 
    <App />
     </Productcontextprovider>
  
)
