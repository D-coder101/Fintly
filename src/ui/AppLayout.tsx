import { Outlet } from "react-router";
import Header from "./Header";
import { useEffect, useState } from "react";
// grid h-screen grid-rows-[auto_1fr_auto]

export default function AppLayout() {
  const [headerActive, setHeaderActive] = useState(false);

  //observer to make navbar sticky to top at a certain point
  useEffect(() => {
    const hero = document.querySelector(".hero");
    const header = document.querySelector(".header");
    const headerHeight = header?.getBoundingClientRect().height; //get header height dynamically

    const callbackFunc: IntersectionObserverCallback = (entries) => {
      const [entry] = entries;

      if (!entry.isIntersecting) {
        setHeaderActive(true);
      } else {
        setHeaderActive(false);
      }
    };

    const options: IntersectionObserverInit = {
      root: null,
      rootMargin: `-${headerHeight}px`,
      threshold: 0,
    };

    const headerObserver = new IntersectionObserver(callbackFunc, options);
    headerObserver.observe(hero!);

    return () => headerObserver.disconnect();
  }, []);

  // useEffect(() => {
  //   const header = document.querySelector(".header");
  //   const headerHeight = header?.getBoundingClientRect().height || 80;

  //   const handleScroll = () => {
  //     setHeaderActive(window.scrollY > headerHeight!);
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);

  return (
    <div>
      {/*sticky header */}
      <div
        className={` fixed transition-transform duration-500 top-0 left-0 right-0 z-50 shadow backdrop-blur-sm bg-white/50 ${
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
