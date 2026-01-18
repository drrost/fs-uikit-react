import { promises as fs } from "node:fs";
import path from "node:path";

const SRC = path.resolve("src");
const DIST = path.resolve("dist");
const ICONS_DIR = path.resolve("src/assets/icons");
const COMPONENTS_DIR = path.resolve("src/components");

async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) {
            await walk(full);
            continue;
        }
        const isModuleCss = e.isFile() && e.name.endsWith(".module.css");
        const isIconsCss = e.isFile() && full.startsWith(ICONS_DIR) && e.name.endsWith(".css");
        const isComponentReadme = e.isFile() && e.name.toLowerCase() === "readme.md" && full.startsWith(COMPONENTS_DIR);
        if (isModuleCss || isIconsCss || isComponentReadme) {
            const rel = path.relative(SRC, full);
            const out = path.join(DIST, rel);

            await fs.mkdir(path.dirname(out), { recursive: true });
            await fs.copyFile(full, out);
        }
    }
}

await walk(SRC);
