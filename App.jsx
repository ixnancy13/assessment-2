import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Product from "./pages/Product";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/product/:id" element={<Product />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;


/** create a single react appliaction that demonnistrate basic client side routing uisng react-router dom,the goal isto underatand
 * how the url map to componoents and how dynamic routing works..
 * 
 * requirements
 * 1.app setup
 * -create a react appliaction
 * --install and use -router dom
 * --use browser -router ,router and route
 * 
 * 2.page to implements.
 * home.page
 * <url: />display text-home page
 * 
 * about page 
 * url./ 
 * display text [age 
 * 
 * product page (dynamic route)
 * url pattern:/ product:/id 
 * display the product id from the url
 * explames:
 * //product/101 ->product id-101  
 * /product/ shoes-> product d:shoes
 *   not found page 
 *  displayed when the user entres an invalid url 
 * show message -404 page not found 
 * 
 * 3.navigation --use react ruter navigation to move between pages
 * --add line on the home page to the about apage and product page 
 */