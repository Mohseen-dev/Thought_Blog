import "./App.css";
import {FooterComp,HeaderComp} from './components/indexComponents'
import {Outlet} from 'react-router-dom'

function App() {
  return <div className="w-full h-full">
  <HeaderComp/>
  <Outlet/>
  <FooterComp/>

  
  
  </div>;
}

export default App;
