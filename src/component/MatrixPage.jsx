import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addMatrices } from "../redux/slice/matrixSlice";

const MatrixPage = () => {

  const { matrixA, matrixB } = useSelector((state) => state.matrix);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAdd = () => {
    dispatch(addMatrices());
    navigate("/result");
  };

  const renderTable = (matrix, color) => (
    <table border="1" style={{ borderCollapse: "collapse", margin: "10px" }}>
      <tbody>
        {
          matrix.map((row, i) => (
            <tr key={i}>
              {
                row.map((cell, j) => (
                  <td
                    key={j}
                    style={{
                      width: "40px",
                      height: "40px",
                      textAlign: "center",
                      fontWeight: "bold",
                      color: color,
                    }
                    }
                  >
                    {cell}
                  </td>
                ))
              }
            </tr>
          ))
        }
      </tbody>
    </table>
  );

  return (
    <div class="matrixMain">
      <h2 style={{ marginBottom: "50px" }}>Generated Matrices</h2>
      <div class="matrixDisplay">
        <div>
          <h3 style={{ color: "green" }}>Matrix A (i + j)</h3>
          {renderTable(matrixA, "green")}
        </div>
        <div style={{ fontSize: "30px" }}>+</div>
        <div>
          <h3 style={{ color: "red" }}>Matrix B (i * j)</h3>
          {renderTable(matrixB, "red")}
        </div>
      </div>

      <button onClick={handleAdd} class="btn-style">
        Add Matrix
      </button>
    </div>
  );
};

export default MatrixPage;
