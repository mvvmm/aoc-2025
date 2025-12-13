import fs from "fs/promises";

const test = await fs.readFile("6/test.txt", "utf8");
const sample = await fs.readFile("6/sample.txt", "utf8");
const puzzle = await fs.readFile("6/puzzle.txt", "utf8");

type problemDescription = {
  operator: "*" | "+";
  width: number | undefined;
  numbers: string[][];
  accumulation: number | undefined;
};

const partOne = (file: string) => {
  let operators: string[] = [];
  const values: string[][] = [];
  const accumulations: number[] = [];

  const lines = file.split("\n");

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();

    if (i === lines.length - 1) {
      operators = line.split(/\s+/);
      break;
    }

    values[i] = line.split(/\s+/);
  }

  // i = individual math problems (operators.length) (values[0].length)
  // j = number of operations per math problem (values.length)

  for (let i = 0; i < operators.length; i++) {
    for (let j = 0; j < values.length; j++) {
      const currentVal = Number(values[j][i]);

      if (j === 0) {
        accumulations[i] = currentVal;
        continue;
      }

      switch (operators[i]) {
        case "+":
          accumulations[i] += currentVal;
          break;
        case "*":
          accumulations[i] *= currentVal;
          break;
      }
    }
  }

  const total = accumulations.reduce((total, curr) => total + curr, 0);
  console.log(total);
};

const partTwo = (file: string) => {
  const lines = file.split("\n");
  const operatorsLine = lines[lines.length - 1];

  const problemDescriptions: problemDescription[] = [];

  let problemWidth = 0;
  for (let i = 0; i < operatorsLine.length; i++) {
    const char = operatorsLine[i];

    if (i === operatorsLine.length - 1) {
      problemDescriptions[problemDescriptions.length - 1].width =
        problemWidth + 1;
      problemDescriptions[problemDescriptions.length - 1].numbers = Array.from(
        { length: lines.length - 1 },
        () => Array.from({ length: problemWidth + 1 }, () => "x")
      );
    }

    if (char === "*" || char === "+") {
      if (problemDescriptions.length !== 0) {
        problemDescriptions[problemDescriptions.length - 1].width =
          problemWidth - 1;
        problemDescriptions[problemDescriptions.length - 1].numbers =
          Array.from({ length: lines.length - 1 }, () =>
            Array.from({ length: problemWidth - 1 }, () => "x")
          );
      }
      problemDescriptions.push({
        operator: char,
        width: undefined,
        numbers: [],
        accumulation: undefined,
      });
      problemWidth = 0;
    }
    problemWidth++;
  }

  for (let i = 0; i < lines.length - 1; i++) {
    const line = lines[i];
    let pos = 0;

    for (let j = 0; j < problemDescriptions.length; j++) {
      const problemDescription = problemDescriptions[j];

      for (let k = 0; k < problemDescription.width!; k++) {
        if (line[pos] !== " ") {
          problemDescription.numbers![k][i] = line[pos];
        }
        pos++;
        if (k === problemDescription.width! - 1) pos++;
      }
    }
  }

  for (let i = 0; i < problemDescriptions.length; i++) {
    const problemDescription = problemDescriptions[i];
    for (let j = 0; j < problemDescription.numbers!.length; j++) {
      const num = Number(
        problemDescription.numbers![j].join("").replaceAll("x", "")
      );

      if (num === 0) continue; // not sure where I messed up to need this

      if (problemDescription.accumulation === undefined) {
        problemDescription.accumulation = num;
      } else {
        switch (problemDescription.operator) {
          case "+":
            problemDescription.accumulation += num;
            break;
          case "*":
            problemDescription.accumulation *= num;
        }
      }
    }
  }

  let total = 0;
  for (let i = 0; i < problemDescriptions.length; i++) {
    total += problemDescriptions[i].accumulation!;
  }

  console.log(total);
};

// partOne(sample);
// partOne(puzzle);

// partTwo(test);
// partTwo(sample);
partTwo(puzzle);

// [
//   ["123", "328", "51", "64"],
//   ["45", "64", "387", "23"],
//   ["6", "98", "215", "314"],
// ];
