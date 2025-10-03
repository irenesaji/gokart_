

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans px-6 py-10 md:px-20 lg:px-40">
      <h1 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
        Terms & Conditions
      </h1>

      <p className="mb-6 leading-relaxed text-gray-300">
        Welcome to <strong className="text-white">VGO</strong> Go-Karting.
        By accessing or using our services, you agree to the following terms
        and conditions. Please read them carefully.
      </p>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">1. Eligibility</h2>
      <p className="mb-6 text-gray-300">
        Participants must meet the minimum age and height requirements set by
        VGO. Proper identification may be requested.
      </p>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">2. Safety Rules</h2>
      <ul className="list-disc list-inside mb-6 space-y-1 text-gray-300">
        <li>Helmets and safety gear must be worn at all times.</li>
        <li>Follow staff instructions strictly.</li>
        <li>No reckless or dangerous driving is permitted.</li>
      </ul>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">3. Payments</h2>
      <p className="mb-6 text-gray-300">
        All bookings must be paid in full before participation. Payments are
        non-refundable unless otherwise stated.
      </p>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">4. Liability</h2>
      <p className="mb-6 text-gray-300">
        VGO is not responsible for personal injuries or loss of belongings
        during activities, except where required by law.
      </p>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">5. Amendments</h2>
      <p className="mb-6 text-gray-300">
        These terms may be updated from time to time. The latest version will
        always be available on our website.
      </p>
    </div>
  );
}
