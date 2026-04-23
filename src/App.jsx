import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';


function App() {
  return (
    <>
      <div className='flex gap-30 max-xl:justify-center bg-[#FAFBFF]'>
        <div className='max-xl:hidden'>
          <Sidebar />
        </div>
        <div>
          <Navbar />
          <Dashboard />
        </div>
      </div>
    </>
  )
}

export default App