import StyledSection from "./StyledSection";

export default function ProjectDetails({
  info,
  projectName,
  onDelete,
  onChangePage,
  onClickAddTask,
  ref,
  onClearTask,
}) {
  let title, description, date;
  // Variables
  if (Object.keys(info).length > 0) {
    title = info[projectName].title;
    description = info[projectName].description;
    date = info[projectName].date;
  }
  // End of variables

  // Functions

  return (
    <StyledSection>
      {/* Project name and delete button */}
      <div className="flex justify-between w-full">
        <p className="text-neutral-600 font-bold capitalize text-3xl mb-3">
          {title}
        </p>
        <button
          onClick={() => {
            onDelete();
            onChangePage("projectStartScreen");
          }}
          className="text-neutral-600 cursor-pointer"
        >
          Delete
        </button>
      </div>

      {/* Date and description of the project */}
      <div className="w-full">
        <p className="text-neutral-400 mb-4">{date}</p>
        <p className="mt-3">{description}</p>
      </div>
      <hr className="w-full my-3 h-1 bg-neutral-300 border-0"></hr>

      {/* Tasks of the project */}
      <div className="w-full mb-2">
        <p className="font-bold capitalize text-3xl mb-3">Tasks</p>

        {/* Add task */}
        <div className="mb-3">
          <input
            ref={ref}
            className="w-80 bg-neutral-200 outline-0 p-1 focus:border-blue-800 focus:border-2 rounded-sm"
            type="text"
          />
          <button onClick={onClickAddTask} className="cursor-pointer ms-5">
            Add Task
          </button>
        </div>

        {/* Projects */}
        {info[title].tasks.length > 0 ? (
          <div className="mt-3 bg-neutral-100 py-5 px-3 rounded-md">
            {info[title].tasks.map((task, ind) => (
              <div className="flex justify-between not-last-of-type:mb-5" key={ind}>
                <p value={task}>{task}</p>
                <button onClick={() => onClearTask(task)} className="cursor-pointer">Clear</button>
              </div>
            ))}
          </div>
        ) : <p>No Tasks Yet</p>}
      </div>
    </StyledSection>
  );
}
