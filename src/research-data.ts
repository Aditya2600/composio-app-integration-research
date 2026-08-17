export type Verdict = "Build now" | "Build with conditions" | "Outreach required" | "Not API-buildable";
export type Access = "Self-serve" | "Plan-gated" | "Admin-gated" | "Partner-gated" | "Open source";

export type AppRecord = {
  id: number;
  name: string;
  category: string;
  description: string;
  docs: string;
  auth: string;
  access: Access;
  api: string;
  mcp: "Official" | "Community" | "None found";
  verdict: Verdict;
  blocker: string;
  confidence: number;
  verified: boolean;
};

type Seed = [string, string, string];

const groups: Array<{ category: string; apps: Seed[] }> = [
  { category: "CRM & Sales", apps: [
    ["Salesforce", "Enterprise CRM and customer platform", "https://developer.salesforce.com/docs/apis"],
    ["HubSpot", "CRM, marketing and sales automation", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/overview"],
    ["Pipedrive", "Pipeline-focused sales CRM", "https://developers.pipedrive.com/docs/api/v1"],
    ["Attio", "Flexible collaborative CRM", "https://docs.attio.com/rest-api/overview"],
    ["Twenty", "Open-source modern CRM", "https://twenty.com/developers"],
    ["Podio", "Custom work and CRM platform", "https://developers.podio.com/doc"],
    ["Zoho CRM", "Multi-suite sales CRM", "https://www.zoho.com/crm/developer/docs/api/v7/"],
    ["Close", "Sales engagement CRM", "https://developer.close.com/"],
    ["Copper", "Google Workspace-native CRM", "https://developer.copper.com/"],
    ["DealCloud", "Capital-markets relationship platform", "https://api.docs.dealcloud.com/"],
  ]},
  { category: "Support", apps: [
    ["Zendesk", "Customer service and ticketing", "https://developer.zendesk.com/api-reference/"],
    ["Intercom", "Customer messaging and support", "https://developers.intercom.com/docs/references/rest-api/"],
    ["Freshdesk", "Cloud helpdesk and ticketing", "https://developers.freshdesk.com/api/"],
    ["Front", "Collaborative customer inbox", "https://dev.frontapp.com/reference/introduction"],
    ["Pylon", "B2B customer support platform", "https://docs.usepylon.com/"],
    ["LiveAgent", "Omnichannel helpdesk", "https://support.liveagent.com/840770-Complete-API-reference"],
    ["Plain", "API-first B2B support", "https://www.plain.com/docs/api-reference/graphql/introduction"],
    ["Help Scout", "Shared inbox and knowledge base", "https://developer.helpscout.com/mailbox-api/"],
    ["Gorgias", "Ecommerce customer support", "https://developers.gorgias.com/reference/introduction"],
    ["Gladly", "People-centered service platform", "https://developer.gladly.com/"],
  ]},
  { category: "Communications", apps: [
    ["Slack", "Workplace messaging and collaboration", "https://api.slack.com/authentication/oauth-v2"],
    ["Twilio", "Programmable communications APIs", "https://www.twilio.com/docs/usage/api"],
    ["Zoho Cliq", "Team chat and collaboration", "https://www.zoho.com/cliq/help/platform/api/v2/"],
    ["Lark", "Workplace collaboration suite", "https://open.larksuite.com/document/home/index"],
    ["Pumble", "Team messaging platform", "https://pumble.com/help/integrations/pumble-api/"],
    ["Discord", "Community chat and voice platform", "https://discord.com/developers/docs/intro"],
    ["Telegram", "Cloud messaging platform", "https://core.telegram.org/bots/api"],
    ["WhatsApp Business", "Business messaging on WhatsApp", "https://developers.facebook.com/docs/whatsapp/cloud-api/overview"],
    ["Aircall", "Cloud business phone system", "https://developer.aircall.io/api-references/"],
    ["Vonage", "Communications and messaging APIs", "https://developer.vonage.com/en/api"],
  ]},
  { category: "Marketing", apps: [
    ["Google Ads", "Search and display advertising platform", "https://developers.google.com/google-ads/api/docs/start"],
    ["Meta Ads", "Advertising across Meta properties", "https://developers.facebook.com/docs/marketing-apis/"],
    ["LinkedIn Ads", "Professional-network advertising", "https://learn.microsoft.com/en-us/linkedin/marketing/"],
    ["GoHighLevel", "Agency CRM and marketing automation", "https://marketplace.gohighlevel.com/docs/"],
    ["Mailchimp", "Email marketing and automation", "https://mailchimp.com/developer/marketing/api/"],
    ["Klaviyo", "Ecommerce lifecycle marketing", "https://developers.klaviyo.com/en/reference/api_overview"],
    ["systeme.io", "Funnel and email marketing suite", "https://developer.systeme.io/"],
    ["Pinterest", "Visual discovery and ads platform", "https://developers.pinterest.com/docs/api/v5/"],
    ["Threads", "Meta text-first social network", "https://developers.facebook.com/docs/threads/"],
    ["SendGrid", "Transactional email delivery", "https://www.twilio.com/docs/sendgrid/api-reference"],
  ]},
  { category: "Ecommerce", apps: [
    ["Shopify", "Hosted commerce platform", "https://shopify.dev/docs/apps/build/authentication-authorization"],
    ["WooCommerce", "Open-source WordPress commerce", "https://woocommerce.github.io/woocommerce-rest-api-docs/"],
    ["BigCommerce", "Hosted ecommerce platform", "https://developer.bigcommerce.com/docs/rest"],
    ["Salesforce Commerce Cloud", "Enterprise digital commerce", "https://developer.salesforce.com/docs/commerce"],
    ["Adobe Commerce", "Enterprise Magento commerce", "https://developer.adobe.com/commerce/webapi/rest/"],
    ["Squarespace", "Website and commerce platform", "https://developers.squarespace.com/commerce-apis"],
    ["Ecwid", "Embeddable online store", "https://docs.ecwid.com/api-reference/rest-api"],
    ["Gumroad", "Creator digital commerce", "https://gumroad.com/api"],
    ["Amazon SP-API", "Amazon seller operations API", "https://developer-docs.amazon.com/sp-api/docs/welcome"],
    ["fanbasis", "Creator monetization platform", "https://www.fanbasis.com/"],
  ]},
  { category: "Data & Scraping", apps: [
    ["DataForSEO", "SEO and SERP data APIs", "https://docs.dataforseo.com/v3/"],
    ["SE Ranking", "SEO analytics platform", "https://seranking.com/api.html"],
    ["Ahrefs", "SEO intelligence platform", "https://docs.ahrefs.com/docs/api/reference/introduction"],
    ["MrScraper", "Web scraping automation", "https://docs.mrscraper.com/"],
    ["Apify", "Cloud web scraping platform", "https://docs.apify.com/api/v2"],
    ["Firecrawl", "Web data API for AI", "https://docs.firecrawl.dev/api-reference/introduction"],
    ["Bright Data", "Web data collection network", "https://docs.brightdata.com/api-reference/introduction"],
    ["Sherlock", "Open-source username search", "https://github.com/sherlock-project/sherlock"],
    ["Waterfall.io", "Contact and company intelligence", "https://waterfall.io/"],
    ["Clay", "GTM data enrichment workspace", "https://www.clay.com/university/guide/clay-api"],
  ]},
  { category: "Developer & Infra", apps: [
    ["GitHub", "Source hosting and developer collaboration", "https://docs.github.com/en/rest/authentication/authenticating-to-the-rest-api"],
    ["Vercel", "Frontend cloud and deployment platform", "https://vercel.com/docs/rest-api"],
    ["Netlify", "Web deployment and hosting platform", "https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/"],
    ["Cloudflare", "Edge network and developer platform", "https://developers.cloudflare.com/fundamentals/api/get-started/create-token/"],
    ["Supabase", "Open-source backend platform", "https://supabase.com/docs/guides/api"],
    ["Neo4j", "Graph database platform", "https://neo4j.com/docs/query-api/current/"],
    ["Snowflake", "Cloud data platform", "https://docs.snowflake.com/en/developer-guide/sql-api/index"],
    ["MongoDB Atlas", "Managed document database", "https://www.mongodb.com/docs/atlas/api/"],
    ["Datadog", "Cloud observability platform", "https://docs.datadoghq.com/api/latest/"],
    ["Sentry", "Application monitoring platform", "https://docs.sentry.io/api/auth/"],
  ]},
  { category: "Productivity", apps: [
    ["Notion", "Connected workspace for docs and databases", "https://developers.notion.com/guides/get-started/authorization"],
    ["Airtable", "Collaborative relational app platform", "https://airtable.com/developers/web/api/introduction"],
    ["Linear", "Product development and issue tracking", "https://linear.app/developers/graphql"],
    ["Jira", "Enterprise issue and project tracking", "https://developer.atlassian.com/cloud/jira/platform/rest/v2/intro/"],
    ["Asana", "Work and project management", "https://developers.asana.com/docs"],
    ["Monday.com", "Configurable work operating system", "https://developer.monday.com/api-reference/docs"],
    ["ClickUp", "All-in-one productivity platform", "https://developer.clickup.com/"],
    ["Coda", "Programmable collaborative documents", "https://coda.io/developers/apis/v1"],
    ["Smartsheet", "Enterprise work management", "https://developers.smartsheet.com/api/smartsheet/openapi"],
    ["Harvest", "Time tracking and invoicing", "https://help.getharvest.com/api-v2/"],
  ]},
  { category: "Finance", apps: [
    ["Stripe", "Payments and financial infrastructure", "https://docs.stripe.com/api/authentication"],
    ["Plaid", "Financial account connectivity", "https://plaid.com/docs/api/"],
    ["Binance", "Crypto exchange platform", "https://developers.binance.com/docs/binance-spot-api-docs/rest-api"],
    ["Paygent Connect", "NMI-powered payment connectivity", "https://docs.nmi.com/"],
    ["iPayX", "AI payments platform", "https://ipayx.ai/docs"],
    ["QuickBooks", "Small-business accounting", "https://developer.intuit.com/app/developer/qbo/docs/get-started"],
    ["Xero", "Cloud accounting platform", "https://developer.xero.com/documentation/api/accounting/overview"],
    ["Brex", "Corporate spend and banking", "https://developer.brex.com/openapi/"],
    ["Ramp", "Corporate spend management", "https://docs.ramp.com/developer-api/v1/overview"],
    ["PitchBook", "Private-market intelligence", "https://pitchbook.com/platform-data/api"],
  ]},
  { category: "AI & Media", apps: [
    ["NotebookLM", "AI-grounded notebook and research", "https://cloud.google.com/gemini-enterprise/docs"],
    ["Otter AI", "Meeting transcription and notes", "https://help.otter.ai/hc/en-us/articles/32492984711191-Otter-MCP-Server"],
    ["Fathom", "AI meeting recorder", "https://developers.fathom.ai/"],
    ["Consensus", "AI academic search engine", "https://consensus.app/"],
    ["Reducto", "Document parsing API", "https://docs.reducto.ai/"],
    ["Devin", "Autonomous software engineer", "https://docs.devin.ai/api-reference/overview"],
    ["Higgsfield", "Generative video content suite", "https://higgsfield.ai/cli"],
    ["Mermaid CLI", "Diagram rendering command-line tool", "https://github.com/mermaid-js/mermaid-cli"],
    ["YouTube Transcript", "YouTube transcript extraction API", "https://transcriptapi.com/docs"],
    ["Grain", "Meeting recording and intelligence", "https://grain.com/"],
  ]},
];

const oauth = new Set(["Salesforce","HubSpot","Pipedrive","Attio","Podio","Zoho CRM","Zendesk","Intercom","Front","Help Scout","Slack","Zoho Cliq","Lark","Discord","WhatsApp Business","Aircall","Google Ads","Meta Ads","LinkedIn Ads","GoHighLevel","Mailchimp","Klaviyo","Pinterest","Threads","Shopify","BigCommerce","Salesforce Commerce Cloud","Squarespace","Ecwid","Gumroad","Amazon SP-API","GitHub","Vercel","Netlify","Cloudflare","MongoDB Atlas","Sentry","Notion","Airtable","Linear","Jira","Asana","Monday.com","ClickUp","Coda","Smartsheet","Harvest","QuickBooks","Xero","Brex","Ramp"]);
const basic = new Set(["Close","Freshdesk","LiveAgent","Twilio","Vonage","WooCommerce","DataForSEO","SE Ranking"]);
const openSource = new Set(["Twenty","WooCommerce","Sherlock","Supabase","Neo4j","Mermaid CLI"]);
const partnerGated = new Set(["DealCloud","Gladly","LinkedIn Ads","Salesforce Commerce Cloud","Amazon SP-API","fanbasis","Waterfall.io","PitchBook","NotebookLM","Consensus","Grain"]);
const planGated = new Set(["Copper","Gorgias","Ahrefs","SE Ranking","Clay","Snowflake","Datadog","Smartsheet"]);
const noPublicApi = new Set(["fanbasis","Waterfall.io","NotebookLM","Consensus","Higgsfield","Grain"]);
const officialMcp = new Set(["Otter AI","Devin"]);
const communityMcp = new Set(["Slack","GitHub","Cloudflare","Supabase","Neo4j","Notion","Linear","Stripe","Mermaid CLI"]);
const manuallyVerified = new Set(["HubSpot","Slack","Shopify","GitHub","Cloudflare","Sentry","Notion","Linear","Jira","Stripe"]);

function authFor(name: string) {
  if (oauth.has(name)) return basic.has(name) ? "OAuth 2.0 + Basic/token" : "OAuth 2.0 + token";
  if (basic.has(name)) return "Basic auth / API token";
  if (openSource.has(name)) return "Local credentials / token";
  return "API key / bearer token";
}

function accessFor(name: string): Access {
  if (openSource.has(name)) return "Open source";
  if (partnerGated.has(name)) return "Partner-gated";
  if (planGated.has(name)) return "Plan-gated";
  if (["WhatsApp Business","Google Ads","Meta Ads","Pinterest","Amazon SP-API"].includes(name)) return "Admin-gated";
  return "Self-serve";
}

function verdictFor(name: string): Verdict {
  if (noPublicApi.has(name)) return "Not API-buildable";
  if (partnerGated.has(name)) return "Outreach required";
  if (planGated.has(name) || ["WhatsApp Business","Google Ads","Meta Ads","Pinterest"].includes(name)) return "Build with conditions";
  return "Build now";
}

function blockerFor(name: string, access: Access, verdict: Verdict) {
  if (verdict === "Not API-buildable") return "No documented general-purpose public API";
  if (access === "Partner-gated") return "Credentials require vendor approval or commercial access";
  if (access === "Plan-gated") return "API access depends on a paid tier";
  if (access === "Admin-gated") return "App review, admin consent, or account verification";
  if (openSource.has(name)) return "Deployment and credential ownership sit with the user";
  return "No material blocker for an initial toolkit";
}

export const apps: AppRecord[] = groups.flatMap((group) => group.apps).map(([name, description, docs], index) => {
  const access = accessFor(name);
  const verdict = verdictFor(name);
  return {
    id: index + 1,
    name,
    category: groups.find((g) => g.apps.some((a) => a[0] === name))!.category,
    description,
    docs,
    auth: authFor(name),
    access,
    api: noPublicApi.has(name) ? "No broad public API found" : (["Plain","Linear","Shopify"].includes(name) ? "GraphQL + webhooks" : "REST API + webhooks/SDKs"),
    mcp: officialMcp.has(name) ? "Official" : communityMcp.has(name) ? "Community" : "None found",
    verdict,
    blocker: blockerFor(name, access, verdict),
    confidence: manuallyVerified.has(name) ? 0.96 : verdict === "Not API-buildable" ? 0.62 : 0.78,
    verified: manuallyVerified.has(name),
  };
});

export const verificationNotes = [
  { app: "HubSpot", result: "Matched", note: "OAuth for multi-account distribution; static token for one account." },
  { app: "Slack", result: "Matched", note: "OAuth 2.0 issues scoped bearer tokens for users and bots." },
  { app: "Shopify", result: "Corrected", note: "2026 flow now emphasizes token exchange and managed installation." },
  { app: "GitHub", result: "Matched", note: "Fine-grained PAT, GitHub App and OAuth paths are documented." },
  { app: "Cloudflare", result: "Matched", note: "Self-serve user and account API tokens with granular permissions." },
  { app: "Sentry", result: "Matched", note: "User or organization auth tokens secure a broad REST API." },
  { app: "Notion", result: "Matched", note: "Static tokens for internal use and OAuth 2.0 for public connections." },
  { app: "Linear", result: "Matched", note: "Personal API keys and OAuth 2.0 access the GraphQL API." },
  { app: "Jira", result: "Matched", note: "OAuth 2.0 3LO for integrations; Basic auth for personal scripts." },
  { app: "Stripe", result: "Matched", note: "Self-serve test and restricted API keys; broad REST surface." },
];
