import { useState } from 'react'
import LoginPage from './components/LoginPage'
import ProductsPage from './components/ProductsPage'
import './index.css'
function App() {
  const [isAuth, setisAuth] = useState(false);
  return (
    <>
    {
    isAuth?(<ProductsPage />):<LoginPage setisAuth={setisAuth} />}
    </>
  )
}
export default App;
