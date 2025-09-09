import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  rows: 0,
  cols: 0,
  matrixA: [],
  matrixB: [],
  resultMatrix: [],
};

const matrixSlice = createSlice({
  name: "matrix",
  initialState,
  reducers: {
    generateMatrices: (state, action) => {
      const { rows, cols } = action.payload;
      state.rows = rows;
      state.cols = cols;

      // Generate Matrix A (i + j)
      state.matrixA = Array.from({ length: rows }, (_, i) =>
        Array.from({ length: cols }, (_, j) => i + j)
      );

      // Generate Matrix B (i * j)
      state.matrixB = Array.from({ length: rows }, (_, i) =>
        Array.from({ length: cols }, (_, j) => i * j)
      );

      state.resultMatrix = []; // reset old result
    },

    addMatrices: (state) => {
      state.resultMatrix = state.matrixA.map((row, i) =>
        row.map((value, j) => value + state.matrixB[i][j])
      );
    },
  },
});

export const { generateMatrices, addMatrices } = matrixSlice.actions;
export default matrixSlice.reducer;
