
import { BrowserRouter , Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Profile from "./pages/Profile/Profile";
import NavigateExample from "./pages/NavigateExample";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import UserSearch from "./pages/UserSearch";
import ProfileDetails from "./pages/Profile/ProfileDetails";
import ProfileActivity from "./pages/Profile/ProfileActivity";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/navigate-example" element={<NavigateExample />} />
        <Route path="/search-user" element={<UserSearch />} />

        {/* NESTED ROUTES */}
        <Route path="/profile/:username" element={<Profile />}>
          <Route path="details" element={<ProfileDetails />} />
          <Route path="activity" element={<ProfileActivity />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

