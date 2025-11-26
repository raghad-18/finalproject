import { expect } from "chai";
import { shuffle } from "../src/shuffle.js";
describe("shuffle function", () => {
  it("should contain the same elements after shuffling", () => {
    const arr = [1, 2, 3, 4, 5];
    const shuffled = shuffle([...arr]);
    expect(shuffled).to.have.members(arr);
  });

  it("should have a different order than the original array (probabilistic check)", () => {
    const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; 
    let shuffled = shuffle([...arr]);
    let attempts = 0;
    const maxAttempts = 10;
    while (JSON.stringify(shuffled) === JSON.stringify(arr) && attempts < maxAttempts) {
      shuffled = shuffle([...arr]);
      attempts++;
    }
    
    expect(shuffled).to.not.deep.equal(arr, "The shuffled array order should differ from the original");
  });

  it("should not change the length of the array", () => {
    const arr = [1, 2, 3, 4, 5];
    const shuffled = shuffle([...arr]);
    expect(shuffled.length).to.equal(arr.length);
  });

  it("should work with empty arrays", () => {
    const arr = [];
    const shuffled = shuffle([...arr]);
    expect(shuffled).to.deep.equal(arr);
  });

  it("should work with arrays of one element", () => {
    const arr = [18];
    const shuffled = shuffle([...arr]);
    expect(shuffled).to.deep.equal(arr);
  });
});
