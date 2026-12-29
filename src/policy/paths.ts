import { constants } from "node:fs";
import { copyFile, mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

export function resolveCodexHome(
  environment: NodeJS.ProcessEnv = process.env,
  userHome = homedir(),
): string {
  const configuredHome = environment.CODEX_HOME;
  return resolve(configuredHome !== undefined && configuredHome.trim() !== ""
    ? configuredHome
    : join(userHome, ".codex"));
}

export function resolveLimenPolicyPath(userHome = homedir()): string {
  return join(userHome, ".limen", "policy.yaml");
}

export async function seedPolicy(template: string | URL) {
  const directory = join(homedir(), ".limen");
  const policyPath = join(directory, "policy.yaml");
  await mkdir(directory, { recursive: true, mode: 0o700 });
  try {
    await copyFile(template, policyPath, constants.COPYFILE_EXCL);
    return { policyPath, seeded: true };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") {
      return { policyPath, seeded: false };
    }
    throw error;
  }
}
