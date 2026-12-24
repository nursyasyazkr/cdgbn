import rowletIcon from "./rowletIcon.js"

// function showTeamHelp() {
//   alert("Select the Pokemon you want on your team.");
// }

export default function Header() {
  return (
    <header className="rounded-2xl bg-rowlet-tan px-6 py-3">
      {/* <p className="mb-2 inline-block rounded-full bg-rowlet-orange px-3 py-1 text-sm font-semibold text-white">Session 50</p> */}
      <div className="flex items-center gap-4">
        <img src={rowletIcon} alt="" className="h-16 w-16 object-contain" />
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Kanto Training Planner
        </h1>
      </div>
      {/* <div className="mt-4 flex flex-wrap items-center gap-4">
        <button className="cursor-pointer rounded-lg bg-rowlet-orange px-4 py-2 font-semibold text-white" type="button" href="#roster">Explore</button>
        <button className="cursor-pointer rounded-lg bg-rowlet-orange px-4 py-2 font-semibold text-white" type="button" onClick={showTeamHelp}>Team Help</button>
      </div> */}
    </header>
  );
}