import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Ortak Bileşenler
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

// Ana Sayfa
import Home from "./pages/Home";

// Bilgilendirici Sayfalar
import WaterConservation from "./pages/info/WaterConservation";
import ClimateChange from "./pages/info/ClimateChange";
import SustainableTransport from "./pages/info/SustainableTransport";
import EnergyEfficiency from "./pages/info/EnergyEfficiency";
import GreenBuildings from "./pages/info/GreenBuildings";
import ZeroWaste from "./pages/info/ZeroWaste";

// Modül Açıklama Sayfaları
import CarbonInfo from "./pages/info/CarbonInfo";
import GreenMetricInfo from "./pages/info/GreenMetricInfo";
import LeedInfo from "./pages/info/LeedInfo";
import SustainabilityInfo from "./pages/info/SustainabilityInfo";

// Modül Hesaplama Sayfaları
import CarbonFootprintCalculator from "./modules/Carbon/CarbonFootprintCalculator";
import GreenMetricTest from "./modules/GreenMetric/GreenMetricCalculator";
import SummaryView from "./modules/GreenMetric/SummaryView";
import LeedTest from "./modules/Leed/LeedCalculator";
import SustainabilityTest from "./modules/Sustainability/SustainabilityTest";

// Giriş / Kayıt Sayfaları
import LoginForm from "./Auth/LoginForm";
import RegisterForm from "./Auth/RegisterForm";

// Diğer Sayfalar
import Counters from "./pages/Counters";
import FAQ from "./pages/FAQ";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import Cookies from "./pages/Cookies";

// Profil & Geçmiş
import Profile from "./pages/Profile";
import History from "./pages/History";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px" }}>
        <Routes>
          {/* Anasayfa */}
          <Route path="/" element={<Home />} />

          {/* Bilgilendirme Sayfaları */}
          <Route path="/info/water" element={<WaterConservation />} />
          <Route path="/info/climate" element={<ClimateChange />} />
          <Route path="/info/transport" element={<SustainableTransport />} />
          <Route path="/info/efficiency" element={<EnergyEfficiency />} />
          <Route path="/info/buildings" element={<GreenBuildings />} />
          <Route path="/info/zerowaste" element={<ZeroWaste />} />

          {/* Modül Açıklama Sayfaları */}
          <Route path="/info/carbon" element={<CarbonInfo />} />
          <Route path="/info/greenmetric" element={<GreenMetricInfo />} />
          <Route path="/info/leed" element={<LeedInfo />} />
          <Route path="/info/sustainability" element={<SustainabilityInfo />} />

          {/* Modül Hesaplama Sayfaları */}
          <Route path="/carbon" element={<CarbonFootprintCalculator />} />
          <Route path="/greenmetric" element={<GreenMetricTest />} />
          <Route path="/greenmetric/summary" element={<SummaryView />} />
          <Route path="/leed" element={<LeedTest />} />
          <Route path="/sustainability" element={<SustainabilityTest />} />

          {/* Profil & Geçmiş */}
          <Route path="/profile" element={<Profile />} />
          <Route path="/history" element={<History />} />

          {/* Giriş / Kayıt */}
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />

          {/* Diğer */}
          <Route path="/counters" element={<Counters />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<Cookies />} />
        </Routes>
      </div>

      <Footer />
    </Router>
  );
}

export default App;