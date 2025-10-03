

export default function Copyright() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans px-6 py-10 md:px-20 lg:px-40">
      <h1 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
        Copyright Notice
      </h1>

      <p className="mb-6 leading-relaxed text-gray-300">
        © {new Date().getFullYear()} <strong className="text-white">VGO</strong> Go-Karting. All rights reserved.  
        The content, design, graphics, logos, and text on this website are the
        intellectual property of VGO and may not be copied, distributed, or
        reproduced without written permission.
      </p>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">Permitted Use</h2>
      <p className="mb-6 text-gray-300">
        You may view and print pages from this site for personal use only. Any
        commercial use without prior consent is strictly prohibited.
      </p>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">Trademarks</h2>
      <p className="mb-6 text-gray-300">
        All trademarks, logos, and brand names displayed on this site are the
        property of their respective owners. Unauthorized use may result in
        legal action.
      </p>

      <h2 className="text-2xl font-semibold text-red-600 mb-3">Contact Us</h2>
      <p className="text-gray-300">
        For copyright inquiries, please contact{" "}
        <a
          href="mailto:support@vgo.com"
          className="text-red-600 hover:text-gray-300"
        >
          support@vgo.com
        </a>
      </p>
    </div>
  );
}
