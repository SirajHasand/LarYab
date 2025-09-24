import PageNav from "../components/PageNav";
import aboutPic from "/about.jpg";

function About() {
  return (
    <main className="bg-gradient-to-br from-black via-gray-800 to-green-900 min-h-screen">
      <PageNav />

      {/* About Section */}
      <section className=" flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto pt-20 px-6 gap-10">
        {/* Image */}
        <div className="md:w-120 flex justify-center animate-slideUp">
          <img
            src={aboutPic}
            alt="About LarYab"
            className="rounded-lg shadow-xl border border-gray-600 hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Text */}
        <div className="md:w-1/2 space-y-6 animate-fadeIn">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            About <span className="text-green-400">LarYab</span>
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
            possimus accusantium tenetur voluptas quisquam quos vel animi,
            tempora quia, enim nesciunt cumque delectus quaerat obcaecati
            distinctio.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Sapiente minus quae illum. Aliquam possimus accusantium tenetur
            voluptas quisquam quos vel animi, tempora quia, enim nesciunt
            cumque delectus quaerat obcaecati distinctio, sapiente minus quae
            illum.
          </p>
        </div>
      </section>
    </main>
  );
}

export default About;
