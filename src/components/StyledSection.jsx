export default function StyledSection({ children }) {
  return (
    <section className="flex flex-col flex-1 justify-center items-center ps-10 pe-30">
      {children}
    </section>
  );
}
