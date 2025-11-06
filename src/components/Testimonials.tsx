
export default function Testimonials() {
  return (
    <section className="space-y-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
          What Our Racers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {/* Testimonial 1 */}
        <div className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 p-6 rounded-2xl space-y-4 transition-all duration-300">
            <div className="flex items-center space-x-3">
            <img
                src="/testimonials/pfp1.png"
                alt="Anush Shetty"
                className="h-12 w-12 rounded-full object-cover border-2 border-red-500/50"
            />
            <div>
                <p className="font-semibold text-white">Anush Shetty</p>
                <p className="text-sm text-gray-300">Professional Racer</p>
            </div>
            </div>
            <p className="text-gray-200 italic leading-relaxed">
              "The best track in the city! The karts are well-maintained and the staff is super helpful."
            </p>
        </div>

        {/* Testimonial 2 */}
        <div className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 p-6 rounded-2xl space-y-4 transition-all duration-300">
            <div className="flex items-center space-x-3">
            <img
                src="/testimonials/pfp2.png"
                alt="Arya Bhat"
                className="h-12 w-12 rounded-full object-cover border-2 border-red-500/50"
            />
            <div>
                <p className="font-semibold text-white">Arya Bhat</p>
                <p className="text-sm text-gray-300">First-time Racer</p>
            </div>
            </div>
            <p className="text-gray-200 italic leading-relaxed">
              "I was nervous at first but the instructors made me feel so comfortable. Can't wait to come back!"
            </p>
        </div>

        {/* Testimonial 3 */}
        <div className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 p-6 rounded-2xl space-y-4 transition-all duration-300">
            <div className="flex items-center space-x-3">
            <img
                src="/testimonials/pfp3.png"
                alt="Soham Parekh"
                className="h-12 w-12 rounded-full object-cover border-2 border-red-500/50"
            />
            <div>
                <p className="font-semibold text-white">Soham Parekh</p>
                <p className="text-sm text-gray-300">CEO of Infosys</p>
            </div>
            </div>
            <p className="text-gray-200 italic leading-relaxed">
              "We booked for a team outing and everyone had a blast. Great for team building!"
            </p>
        </div>
        </div>
    </section>
  );
}