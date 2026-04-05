import { useState } from "react";
const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);

  const toggle = () => setValue(!value );

  return [value, toggle];
};
export default useToggle; 


// const useToggle = (initialValue = false) => {
//   const [value, setValue] = useState(initialValue);

//   // Теперь toggle может либо просто инвертировать,
//   // либо принять конкретное значение (true/false)
//   const toggle = (nextValue) => {
//     if (typeof nextValue === 'boolean') {
//       setValue(nextValue);
//     } else {
//       setValue((prev) => !prev);
//     }
//   };

//   return [value, toggle];
// };
