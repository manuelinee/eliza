import { expect, test } from "vitest";
import * as ui from "../src/index.ts";

test("the package entry point exports every component, Dialog and EmptyState included", () => {
  for (const name of [
    "Alert",
    "Button",
    "Card",
    "Checkbox",
    "Dialog",
    "DialogClose",
    "DialogContent",
    "DialogTitle",
    "DialogTrigger",
    "EmptyState",
    "Input",
    "Label",
    "Progress",
    "Skeleton",
    "Spinner",
    "Textarea",
  ] as const) {
    expect(ui[name], name).toBeDefined();
  }
});
