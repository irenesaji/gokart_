export default function FAQ() {
  return (
    <div className="min-h-screen bg-jetblack text-purewhite py-12 px-6 font-sans">
      <h1 className="text-4xl md:text-5xl font-racing text-rubyred text-center mb-12">
        Frequently Asked Questions
      </h1>

      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-jetblack border border-telegrey/30 rounded-2xl p-6 shadow-md hover:border-rubyred transition">
          <h3 className="text-xl font-racing text-rubyred mb-3">
            What is VGO Gokarting?
          </h3>
          <p className="text-telegrey leading-relaxed">
            VGO Gokarting offers thrilling go-kart racing experiences for all ages!
          </p>
        </div>

        <div className="bg-jetblack border border-telegrey/30 rounded-2xl p-6 shadow-md hover:border-rubyred transition">
          <h3 className="text-xl font-racing text-rubyred mb-3">
            Do I need prior experience?
          </h3>
          <p className="text-telegrey leading-relaxed">
            No! Our tracks are designed for both beginners and experts.
          </p>
        </div>

        <div className="bg-jetblack border border-telegrey/30 rounded-2xl p-6 shadow-md hover:border-rubyred transition">
          <h3 className="text-xl font-racing text-rubyred mb-3">
            Is safety gear provided?
          </h3>
          <p className="text-telegrey leading-relaxed">
            Yes, helmets and other safety equipment are included.
          </p>
        </div>

        <div className="bg-jetblack border border-telegrey/30 rounded-2xl p-6 shadow-md hover:border-rubyred transition">
          <h3 className="text-xl font-racing text-rubyred mb-3">
            Can I host events?
          </h3>
          <p className="text-telegrey leading-relaxed">
            Absolutely! We host birthdays, corporate events, and more.
          </p>
        </div>
      </div>
    </div>
  );
}
