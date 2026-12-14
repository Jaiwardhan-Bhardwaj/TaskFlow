import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-white border-t mt-10">
      <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">

        {/* brand */}
        <div>
          <h2 className="font-bold text-xl text-[#5c3eee]">TaskFlow</h2>
          <p className="text-gray-500 text-sm mt-2">
            Manage your tasks, stay on track.
          </p>
        </div>

        {/* quick links */}
        <div className="flex flex-col gap-2 text-gray-600">
          <h3 className="font-semibold text-gray-800">Quick Links</h3>
          <Link to="/" className="hover:text-[#5c3eee]">Home</Link>
          <Link to="/login" className="hover:text-[#5c3eee]">Login</Link>
          <Link to="/signup" className="hover:text-[#5c3eee]">Sign up</Link>
        </div>

        {/* contact */}
        <div>
          <h3 className="font-semibold text-gray-800">Connect</h3>
          <div className="flex gap-4 justify-center md:justify-start mt-2 text-2xl text-gray-600">
            <a href="https://github.com/jaiwardhan-bhardwaj" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#5c3eee]"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/jaiwardhan-bhardwaj/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[#5c3eee]"><FaLinkedin /></a>
            <a href="mailto:bhardwajjaiwardhan@gmail.com" aria-label="Email" className="hover:text-[#5c3eee]"><FaEnvelope /></a>
          </div>
        </div>
      </div>

      {/* copyright */}
      <p className="text-center text-gray-500 text-sm py-4 border-t">
        © 2026 TaskFlow. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;