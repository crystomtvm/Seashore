import { existsSync, readFileSync, readdirSync } from "node:fs";
import { expect, it } from "vitest";
it("every referenced image and video exists in public", () => {
  const files = readdirSync("src", { recursive: true, encoding: "utf8" }).filter((f) => /\.tsx?$/.test(f) && !f.startsWith("test"));
  const refs = files.flatMap((f) => readFileSync(`src/${f}`, "utf8").match(/\/(images|videos)\/[\w./-]+\.\w+/g) ?? []);
  expect(refs.filter((r) => !existsSync(`public${r}`))).toEqual([]);
  expect(refs.length).toBeGreaterThan(30);
});
