import { setI18n } from "react-i18next";
import { beforeEach } from "vitest";

import { createI18n } from "./src/i18n/instance.ts";

beforeEach(() => {
  setI18n(createI18n());
});
