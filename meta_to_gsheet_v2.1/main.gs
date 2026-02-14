/**
 * MAIN CONTROLLER
 * Run this function to update all sheets defined in Configuration.gs
 */
function runAllReports() {
  // 1. Check and Refresh Token
  refreshToken();
  
  const props = PropertiesService.getScriptProperties();
  const accessToken = props.getProperty('ACCESS_TOKEN');
  
  if (!accessToken) {
    throw new Error("CRITICAL: No Access Token found. Please run 'initializeScript' inside Utilities.gs first.");
  }

  // 2. Iterate through every report in your config
  REPORT_CONFIGS.forEach(config => {
    console.log(`🚀 Starting Report: ${config.sheetName}...`);
    try {
      fetchAndWriteReport(config, accessToken);
    } catch (e) {
      console.error(`Failed to run report [${config.sheetName}]: ${e.message}`);
    }
  });
  
  console.log("All reports completed. 🔥");
}