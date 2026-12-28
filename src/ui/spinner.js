import ora from "ora";

export async function withSpinner(text, task, { successText, failText } = {}) {
  const spinner = ora(text).start();

  try {
    const result = await task(spinner);
    spinner.succeed(successText ?? text);
    return result;
  } catch (error) {
    spinner.fail(failText ?? text);
    throw error;
  }
}
