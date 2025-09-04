import { NavLink, Outlet} from "react-router-dom";

const activateClassLink = (isActive : boolean) => isActive ? "menu__item-active" : "menu__item"

export default function MainMenu() {
  return (
      <div  className="page">
      <nav className="menu">
     <NavLink to="/" className={({ isActive }) =>
          activateClassLink(isActive)
        }>
        Главная
      </NavLink >
     <NavLink to="/drift" className={({ isActive }) =>
          activateClassLink(isActive)
        }>
        Дрифт Такси
      </NavLink >
       <NavLink to="/timeattack" className={({ isActive }) =>
          activateClassLink(isActive)
        }>
        TIME ATTACK
      </NavLink >
       <NavLink to="/forza" className={({ isActive }) =>
          activateClassLink(isActive)
        }>
        FORZA KARTING
      </NavLink >
     </nav>
      <Outlet/>
     </div>
  );
}

 