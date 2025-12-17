import Navbar from "../components/Navbar/Navbar";
import Home from './home/home';
import Works from "../components/Works/Works";

export default function Main() {
  return (
    <div className="container mx-auto px-30">
      <Navbar /> 
      <Home />
    </div>
  );
}
