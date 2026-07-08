const packageName = process.argv[2] || "typescript";
const ts = require(packageName);

console.log(`package: ${packageName}`);
console.log(`resolved: ${require.resolve(packageName)}`);
console.log(`version: ${ts.version}`);
console.log(
  `typeof getDefaultCompilerOptions: ${typeof ts.getDefaultCompilerOptions}`,
);

if (typeof ts.getDefaultCompilerOptions !== "function") {
  throw new TypeError("ts.getDefaultCompilerOptions is not a function");
}

console.log("default compiler options:", ts.getDefaultCompilerOptions());
