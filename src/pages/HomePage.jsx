import { Link } from "react-router-dom";
import PageNav from "../components/PageNav";

function HomePage() {
  return (
    <main className=" bg-gradient-to-br from-black via-gray-900 to-green-900 min-h-screen flex flex-col">
      <PageNav />

      {/* Hero Section */}
      <section className="flex flex-col justify-center  max-w-4xl mx-auto px-6 mt-28 md:mt-32 space-y-6 mb-7">
        <h1 className="font-extrabold text-white  text-4xl md:text-6xl leading-tight animate-fadeIn">
          You travel the world.
          <br />
          <span className="text-green-400">LarYab</span> keeps track of your
          adventure
        </h1>

        <h2 className="text-gray-300 text-lg md:text-xl animate-slideUp md:mb-10">
          A world map that tracks your footsteps into every city you dream of.  
          Never forget your wonderful experiences, adventures, and stories to share with friends.
        </h2>

        <div>
          <Link
            to="/app"
            className=" px-6 py-3 text-lg font-bold rounded-md bg-green-500 text-black hover:bg-transparent hover:text-green-400 hover:border hover:border-green-500 transition-all duration-300 animate-bounceSlow"
          >
            Start Tracking Now
          </Link>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
