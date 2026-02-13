import React from "react";
import { Routes, Route } from "react-router-dom";
import Footer from "../Footer";

// Components Import
import MenSunglasses from "./MenSunglasses";
import WomensSunglasses from "./WomenSunglasses";
import KidsSunglasses from "./KidsSunglasses";
import UnisexSunglasses from "./UnisexSunglasses";
import Aviator from "./Aviator";
import Clubmaster from "./Clubmaster";
import GeometricSunglasses from "./GeometricSunglasses";
import NavigatorSunglasses from "./NavigatorSunglasses";
import OvalSunglasses from "./OvalSunglasses";
import RectangleSunglasses from "./RectangleSunglasses";
import RoundSunglasses from "./RoundSunglasses";
import SquareSunglasses from "./SquareSunglasses";
import WayfarerSunglasses from "./WayfarerSunglasses";
import FullRimSunglasses from "./Full-RimSunglasses";
import HalfRimSunglasses from "./Half-rimSunglasses";
import CarreraSunglasses from "./CarreraSunglasses";
import FilaSunglasses from "./FilaSunglasses";
import IdeeSunglasses from "./IdeeSunglasses";
import ImageSunglasses from "./ImageSunglasses";
import IntenseFocusSunglasses from "./IntenseFocusSunglasses";
import OpiumSunglasses from "./OpiumSunglasses";
import PoliceSunglasses from "./PoliceSunglasses";
import RayBanSunglasses from "./RayBanSunglasses";
import RoyalEnfieldSunglasses from "./RoyalEnfieldSunglasses";

const SunglassesRouter = () => {
  return (
    <Routes>
      {/* Gender Routes */}
      <Route path="men" element={<><MenSunglasses /><Footer /></>} />
      <Route path="women" element={<><WomensSunglasses /><Footer /></>} />
      <Route path="kids" element={<><KidsSunglasses /><Footer /></>} />
      <Route path="unisex" element={<><UnisexSunglasses /><Footer /></>} />

      {/* Frame Shape Routes */}
     <Route path="aviator" element={<><Aviator /><Footer /></>} />
      <Route path="clubmaster" element={<><Clubmaster /><Footer /></>} />
      <Route path="geometric" element={<><GeometricSunglasses /><Footer /></>} />
      <Route path="navigator" element={<><NavigatorSunglasses /><Footer /></>} />
      <Route path="oval" element={<><OvalSunglasses /><Footer /></>} />
      <Route path="rectangle" element={<><RectangleSunglasses /><Footer /></>} />
      <Route path="round" element={<><RoundSunglasses /><Footer /></>} />
      <Route path="square" element={<><SquareSunglasses /><Footer /></>} />
      <Route path="wayfarer" element={<><WayfarerSunglasses /><Footer /></>} />

      {/* Frame Type Routes */}
      <Route path="full-rim" element={<><FullRimSunglasses /><Footer /></>} />
      <Route path="half-rim" element={<><HalfRimSunglasses /><Footer /></>} />

      {/* Brand Routes */}
      <Route path="carrera" element={<><CarreraSunglasses /><Footer /></>} />
      <Route path="fila" element={<><FilaSunglasses /><Footer /></>} />
      <Route path="idee" element={<><IdeeSunglasses /><Footer /></>} />
      <Route path="image" element={<><ImageSunglasses /><Footer /></>} />
      <Route path="intense-focus" element={<><IntenseFocusSunglasses /><Footer /></>} />
      <Route path="opium" element={<><OpiumSunglasses /><Footer /></>} />
      <Route path="police" element={<><PoliceSunglasses /><Footer /></>} />
      <Route path="ray-ban" element={<><RayBanSunglasses /><Footer /></>} />
      <Route path="royal-enfield" element={<><RoyalEnfieldSunglasses /><Footer /></>} />
    </Routes>
  );
};

export default SunglassesRouter;