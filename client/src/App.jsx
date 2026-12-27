
import './App.css'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import MainLayout from '../layouts/MainLayout';
import Dashboard from "./pages/Dashboard";
import TaskList from './pages/TaskList';
import SubjectList from './pages/subjectList';
import AddSubjectPage from './pages/AddSubject';
import EditSubjectPage from './pages/EditSubjectPage';
import Progress from './pages/progress';
import Profile from './pages/profile';
import AddTask from './pages/AddTask';
import EditTaskPage from './pages/EditTaskPage'
import Signup from './pages/Signup';
import Login from './pages/Login';
import ProtectedRoute from './components/protectedRoute';
function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
    <Route path="/signup" element={<Signup/>}/>
    <Route path="/login" element={<Login/>}/>

      <Route element={<ProtectedRoute/>}>
    <Route path="/" element={<MainLayout/>}>
    <Route index element={<Dashboard/>}/>
    <Route path='subjects' element={<SubjectList/>}/>
    <Route path='tasks' element={<TaskList/>}/>
    <Route path="/subjects/add" element={<AddSubjectPage />}/>
    <Route path="/subject/edit/:id" element={<EditSubjectPage/>}/>
    <Route path="/tasks/edit/:id" element={<EditTaskPage/>}/>
    <Route path="/tasks/add" element={<AddTask/>}/>
    <Route path="progress" element={<Progress/>}/>
    <Route path="profile" element={<Profile/>}/>

    </Route>
    </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}
export default App
