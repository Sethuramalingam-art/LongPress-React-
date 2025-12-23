import React from "react";

const ContinuePress = () => {
  const [count, setCount] = React.useState(0);
  const interval = React.useRef(null);
  const handlePressStart = () => {
    interval.current = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 100);
  };

  const handlePressEnd = () => {
    if (interval.current) {
      clearInterval(interval.current);
      interval.current = null;
    }
  };

  return (
    <div>
      ContinuePress
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <div>{count}</div>
        <button
          onTouchStart={handlePressStart}
          onMouseDown={handlePressStart}
          onTouchEnd={handlePressEnd}
          onMouseLeave={handlePressEnd}
          onMouseUp={handlePressEnd}
        >
          Long Press
        </button>
      </div>
    </div>
  );
};

export default ContinuePress;
