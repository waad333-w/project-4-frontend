import { Link } from 'react-router'

function Navbar({ user, handleLogout }) {
  return (
    <nav>
      <Link to='/'>Home</Link>
      <Link to='/plants'>Explore Plants</Link>
      {user 
      ? 
      (<>
        <Link to='/identify'>Identify Plant</Link>
        <Link to='/my-garden'>My Garden</Link>
      <button onClick={handleLogout}>Sign Out</button>
      </>) : 
      (<>
        <Link to='/sign-up'>Sign Up</Link>
        <Link to='/sign-in'>Sign In</Link>
      </>)}
    </nav>
  )
}

export default Navbar