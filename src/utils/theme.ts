export type Theme = "light" | "dark";

export function resolveTheme(saved: string | null, prefersLight: boolean): Theme {
  return saved === "light" || saved === "dark" ? saved : prefersLight ? "light" : "dark";
}
