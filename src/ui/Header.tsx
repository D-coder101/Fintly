import { IoClose } from "react-icons/io5";
import Button from "./Button";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import { useState } from "react";
import DropDown from "./Dropdown";
import { RiMenu2Line } from "react-icons/ri";

const links = [
  { label: "Product", path: "product" },
  { label: "Features", path: "features" },
  { label: "Pricing", path: "pricing" },
  { label: "Testimonies", path: "testimonies" },
];

export default function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleDropdown = () => setIsDropdownOpen(false);

  return (
    <header className="header">
      <div className="mx-auto w-[95%] md:max-w-7xl flex items-center justify-between py-3">
        <Logo />
        <NavLinks />
        <div className="md:flex gap-1.5 hidden">
          <Button size="md" variant="primary_no_outline">
            Login
          </Button>
          <Button size="md" className="hover:-translate-y-0.5">
            Sign up
          </Button>
        </div>
        {/*dropdown trigger */}
        <button
          onClick={() => setIsDropdownOpen((curr) => !curr)}
          className="btn md:hidden focus:outline-none border border-gray-300 text-gray-600 rounded-lg p-2 text-2xl"
        >
          {!isDropdownOpen ? <RiMenu2Line /> : <IoClose />}
        </button>
      </div>

      {/*dropdown content */}
      <DropDown
        links={links}
        isDropdownOpen={isDropdownOpen}
        onDropdown={handleDropdown}
      />
    </header>
  );
}
