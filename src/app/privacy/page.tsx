
export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans px-6 py-10 md:px-20 lg:px-40">
      <h1 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
        Privacy Policy
      </h1>

      <p className="mb-6 leading-relaxed text-gray-300">
        At <strong className="text-white">VGO</strong>, we are committed to
        protecting the privacy and personal information of our customers. This
        Privacy Policy explains how we collect, use, and safeguard your data
        through our website, mobile app, and associated booking or service
        platforms.
      </p>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">
        1. Information We Collect
      </h2>
      <ul className="list-disc list-inside mb-6 space-y-1 text-gray-300">
        <li>Full Name</li>
        <li>Phone Number</li>
        <li>Email Address</li>
        <li>Date of Birth (if applicable)</li>
        <li>Booking / Order Details</li>
        <li>Payment & Transaction Details (excluding sensitive card information)</li>
      </ul>
      <p className="mb-6 text-gray-300">
        We collect this information when you create an account, make a
        booking/order, subscribe to updates, or provide feedback.
      </p>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">
        2. How We Use Your Information
      </h2>
      <ul className="list-disc list-inside mb-6 space-y-1 text-gray-300">
        <li>To confirm and manage your bookings/orders</li>
        <li>To send confirmations, reminders, and updates</li>
        <li>To provide service updates and offers (if opted in)</li>
        <li>To improve our services and user experience</li>
      </ul>
      <p className="mb-6 text-gray-300">
        <strong className="text-white">Note:</strong> We do not sell or rent
        your personal data without consent.
      </p>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">3. Data Security</h2>
      <ul className="list-disc list-inside mb-6 space-y-1 text-gray-300">
        <li>Encrypted and secure storage of data</li>
        <li>Restricted access to authorized personnel</li>
        <li>Industry-standard SSL and firewall protection</li>
      </ul>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">
        4. Marketing Communication
      </h2>
      <p className="mb-3 text-gray-300">
        If you opt-in, we may send promotional updates via email, SMS, or WhatsApp.
      </p>
      <p className="mb-2 text-gray-300">You may unsubscribe by:</p>
      <ul className="list-disc list-inside mb-6 space-y-1 text-gray-300">
        <li>Clicking the “unsubscribe” link in our emails</li>
        <li>
          Emailing{" "}
          <a
            href="mailto:support@vgo.com"
            className="text-red-600 hover:text-gray-300"
          >
            support@vgo.com
          </a>
        </li>
        <li>Calling +91 XXXXX XXXXX</li>
        <li>Changing preferences in your account settings</li>
      </ul>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">5. Policy Updates</h2>
      <p className="mb-6 text-gray-300">
        This Privacy Policy may be updated periodically. The latest version will
        be available on our website/app.
      </p>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">Contact Us</h2>
      <p className="mb-1 text-gray-300">
        Email:{" "}
        <a
          href="mailto:support@vgo.com"
          className="text-red-600 hover:text-gray-300"
        >
          support@vgo.com
        </a>
      </p>
      <p className="text-gray-300">Phone: +91 XXXXX XXXXX</p>
    </div>
  );
}
