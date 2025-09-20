import express from "express";
import axios from "axios";
import cors from "cors";
import { URLSearchParams } from "url";

const app = express();
const PORT = 4000;

// In-memory storage for tokens for this simple example
// In a real production app, you would use a secure database or session store
let salesforceTokens = null;

// --- WARNING: HARDCODED CREDENTIALS - FOR DEMO PURPOSES ONLY ---
// In a production environment, NEVER hardcode your secrets.
// Use environment variables (e.g., process.env) to keep your credentials secure.
const SF_CLIENT_ID = "abc";
const SF_CLIENT_SECRET = "abc";
// ----------------------------------------------------------------

// This is the URI of THIS server's callback endpoint. Salesforce will redirect here.
const SERVER_REDIRECT_URI = "http://localhost:4000/callback"; 
// This is the URI of the frontend application. This server will redirect the user's browser here.
const FRONTEND_URI = "http://localhost:3000"; 

// A critical check to ensure the server doesn't start without necessary credentials.
if (!SF_CLIENT_ID || !SF_CLIENT_SECRET) {
    console.error("FATAL ERROR: Salesforce Client ID and Secret must be provided.");
    process.exit(1);
}

// Middleware setup
// Use CORS to allow requests from our frontend application
app.use(cors({ origin: FRONTEND_URI }));
app.use(express.json());

/**
 * [STEP 1] /login
 * The frontend redirects the user's browser to this endpoint.
 * This endpoint's sole job is to construct the Salesforce authorization URL and redirect the user there.
 */
app.get("/login", (req, res) => {
  // The 'scope' parameter determines what permissions we are asking for.
  // 'api' allows access to Salesforce APIs, 'refresh_token' allows us to get a new access token without user interaction.
  const authUrl = `https://login.salesforce.com/services/oauth2/authorize?response_type=code&client_id=${SF_CLIENT_ID}&redirect_uri=${SERVER_REDIRECT_URI}&scope=api%20refresh_token`;
  res.redirect(authUrl);
});

/**
 * [STEP 2] /callback
 * After the user approves the app on Salesforce, Salesforce redirects their browser to this endpoint.
 * This endpoint receives a temporary authorization 'code'. It then securely exchanges this code for a permanent access token.
 */
app.get("/callback", async (req, res) => {
  const { code } = req.query;

  if (!code) {
    console.error("Callback error: No authorization code provided by Salesforce.");
    return res.redirect(`${FRONTEND_URI}?auth_status=error&error_message=No code provided`);
  }

  try {
    // We must construct a form-urlencoded request body for the token exchange.
    const params = new URLSearchParams();
    params.append('grant_type', 'authorization_code');
    params.append('code', code);
    params.append('client_id', SF_CLIENT_ID);
    params.append('client_secret', SF_CLIENT_SECRET);
    params.append('redirect_uri', SERVER_REDIRECT_URI);

    // This is a secure server-to-server call. The user's browser is not involved.
    const response = await axios.post("https://login.salesforce.com/services/oauth2/token", params);
    
    // For this demo, we store the tokens in memory. In a real app, encrypt and store them in a database.
    salesforceTokens = response.data;
    console.log("Successfully authenticated with Salesforce!");
    
    /**
     * [STEP 3] Redirect back to the Frontend
     * Now that the server has the access token, we redirect the user's browser back to our React app,
     * adding a URL parameter to signify a successful login.
     */
    res.redirect(`${FRONTEND_URI}?auth_status=success`);

  } catch (error) {
    console.error("Error exchanging authorization code for token:", error.response ? error.response.data : error.message);
    res.status(500).redirect(`${FRONTEND_URI}?auth_status=error&error_message=Token exchange failed`);
  }
});

/**
 * [STEP 4] /deploy
 * The frontend, now knowing the user is authenticated, calls this endpoint to start the deployment.
 */
app.post("/deploy", (req, res) => {
    if (!salesforceTokens || !salesforceTokens.access_token) {
        console.warn("Deployment blocked: User is not authenticated.");
        return res.status(401).json({ message: "Not authenticated. Please login first." });
    }
    
    // In a real application, you would use the `salesforceTokens.access_token`
    // to interact with the Salesforce Metadata API or Tooling API to deploy the generated package.
    // This would involve creating a ZIP file of the metadata and making a series of API calls.
    
    console.log("Simulating a deployment process...");
    console.log("Using Access Token starting with:", salesforceTokens.access_token.substring(0, 15) + "...");
    
    // For this prototype, we just return a success message after a short delay to simulate work.
    setTimeout(() => {
      console.log("Simulated deployment complete.");
      res.status(200).json({ message: "Deployment initiated successfully (Simulated)." });
    }, 2000);
});


app.listen(PORT, () => console.log(`Backend server is live and listening on http://localhost:${PORT}`));