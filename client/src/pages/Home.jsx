import useSubject from "../hooks/useSubject";
import Welcome from "../components/welcome";
import SubjectList from "../components/subjectList";
import {Link} from "react-router-dom";
function Home() {
    const {subjects, addSubject, deleteSubject,updateSubject}=useSubject();
  return (
    <div>
        <Welcome/>
        <Link to="/subjects/add">Add Subject</Link>
        <SubjectList subjects={subjects} onDelelteSubject={deleteSubject} onUpdate={updateSubject}/>
    </div>
  );
}

export default Home;