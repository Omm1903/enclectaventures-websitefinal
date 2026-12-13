import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = readFileSync(new URL("../components/analytics/google-analytics.tsx", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
}).outputText;

function mount({ origin = "https://www.enclecta.in", privacy = {}, existingGtag } = {}) {
  const hooks = [];
  const win = { location: { origin, search: "?email=private%40example.com" } };
  if (existingGtag) win.gtag = existingGtag;
  const document = { title: "Enclecta Ventures", querySelector: () => null, formValue: "private form value" };
  let pathname = "/";
  let hookIndex = 0;
  let effects = [];

  const react = {
    useRef(initial) {
      const index = hookIndex++;
      return hooks[index] ??= { current: initial };
    },
    useState(initial) {
      const index = hookIndex++;
      if (!hooks[index]) hooks[index] = { value: initial };
      return [hooks[index].value, (value) => { hooks[index].value = value; }];
    },
    useEffect(effect, dependencies) {
      const index = hookIndex++;
      const previous = hooks[index]?.dependencies;
      if (!previous || dependencies.some((value, i) => value !== previous[i])) effects.push(effect);
      hooks[index] = { dependencies };
    },
  };
  const exports = {};
  vm.runInNewContext(compiled, {
    exports,
    window: win,
    navigator: privacy,
    document,
    require(name) {
      if (name === "react") return react;
      if (name === "next/navigation") return { usePathname: () => pathname };
      if (name === "next/script") return () => null;
      if (name === "react/jsx-runtime") return { jsx: (type, props) => ({ type, props }) };
      throw new Error(`Unexpected import: ${name}`);
    },
  });

  function render() {
    hookIndex = 0;
    effects = [];
    const result = exports.default({ measurementId: "G-YL0QT8SF7Q", siteUrl: "https://www.enclecta.in" });
    for (const effect of effects) effect();
    return result;
  }

  return { win, render, setPathname: (value) => { pathname = value; } };
}

test("queues Arguments commands and one manual page view per pathname", () => {
  const app = mount();
  app.render();
  app.render();

  assert.equal(app.win.dataLayer.length, 3);
  assert.ok(app.win.dataLayer.every((command) => Object.prototype.toString.call(command) === "[object Arguments]"));
  assert.equal(app.win.dataLayer[0][0], "js");
  assert.equal(app.win.dataLayer[1][0], "config");
  assert.equal(app.win.dataLayer[1][1], "G-YL0QT8SF7Q");
  assert.equal(app.win.dataLayer[1][2].send_page_view, false);
  assert.equal(app.win.dataLayer[2][0], "event");
  assert.equal(app.win.dataLayer[2][1], "page_view");
  assert.equal(app.win.dataLayer[2][2].send_to, "G-YL0QT8SF7Q");
  assert.equal(app.win.dataLayer[2][2].page_location, "https://www.enclecta.in/");
  assert.equal(app.win.dataLayer[2][2].page_referrer, "");

  app.render();
  assert.equal(app.win.dataLayer.length, 3);
  app.setPathname("/services");
  app.render();
  assert.equal(app.win.dataLayer.length, 4);
  assert.equal(app.win.dataLayer[3][1], "page_view");
  assert.equal(app.win.dataLayer[3][2].page_location, "https://www.enclecta.in/services");
  assert.equal(app.win.dataLayer[3][2].page_referrer, "https://www.enclecta.in/");
  assert.ok(!JSON.stringify(app.win.dataLayer).includes("private form value"));
  assert.ok(!JSON.stringify(app.win.dataLayer).includes("private%40example.com"));
});

test("respects production origin and browser privacy preferences", () => {
  for (const options of [
    { origin: "http://localhost:3000" },
    { privacy: { globalPrivacyControl: true } },
    { privacy: { doNotTrack: "1" } },
  ]) {
    const app = mount(options);
    app.render();
    app.render();
    assert.equal(app.win.dataLayer, undefined);
  }
});

test("reuses an existing gtag without adding another js command", () => {
  const commands = [];
  const app = mount({ existingGtag: (...args) => commands.push(args) });
  app.render();
  app.render();
  assert.equal(commands.length, 2);
  assert.equal(commands[0][0], "config");
  assert.equal(commands[1][1], "page_view");
  assert.equal(app.win.dataLayer, undefined);
});
