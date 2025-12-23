import Navbar from "../components/Navbar/Navbar";
import ToTopOfPage from "../components/ui/ToTopOfPage";
import Home from './home/home';

export default function Main() {
  return (
    <div className="container mx-auto px-30 py-6" id="main">
      <Navbar /> 
      <Home />
      <ToTopOfPage />
    </div>
  );
}
