import fs from "fs/promises";

const sample_input = await fs.readFile("2/sample.txt", "utf8");
const puzzle_input = await fs.readFile("2/puzzle.txt", "utf8");

const partOne = (file: string) => {
  const rawRanges = file.split(",");
  const ranges = rawRanges.map((rawRange) =>
    rawRange.split("-").map((num) => Number(num))
  );
  const invalids = [];

  for (const range of ranges) {
    for (let num = range[0]; num <= range[1]; num++) {
      let isValid = false;
      const numString = String(num);
      const length = numString.length;
      if (length % 2 !== 0) continue;

      for (let i = 0; i < length / 2; i++) {
        if (numString[i] !== numString[length / 2 + i]) {
          isValid = true;
          break;
        }
      }

      if (!isValid) {
        invalids.push(num);
      }
    }
  }

  let ret = 0;
  for (const invalid of invalids) {
    ret += invalid;
  }

  console.log(ret);
  return ret;
};

const partTwo = (file: string) => {
  const rawRanges = file.split(",");
  const ranges = rawRanges.map((rawRange) =>
    rawRange.split("-").map((num) => Number(num))
  );
  const invalids = new Set<number>();

  for (const range of ranges) {
    for (let num = range[0]; num <= range[1]; num++) {
      let isValid = false;
      const multiples = [];
      const numString = String(num);
      const length = numString.length;
      for (let i = 2; i <= length; i++) {
        if (length % i === 0) {
          multiples.push(i);
        }
      }

      for (const multiple of multiples) {
        const pointerLength = length / multiple;
        const pointers = [];
        for (let i = 0; i < length; i += pointerLength) {
          pointers.push(i);
        }
        while (pointers[pointers.length - 1] < length) {
          let digitsAtPointers: string[] = [];
          for (const i in pointers) {
            digitsAtPointers[i] = numString[pointers[i]];
          }

          isValid = !digitsAtPointers.every(
            (digit) => digit === digitsAtPointers[0]
          );

          // console.log(num, pointers, digitsAtPointers);

          if (isValid) break;

          for (const i in pointers) {
            pointers[i]++;
          }
        }
        if (!isValid) {
          invalids.add(num);
        }
      }
    }
  }

  let ret = 0;
  for (const invalid of invalids) {
    ret += invalid;
  }

  console.log("answer: ", ret);
};

// partOne(sample_input);
// partOne(puzzle_input);

// partTwo(sample_input);
partTwo(puzzle_input);

/*


xxxxxxxxxxxx
x     x    
x   x   x   
x  x  x  x  
x x x x x x x


*/
