import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
import ts from "typescript";

const source = readFileSync(new URL("../src/i18n/translations.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { resolveLanguage, translate } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

test("uses the preferred system language and falls back to English", () => {
  assert.equal(resolveLanguage(null, ["es-AR", "en-US"]), "es");
  assert.equal(resolveLanguage(null, ["en-US", "es"]), "en");
  assert.equal(resolveLanguage(null, ["pt-BR"]), "en");
  assert.equal(resolveLanguage(null, []), "en");
});
test("manual choice overrides system preference; invalid values are ignored", () => {
  assert.equal(resolveLanguage("en", ["es-AR"]), "en");
  assert.equal(resolveLanguage("es", ["en-US"]), "es");
  assert.equal(resolveLanguage("fr", ["es-AR"]), "es");
});
test("translates dynamic counts, accessible labels and errors with references", () => {
  assert.equal(translate("0 of 4 projects", "es"), "0 de 4 proyectos");
  assert.equal(translate("View live demo of Minibus Oasis", "es"), "Ver demo de Minibús Oasis");
  assert.equal(translate("Unable to send message right now. Please try again. [ref: abc]", "es"), "No se pudo enviar el mensaje. Volvé a intentarlo. [ref: abc]");
  assert.equal(translate("Send Message", "en"), "Send Message");
});
