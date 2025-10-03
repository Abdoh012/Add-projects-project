import StyledSection from "./StyledSection";

export default function AddProjectForm({ onPageSelection, onSaveData, title, description, date }) {
  return (
    <StyledSection>
    {/* Save and cancel buttons */}
      <div className="flex justify-end w-full">
        <button onClick={() => onPageSelection("projectStartScreen")} className="me-5 cursor-pointer">Cancel</button>
        <button onClick={() => {
          onPageSelection("projectStartScreen");
          onSaveData();
        }
          } className="bg-black px-5 py-1 text-white rounded-sm cursor-pointer">
          Save
        </button>
      </div>

      {/* Data form */}
      <div className="w-full">
        <form action="">
          {/* Title Field */}
          <div className="w-full mb-2">
            <label className="mb-1 uppercase text-neutral-600 font-bold block">Title</label>
            <input ref={title} type="text" className="bg-neutral-200 w-full rounded-sm p-1 focus:outline-0 focus:border-b-3" />
          </div>

          {/* Description Field */}
          <div className="w-full mb-2">
            <label className="mb-1 uppercase text-neutral-600 font-bold block">Description</label>
            <textarea ref={description} type="text" className="bg-neutral-200 w-full rounded-sm p-1 resize-none focus:outline-0 focus:border-b-3" />
          </div>

          {/* Date Field */}
          <div className="w-full mb-2">
            <label className="mb-1 uppercase text-neutral-600 font-bold block">due date</label>
            <input ref={date} type="date" className="bg-neutral-200 w-full rounded-sm p-1 focus:outline-0 focus:border-b-3" />
          </div>
        </form>
      </div>
    </StyledSection>
  );
}
