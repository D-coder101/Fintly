import { AiOutlinePlayCircle } from "react-icons/ai";
import Button from "./Button";
import Logo from "./Logo";
import { Link } from "react-router";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { PiHandPeaceBold } from "react-icons/pi";
import { IoBasketballOutline } from "react-icons/io5";

const links = ["overview", "features", "pricing", "careers", "help", "privacy"];

function Footer() {
  return (
    <footer className="bg-gray-800 py-20 px-6 md:px-10 lg:px-20">
      {/*section 1 */}
      <div className="border-b border-gray-600 pb-10 flex flex-col gap-10 items-center text-center">
        <div className="space-y-4">
          <p className="text-white font-semibold text-2xl md:text-3xl">
            No long-term contracts. No catches. Simple.
          </p>
          <p className="text-gray-200 text-base md:text-lg">
            Start your 30-day free trial. Cancel anytime.
          </p>
        </div>
        <div className="flex gap-3">
          <Button size="lg" variant="primary_outline">
            <AiOutlinePlayCircle className="size-6" />
            View demo
          </Button>
          <Button size="lg">Get started</Button>
        </div>
      </div>
      {/*section 2 */}
      <div className="py-10 flex flex-col gap-10 md:flex-row items-center md:items-start justify-between border-b border-gray-60">
        <div className="space-y-6 flex flex-col items-center md:items-start text-center text-gray-200">
          <Logo />
          <p>
            Design amazing digital experiences that create more happy in the
            world.
          </p>
          <ul className="flex flex-wrap justify-center md:justify-start gap-x-10 gap-y-4 capitalize">
            {links.map((link) => (
              <li key={link} className="hover:text-violet-600">
                <Link to="/">{link}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-white space-y-4">
          <p className="text-center md:text-start">Get the app</p>
          <img src="apple.png" className="" />
          <img src="android.png" className="" />
        </div>
      </div>

      {/*section 3 */}
      <div className="flex flex-col md:flex-row gap-10 items-center justify-between pt-10">
        <p>© {new Date().getFullYear()} Fintly. All rights reserved.</p>
        <span className="flex gap-4 text-xl">
          <FaXTwitter className="hover:text-violet-600 cursor-pointer" />
          <FaLinkedin className="hover:text-violet-600 cursor-pointer" />
          <FaFacebook className="hover:text-violet-600 cursor-pointer" />
          <FaGithub className="hover:text-violet-600 cursor-pointer" />
          <PiHandPeaceBold className="hover:text-violet-600 cursor-pointer" />
          <IoBasketballOutline className="hover:text-violet-600 cursor-pointer" />
        </span>
      </div>
    </footer>
  );
}

export default Footer;
