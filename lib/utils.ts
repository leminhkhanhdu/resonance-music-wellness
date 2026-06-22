export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function findSession(id: string) {
  return import("./mock-data").then(({ sessions }) => sessions.find((session) => session.id === id));
}
