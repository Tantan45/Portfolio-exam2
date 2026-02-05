import Routing from "./components/Routing";

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05010b] text-white font-['Space Grotesk']">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-[-140px] h-96 w-96 rounded-full bg-fuchsia-500/35 blur-[130px]" />
        <div className="absolute -top-24 right-[-140px] h-96 w-96 rounded-full bg-cyan-400/30 blur-[130px]" />
        <div className="absolute bottom-[-140px] left-[35%] h-[26rem] w-[26rem] rounded-full bg-lime-400/25 blur-[150px]" />
      </div>
      <div className="relative z-10">
        <Routing />
      </div>
    </div>
  );
}

export default App;
