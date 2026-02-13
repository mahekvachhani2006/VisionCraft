import React from "react";
import { Routes, Route } from "react-router-dom";
import Footer from "../Footer";

import MenReadingGlasses from "./MenReadingGlasses";
import WomenReadingGlasses from "./WomenReadingGlasses";
import KidsReadingGlasses from "./KidsReadingGlasses";
import UnisexReadingGlasses from "./UnisexReadingGlasses";
import RectangleReadingGlasses from "./RectangleReadingGlasses";
import FullRimReadingGlasses from "./Full-RimReadingGlasses";
import EyeclicReadingGlasses from "./EyeclicReadingGlasses";

const ReadingGlassesRouter = () => {
  return (
    <Routes>
      <Route path="men" element={<><MenReadingGlasses /><Footer /></>} />
      <Route path="women" element={<><WomenReadingGlasses /><Footer /></>} />
      <Route path="kids" element={<><KidsReadingGlasses /><Footer /></>} />
      <Route path="unisex" element={<><UnisexReadingGlasses /><Footer /></>} />
      <Route path="rectangle" element={<><RectangleReadingGlasses /><Footer /></>} />
      <Route path="full-rim" element={<><FullRimReadingGlasses /><Footer /></>} />
      <Route path="eyeclic" element={<><EyeclicReadingGlasses /><Footer /></>} />
    </Routes>
  );
};

export default ReadingGlassesRouter;