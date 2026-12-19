import { Outlet } from "react-router";
import Header from "./Header";
import { useEffect, useState } from "react";
// grid h-screen grid-rows-[auto_1fr_auto]

export default function AppLayout() {
  const [headerActive, setHeaderActive] = useState(false);

  useEffect(() => {
    const header = document.querySelector(".header");
    const headerHeight = header?.getBoundingClientRect().height || 80;

    const handleScroll = () => {
      setHeaderActive(window.scrollY > headerHeight!);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div>
      {/*dynamic header */}
      <div
        className={` fixed transition-transform duration-500 top-0 left-0 right-0 z-50 shadow backdrop-blur-sm ${
          headerActive ? "show " : "hide"
        }`}
      >
        <Header />
      </div>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
