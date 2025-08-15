import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import authService from '../appwrite/auth'
import { logIn, logOut } from './store/authSlice'
import { Header, Footer } from '../src/components/index'
import { Outlet } from 'react-router-dom'
import { LoginForm } from '../src/components/index'

function App() {

  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()


  useEffect(() => {

    authService.getCurrentUser()
      .then((user) => {
        dispatch(logIn(user))
      })
      .catch((err) => {
        dispatch(logOut())
        console.log("NIKAL PEHLI FURSTA ME")
      })
      .finally(() => {
        setLoading(false)
      })


  }, [])

  return !loading ? (
    <div className="bg-slate-900 text-white min-h-screen flex flex-col">
      {/* Header */}
      <div className="w-full shadow-md bg-slate-800 px-6 py-4 flex justify-center items-center ">
        <Header />
      </div>

      {/* Main content area */}
      <main className="flex-1 px-6 py-8">


        <Outlet />


      </main>

      {/* Footer */}
      <footer className="w-full bg-slate-800 px-6 py-4 mt-auto  shadow-inner flex justify-center items-center">
        <Footer />
      </footer>
    </div>
  ) : (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white text-xl font-semibold">
      Loading...
    </div>
  );

}

export default App
