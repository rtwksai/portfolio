// The data and its shape are in content/ at the repo root. The main site reads the same folder.
import { collectionsAt } from "../../content/collections";

export const collections = collectionsAt("../content");
