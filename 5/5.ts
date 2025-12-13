import fs from "fs/promises";

const sample = await fs.readFile("5/sample.txt", "utf8");
const puzzle = await fs.readFile("5/puzzle.txt", "utf8");

const partOne = (file: string) => {
  const lines = file.split("\n");
  const ranges = [];
  let validsAdded = 0;

  for (const line of lines) {
    if (line === "") continue;

    if (line.includes("-")) {
      const low = Number(line.substring(0, line.indexOf("-")));
      const high = Number(line.substring(line.indexOf("-") + 1));

      ranges.push([low, high]);
      continue;
    }

    const numToCheck = Number(line);
    let valid = false;
    for (let i = 0; i < ranges.length; i++) {
      if (numToCheck >= ranges[i][0] && numToCheck <= ranges[i][1]) {
        valid = true;
        break;
      }
    }

    if (valid) {
      validsAdded++;
    }
  }
  console.log(validsAdded);
};

const partTwo = (file: string) => {
  const lines = file.split("\n");
  let ranges = [];
  let validIds = 0;

  for (const line of lines) {
    if (!line.includes("-")) continue;

    const consider_low = Number(line.substring(0, line.indexOf("-")));
    const consider_high = Number(line.substring(line.indexOf("-") + 1));

    if (ranges.length === 0) {
      ranges.push([consider_low, consider_high]);
      continue;
    }

    let no_conflict = true;

    for (let i = 0; i < ranges.length; i++) {
      let range = ranges[i];

      let consider_lower = false;
      let consider_higher = false;
      let consider_low_between = false;
      let consider_high_between = false;

      if (consider_low < range[0]) consider_lower = true;
      if (consider_high > range[1]) consider_higher = true;
      if (consider_low <= range[1] && consider_high > range[1])
        consider_low_between = true;
      if (consider_high >= range[0] && consider_low < range[0])
        consider_high_between = true;

      if (consider_lower && consider_higher) {
        ranges[i] = [consider_low, consider_high];
        no_conflict = false;
        continue;
      }

      if (consider_low_between && consider_high_between) {
        no_conflict = false;
        continue;
      }

      if (consider_low_between) {
        ranges[i][1] = consider_high;
        no_conflict = false;
        continue;
      }

      if (consider_high_between) {
        ranges[i][0] = consider_low;
        no_conflict = false;
        continue;
      }
    }
    if (no_conflict) {
      ranges.push([consider_low, consider_high]);
    }
  }

  // cleanup ranges
  let changeMadeToRanges = true;

  while (changeMadeToRanges) {
    changeMadeToRanges = false;
    for (let i = 0; i < ranges.length; i++) {
      if (changeMadeToRanges) break;
      let consider_range = ranges[i];

      for (let j = i + 1; j < ranges.length; j++) {
        let against_range = ranges[j];
        let consider_entirely_between = false;
        let consider_low_between = false;
        let consider_high_between = false;

        if (
          consider_range[0] >= against_range[0] &&
          consider_range[0] <= against_range[1] &&
          consider_range[1] >= against_range[0] &&
          consider_range[1] <= against_range[1]
        ) {
          consider_entirely_between = true;
        }

        if (
          consider_range[0] <= against_range[1] &&
          consider_range[1] > against_range[1]
        ) {
          consider_low_between = true;
        }

        if (
          consider_range[1] >= against_range[0] &&
          consider_range[0] < against_range[0]
        ) {
          consider_high_between = true;
        }

        if (consider_entirely_between) {
          changeMadeToRanges = true;
          ranges = ranges.splice(i, 1);
          break;
        }

        if (consider_low_between) {
          changeMadeToRanges = true;
          ranges[j][1] = consider_range[1];
          ranges = ranges.splice(i, 1);
          break;
        }

        if (consider_high_between) {
          console.log(ranges);
          changeMadeToRanges = true;
          ranges[j][0] = consider_range[0];
          ranges = ranges.splice(i, 1);
          console.log(ranges);
          break;
        }
      }
    }
  }

  for (let i = 0; i < ranges.length; i++) {
    const range = ranges[i];

    const diff = range[1] - range[0] + 2;
    validIds += diff;
  }
  // console.log(ranges);
  // console.log(validIds);
};

// partOne(sample);
// partOne(puzzle);

partTwo(sample);
// partTwo(puzzle);

/*

existing: 
  10 - 18

consider: 
  6 - 12 



  if BOTH between, ignore
  if low_consider between existing range: high_existing = high_consider
  if high_consider between existing range: low_existing = low_consider




  [ [ 3, 5 ], [ 10, 18 ], [ 12, 20 ] ]

  // 3 + 9 + 


  3-5
  12 - 18
  ...
  12 - 20
  ...

  consider:
    12-18

*/
