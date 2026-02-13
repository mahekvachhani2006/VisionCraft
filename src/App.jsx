import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
import SignInModal from "./Component/SignInModal";

import Banner from "./Component/Banner";
import ElevateLook from "./Component/ElevateLook";
import PerfectFit from "./Component/PerfectFit";
import EyeclicCollection from "./Component/EyeclicCollection";
import PoliceCollection from "./Component/PoliceCollection";
import OpiumCollection from "./Component/OpiumCollection";
import RayBanCollection from "./Component/RayBanCollection";
import CarreraCollection from "./Component/CarreraCollection";
import CalvinKleinCollection from "./Component/CalvinKleinCollection";
import BrandSlider from "./Component/BrandSlider";

import Wishlist from "./Component/Wishlist";
import ContactLenses from "./Component/ContactLenses";
import Checkout from "./Component/Checkout";
import Accessories from "./Component/Accessories";

import MenEyeglasses from "./Component/Eyeglasses/MenEyeglasses";
import WomenEyeglasses from "./Component/Eyeglasses/WomenEyeglasses";
import KidsEyeglasses from "./Component/Eyeglasses/KidsEyeglasses";
import UnisexEyeglasses from "./Component/Eyeglasses/UnisexEyeglasses";
import FullRimEyeglasses from "./Component/Eyeglasses/Full-RimEyeglasses";
import HalfrimEyeglasses from "./Component/Eyeglasses/Half-rimEyeglasses";
import RimlessEyeglasses from "./Component/Eyeglasses/RimlessEyeglasses";

import AviatorEyeglasses from "./Component/Eyeglasses/AviatorEyeglasses";
import CatEyeEyeglasses from "./Component/Eyeglasses/CatEyeEyeglasses";
import ClubmasterEyeglasses from "./Component/Eyeglasses/ClubmasterEyeglasses";
import GeometricEyeglasses from "./Component/Eyeglasses/GeometricEyeglasses";
import NavigatorEyeglasses from "./Component/Eyeglasses/NavigatorEyeglasses";
import OvalEyeglasses from "./Component/Eyeglasses/OvalEyeglasses";
import OversizedEyeglasses from "./Component/Eyeglasses/OversizedEyeglasses";
import RectangleEyeglasses from "./Component/Eyeglasses/RectangleEyeglasses";
import RoundEyeglasses from "./Component/Eyeglasses/RoundEyeglasses";
import SquareEyeglasses from "./Component/Eyeglasses/SquareEyeglasses";
import WayfarerEyeglasses from "./Component/Eyeglasses/WayfarerEyeglasses";

import EyeclicEyeglasses from "./Component/Eyeglasses/EyeclicEyeglasses";
import FilaEyeglasses from "./Component/Eyeglasses/FilaEyeglasses";
import CarreraEyeglasses from "./Component/Eyeglasses/CarreraEyeglasses";
import CalvinKleinEyeglasses from "./Component/Eyeglasses/CalvinKleinEyeglasses";
import GlobusEyeglasses from "./Component/Eyeglasses/GlobusEyeglasses";
import IdeeEyeglasses from "./Component/Eyeglasses/IdeeEyeglasses";
import VogueEyeglasses from "./Component/Eyeglasses/VogueEyeglasses";
import PoliceEyeglasses from "./Component/Eyeglasses/PoliceEyeglasses";
import RayBanEyeglasses from "./Component/Eyeglasses/RayBanEyeglasses";
import TommyHilfigerEyeglasses from "./Component/Eyeglasses/TommyHilfigerEyeglasses";
import RoyalEnfieldEyeglasses from "./Component/Eyeglasses/RoyalEnfieldEyeglasses";
import OpiumEyeglasses from "./Component/Eyeglasses/OpiumEyeglasses";
import KDEyeglasses from "./Component/Eyeglasses/KDEyeglasses";
import EspritEyeglasses from "./Component/Eyeglasses/EspritEyeglasses";
import StepperEyeglasses from "./Component/Eyeglasses/StepperEyeglasses";
import PolaroidEyeglasses from "./Component/Eyeglasses/PolaroidEyeglasses";
import WilliamMorrisEyeglasses from "./Component/Eyeglasses/WilliamMorrisEyeglasses";
import S9Eyeglasses from "./Component/Eyeglasses/S9Eyeglasses";
import IntenseFocusEyeglasses from "./Component/Eyeglasses/IntenseFocusEyeglasses";
import JorgioPremieraEyeglasses from "./Component/Eyeglasses/JorgioPremieraEyeglasses";
import MikaelAnzelEyeglasses from "./Component/Eyeglasses/MikaelAnzelEyeglasses";
import GoldstarEyeglasses from "./Component/Eyeglasses/GoldstarEyeglasses";
import TransmitEyeglasses from "./Component/Eyeglasses/TransmitEyeglasses";
import KidosEyeglasses from "./Component/Eyeglasses/KidosEyeglasses";
import ZigZagEyeglasses from "./Component/Eyeglasses/ZigZagEyeglasses";

import SunglassesRouter from "./Component/Sunglasses/SunglassesRouter";
import ReadingGlassesRouter from "./Component/ReadingGlasses/ReadingGlassesRouter";
import ScreenGlassesRouter from "./Component/ScreenGlasses/ScreenGlassesRouter";

import MenProductDetail from "./Component/Eyeglasses/MenProductDetail";
import WomenProductDetail from "./Component/Eyeglasses/WomenProductDetail";
import KidsProductDetail from "./Component/Eyeglasses/KidsProductDetail";
import UnisexProductDetail from "./Component/Eyeglasses/UnisexProductDetail";
import FullRimProductDetail from "./Component/Eyeglasses/FullRimProductDetail";
import RimlessProductDetail from "./Component/Eyeglasses/RimlessProductDetail";
import HalfRimProductDetail from "./Component/Eyeglasses/HalfRimProductDetail";
import AviatorProductDetail from "./Component/Eyeglasses/AviatorProductDetail";
import CatEyeProductDetail from "./Component/Eyeglasses/CatEyeProductDetail";
import ClubmasterProductDetail from "./Component/Eyeglasses/ClubmasterProductDetail";
import GeometricProductDetail from "./Component/Eyeglasses/GeometricProductDetail";
import NavigatorProductDetail from "./Component/Eyeglasses/NavigatorProductDetail";
import OvalProductDetail from "./Component/Eyeglasses/OvalProductDetail";
import OversizedProductDetail from "./Component/Eyeglasses/OversizedProductDetail";
import RectangleProductDetails from "./Component/Eyeglasses/RectangleProductDetails";
import SquareProductDetail from "./Component/Eyeglasses/SquareProductDetail";
import WayfarerProductDetail from "./Component/Eyeglasses/WayfarerProductDetail";






function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Router>
      <div className="App">
        <Navbar onSignInClick={() => setIsModalOpen(true)} />
        <Routes>
          {/* --- 1. Main Shared Routers (Sunglasses & Reading Glasses) --- */}
          <Route path="/sunglasses/*" element={<SunglassesRouter />} />
          <Route path="/ReadingGlasses/*" element={<ReadingGlassesRouter />} />
          <Route path="/ScreenGlasses/*" element={<ScreenGlassesRouter />} />

          {/* --- 2. Home Route --- */}
          <Route
            path="/"
            element={
              <>
                <Banner />
                <ElevateLook />
                <PerfectFit />
                <EyeclicCollection />
                <PoliceCollection />
                <OpiumCollection />
                <RayBanCollection />
                <CarreraCollection />
                <CalvinKleinCollection />
                <BrandSlider />
                <Footer />
              </>
            }
          />

          {/* --- 3. Eyeglasses Product Categories --- */}
          <Route path="/eyeglasses/men" element={<><MenEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/women" element={<><WomenEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/kids" element={<><KidsEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/unisex" element={<><UnisexEyeglasses /><Footer /></>} />

          {/* --- 4. Eyeglasses Frame Types --- */}
          <Route path="/eyeglasses/full-rim" element={<><FullRimEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/half-rim" element={<><HalfrimEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/rimless" element={<><RimlessEyeglasses /><Footer /></>} />

          {/* --- 5. Eyeglasses Frame Shapes --- */}
          <Route path="/eyeglasses/aviator" element={<><AviatorEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/cat-eye" element={<><CatEyeEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/clubmaster" element={<><ClubmasterEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/geometric" element={<><GeometricEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/navigator" element={<><NavigatorEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/oval" element={<><OvalEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/oversized" element={<><OversizedEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/rectangle" element={<><RectangleEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/round" element={<><RoundEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/square" element={<><SquareEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/wayfarer" element={<><WayfarerEyeglasses /><Footer /></>} />

          {/* --- 6. Eyeglasses Brands --- */}
          <Route path="/eyeglasses/eyeclic" element={<><EyeclicEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/fila" element={<><FilaEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/carrera" element={<><CarreraEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/calvin-klein" element={<><CalvinKleinEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/globus" element={<><GlobusEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/idee" element={<><IdeeEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/vogue" element={<><VogueEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/police" element={<><PoliceEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/ray-ban" element={<><RayBanEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/tommy-hilfiger" element={<><TommyHilfigerEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/royal-enfield" element={<><RoyalEnfieldEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/opium" element={<><OpiumEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/kd" element={<><KDEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/esprit" element={<><EspritEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/stepper" element={<><StepperEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/polaroid" element={<><PolaroidEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/williamMorris" element={<><WilliamMorrisEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/s9" element={<><S9Eyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/intenseFocus" element={<><IntenseFocusEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/jorgioPremiera" element={<><JorgioPremieraEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/mikaelAnzel" element={<><MikaelAnzelEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/goldstar" element={<><GoldstarEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/transmit" element={<><TransmitEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/Kidos" element={<><KidosEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/zigZag" element={<><ZigZagEyeglasses /><Footer /></>} />

          <Route path="/eyeglasses/:category" element={<><MenEyeglasses /><Footer /></>} />
          <Route path="/eyeglasses/:color" element={<><MenEyeglasses /><Footer /></>} />

          {/* product Details */}
          <Route path="/product/:id" element={<><MenProductDetail /><Footer /></>} />
          <Route path="/product/women/:id" element={<><WomenProductDetail /><Footer /></>} />
          <Route path="/product/kids/:id" element={<KidsProductDetail />} />
          <Route path="/product/unisex/:id" element={<UnisexProductDetail />} />
          <Route path="/product/full-rim/:id" element={<FullRimProductDetail />} />
          <Route path="/product/rimless/:id" element={<RimlessProductDetail />} />
          <Route path="/product/halfrim/:id" element={<HalfRimProductDetail />} />
          <Route path="/product/aviator/:id" element={<AviatorProductDetail />} />
          <Route path="/product/cateye/:id" element={<CatEyeProductDetail />} />
          <Route path="/product/clubmaster/:id" element={<ClubmasterProductDetail />} />  
          <Route path="/product/geometric/:id" element={<GeometricProductDetail />} />
          <Route path="/product/navigator/:id" element={<NavigatorProductDetail />} />
          <Route path="/product/oval/:id" element={<OvalProductDetail />} />
          <Route path="/product/oversized/:id" element={<OversizedProductDetail />} />
          <Route path="/product/rectangle/:id" element={<><RectangleProductDetails /><Footer /></>} />
         <Route path="/product/square/:id" element={<><SquareProductDetail /><Footer /></>} />
        <Route path="/product/wayfarer/:id" element={<WayfarerProductDetail />} />










          {/* --- 7. Utility Routes --- */}
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/contact-lenses" element={<><ContactLenses /><Footer /></>} />
          <Route path="/checkout" element={<><Checkout /><Footer /></>} />
          <Route path="/accessories" element={<><Accessories /><Footer /></>} />
        </Routes>

        {/* Global Login Modal */}
        <SignInModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </Router>
  );
}
export default App;
