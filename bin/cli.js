#!/usr/bin/env node

import { Command } from "commander";
import chalk from "chalk";
import 'dotenv/config';
import { scrapeDocs } from "../src/index.js";

const program = new Command();

program
  .name("ai-docs-scraper")
  .description("Fetch a URL and convert it to dense, AI-optimized markdown")
  .argument("<url>", "URL of the documentation to scrape")
  .argument("[output]", "Output markdown file path", "scraped-docs.md")
  .action(async (url, output) => {
      console.log(chalk.blue(`Scraping docs from: ${url}`));
      try {
          await scrapeDocs(url, output);
          console.log(chalk.green(`\nSuccess! AI-optimized markdown saved to ${output}`));
      } catch (err) {
          console.error(chalk.red(`\nError: ${err.message}`));
          process.exit(1);
      }
  });

program.parse();
