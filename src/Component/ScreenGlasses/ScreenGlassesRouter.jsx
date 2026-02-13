import React from "react";
import { Routes, Route } from "react-router-dom";
import Footer from "../Footer";

import MenScreenGlasses from "./MenScreenGlasses";
import WomenScreenGlasses from "./WomenScreenGlasses";
import KidsScreenGlasses from "./KidsScreenGlasses";
import UnisexScreenGlasses from "./UnisexScreenGlasses";
import FullRimScreenGlasses from "./FullRimScreenGlasses";
import RectangleScreenGlasses from "./RectangleScreenGlasses";
import SquareScreenGlasses from "./SquareScreenGlasses";
import EyeclicScreenGlasses from "./EyeclicScreenGlasses";

const ScreenGlassesRouter = () => {
  return (
    <Routes>
      <Route path="men" element={<><MenScreenGlasses /><Footer /></>} />
      <Route path="women" element={<><WomenScreenGlasses /><Footer /></>} />
      <Route path="kids" element={<><KidsScreenGlasses /><Footer /></>} />
      <Route path="unisex" element={<><UnisexScreenGlasses /><Footer /></>} />
      <Route path="full-rim" element={<><FullRimScreenGlasses /><Footer /></>} />
      <Route path="rectangle" element={<><RectangleScreenGlasses /><Footer /></>} />
      <Route path="square" element={<><SquareScreenGlasses /><Footer /></>} />
      <Route path="eyeclic" element={<><EyeclicScreenGlasses /><Footer /></>} />
    </Routes>
  );
};

export default ScreenGlassesRouter;