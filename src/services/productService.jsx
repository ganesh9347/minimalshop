import smartwatch from "../assets/smartwatch.png"
import headphone from "../assets/headphone.jpg"
import mouse from "../assets/mouse.png"
import speaker from "../assets/speaker.png"
import gamingmouse from"../assets/gaming-mouse.png"

export const fetchProducts = async () => {
  return [
    { id: 1, name: "Wireless Headphones", price: 1999, image: headphone },
    { id: 2, name: "Smart Watch", price: 2999, image: smartwatch },
    { id: 3, name: "Bluetooth Speaker", price: 1499, image: speaker },
    { id: 4, name: "Gaming Mouse", price: 999, image: gamingmouse }
  ];
};
