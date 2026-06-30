import Form from './components/Form'  
import Home from './Pages/Homepg'
import { Outlet } from "react-router-dom";
function App() {
  return (
    <center>
      <div className="App">
        <h1>Full Stack Project</h1>
        
         <Outlet />

      </div>
    </center>
  )
}

export default App