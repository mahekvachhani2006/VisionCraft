import React from "react";
import { useNavigate } from "react-router-dom";
import "../Styling/SunglassesMenu.css";

const SunglassesMenu = () => {
  const navigate = useNavigate();

  const menuData = {
    Gender: ["Men", "Women", "Kids", "Unisex"],
    "Frame Type": ["Full Rim", "Half rim"],
    "Frame Shape": [
      "Aviator",
      "Clubmaster",
      "Geometric",
      "Navigator",
      "Oval",
      "Rectangle",
      "Round",
      "Square",
      "Wayfarer",
    ],
    Brands: [
      "Fila",
      "Carrera",
      "Idee",
      "Police",
      "Ray-Ban",
      "Royal-Enfield",
      "Opium",
      "Image",
      "Intense Focus",
    ],
  };

  const handleItemClick = (title, item) => {
    // 1. Gender mate navigation
    if (title === "Gender") {
      navigate(`/sunglasses/${item.toLowerCase()}`);
    }

    // 2. Frame Type mate navigation
    else if (title === "Frame Type") {
      if (item === "Full Rim") navigate("/Sunglasses/full-rim");
      else if (item === "Half rim") navigate("/Sunglasses/half-rim");
    }

    // 3. Frame Shape mate navigation
    else if (title === "Frame Shape") {
      if (item === "Aviator") {
        navigate("/Sunglasses/aviator");
      } else if (item === "Clubmaster") {
        navigate("/Sunglasses/clubmaster");
      } else if (item === "Geometric") {
        navigate("/Sunglasses/geometric");
      } else if (item === "Navigator") {
        navigate("/Sunglasses/navigator");
      } else if (item === "Oval") {
        navigate("/Sunglasses/oval");
      } else if (item === "Rectangle") {
        navigate("/Sunglasses/rectangle");
      } else if (item === "Round") {
        navigate("/Sunglasses/round");
      } else if (item === "Square") {
        navigate("/Sunglasses/square");
      } else if (item === "Wayfarer") {
        navigate("/Sunglasses/wayfarer");
      }
    }
    // 4. Brands Navigation
    else if (title === "Brands") {
      if (item === "Fila") {
        navigate("/Sunglasses/fila");
      } else if (item === "Carrera") {
        navigate("/Sunglasses/carrera");
      } else if (item === "Idee") {
        navigate("/Sunglasses/idee");
      } else if (item === "Police") {
        navigate("/Sunglasses/police");
      } else if (item === "Ray-Ban") {
        navigate("/Sunglasses/ray-ban");
      } else if (item === "Royal-Enfield") {
        navigate("/Sunglasses/royalEnfield");
      } else if (item === "Opium") {
        navigate("/Sunglasses/opium");
      } else if (item === "Image") {
        navigate("/Sunglasses/image");
      } else if (item === "Intense Focus") {
        navigate("/Sunglasses/intenseFocus");
      }
    }
  };

  return (
    <div className="mega-menu-container">
      <div className="mega-menu-content">
        {Object.entries(menuData).map(([title, items]) => (
          <div
            key={title}
            className={`menu-column ${title === "Brands" ? "brands-column" : ""}`}
          >
            <h3>{title}</h3>
            <ul>
              {items.map((item) => {
                // Gender, Frame Type અને Frame Shape (Aviator & Cat-Eye) ને લિંક બનાવવા માટે
                const isLink =
                  title === "Gender" ||
                  title === "Frame Type" ||
                  title === "Brands" ||
                  (title === "Frame Shape" &&
                    (item === "Aviator" ||
                      item === "Cat-Eye" ||
                      item === "Clubmaster" ||
                      item === "Geometric" ||
                      item === "Navigator" ||
                      item === "Oval" ||
                      item === "Rectangle" ||
                      item === "Round" ||
                      item === "Square" ||
                      item === "Wayfarer" ||
                      item === "Fila" ||
                      item === "Carrera" ||
                      item === "Idee" ||
                      item === "Police" ||
                      item === "Ray-Ban" ||
                      item === "Royal-Enfield" ||
                      item === "Opium" ||
                      item === "Image" ||
                      item === "Intense Focus"));
                return (
                  <li
                    key={item}
                    onClick={() => handleItemClick(title, item)}
                    style={{
                      cursor: isLink ? "pointer" : "default",
                      color: isLink ? "#121111" : "inherit",
                      fontWeight: isLink ? "500" : "normal",
                    }}
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SunglassesMenu;
