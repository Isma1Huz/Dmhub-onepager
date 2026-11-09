import type { DemoId, Locale } from "../config";
import { demo1 } from "./demo1";
import { demo2 } from "./demo2";
import { demo3 } from "./demo3";

export const getDemo1 = (l: Locale) => demo1[l];
export const getDemo2 = (l: Locale) => demo2[l];
export const getDemo3 = (l: Locale) => demo3[l];
export const demoTitle = (d: DemoId, l: Locale) => ({ "demo-1": demo1, "demo-2": demo2, "demo-3": demo3 })[d][l].title;
