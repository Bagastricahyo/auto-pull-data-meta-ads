// --- 1. CREDENTIALS ---
const CREDENTIALS = {
  APP_ID: 'YOUR_APP_ID', 
  APP_SECRET: 'YOUR_APP_SECRET', 
  AD_ACCOUNT_ID: 'AD_ACCOUNT_ID', 
  INITIAL_TOKEN: 'PASTE_TOKEN_HERE_ONCE' // Only for the very first initialization
};

// --- 2. GLOBAL SETTINGS ---
const GLOBAL_SETTINGS = {
  API_VERSION: 'v24.0',
  // 'yesterday' is best for daily automation to avoid duplicates.
  // If you are doing a one-time historical dump, change this to 'last_30d' or similar.
  DATE_PRESET: 'last_7d' 
};

// --- 3. REPORT CONFIGURATIONS ---
const REPORT_CONFIGS = [
  {
    sheetName: 'monthly_account_test',
    level: 'account',
    // API Fields to request (must include everything you want to map)
    apiFields: 'campaign_name, spend, impressions, reach, inline_link_clicks, unique_inline_link_clicks, actions',
    // Columns exactly as they should appear in the Sheet
    columns: [
    'date_start', 
    'date_stop',
    'reach',
    'impressions',
    'inline_link_clicks',
    'spend',
    'lead',
    'unique_inline_link_clicks',
    'contact', 
    'post_engagement',
    ]
  },
  {
    sheetName: 'monthly_campaign_test',
    level: 'campaign',
    apiFields: 'campaign_name, spend, impressions, reach, inline_link_clicks, unique_inline_link_clicks, actions',
    columns: [
    'date_start', 
    'date_stop', 
    'campaign_name', 
    'reach',
    'impressions',
    'inline_link_clicks',
    'spend',
    'lead',
    'unique_inline_link_clicks',
    'contact', 
    'post_engagement', 
    'instagram_profile_visit',
    ]
  },
  ,
  {
    sheetName: 'monthly_adset_test',
    level: 'adset',
    apiFields: 'adset_name, campaign_name, spend, impressions, reach, inline_link_clicks, unique_inline_link_clicks, actions',
    columns: [
    'date_start', 
    'date_stop', 
    'adset_name',
    'campaign_name', 
    'reach',
    'impressions',
    'inline_link_clicks',
    'spend',
    'lead',
    'unique_inline_link_clicks',
    'contact', 
    'post_engagement', 
    'instagram_profile_visit',
    ]
  },
  {
    sheetName: 'monthly_ads_test',
    level: 'ad',
    apiFields: 'ad_name, adset_name, campaign_name, spend, impressions, reach, inline_link_clicks, unique_inline_link_clicks, actions',
    columns: [
    'date_start', 
    'date_stop', 
    'ad_name',
    'adset_name',
    'campaign_name', 
    'reach',
    'impressions',
    'inline_link_clicks',
    'spend',
    'lead',
    'unique_inline_link_clicks',
    'contact', 
    'post_engagement', 
    'instagram_profile_visit',
    ]
  },
  {
    sheetName: 'daily_account_test',
    level: 'account', // or 'campaign' if you want daily data per campaign
    time_increment: '1', 
    apiFields: 'spend, impressions, reach, inline_link_clicks, unique_inline_link_clicks, actions',
    columns: [
      'date_start', 
      'date_stop', 
      'reach', 
      'impressions', 
      'inline_link_clicks', 
      'spend', 
      'lead', 
      'unique_inline_link_clicks',
      'contact',
      'post_engagement'
    ]
  },
  {
    sheetName: 'overview_general',
    level: 'account',
    // API Fields to request (must include everything you want to map)
    apiFields: 'campaign_name, spend, impressions, reach, inline_link_clicks, unique_inline_link_clicks, actions',
    // Columns exactly as they should appear in the Sheet
    columns: [
    'date_start', 
    'date_stop',
    'reach',
    'impressions',
    'inline_link_clicks',
    'spend',
    'lead',
    'unique_inline_link_clicks',
    'contact', 
    'post_engagement',
    ],
    // Filter for campaigns containing specific text
    filters: [
      {
        field: 'campaign.name',
        operator: 'CONTAIN', // Options: CONTAIN, NOT_CONTAIN, EQUAL
        value: 'General' // Case-sensitive! Matches "Summer Shoes", "Shoes Promo"
      }
    ]
  },
  {
    sheetName: 'daily_general',
    level: 'account',
    // API Fields to request (must include everything you want to map)
    time_increment: '1',
    apiFields: 'campaign_name, spend, impressions, reach, inline_link_clicks, unique_inline_link_clicks, actions',
    // Columns exactly as they should appear in the Sheet
    columns: [
    'date_start', 
    'date_stop',
    'reach',
    'impressions',
    'inline_link_clicks',
    'spend',
    'lead',
    'unique_inline_link_clicks',
    'contact', 
    'post_engagement',
    ],
    // Filter for campaigns containing specific text
    filters: [
      {
        field: 'campaign.name',
        operator: 'CONTAIN', // Options: CONTAIN, NOT_CONTAIN, EQUAL
        value: 'General' // Case-sensitive! Matches "Summer Shoes", "Shoes Promo"
      }
    ]
  }
];