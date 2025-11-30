import { Routes, Route, Navigate } from "react-router-dom";
import Mobile from "../pages/Mobile";
import PublicLayout from "../layouts/PublicLayout";
import AppLayout from "../layouts/AppLayout";
import Landing from "../pages/Landing";
import About from "../pages/About";
import Security from "../pages/Security";
import ComparePlans from "../pages/ComparePlans";
import Features from "../pages/Features";
import FreeTrialDetails from "../pages/FreeTrialDetails";
import Demo from "../pages/Demo";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import AccountHome from "../pages/AccountHome";
import EditorWorkspace from "../pages/EditorWorkspace";
import AuthGuard from "../components/auth/AuthGuard";
import PhotoEditor from "../pages/PhotoEditor";
import Contact from "../pages/Contact";
import Pricing from "../pages/Pricing";
import CreativityMegaMenu from "../components/nav/CreativityMegaMenu"; 
export default function AppRouter() {
return (
<Routes>
<Route element={<PublicLayout />}>
<Route path="/" element={<Landing />} />
<Route path="/features" element={<Features />} />
<Route path="/mobile" element={<Mobile />} />
<Route path="/plans" element={<ComparePlans />} />
<Route path="/free-trial" element={<FreeTrialDetails />} />
<Route path="/security" element={<Security />} />
  <Route path="/demo" element={<Demo />} />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/photo-editor" element={<PhotoEditor/>} />
<Route path="/contact" element={<Contact/>} />
<Route path="/pricing" element={<Pricing/>} />
<Route path="/creativity-mega-menu" element={<CreativityMegaMenu />} />
  {/* /aibot route and AIChat removed for demo build */}
</Route>
<Route
    element={
      <AuthGuard>
        <AppLayout />
      </AuthGuard>
    }
  >
    <Route path="/app" element={<AccountHome />} />
    <Route path="/editor" element={<EditorWorkspace />} />
  </Route>

  <Route path="*" element={<Navigate to="/" replace />} />
</Routes>
);
}