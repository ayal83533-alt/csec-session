import { NavLink } from "react-router-dom";
function Navbar(){
    const linkstyle = ({isActive}) =>
         `px-4 py-2 rounded-lg font-medium transiton
          ${isActive ? "bg-green-700 text-white" 
                     : "hover:bg-green-50 text-gray-600 hover:text-green-700"}
         `;
    return (
      <nav className="bg-white fixed top-0 w-full shadow-sm">
        <div className="max-w-6xl mx-auto px-5 py-4  flex justify-between items-center">
            <h1 className="text-2xl font-bold text-green-700">MyBlog</h1>
        <div className="flex gap-5">
           <NavLink to="/" end className={linkstyle}>Home</NavLink>
           <NavLink to="/new" className={linkstyle}>New Post</NavLink>
           <NavLink to="/about" className={linkstyle}>About</NavLink>
         </div>
        </div>
      </nav>
    );

}
export default Navbar;