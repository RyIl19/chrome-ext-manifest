#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const manifestPath = path.join(__dirname, "manifest.jsonc");
const outputPath = path.join(process.cwd(), "manifest.jsonc");

try {
    fs.copyFileSync(manifestPath, outputPath);
} catch (err) {
    console.log("Creating file was cancelled because of an error!");
    console.log("Error \n", err);
}