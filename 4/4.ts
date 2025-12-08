import fs from "fs/promises";

const sample = await fs.readFile("4/sample.txt", "utf8");
const puzzle = await fs.readFile("4/puzzle.txt", "utf8");

const partOne = (file: string) => {
  const _rows = file.split("\n");
  const rows = _rows.map((row) => row.split(""));

  let count = 0;

  for (let i = 0; i < rows.length; i++) {
    let cols = rows[i];
    for (let j = 0; j < cols.length; j++) {
      let curr = rows[i][j];

      if (curr === ".") continue;

      let rollsNear = 0;

      // up
      if (i !== 0 && rows[i - 1][j] === "@") {
        rollsNear++;
      }

      // up right
      if (i !== 0 && j !== cols.length - 1 && rows[i - 1][j + 1] === "@") {
        rollsNear++;
      }

      // right
      if (j !== cols.length - 1 && rows[i][j + 1] === "@") {
        rollsNear++;
      }

      // down right
      if (
        i !== rows.length - 1 &&
        j !== cols.length - 1 &&
        rows[i + 1][j + 1] === "@"
      ) {
        rollsNear++;
      }

      // down
      if (i !== rows.length - 1 && rows[i + 1][j] === "@") {
        rollsNear++;
      }

      // down left
      if (i !== rows.length - 1 && j !== 0 && rows[i + 1][j - 1] === "@") {
        rollsNear++;
      }

      // left
      if (j !== 0 && rows[i][j - 1] === "@") {
        rollsNear++;
      }

      // up left
      if (i !== 0 && j !== 0 && rows[i - 1][j - 1] === "@") {
        rollsNear++;
      }

      if (rollsNear < 4) {
        count++;
      }
    }
  }

  console.log(count);
};

const partTwo = (file: string) => {
  const _rows = file.split("\n");
  const rows = _rows.map((row) => row.split(""));

  let totalCount = 0;
  let prevCount = -1;

  while (prevCount < totalCount) {
    let count = 0;

    let positionsToRemove = [];

    for (let i = 0; i < rows.length; i++) {
      let cols = rows[i];
      for (let j = 0; j < cols.length; j++) {
        let curr = rows[i][j];

        if (curr === ".") continue;

        let rollsNear = 0;

        // up
        if (i !== 0 && rows[i - 1][j] === "@") {
          rollsNear++;
        }

        // up right
        if (i !== 0 && j !== cols.length - 1 && rows[i - 1][j + 1] === "@") {
          rollsNear++;
        }

        // right
        if (j !== cols.length - 1 && rows[i][j + 1] === "@") {
          rollsNear++;
        }

        // down right
        if (
          i !== rows.length - 1 &&
          j !== cols.length - 1 &&
          rows[i + 1][j + 1] === "@"
        ) {
          rollsNear++;
        }

        // down
        if (i !== rows.length - 1 && rows[i + 1][j] === "@") {
          rollsNear++;
        }

        // down left
        if (i !== rows.length - 1 && j !== 0 && rows[i + 1][j - 1] === "@") {
          rollsNear++;
        }

        // left
        if (j !== 0 && rows[i][j - 1] === "@") {
          rollsNear++;
        }

        // up left
        if (i !== 0 && j !== 0 && rows[i - 1][j - 1] === "@") {
          rollsNear++;
        }

        if (rollsNear < 4) {
          positionsToRemove.push([i, j]);
          count++;
        }
      }

      for (const pos of positionsToRemove) {
        rows[pos[0]][pos[1]] = ".";
      }
    }

    prevCount = totalCount;
    totalCount += count;
  }

  console.log(totalCount);
};

// partOne(sample);
// partOne(puzzle);

// partTwo(sample);
partTwo(puzzle);
