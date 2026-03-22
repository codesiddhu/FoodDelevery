import { createContext, useState } from "react";
import { food_items } from "../../food";

export const dataContext = createContext(null);

const UsecontextData = ({ children }) => {
  const [input, setInput] = useState("");
  const [cate, setCate] = useState(food_items);
  const[showcart,setshowcart] = useState(false);
  

  return (
    <dataContext.Provider value={{ input, setInput, cate, setCate,showcart,setshowcart }}>
      {children}
    </dataContext.Provider>
  );
};

export default UsecontextData;