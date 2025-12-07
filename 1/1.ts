import fs from "fs/promises";

const my_test_input = await fs.readFile("1/my_test_input.txt", "utf8");
const sample_input = await fs.readFile("1/sample_input.txt", "utf8");
const puzzle_input = await fs.readFile("1/puzzle_input.txt", "utf8");

const partOne = (file: string) => {
  const lineArr = file.split("\n");

  let dial = 50;
  let arithmatics: number[] = [];
  let count = dial === 0 ? 1 : 0;

  for (const line of lineArr) {
    const dir = line[0];
    const amount = line.substring(1, line.length);

    if (dir === "L") {
      arithmatics.push(Number(`-${amount}`));
    } else {
      arithmatics.push(Number(`${amount}`));
    }
  }

  for (const arithmatic of arithmatics) {
    dial = dial + arithmatic;
    if (dial < 0) {
      dial = (100 - (Math.abs(dial) % 100)) % 100;
    }
    if (dial > 99) {
      dial = dial % 100;
    }

    if (dial === 0) count++;
  }
  return count;
};

const partTwo = (file: string) => {
  const lineArr = file.split("\n");

  let dial = 50;
  let arithmatics: number[] = [];
  let count = dial === 0 ? 1 : 0;

  for (const line of lineArr) {
    const dir = line[0];
    const amount = line.substring(1, line.length);

    if (dir === "L") {
      arithmatics.push(Number(`-${amount}`));
    } else {
      arithmatics.push(Number(`${amount}`));
    }
  }

  let line_count = 0;

  for (const arithmatic of arithmatics) {
    line_count++;
    let prev = dial;
    dial = dial + arithmatic;
    let zeros_passed = 0;
    if (dial < 0) {
      zeros_passed = Math.floor(Math.abs(dial) / 100) + 1;
      if (prev === 0) {
        zeros_passed--;
      }
      dial = (100 - (Math.abs(dial) % 100)) % 100;
      if (dial === 0) {
        zeros_passed--;
      }
      count += zeros_passed;
    }
    if (dial > 99) {
      zeros_passed = Math.floor(dial / 100);
      dial = dial % 100;
      if (dial === 0) {
        zeros_passed--;
      }
      count += zeros_passed;
    }

    if (dial === 0) count++;
  }

  return count;
};

// console.log(partOne(sample_input));
// console.log(partOne(puzzle_input));

// console.log(partTwo(my_test_input));
// console.log(partTwo(sample_input));
console.log(partTwo(puzzle_input));
