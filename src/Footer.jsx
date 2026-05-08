import {
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaBookOpen,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-neutral-800 via-neutral-900 to-black text-gray-300 py-10 px-6 md:px-16 mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand Section */}
        <div>
          <div className="flex items-center mb-4">
            <FaBookOpen size={38} className="text-yellow-400 mr-2" />
            <h4 className="text-xl font-bold text-yellow-400">BookStore</h4>
          </div>
          <p className="text-sm leading-relaxed">
            Welcome to <span className="text-yellow-400 font-semibold">BookStore</span>, 
            where stories come alive. Explore from thousands of titles across 
            genres and find your next great read.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h6 className="uppercase font-semibold text-yellow-400 mb-3 tracking-wide">
            Explore
          </h6>
          <ul className="space-y-2 text-sm">
            {["Home", "Books", "New Arrivals", "Authors", "Blog"].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-yellow-400 transition transform hover:translate-x-1"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h6 className="uppercase font-semibold text-yellow-400 mb-3 tracking-wide">
            Support
          </h6>
          <ul className="space-y-2 text-sm">
            {[
              "Help Center",
              "Terms & Conditions",
              "Privacy Policy",
              "Returns",
              "Feedback",
            ].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-yellow-400 transition transform hover:translate-x-1"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h6 className="uppercase font-semibold text-yellow-400 mb-3 tracking-wide">
            Contact Us
          </h6>
          <p className="text-sm mb-2 flex items-center gap-2">
            <FaPhoneAlt className="text-blue-400" /> +91 8979441567
          </p>
          <p className="text-sm mb-2 flex items-center gap-2">
            <FaEnvelope className="text-red-400" /> MohitRathi@gmail.com
          </p>
          <p className="text-sm mb-3">📍 SaidPur, MODINAGAR, GHAZIABAD, UP 201201</p>
          <div className="flex gap-4 mt-3">
            <a
              href="https://www.linkedin.com/in/mohit-rathi-973229293/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 text-2xl hover:text-yellow-400 transform hover:scale-110 transition-all"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/MohitRathi14"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 text-2xl hover:text-yellow-400 transform hover:scale-110 transition-all"
            >
              <FaGithub />
            </a>
            <a
              href="https://wa.me/919005480916"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 text-2xl hover:text-yellow-400 transform hover:scale-110 transition-all"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-neutral-700 my-8"></div>

      {/* Bottom Bar */}
      <div className="text-center bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-lg py-4 text-sm text-gray-400">
        © {new Date().getFullYear()}{" "}
        <span className="text-yellow-400 font-semibold">BookStore</span> — All Rights Reserved
        <br />
        <span className="text-blue-300">Designed & Crafted with ❤ by </span>
        <span className="text-sky-400 font-semibold">Mohit Rathi</span>
      </div>
    </footer>
  );
}
