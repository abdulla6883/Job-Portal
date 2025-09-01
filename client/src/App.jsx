import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Apply from './pages/Apply'
import Application from './pages/Application'
import Home from './pages/Home'
import RecruiterLogin from './components/RecruiterLogin'
import { AppContext } from './context/AppContext'
import Dashboard from './pages/Dashboard'
import Addjob from './pages/AddJob'
import ManageJobs from './pages/ManageJobs'
import ViewApplications from './pages/ViewApplications'


const App = () => {

  const {showRecuriterLogin} = React.useContext(AppContext)

  return (
    <div>
      { showRecuriterLogin && <RecruiterLogin/>}
      <Routes>
        <Route path='/'  element={<Home/>} />
        <Route path='/Apply/:id'  element={<Apply/>} />
        <Route path='/applications'  element={<Application/>} />
        <Route path='/dashboard'  element={<Dashboard/>} >
          <Route path='add-job' element={<Addjob/>}/>
          <Route path='manage-jobs' element={<ManageJobs/>}/>
          <Route path='view-application' element={<ViewApplications/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App