import axios from "axios";
import * as cheerio from "cheerio";
import TurndownService from "turndown";
import fs from "fs/promises";

export async function scrapeDocs(url, outputPath) {
    try {
        const response = await axios.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (AI-Scraper)' } });
        const html = response.data;
        const $ = cheerio.load(html);
        
        // Remove unnecessary elements
        $('script, style, nav, footer, header, iframe, noscript, svg, button').remove();
        
        // Focus on main content area if available, else body
        let mainContent = $('main').html() || $('article').html() || $('.content').html() || $('.documentation').html() || $('body').html();
        
        const turndownService = new TurndownService({
            headingStyle: 'atx',
            codeBlockStyle: 'fenced'
        });
        
        // Configure turndown to keep useful structure and ditch the rest
        turndownService.remove(['style', 'script', 'noscript']);
        
        const markdown = turndownService.turndown(mainContent);
        
        // Clean up markdown (remove multiple empty lines)
        const optimizedMarkdown = markdown.replace(/\n{3,}/g, '\n\n').trim();
        
        await fs.writeFile(outputPath, optimizedMarkdown, "utf8");
        return true;
    } catch (err) {
        throw new Error(`Scraping failed: ${err.message}`);
    }
}
