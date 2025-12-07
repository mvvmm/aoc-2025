import fs from "fs/promises";

const sample_input = await fs.readFile("2/sample.txt", "utf8");
const puzzle_input = await fs.readFile("2/puzzle.txt", "utf8");
