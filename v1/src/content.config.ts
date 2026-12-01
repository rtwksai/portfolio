// The data and its shape are in content/ at the repo root. Every site in this repo reads the same folder.
import { collectionsAt } from "../../content/collections";

export const collections = collectionsAt("../content");
