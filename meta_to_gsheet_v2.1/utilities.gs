/**
 * WORKER: Fetches data and writes to the specific sheet
 */
function fetchAndWriteReport(config, token) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(config.sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(config.sheetName);
  }

  // 1. Build the API URL
  let url = `https://graph.facebook.com/${GLOBAL_SETTINGS.API_VERSION}/act_${CREDENTIALS.AD_ACCOUNT_ID}/insights` +
            `?fields=${config.apiFields},date_start,date_stop` +
            `&date_preset=${GLOBAL_SETTINGS.DATE_PRESET}` +
            `&level=${config.level}` +
            `&access_token=${token}` +
            `&limit=500`;

  // Apply Time Increment (The Daily Breakdown logic)
  if (config.time_increment) {
    url += `&time_increment=${config.time_increment}`;
  }

  // 3. APPLY FILTERS (The New Logic)
  // We must JSON stringify and then URI encode the filter array
  if (config.filters && config.filters.length > 0) {
    const filterString = encodeURIComponent(JSON.stringify(config.filters));
    url += `&filtering=${filterString}`;
  }

  // 3. Fetch Data
  const data = fetchAllPages(url);

  // 4. Write Data
  if (data.length > 0) {
    appendDataToSheet(sheet, data, config.columns);
  } else {
    console.log(`⚠️ No data found for ${config.sheetName}.`);
  }
}

/**
 * HELPER: Recursive Pagination
 */
function fetchAllPages(url) {
  let data = [];
  let nextUrl = url;
  while (nextUrl) {
    Utilities.sleep(100); // Tiny pause to be nice to API limits
    const response = UrlFetchApp.fetch(nextUrl, { muteHttpExceptions: true });
    const json = JSON.parse(response.getContentText());
    
    if (json.error) throw new Error(json.error.message);
    if (json.data) data.push(...json.data);
    
    nextUrl = (json.paging && json.paging.next) ? json.paging.next : null;
  }
  return data;
}

/**
 * HELPER: Smart Appender
 */
function appendDataToSheet(sheet, data, columns) {
  let output = [];
  const lastRow = sheet.getLastRow();

  // Add Headers if sheet is empty
  if (lastRow === 0) {
    output.push(columns);
  }

  data.forEach(row => {
    // Flatten Actions
    let actionMap = {};
    if (row.actions) {
      row.actions.forEach(a => actionMap[a.action_type] = a.value);
    }
    if (row.action_values) {
      row.action_values.forEach(a => actionMap[a.action_type + '_value'] = a.value);
    }

    // Map row to columns
    const formattedRow = columns.map(header => {
      if (row.hasOwnProperty(header)) return row[header];
      if (actionMap.hasOwnProperty(header)) return actionMap[header];
      if (actionMap.hasOwnProperty(header + '_value')) return actionMap[header + '_value'];
      return 0;
    });

    output.push(formattedRow);
  });

  if (output.length > 0) {
    const startRow = lastRow === 0 ? 1 : lastRow + 1;
    sheet.getRange(startRow, 1, output.length, output[0].length).setValues(output);
    console.log(`✅ Written ${output.length} rows to ${sheet.getName()}`);
  }
}

/**
 * SETUP: Run this ONCE manually to save credentials
 */
function initializeScript() {
  const props = PropertiesService.getScriptProperties();
  props.setProperties({
    'ACCESS_TOKEN': CREDENTIALS.INITIAL_TOKEN,
    'APP_ID': CREDENTIALS.APP_ID,
    'APP_SECRET': CREDENTIALS.APP_SECRET
  });
  refreshToken();
  console.log("✅ Initialization complete. Credentials saved.");
}

/**
 * AUTH: Token Refresher
 */
function refreshToken() {
  const props = PropertiesService.getScriptProperties();
  const currentToken = props.getProperty('ACCESS_TOKEN');
  const appId = props.getProperty('APP_ID');
  const appSecret = props.getProperty('APP_SECRET');

  if (!currentToken) return;

  const refreshUrl = `https://graph.facebook.com/${GLOBAL_SETTINGS.API_VERSION}/oauth/access_token` +
                     `?grant_type=fb_exchange_token` +
                     `&client_id=${appId}` +
                     `&client_secret=${appSecret}` +
                     `&fb_exchange_token=${currentToken}`;
  
  try {
    const response = UrlFetchApp.fetch(refreshUrl, { muteHttpExceptions: true });
    const json = JSON.parse(response.getContentText());
    if (json.access_token) {
      props.setProperty('ACCESS_TOKEN', json.access_token);
      console.log("🔄 Token validity extended.");
    }
  } catch (e) {
    console.error("⚠️ Token refresh skipped/failed: " + e.toString());
  }
}