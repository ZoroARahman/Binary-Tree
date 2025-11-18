export default function BinaryNode({ node }) {
  if (!node) return null;

  const boxStyle = {
    display: "inline-block",
    padding: "10px 20px",
    border: "2px solid black",
    borderRadius: "8px",
    background: "#555",
    color: "white",
    fontWeight: "bold",
    position: "relative",
    zIndex: 2,
  };

  const lineContainer = {
    position: "relative",
    width: "100%",
    height: "10px",
  };

  const leftLine = {
    position: "absolute",
    top: "0px",
    left: "50%",
    width: "2px",
    height: "40px",
    background: "transparent",
    transformOrigin: "top left",
    transform: "rotate(-30deg)",
    borderLeft: "2px solid black",
  };

  const rightLine = {
    position: "absolute",
    top: "0px",
    left: "50%",
    width: "2px",
    height: "40px",
    background: "transparent",
    transformOrigin: "top left",
    transform: "rotate(30deg)",
    borderLeft: "2px solid black",
  };

  return (
    <div style={{ textAlign: "center", margin: "25px" }}>
      <div style={boxStyle}>{node.value}</div>

      
      {(node.left || node.right) && (
        <>
          
          <div style={lineContainer}>
            {node.left && <div style={leftLine}></div>}
            {node.right && <div style={rightLine}></div>}
          </div>

         
          <div style={{ display: "flex", justifyContent: "space-around" }}>
            <BinaryNode node={node.left} />
            <BinaryNode node={node.right} />
          </div>
        </>
      )}
    </div>
  );
}
