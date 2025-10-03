import noProjects from "../assets/no-projects.png";
import StyledSection from "./StyledSection";
export default function ProjectStartScreen({onClick}) {
  return (
    <StyledSection>
      {/* Image */}
      <div className="w-20 h-20">
        <img src={noProjects} alt="Not Found" />
      </div>

      <div className="mt-5 mb-7 text-center ">
        <p className="text-xl text-neutral-700 font-bold capitalize mb-5">no projects selected</p>
        <p className="text-neutral-400">Select a project or get started with a new one</p>
      </div>

      {/* Create a project button */}
      <button onClick={() => onClick("addProject")} className="px-4 py-1 bg-neutral-700 text-neutral-400 font-semibold rounded-sm cursor-pointer">Create new project</button>
    </StyledSection>
  );
}
