import { useRef } from "react";

function App() {
  const boxRef = useRef(null);
  const isDark = useRef(false);

  const toggleTheme = () => {
    if (!isDark.current) {
      boxRef.current.style.background = "#111";
      boxRef.current.style.color = "white";
      boxRef.current.style.transition = "0.3s";
    } else {
      boxRef.current.style.background = "white";
      boxRef.current.style.color = "black";
      boxRef.current.style.transition = "0.3s";
    }
    isDark.current = !isDark.current;
  };

  return (
    <div
      ref={boxRef}
      style={{
        height: "100vh",
        padding: "40px",
        background: "white",
        color: "black",
        fontFamily: "Arial",
      }}
    >
      <h1 fontFamily=" TimesNewRoman">Dark Mode Toggle</h1>
      <p>This project uses useRef to change the theme without re-rendering.</p>

      <label style={styles.switch}>
        <input type="checkbox" onChange={toggleTheme} style={{ display: "none" }} />
        <span style={styles.slider}></span>
      </label>
    </div>
  );
}

const styles = {
  switch: {
    position: "relative",
    display: "inline-block",
    width: "60px",
    height: "34px",
    cursor: "pointer",
  },
  slider: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#ccc",
    borderRadius: "34px",
    transition: ".4s",
    before: {
      position: "absolute",
      content: '""',
      height: "26px",
      width: "26px",
      left: "4px",
      bottom: "4px",
      backgroundColor: "white",
      borderRadius: "50%",
      transition: ".4s",
    },
  },
};

export default App;
