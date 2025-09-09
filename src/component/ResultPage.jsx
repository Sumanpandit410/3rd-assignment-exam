import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { generateMatrices } from "../redux/slice/matrixSlice";

const ResultPage = () => {
  const { resultMatrix } = useSelector((state) => state.matrix);
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const renderTable = (matrix) => (
    <table border="1" class="resTableStyle">
      <tbody>
        {matrix.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j} class="res-cell">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );

  const handleReset = () => {
    
    dispatch(generateMatrices({ rows: 0, cols: 0 })); 
    
    navigate("/");
  }

  return (
    <div class="resmain">
      <h2 style={{ marginBottom: "50px" }}>Result Matrix (A + B)</h2>
      {renderTable(resultMatrix)}

      <button
        onClick={handleReset}
        class="btn-reset"
      >
        Reset
      </button>
    </div>
  );
};

export default ResultPage;
