import type { UserConfig } from "@commitlint/types";
import { RuleConfigSeverity } from "@commitlint/types";

const configuration: UserConfig = {
  extends: ["@commitlint/config-conventional"],
  parserPreset: "conventional-changelog-atom",
  formatter: "@commitlint/format",
  rules: {
    "subject-case": [
      RuleConfigSeverity.Error,
      "always",
      ["sentence-case", "start-case", "pascal-case", "upper-case"],
    ],
    "type-case": [RuleConfigSeverity.Error, "always", ["lower-case"]] as const,
    "type-enum": [
      RuleConfigSeverity.Error,
      "always",
      [
        "build",
        "ci",
        "docs",
        "feat",
        "fix",
        "perf",
        "refactor",
        "revert",
        "style",
        "test",
      ],
    ],
  },
};

export default configuration;
