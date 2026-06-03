import { Switch, Route, Router as WouterRouter } from "wouter";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Team from "./pages/Team";
import Clients from "./pages/Clients";
import Careers from "./pages/Careers";
import CentreOfExcellence from "./pages/CentreOfExcellence";
import Training from "./pages/coe/Training";
import Placement from "./pages/coe/Placement";
import Acceleration from "./pages/coe/Acceleration";
import TailoredSolution from "./pages/coe/TailoredSolution";
import TechnicalExcellence from "./pages/coe/TechnicalExcellence";
import ReliableSupport from "./pages/coe/ReliableSupport";
import ClientCentric from "./pages/coe/ClientCentric";
import Solutions from "./pages/Solutions";
import SeniorCareSecurity from "./pages/SeniorCareSecurity";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

function Router() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="min-h-screen">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/team" component={Team} />
          <Route path="/clients" component={Clients} />
          <Route path="/careers" component={Careers} />
          <Route path="/centre-of-excellence" component={CentreOfExcellence} />
          <Route path="/centre-of-excellence/training-coaching" component={Training} />
          <Route path="/centre-of-excellence/placement" component={Placement} />
          <Route path="/centre-of-excellence/acceleration" component={Acceleration} />
          <Route path="/centre-of-excellence/tailored-solution" component={TailoredSolution} />
          <Route path="/centre-of-excellence/technical-excellence" component={TechnicalExcellence} />
          <Route path="/centre-of-excellence/reliable-support" component={ReliableSupport} />
          <Route path="/centre-of-excellence/client-centric-approach" component={ClientCentric} />
          <Route path="/solutions" component={Solutions} />
          <Route path="/senior-care-security" component={SeniorCareSecurity} />
          <Route path="/resources" component={Resources} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
    </AppProvider>
  );
}

export default App;
