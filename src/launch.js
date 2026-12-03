import { spawn } from "node:child_process";
import { DEFAULT_APP_NAME, DEFAULT_BUNDLE_ID } from "./socketPath.js";

// Shotomatic 1.10.6 and later stays out of the Dock, without a window, until the person opens it; older versions ignore it.
const BACKGROUND_LAUNCH = ["--args", "--background-launch"];

export const openArguments = (appName) => {
  if (appName === DEFAULT_APP_NAME) return ["-g", "-b", DEFAULT_BUNDLE_ID, ...BACKGROUND_LAUNCH];
  return ["-g", "-a", appName, ...BACKGROUND_LAUNCH];
};

export const launchApp = (appName) =>
  new Promise((resolve) => {
    const child = spawn("open", openArguments(appName), { stdio: "ignore" });
    child.once("error", () => resolve(false));
    child.once("exit", (code) => resolve(code === 0));
  });
