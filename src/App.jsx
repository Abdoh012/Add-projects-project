import { useRef, useState } from "react";
import AddProjectForm from "./components/AddProjectForm";
import ProjectDetails from "./components/ProjectDetails";
import ProjectStartScreen from "./components/ProjectStartScreen";
import SideBar from "./components/SideBar";

function App() {
  // Variables
  // Months
  const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  // End of variables

  // States
  const [page, setPage] = useState(null);
  const [projectsInfo, setProjectsInfo] = useState({});
  const [projectName, setProjectName] = useState();

  // Refs
  const titleRef = useRef(); // Title ref
  const descriptionRef = useRef(); // Description ref
  const dateRef = useRef(); // Date ref
  const addTaskRef = useRef(); // Add task input ref


  

  // Functions

  // Change page based on the clicked button
  function handlePageSelection(pageName) {
    setPage(pageName);
  }

  // Save data added in the form to the state
  function saveDataToState() {
    const Time = new Date(dateRef.current.value); // Project Date
    let projectDate;

    // Check if date has value
    if (dateRef.current.value) {
      
      projectDate = `${months[Time.getMonth()]} ${Time.getDay()}, ${Time.getFullYear()}`
    } else {
      projectDate = "No Date Given"
    }
    
    setProjectsInfo((prevInfo) => {
      const newProjects = {
        ...prevInfo,
        [titleRef.current.value]: {
          title: titleRef.current.value,
          description: descriptionRef.current.value,
          date: projectDate,
          tasks: [],
        }
      };
      return newProjects;
    })    
  }

  // Function to get project name
  function handleProjectNameClick(e) {    
    setProjectName(e.target.value);
  }

  // Delete a project
  function handleDelete() {
    setProjectsInfo((prevInfo) => {
      const newProjects = {...prevInfo};
      delete newProjects[projectName];
      return newProjects;
    })    
  }

  // Add tasks
  function addTask() {
    setProjectsInfo((prevInfo) => {
      const task = addTaskRef.current.value; // Task value
      const newProjects = {...prevInfo};
      if (task) {
        let projectTasks = newProjects[projectName].tasks;
        projectTasks = [...projectTasks, task]
        newProjects[projectName].tasks = projectTasks;
      }
      return newProjects;
    })  
    setTimeout(() => {
      addTaskRef.current.value = ""
    }, 1);
  }

  // Remove task
  function ClearTask(taskToDel) {
    setProjectsInfo((prevInfo) => {
      const newProjectsInfo = {...prevInfo};
      let tasks = newProjectsInfo[projectName].tasks;
      
      // Remove the matched task
      newProjectsInfo[projectName].tasks = tasks.filter((task) => task !== taskToDel );
      // Return the new array
      return newProjectsInfo
    })
  }


  return (
    <>
      {/* Side Bar Section */}
      <section className="w-75 bg-black h-screen ps-10 py-15 pe-15 mt-10 rounded-tr-xl">
        <SideBar onClick={handlePageSelection} projectsInfo={projectsInfo} onProjectClick={handleProjectNameClick} />
      </section>

      {/* Projects Start Screen Section */}
        {page === "addProject" ? <AddProjectForm onPageSelection={handlePageSelection} onSaveData={saveDataToState} title={titleRef} description={descriptionRef} date={dateRef} /> 
        : 
        page === null || page === "projectStartScreen" ? <ProjectStartScreen onClick={handlePageSelection} />
        :
        page === "projectDetails" ? <ProjectDetails info={projectsInfo} projectName={projectName} onDelete={handleDelete} onChangePage={handlePageSelection} ref={addTaskRef} onClickAddTask={addTask} onClearTask={ClearTask} />
        :
        null
        }
    </>
  );
}

export default App;
