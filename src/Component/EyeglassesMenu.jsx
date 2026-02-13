import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../Styling/EyeglassesMenu.css";

const EyeglassesMenu = () => {
  const navigate = useNavigate();

  const menuData = {
    Gender: ["Men", "Women", "Kids", "Unisex"],
    "Frame Type": ["Full Rim", "Half rim", "Rimless"],
    "Frame Shape": ["Aviator", "Cat-Eye", "Clubmaster", "Geometric", "Navigator", "Oval", "Oversized", "Rectangle", "Round", "Square", "Wayfarer"],
    Brands: [
  "Eyeclic",        "Royal-Enfield",    "Mikael Anzel",
  "Fila",           "Opium",            "Goldstar",
  "Carrera",        "K&D",              "Transmit",
  "Calvin Klein",   "Esprit",           "Kidos",
  "Globus",         "Stepper",          "Zig-Zag",
  "Idee",           "Polaroid",
  "Vogue",          "William Morris",
  "Police",         "S9",
  "Ray-Ban",        "Intense Focus",
  "Tommy Hilfiger", ,
  "Jorgio Premiera"
]
  };

  const handleItemClick = (title, item) => {
    // 1. Gender mate navigation
    if (title === "Gender") {
      if (item === "Men") navigate('/eyeglasses/men');
      else if (item === "Women") navigate('/eyeglasses/women');
      else if (item === "Kids") navigate('/eyeglasses/kids');
      else if (item === "Unisex") navigate('/eyeglasses/unisex');
    }

    // 2. Frame Type mate navigation
else if (title === "Frame Type") {
  if (item === "Full Rim") {
    // આ પાથ પર યુઝરને મોકલશે
    navigate('/eyeglasses/full-rim'); 
  } 
  else if (item === "Half rim") {
    navigate('/eyeglasses/half-rim');
  } 
  else if (item === "Rimless") {
    navigate('/eyeglasses/rimless');
  }
}

    // 3. Frame Shape mate navigation
    else if (title === "Frame Shape") {
      if (item === "Aviator") {
        navigate('/eyeglasses/aviator');
      }else if (item === "Cat-Eye") {
        navigate('/eyeglasses/cat-eye');
      } else if (item === "Clubmaster") {
        navigate('/eyeglasses/clubmaster');
      } else if (item === "Geometric") {
        navigate('/eyeglasses/geometric');
      } else if (item === "Navigator") {
        navigate('/eyeglasses/navigator');
      } else if (item === "Oval") {
        navigate('/eyeglasses/oval');
      } else if (item === "Oversized") {
        navigate('/eyeglasses/oversized');
      } else if (item === "Rectangle") {
        navigate('/eyeglasses/rectangle');
      } else if (item === "Round") {
        Wayfarer
        navigate('/eyeglasses/round');
      } else if (item === "Square") {
        navigate('/eyeglasses/square');
      } else if (item === "Wayfarer") {
        navigate('/eyeglasses/wayfarer');
      }
    }
    // 4. Brands Navigation
else if (title === "Brands") {
      if (item === "Eyeclic") {
        navigate('/eyeglasses/eyeclic');
      }else if (item === "Fila") {
        navigate('/eyeglasses/fila');
      }else if (item === "Carrera") {
        navigate('/eyeglasses/carrera');
      }else if (item === "Calvin Klein") {
        navigate('/eyeglasses/calvinKlein');
      }else if (item === "Globus") {
        navigate('/eyeglasses/globus');
      }else if (item === "Idee") {
        navigate('/eyeglasses/idee');
      }else if (item === "Vogue") {
        navigate('/eyeglasses/vogue');
      }else if (item === "Police") {
        navigate('/eyeglasses/police');
      }else if (item === "Ray-Ban") {
        navigate('/eyeglasses/rayBan');
      }else if (item === "Tommy Hilfiger") {
        navigate('/eyeglasses/tommyHilfiger');
      }else if (item === "Royal-Enfield") {
        navigate('/eyeglasses/royalEnfield');
      }else if (item === "Opium") {
        navigate('/eyeglasses/opium');
      }else if (item === "K&D") {
        navigate('/eyeglasses/kd');
      }else if (item === "Esprit") {
        navigate('/eyeglasses/esprit');
      }else if (item === "Stepper") {
        navigate('/eyeglasses/stepper');
      }else if (item === "Polaroid") {
        navigate('/eyeglasses/polaroid');
      }else if (item === "William Morris") {
        navigate('/eyeglasses/williamMorris');
      }else if (item === "S9") {
        navigate('/eyeglasses/s9');
      }else if (item === "Intense Focus") {
        navigate('/eyeglasses/intenseFocus');
      }else if (item === "Jorgio Premiera") {
        navigate('/eyeglasses/jorgioPremiera');
      }else if (item === "Mikael Anzel") {
        navigate('/eyeglasses/mikaelAnzel');
      }else if (item === "Goldstar") {
        navigate('/eyeglasses/goldstar');
      }else if (item === "Transmit") {
        navigate('/eyeglasses/Transmit');
      }else if (item === "Kidos") {
        navigate('/eyeglasses/kidos');
      }else if (item === "Zig-Zag") {
        navigate('/eyeglasses/zigZag');
      }
    
  }
  };

 

  return (
    <div className="mega-menu-container">
      <div className="mega-menu-content">
        {Object.entries(menuData).map(([title, items]) => (
          <div key={title} className={`menu-column ${title === 'Brands' ? 'brands-column' : ''}`}>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => {
                // Gender, Frame Type અને Frame Shape (Aviator & Cat-Eye) ને લિંક બનાવવા માટે
                const isLink = title === "Gender" ||
               title === "Frame Type" ||
               title === "Brands" ||
               (title === "Frame Shape" && (
                 item === "Aviator" ||
                 item === "Cat-Eye" ||
                 item === "Clubmaster" ||
                 item === "Geometric" ||
                 item === "Navigator" ||
                 item === "Oval" ||
                 item === "Oversized" ||
                 item === "Rectangle" ||
                 item === "Round" ||
                 item === "Square" ||
                 item === "Wayfarer"||
                 item === "Eyeclic"||
                 item === "Fila"||
                 item === "Carrera" ||
                 item === "CalvinKlein"||
                 item === "Globus" ||
                 item === "Idee"||
                 item === "Vogue"||
                 item === "Police" ||
                 item === "Ray-Ban"||
                 item === "Tommy Hilfiger"||
                 item === "Royal-Enfield"||
                 item === "Opium"||
                 item === "K&D"||
                 item === "Stepper"||
                 item === "Polaroid"||
                 item === "William Morris" ||
                 item === "S9"||
                 item === "Intense Focus" ||
                 item === "Jorgio Premiera"||
                 item === "Mikael Anzel"||
                 item === "Goldstar" ||
                 item === "Transmit"||
                 item === "Kidos"||
                 item === "Zig-Zag"
               ));
                return (
                  <li
                    key={item}
                    onClick={() => handleItemClick(title, item)}
                    style={{
                      cursor: isLink ? 'pointer' : 'default',
                      color: isLink ? '#121111' : 'inherit',
                      fontWeight: isLink ? '500' : 'normal'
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

export default EyeglassesMenu;