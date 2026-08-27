import React, { useRef, useEffect } from 'react';

export const FocusableInput = () => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return (
    <div>
      <label htmlFor="auto-input">Input con auto-focus: </label>
      <input 
        ref={inputRef} 
        id="auto-input" 
        type="text" 
        placeholder="Focus automatico..." 
      />
    </div>
  );
};

export default FocusableInput;