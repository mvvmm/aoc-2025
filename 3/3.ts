import fs from "fs/promises";

const sample_input = await fs.readFile("3/sample.txt", "utf8");
const puzzle_input = await fs.readFile("3/puzzle.txt", "utf8");
const test_input = await fs.readFile("3/test.txt", "utf8");

const partOne = (file: string) => {
  const banks = file.split("\n");
  let maxesSummed = 0;

  for (const bank of banks) {
    let max = {
      num: Number(bank[0]),
      i: 0,
      isLast: false,
    };

    for (let i = 1; i < bank.length; i++) {
      const curr = {
        num: Number(bank[i]),
        i,
        isLast: i === bank.length - 1,
      };

      if (curr.num > max.num) {
        max = { ...curr };
      }
    }

    let secondMax = 0;

    if (max.isLast) {
      for (let i = 0; i < max.i; i++) {
        secondMax = Math.max(secondMax, Number(bank[i]));
      }
      maxesSummed += Number(`${secondMax}${max.num}`);
    } else {
      for (let i = max.i + 1; i < bank.length; i++) {
        secondMax = Math.max(secondMax, Number(bank[i]));
      }
      maxesSummed += Number(`${max.num}${secondMax}`);
    }
  }

  console.log(maxesSummed);
};

const partTwo = (file: string) => {
  const banks = file.split("\n");
  let maxesAdded = 0;

  for (const bank of banks) {
    let _bank = bank;
    let max12 = "";
    for (let i = 0; i < 12; i++) {
      let max = Number(_bank[0]);
      let max_pos = 0;
      for (let j = 0; j < _bank.length - (11 - i); j++) {
        if (Number(_bank[j]) > max) {
          max = Number(_bank[j]);
          max_pos = j;
        }
      }
      max12 = max12.concat(String(max));
      _bank = _bank.slice(max_pos + 1);
    }
    maxesAdded += Number(max12);
  }
  console.log(maxesAdded);
};

// partOne(test_input);
// partOne(sample_input);
// partOne(puzzle_input);

// partTwo(test_input);
// partTwo(sample_input);
partTwo(puzzle_input);

/*


maxes = [{num: 9, i: 4, isLast: false}, {num: 8, i: 12, isLast: true}]


*/
