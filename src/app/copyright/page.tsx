export default function Copyright() {
  return (
    <div className="bg-jetblack text-purewhite font-sans px-6 py-10 md:px-20 lg:px-40">
      <h1 className="text-3xl md:text-4xl font-racing text-rubyred mb-6">
        Copyright Notice
      </h1>

      <p className="mb-6 leading-relaxed text-telegrey">
        © {new Date().getFullYear()} <strong className="text-purewhite">VGO</strong> Go-Karting. All rights reserved.  
        The content, design, graphics, logos, and text on this website are the
        intellectual property of VGO and may not be copied, distributed, or
        reproduced without written permission.
      </p>

      <h2 className="text-2xl font-racing text-rubyred mb-3">Permitted Use</h2>
      <p className="mb-6 text-telegrey">
        You may view and print pages from this site for personal use only. Any
        commercial use without prior consent is strictly prohibited.
      </p>

      <h2 className="text-2xl font-racing text-rubyred mb-3">Trademarks</h2>
      <p className="mb-6 text-telegrey">
        All trademarks, logos, and brand names displayed on this site are the
        property of their respective owners. Unauthorized use may result in
        legal action.
      </p>

      <h2 className="text-2xl font-racing text-rubyred mb-3">Contact Us</h2>
      <p className="text-telegrey">
        For copyright inquiries, please contact{" "}
        <a
          href="mailto:support@vgo.com"
          className="text-rubyred hover:text-telegrey"
        >
          support@vgo.com
        </a>
      </p>
    </div>
  );
}
