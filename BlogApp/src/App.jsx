import { useState , useEffect} from 'react'
import { useDispatch } from 'react-redux'
import './App.css'
import authServices from "./appwrite/auth"
import { login, logout } from './store/authSlice'


function App() {
  
   /* Conditional loading for the production gradde */
    const [loading , setLoading] = useState(true)
    const dispatch = useDispatch()


    useEffect(()=> {
      authServices.getLoggedInUser()
      .then((userData)=>{
        if(userData){
          dispatch(login())
        }
        else{
          dispatch(logout())
        }
      })
    .catch((error) => console.error(error))
      .finally(()=>
        setLoading(false)
    )
      }, [])

      return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-500'>
      <div>
        <header />
        <main>
         { /** Outlet */ }
        </main>
        <footer />
      </div>
        <h1>Welcome to the application</h1>
    </div>
) : null
}

export default App

 