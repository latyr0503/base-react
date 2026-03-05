import { BrowserRouter, NavLink, Route, Routes } from "react-router";
import HomePage from "./components/page/home-page";

type MenuListType = {
  link: string;
  name: string;
};

const MenuList: MenuListType[] = [
  { link: "/", name: "Home" },
  { link: "about", name: "About" },
  { link: "services", name: "Services" },
  { link: "blog", name: "Blog" },
  { link: "contact", name: "Contact" },
];

function App() {
  return (
    <>
      <BrowserRouter>
        <nav className="max-w-3xl py-8 text-3xl font-semibold mx-auto flex justify-between">
          {MenuList.map((menu) => (
            <NavLink
              className={({ isActive }) =>
                isActive ? "text-green-700" : "text-black"
              }
              to={menu.link}
            >
              {menu.name}
            </NavLink>
          ))}
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="about"
            element={
              <div className="flex h-screen items-center justify-center bg-red-900">
                <h1 className="text-center text-7xl text-amber-50">ABOUT</h1>
              </div>
            }
          />
          <Route
            path="services"
            element={
              <div className="flex h-screen items-center justify-center bg-green-900">
                <h1 className="text-center text-7xl text-amber-50">SERVICES</h1>
              </div>
            }
          />
          <Route
            path="contact"
            element={
              <div className="flex h-screen items-center justify-center bg-purple-900">
                <h1 className="text-center text-7xl text-amber-50">CONTACT</h1>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
