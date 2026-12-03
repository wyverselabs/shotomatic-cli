import assert from "node:assert/strict";
import test from "node:test";
import { openArguments } from "../src/launch.js";
import { DEFAULT_APP_NAME, DEFAULT_BUNDLE_ID } from "../src/socketPath.js";

test("opens the stable app by bundle id in the background with the background-launch flag", () => {
  assert.deepEqual(openArguments(DEFAULT_APP_NAME), ["-g", "-b", DEFAULT_BUNDLE_ID, "--args", "--background-launch"]);
});

test("opens a named profile by app name with the background-launch flag", () => {
  assert.deepEqual(openArguments("Shotomatic (Dev)"), [
    "-g",
    "-a",
    "Shotomatic (Dev)",
    "--args",
    "--background-launch",
  ]);
});
