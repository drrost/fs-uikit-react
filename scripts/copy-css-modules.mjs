import { promises as fs } from "node:fs";
import path from "node:path";

const SRC = path.resolve("src");
const DIST = path.resolve("dist");

async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) {
            await walk(full);
            continue;
        }
        if (e.isFile() && e.name.endsWith(".module.css")) {
            const rel = path.relative(SRC, full);
            const out = path.join(DIST, rel);

            await fs.mkdir(path.dirname(out), { recursive: true });
            await fs.copyFile(full, out);
        }
    }
}

await walk(SRC);
