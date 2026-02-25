import "./App.css";
import {FooterComp,HeaderComp} from './components/indexComponents'
import {Outlet} from 'react-router-dom'

function App() {
  return <>
  <HeaderComp/>
  <Outlet/>
  <FooterComp/>

  
  
  </>;
}

export default App;
