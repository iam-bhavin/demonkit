// An expected error caused by the user's input or environment
// (not a bug in DemonKit). Its message is shown as-is, plus an optional hint.
export class CliError extends Error {
  constructor(message, { hint, cause } = {}) {
    super(message, { cause });
    this.name = "CliError";
    this.hint = hint;
  }
}
