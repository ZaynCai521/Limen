import { seedPolicy } from "../dist/src/policy/paths.js";

const { policyPath, seeded } = await seedPolicy(new URL("../config/policy.yaml", import.meta.url));
console.log(`${seeded ? "Created" : "Kept"} policy: ${policyPath}`);
