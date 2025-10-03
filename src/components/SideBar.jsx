export default function SideBar({ onClick, projectsInfo, onProjectClick }) {
  
  return (
    <>
      <h2 className="uppercase text-white font-bold text-xl mb-8">
        Your projects
      </h2>

      {/* Add project button */}
      <button
        onClick={() => onClick("addProject")}
        className="capitalize px-3 py-1 bg-neutral-700 text-neutral-400 font-semibold rounded-sm mb-10 cursor-pointer duration-500 hover:bg-neutral-600"
      >
        + Add project
      </button>

      {/* Projects */}
      <div className="w-full">
        {Object.keys(projectsInfo).map((project, ind) => (
          <button
            value={project}
            onClick={(e) => {
              onClick("projectDetails");
              onProjectClick(e);
            }
          }

            className="w-full text-white text-left cursor-pointer p-1 mb-5 rounded-sm capitalize"
            key={ind}
          >
            {project}
          </button>
        ))}
      </div>
    </>
  );
}
