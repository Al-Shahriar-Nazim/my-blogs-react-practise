
import './App.css'
import Navbar from './components/navbar/Navbar'

function App() {


  return (
    <>
   <Navbar></Navbar>
   <div className='container mx-auto flex mt-8'>
    <div className='w-[70%]'>
      <h3>left</h3>
    </div>
    <div className='w-[30%]'> 
      <h3>Right</h3>
    </div>
   </div>
    
     
    </>
  )
}

export default App
