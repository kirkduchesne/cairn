const { chromium } = require('playwright');

function launchBrowser() {
  const executablePath = process.env.CHROME_PATH;
  return chromium.launch(executablePath ? { executablePath } : { channel: 'chrome' });
}

module.exports = { launchBrowser };
