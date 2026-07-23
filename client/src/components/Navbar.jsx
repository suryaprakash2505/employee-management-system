import { Link,NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="flex gap-6">

        <Link to="/">Home</Link>

        <Link to="/login">Login</Link>

        <Link to="/employees">Employees</Link>

      </div>
      <div>
        <h3 className="text-2xl font-bold text-blue-600">EMS</h3>
      </div>
    </nav>
  );
}

export default Navbar;