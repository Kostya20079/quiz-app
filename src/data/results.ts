export type Result = {
// Unique per saved result - two attempts on the same day included.
// Set when saving locally; in lab 9 the translation layer fills it in.
id: string;
nick: string;
score: number;
total: number;
type: string;
date: string;
};