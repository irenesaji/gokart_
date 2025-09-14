export default function PrivacyPolicy() {
  return (
    <div className="bg-jetblack text-purewhite font-sans px-6 py-10 md:px-20 lg:px-40">
      <h1 className="text-3xl md:text-4xl font-racing text-rubyred mb-6">
        Privacy Policy
      </h1>

      <p className="mb-6 leading-relaxed text-telegrey">
        At <strong className="text-purewhite">VGO</strong>, we are committed to
        protecting the privacy and personal information of our customers. This
        Privacy Policy explains how we collect, use, and safeguard your data
        through our website, mobile app, and associated booking or service
        platforms.
      </p>

      <h2 className="text-2xl font-racing text-rubyred mb-3">
        1. Information We Collect
      </h2>
      <ul className="list-disc list-inside mb-6 space-y-1 text-telegrey">
        <li>Full Name</li>
        <li>Phone Number</li>
        <li>Email Address</li>
        <li>Date of Birth (if applicable)</li>
        <li>Booking / Order Details</li>
        <li>
          Payment & Transaction Details (excluding sensitive card information)
        </li>
      </ul>
      <p className="mb-6 text-telegrey">
        We collect this information when you create an account, make a
        booking/order, subscribe to updates, or provide feedback.
      </p>

      <h2 className="text-2xl font-racing text-rubyred mb-3">
        2. How We Use Your Information
      </h2>
      <ul className="list-disc list-inside mb-6 space-y-1 text-telegrey">
        <li>To confirm and manage your bookings/orders</li>
        <li>To send confirmations, reminders, and updates</li>
        <li>To provide service updates and offers (if opted in)</li>
        <li>To improve our services and user experience</li>
      </ul>
      <p className="mb-6 text-telegrey">
        <strong className="text-purewhite">Note:</strong> We do not sell or rent
        your personal data without consent.
      </p>

      <h2 className="text-2xl font-racing text-rubyred mb-3">3. Data Security</h2>
      <ul className="list-disc list-inside mb-6 space-y-1 text-telegrey">
        <li>Encrypted and secure storage of data</li>
        <li>Restricted access to authorized personnel</li>
        <li>Industry-standard SSL and firewall protection</li>
      </ul>

      <h2 className="text-2xl font-racing text-rubyred mb-3">
        4. Marketing Communication
      </h2>
      <p className="mb-3 text-telegrey">
        If you opt-in, we may send promotional updates via email, SMS, or
        WhatsApp.
      </p>
      <p className="mb-2 text-telegrey">You may unsubscribe by:</p>
      <ul className="list-disc list-inside mb-6 space-y-1 text-telegrey">
        <li>Clicking the “unsubscribe” link in our emails</li>
        <li>Emailing support@vgo.com</li>
        <li>Calling +91 XXXXX XXXXX</li>
        <li>Changing preferences in your account settings</li>
      </ul>

      <h2 className="text-2xl font-racing text-rubyred mb-3">5. Policy Updates</h2>
      <p className="mb-6 text-telegrey">
        This Privacy Policy may be updated periodically. The latest version will
        be available on our website/app.
      </p>

      <h2 className="text-2xl font-racing text-rubyred mb-3">Contact Us</h2>
      <p className="mb-1 text-telegrey">
        Email:{" "}
        <a
          href="mailto:support@vgo.com"
          className="text-rubyred hover:text-telegrey"
        >
          support@vgo.com
        </a>
      </p>
      <p className="text-telegrey">Phone: +91 XXXXX XXXXX</p>
    </div>
  );
}
