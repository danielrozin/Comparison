import { NextRequest, NextResponse } from "next/server";
import {
  createEmbedPartner,
  updateEmbedPartnerBranding,
  getEmbedPartnerByKey,
  type EmbedTier,
  EMBED_TIERS,
} from "@/lib/services/embed-partner-service";
import { sendPartnerKeyEmail, sendNotificationEmail, FORM_NOTIFICATION_EMAILS } from "@/lib/services/email";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, website, tier } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    if (tier && !(tier in EMBED_TIERS)) {
      return NextResponse.json(
        { error: `Invalid tier. Options: ${Object.keys(EMBED_TIERS).join(", ")}` },
        { status: 400 }
      );
    }

    const result = await createEmbedPartner({
      name,
      email,
      website,
      tier: (tier as EmbedTier) || "free",
    });

    const selectedTier = (tier as EmbedTier) || "free";

    // Send confirmation email to partner and notification to admin.
    // Must be AWAITED (DAN-1204): on serverless the function can freeze right
    // after the response is returned, before a fire-and-forget fetch flushes —
    // dropping the partner-key email and the admin notification silently.
    await Promise.all([
      sendPartnerKeyEmail({
        partnerEmail: email,
        partnerName: name,
        partnerKey: result.partnerKey,
        tier: selectedTier,
      }),
      sendNotificationEmail({
        recipients: FORM_NOTIFICATION_EMAILS,
        subject: `New Embed Partner: ${name} (${selectedTier})`,
        type: "embed_partner_registration",
        message: `New embed partner registered:\n\nName: ${name}\nEmail: ${email}\nTier: ${selectedTier}\nWebsite: ${website || "N/A"}`,
        senderEmail: email,
      }),
    ]).catch((err) => console.error("Email send error:", err));

    return NextResponse.json({
      success: true,
      partner: result.partner,
      partnerKey: result.partnerKey,
      tier: EMBED_TIERS[selectedTier],
    }, { status: 201 });
  } catch (error) {
    console.error("Failed to create embed partner:", error);
    return NextResponse.json(
      { error: "Failed to create partner account" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { partnerKey, brandName, primaryColor, accentColor, logoUrl, customFooterText, customFooterUrl } = body;

    if (!partnerKey) {
      return NextResponse.json({ error: "partnerKey is required" }, { status: 400 });
    }

    const partner = await getEmbedPartnerByKey(partnerKey);
    if (!partner) {
      return NextResponse.json({ error: "Partner not found" }, { status: 404 });
    }

    // Only pro/enterprise can customize branding
    if (partner.tier === "free" && (brandName || primaryColor || accentColor || logoUrl)) {
      return NextResponse.json(
        { error: "Branding customization requires Pro or Enterprise tier" },
        { status: 403 }
      );
    }

    await updateEmbedPartnerBranding(partnerKey, {
      brandName,
      primaryColor,
      accentColor,
      logoUrl,
      customFooterText,
      customFooterUrl,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update partner branding:", error);
    return NextResponse.json(
      { error: "Failed to update branding" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const partnerKey = request.nextUrl.searchParams.get("key");

  if (!partnerKey) {
    return NextResponse.json({ error: "key parameter is required" }, { status: 400 });
  }

  const partner = await getEmbedPartnerByKey(partnerKey);
  if (!partner) {
    return NextResponse.json({ error: "Partner not found" }, { status: 404 });
  }

  return NextResponse.json({ partner });
}
