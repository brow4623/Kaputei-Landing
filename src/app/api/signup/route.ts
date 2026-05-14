import { NextRequest, NextResponse } from "next/server";

interface SignupPayload {
  firstName: string;
  email: string;
  whatsapp?: string;
  county?: string;
  favouriteCategory?: string;
  consentGiven: boolean;
  consentVersion: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  landingPageUrl?: string;
  signupTimestamp: string;
}

const recentEmails = new Map<string, number>();

function isRateLimited(email: string): boolean {
  const now = Date.now();
  const last = recentEmails.get(email);
  if (last && now - last < 60_000) return true;
  recentEmails.set(email, now);
  if (recentEmails.size > 10_000) {
    const oldest = [...recentEmails.entries()]
      .sort((a, b) => a[1] - b[1])
      .slice(0, 5_000);
    for (const [key] of oldest) recentEmails.delete(key);
  }
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const body: SignupPayload = await request.json();

    if (!body.firstName?.trim() || !body.email?.trim()) {
      return NextResponse.json(
        { error: "First name and email are required." },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (!body.consentGiven) {
      return NextResponse.json(
        { error: "Please agree to receive marketing emails." },
        { status: 400 },
      );
    }

    if (isRateLimited(body.email.toLowerCase())) {
      return NextResponse.json(
        { error: "You have already signed up. Please wait a moment." },
        { status: 429 },
      );
    }

    // -----------------------------------------------------------------------
    // EMAIL PROVIDER INTEGRATION
    // -----------------------------------------------------------------------
    // Uncomment and configure ONE of the following integrations.
    // The API key must be set as an environment variable — never hardcode it.
    //
    // --- MAILCHIMP ---
    // const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
    // const listId = process.env.EMAIL_LIST_ID;
    // const dc = apiKey?.split("-").pop();
    // await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${listId}/members`, {
    //   method: "POST",
    //   headers: {
    //     Authorization: `apikey ${apiKey}`,
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     email_address: body.email,
    //     status: "subscribed",
    //     merge_fields: {
    //       FNAME: body.firstName,
    //       PHONE: body.whatsapp ?? "",
    //       COUNTY: body.county ?? "",
    //       CATEGORY: body.favouriteCategory ?? "",
    //     },
    //     tags: ["flavor-club", "landing-page"],
    //   }),
    // });
    //
    // --- BREVO (Sendinblue) ---
    // const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
    // const listId = Number(process.env.EMAIL_LIST_ID);
    // await fetch("https://api.brevo.com/v3/contacts", {
    //   method: "POST",
    //   headers: {
    //     "api-key": apiKey!,
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     email: body.email,
    //     attributes: {
    //       FIRSTNAME: body.firstName,
    //       WHATSAPP: body.whatsapp ?? "",
    //       COUNTY: body.county ?? "",
    //       FAVOURITE_CATEGORY: body.favouriteCategory ?? "",
    //     },
    //     listIds: [listId],
    //     updateEnabled: true,
    //   }),
    // });
    // -----------------------------------------------------------------------

    // For now, log to server console so no data is lost before integration
    console.log("[Flavor Club Signup]", {
      firstName: body.firstName,
      email: body.email,
      whatsapp: body.whatsapp,
      county: body.county,
      favouriteCategory: body.favouriteCategory,
      consentVersion: body.consentVersion,
      utmSource: body.utmSource,
      utmMedium: body.utmMedium,
      utmCampaign: body.utmCampaign,
      landingPageUrl: body.landingPageUrl,
      signupTimestamp: body.signupTimestamp,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
