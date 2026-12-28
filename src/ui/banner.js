import pc from "picocolors";

const gradientColors = [
  [190, 150, 255],
  [145, 130, 255],
  [105, 145, 255],
  [100, 195, 255],
];

function gradient(text) {
  if (!pc.isColorSupported) {
    return text;
  }

  return (
    [...text]
      .map((char, index) => {
        const [r, g, b] =
          gradientColors[Math.floor(index / 3) % gradientColors.length];

        return `\x1b[38;2;${r};${g};${b}m${char}`;
      })
      .join("") + pc.reset("")
  );
}

export function printWelcome(version) {
  const width = 58;

  const line = (content = "") => {
    const visibleLength = content.replace(
      new RegExp(String.raw`\x1b\[[0-9;]*m`, "g"),
      "",
    ).length;
    const padding = Math.max(0, width - visibleLength - 2);

    return `  ${pc.dim("│")} ${content}${" ".repeat(padding)} ${pc.dim("│")}`;
  };

  const topBorder = pc.dim(`  ╭${"─".repeat(width)}╮`);
  const bottomBorder = pc.dim(`  ╰${"─".repeat(width)}╯`);

  console.log();
  console.log(topBorder);
  console.log(line());
  console.log(line(`  ${pc.bold(gradient("◈ DEMONKIT"))}`));
  console.log(line());
  console.log(line(`  ${pc.bold("BUILD WITHOUT THE BOILERPLATE.")}`));
  console.log(line(`  ${pc.dim("Your next project starts here.")}`));
  console.log(line());
  console.log(
    line(`  ${pc.dim("CRAFTED WITH PRECISION BY")} ${pc.bold("DEMONDEV")}`),
  );
  console.log(
    line(`  ${pc.dim(`v${version} • START SMARTER. BUILD FASTER.`)}`),
  );
  console.log(line());
  console.log(bottomBorder);
  console.log();
}
