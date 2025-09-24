import PageNav from "../components/PageNav";
import pricing from "/pricing.jpg";

function Pricing() {
  return (
    <main className="bg-gradient-to-br from-black via-gray-800 to-green-900 min-h-screen">
      <PageNav />

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto pt-25 px-6 gap-10">
        {/* Text */}
        <div className="space-y-6 md:w-1/2 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Simple pricing.
            <br /> Just <span className="text-green-400">$9/month</span>
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Aliquam possimus accusantium tenetur voluptas quisquam quos vel 
            animi, tempora quia, enim nesciunt cumque delectus quaerat obcaecati distinctio. 
          </p>
          <button className="px-6 py-3 bg-green-500 text-black font-semibold rounded-md hover:bg-transparent hover:text-green-400 hover:border hover:border-green-500 transition-all duration-300 animate-bounceSlow">
            Get Started
          </button>
        </div>

        {/* Image */}
        <div className="md:w-1/2 flex justify-center animate-slideUp">
          <img
            src={pricing}
            alt="Pricing"
            className="rounded-lg shadow-xl border border-gray-600 hover:scale-105 transition-transform duration-500"
          />
        </div>
      </section>
    </main>
  );
}

export default Pricing;
