import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { generateMatrices } from "../redux/slice/matrixSlice";

const InputPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [rows, setRows] = useState("");
  const [cols, setCols] = useState("");

  const handleGenerate = () => {
    const r = parseInt(rows);
    const c = parseInt(cols);

    if (r > 0 && c > 0) {
      dispatch(generateMatrices({ rows: r, cols: c }));
      navigate("/matrix"); // navigate to next page
    } else {
      alert("Please enter valid positive numbers!");
    }
  };

  return (
    <div class="main">
      <h2 style={{ marginBottom: "50px" }}>Matrix Generator</h2>

      <div style={{ marginBottom: "20px" }}>
        <label class="cell-style">
          Row:
        </label>
        <input
          type="number"
          placeholder="Rows"
          value={rows}
          onChange={(e) => setRows(e.target.value)}
         class="box"
        />

        <label class="cell-style">
          Column:
        </label>
        <input
          type="number"
          placeholder="Columns"
          value={cols}
          onChange={(e) => setCols(e.target.value)}
          class="box"
        />
      </div>

      <button onClick={handleGenerate} class="btn-style" >
        Generate
      </button>
    </div>
  );
};

export default InputPage;
