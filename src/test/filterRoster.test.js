import { test } from "node:test";
import assert from "node:assert/strict";
import { filterRoster } from "../filterRoster.js";
import roster from "../pokemonList.js";


function ids(records) {
  return records.map((pokemon) => pokemon.id);
}

test("squ and Water match Squirtle", () => {
  const actual = ids(filterRoster(roster, "squ", "Water"));
  assert.deepStrictEqual(actual, [7]);
});

test("squ and Fire have no match", () => {
  const actual = ids(filterRoster(roster, "squ", "Fire"));
  assert.deepStrictEqual(actual, []);
});
