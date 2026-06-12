import Link from "next/link";

const footerLinks = {
  Services: ["Branding", "Web Design", "UI/UX Design", "Digital Strategy", "Content Creation"],
  Company: ["About Us", "Our Work", "Careers", "Blog", "Press"],
  Support: ["FAQ", "Contact", "Privacy Policy", "Terms of Service"],
};

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="#hero" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-xs">
                VC
              </div>
              <span className="font-display text-lg font-bold text-white">
                Vision<span className="text-accent-400">Craft</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              We craft bold digital experiences that elevate brands and captivate audiences worldwide.
            </p>
            <div className="flex gap-3">
              {["TW", "LI", "IG", "DB"].map((s) => (
                <span
                  key={s}
                  className="w-9 h-9 rounded-full bg-gray-800 hover:bg-accent-500 text-xs font-semibold text-gray-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l}>
                    <Link
                      href="#"
                      className="text-sm hover:text-accent-400 transition-colors"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} VisionCraft Agency. All rights reserved.</p>
          <p>
            Crafted with <span className="text-red-500">&hearts;</span> by the VisionCraft team
          </p>
        </div>
      </div>
    </footer>
  );
}
