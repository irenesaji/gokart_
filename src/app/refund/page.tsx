"use client";

import {
  FiRefreshCw,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle,
} from "react-icons/fi";

export default function RefundPolicyPage() {
  const policyItems = [
    {
      title: "24-Hour Cancellation Policy",
      description: "Cancel your booking 24 hours before your scheduled session for a full refund.",
      icon: <FiClock />,
    },
    {
      title: "Eligible Bookings",
      description: "All racing packages and group bookings are eligible for refunds if cancelled within the timeframe.",
      icon: <FiCheckCircle />,
    },
    {
      title: "Late Cancellations",
      description: "Cancellations made within 24 hours of your session may be subject to a cancellation fee.",
      icon: <FiXCircle />,
    },
    {
      title: "Processing Time",
      description: "Approved refunds are processed within 5-7 business days to your original payment method.",
      icon: <FiRefreshCw />,
    },
  ];

  const refundSteps = [
    {
      step: 1,
      title: "Contact Us",
      description: "Call us at +91 7022254378 or email us with your booking details.",
    },
    {
      step: 2,
      title: "Provide Booking Information",
      description: "Share your booking reference number and reason for cancellation.",
    },
    {
      step: 3,
      title: "Verification Process",
      description: "Our team verifies your booking and cancellation eligibility within 24 hours.",
    },
    {
      step: 4,
      title: "Refund Issued",
      description: "Approved refunds are processed to your original payment method within 5-7 business days.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* Policy Overview */}
      <section className="relative py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {policyItems.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-red-400 mt-1">{item.icon}</div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Refund Process */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-center">
              How to Request a Refund
            </h2>
            <div className="space-y-4">
              {refundSteps.map((step, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 rounded-2xl p-6 flex items-start gap-4 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Important Notes */}
          <div className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 rounded-2xl p-8 shadow-xl">
            <div className="flex items-start gap-4">
              <FiAlertCircle className="text-red-400 text-3xl flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">
                  Important Information
                </h3>
                <ul className="text-gray-300 space-y-3 leading-relaxed">
                  <li>
                    • Refunds are processed to the original payment method only
                  </li>
                  <li>
                    • Cancellations made 24+ hours in advance receive full refunds
                  </li>
                  <li>
                    • Late cancellations (within 24 hours) may incur a 50% cancellation fee
                  </li>
                  <li>
                    • No-shows are not eligible for refunds
                  </li>
                  <li>
                    • All refund requests are subject to verification and approval
                  </li>
                  <li>
                    • For special events and competitions, different terms may apply
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
