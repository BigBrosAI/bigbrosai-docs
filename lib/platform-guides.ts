/*
 * Step-by-step guides for using the BigBrosAI dashboard (not the API).
 * Screen names, buttons and limits mirror bbai-dashboard; update both together.
 * Each guide is rendered by components/docs/GuidePage.tsx from app/docs/guides/<slug>/page.tsx.
 */

export type GuideStep = {
  title: string;
  /** Where to click, shown as a breadcrumb, e.g. ["Templates", "Create template"]. */
  where?: string[];
  body: string[];
  bullets?: string[];
  tip?: string;
  warning?: string;
};

export type PlatformGuide = {
  slug: string;
  title: string;
  subtitle: string;
  icon: string;
  minutes: number;
  /** What the reader needs before starting. */
  before: string[];
  steps: GuideStep[];
  faqs: { q: string; a: string }[];
  next: string[];
};

export const platformGuides: PlatformGuide[] = [
  {
    slug: "onboarding",
    title: "Set up your BigBrosAI account",
    subtitle: "Sign up, create a project and connect your WhatsApp Business number in about 15 minutes.",
    icon: "Rocket",
    minutes: 15,
    before: [
      "A Facebook account with admin access to your business's Facebook Business Manager",
      "A phone number for WhatsApp that can receive an SMS or call for verification",
      "Your business name, website and a square logo",
    ],
    steps: [
      {
        title: "Create your free account",
        where: ["dashboard.bigbrosai.com", "Sign up"],
        body: [
          "Sign up with your work email. You start on the free Starter plan with a ₹50 signup bonus in your wallet, so you can send test messages straight away.",
        ],
      },
      {
        title: "Create a project",
        where: ["Your workspace", "New project"],
        body: [
          "A project holds one channel for one brand: its number, templates, contacts and campaigns. Create a WhatsApp project for each WhatsApp number you want to run. Email has its own project type.",
        ],
        tip: "Running two brands? Create one project per brand so templates, contacts and reports stay separate.",
      },
      {
        title: "Connect your WhatsApp Business number",
        where: ["Project dashboard", "Continue with Facebook"],
        body: [
          "BigBrosAI connects to WhatsApp through Meta's official embedded signup. A Facebook window opens where you choose or create your Business Manager, WhatsApp Business Account and phone number, then verify the number with a code.",
        ],
        bullets: [
          "Use a Facebook account with Business Manager admin access.",
          "Select the WhatsApp Business Account and phone number for this project.",
          "Complete the Facebook approval steps without closing the popup.",
        ],
        warning: "Closing the Facebook popup halfway cancels the connection. If that happens, click Continue with Facebook again and start over.",
      },
      {
        title: "Let BigBrosAI finish the setup",
        body: [
          "Once Facebook returns access, BigBrosAI saves your number and business profile, subscribes to message webhooks and imports any templates already on your WhatsApp Business Account. If you don't have any, it creates starter templates for you to edit. This takes under a minute; keep the page open until you see Connection completed.",
        ],
      },
      {
        title: "Check your business profile",
        where: ["Settings", "WhatsApp Profile"],
        body: [
          "Add your logo, description, category, website and contact details. This is what customers see when they open your chat.",
        ],
        tip: "If your number is connected in coexistence mode (you keep using the WhatsApp Business app on the same number), the profile is read-only in BigBrosAI. Edit it in the WhatsApp Business app instead.",
      },
      {
        title: "Verify your business to raise sending limits",
        where: ["Dashboard", "Business verification"],
        body: [
          "New numbers can message up to 250 unique people a day. Verifying your business with Meta unlocks higher tiers. Upload your documents in the dashboard and our team submits them to Meta. Review usually takes 3–7 business days.",
        ],
        bullets: [
          "Business registration or licence, e.g. UDYAM Registration Certificate or GST",
          "Certificate or Articles of Incorporation, e.g. MCA",
          "A business tax document, utility bill or bank statement",
        ],
        tip: "Documents must show your business name exactly as it appears on your Business Manager. JPEG, PNG or PDF, up to 10 MB each.",
      },
      {
        title: "Add money to your wallet",
        where: ["Wallet"],
        body: [
          "WhatsApp message charges are paid from your wallet; your plan covers the platform. Top up before your first campaign. While a campaign is sending, funds for pending messages are held and released when delivery finishes.",
        ],
      },
    ],
    faqs: [
      { q: "Can I keep using WhatsApp on my phone?", a: "Yes, if your number is connected in coexistence mode, you can keep using the WhatsApp Business app alongside BigBrosAI. Otherwise, use a number that isn't active on the regular WhatsApp app." },
      { q: "Do I need a verified business to start?", a: "No. You can send up to 250 unique people a day before verification. Verification raises that limit." },
      { q: "Who should connect the number?", a: "Someone with admin access to your Facebook Business Manager. If that's not you, invite them to the project or do the connection together on a call with our onboarding team." },
    ],
    next: ["first-campaign", "templates"],
  },
  {
    slug: "templates",
    title: "Create a template that gets approved",
    subtitle: "Write a WhatsApp message template, pick the right category and submit it to Meta.",
    icon: "LayoutTemplate",
    minutes: 8,
    before: ["A connected WhatsApp number (see Set up your account)"],
    steps: [
      {
        title: "Open the template builder",
        where: ["Templates", "Create template"],
        body: ["Templates are pre-approved messages you need to start a conversation, or to message someone more than 24 hours after their last reply."],
      },
      {
        title: "Pick a category",
        body: ["The category decides how Meta reviews the template and what each message costs."],
        bullets: [
          "Marketing: offers, launches, announcements and re-engagement.",
          "Utility: order updates, reminders and alerts tied to something the customer did.",
          "Authentication: one-time passwords for login and verification.",
        ],
        warning: "Don't submit a promotion as Utility. Meta will reject it or move it to Marketing.",
      },
      {
        title: "Name it and choose the language",
        body: ["Use lowercase words with underscores, like order_shipped or diwali_offer. Pick the language the message is written in."],
      },
      {
        title: "Write the message",
        body: [
          "Add an optional header (text, image, video or document), the message text and an optional footer such as \"Reply STOP to unsubscribe\". Use variables like {{1}} for details that change, such as the customer's name or order number.",
        ],
        bullets: [
          "Don't start or end the message with a variable.",
          "Don't put two variables next to each other.",
          "Say who you are and why you're messaging.",
        ],
      },
      {
        title: "Add buttons",
        body: ["Add quick replies (up to three) or call-to-action buttons such as Visit website or Call. Switching the button type clears the buttons you've added."],
      },
      {
        title: "Fill in sample values and submit",
        body: [
          "Meta reviews your template using sample values, so use realistic ones, like a real-looking name or order number. The Before you submit checklist turns green when the name, category, text, samples and formatting rules are all fine.",
          "Meta usually reviews templates within minutes, occasionally up to 24 hours. The status updates on the Templates page.",
        ],
        tip: "Check wording for free first with the template builder at bigbrosai.com/tools/whatsapp-template-builder.",
      },
    ],
    faqs: [
      { q: "My template was rejected. What now?", a: "Open it to see Meta's reason, fix the wording or category and submit a new version. Common causes are the wrong category, variables at the start or end, missing samples and shortened links." },
      { q: "Can a utility template become marketing later?", a: "Yes, Meta can recategorise a template. Turn on Settings → Campaign Protection to pause campaigns automatically if that happens, so you're not charged marketing rates by surprise." },
    ],
    next: ["first-campaign", "contacts"],
  },
  {
    slug: "contacts",
    title: "Import and organise your contacts",
    subtitle: "Upload customers from a CSV, tag them and build audiences for campaigns.",
    icon: "Users",
    minutes: 6,
    before: ["A CSV file with at least a name and phone number for each contact", "Customers' permission to message them on WhatsApp"],
    steps: [
      {
        title: "Prepare your CSV",
        body: [
          "Include a column for name and one for phone number. Phone numbers should include the country code, or set a default country code during import. Extra columns like city or date of birth can become contact attributes.",
        ],
        tip: "Clean the file first with the free contact list cleaner at bigbrosai.com/tools/whatsapp-number-formatter. It fixes country codes and removes duplicates.",
      },
      {
        title: "Upload the file",
        where: ["Contacts", "Import Contacts"],
        body: ["Upload a .csv file up to 16 MB. You'll see a preview of the first five rows."],
      },
      {
        title: "Map your columns",
        body: [
          "Match each CSV column to a contact field. Phone and Name are required. Add tags here to apply them to everyone in this import, for example \"Diwali 2026 buyers\".",
        ],
      },
      {
        title: "Start the import and check the result",
        body: ["The import history shows total rows, how many were imported and how many were duplicates. Large files take a few minutes."],
      },
      {
        title: "Tag and filter",
        where: ["Contacts", "Filter contacts"],
        body: [
          "Filter contacts by tags, attributes, chat status or campaign activity, then add bulk tags to the results. Tags are how you choose an audience in a broadcast campaign.",
        ],
        tip: "Create tags for interest and stage, like \"Interested: bridal\" or \"Paid customer\", so each campaign reaches only the people it's relevant to.",
      },
    ],
    faqs: [
      { q: "Can I message anyone in my contact list?", a: "Only people who have agreed to receive WhatsApp messages from you. Messaging people without opt-in leads to blocks and lowers your number's quality rating." },
      { q: "What happens to duplicates?", a: "Contacts with a number that already exists are counted as duplicates rather than created twice." },
    ],
    next: ["first-campaign"],
  },
  {
    slug: "first-campaign",
    title: "Send your first WhatsApp campaign",
    subtitle: "Pick a template and an audience, schedule or launch, and watch it deliver.",
    icon: "Megaphone",
    minutes: 10,
    before: ["A connected WhatsApp number", "At least one approved template", "Contacts imported and tagged", "Enough balance in your wallet"],
    steps: [
      {
        title: "Choose a campaign type",
        where: ["Campaigns", "New campaign"],
        body: ["Pick the type that fits how you'll reach people:"],
        bullets: [
          "Broadcast Campaign: select and filter your existing contacts and send a template.",
          "CSV Broadcast: upload an audience from a CSV and send to them right away.",
          "QR Campaign: print a QR code for your shop; people scan it to start a chat, and scans and replies are tracked.",
          "API Campaign: a reusable campaign your own systems trigger through the API.",
        ],
        tip: "For a first campaign, use Broadcast Campaign.",
      },
      {
        title: "Name your campaign",
        body: ["Pick a name that describes the audience and goal, like \"VIP customers — June offer\". Keep it under 50 characters and add a date if you run it regularly."],
      },
      {
        title: "Select the template",
        body: [
          "Choose one of your approved templates. Fill in any variables, either with fixed text or with contact fields like name, and add media or button URL suffixes if the template has them. The preview shows exactly what customers will receive.",
        ],
      },
      {
        title: "Select the audience",
        body: [
          "Filter your contacts by tags and attributes. The audience preview shows how many people will receive the campaign and an estimated cost.",
        ],
        warning: "Meta limits repeat marketing messages to the same person. Sending to the same people again too soon can fail with error 131049, and you're still charged for the messages that go through.",
      },
      {
        title: "Send yourself a test",
        body: ["Before a big send, run the campaign to a small tag that includes your own number and your team's. Check the wording, images and buttons on a real phone."],
      },
      {
        title: "Schedule or launch",
        body: [
          "Launch now, or choose a date and time to send later. If your workspace uses approvals, a manager reviews the campaign first and can approve or reject it with a reason.",
        ],
      },
      {
        title: "Track delivery",
        where: ["Campaigns", "Open analytics"],
        body: [
          "The analytics page fills in as messages are sent, delivered and read. See the next guide to read the report and follow up.",
        ],
      },
    ],
    faqs: [
      { q: "How much will my campaign cost?", a: "The audience step shows an estimated cost. Marketing messages to Indian numbers are ₹0.9999 each and utility messages ₹0.145, charged per delivered message from your wallet." },
      { q: "Can I stop a campaign once it's started?", a: "Yes. Open the campaign and choose Stop campaign. You can resume it later." },
      { q: "Why is my audience smaller than my contact list?", a: "Only contacts matching your filters are included. Check the tags and attributes you selected in the audience step." },
    ],
    next: ["delivery-reports", "team"],
  },
  {
    slug: "delivery-reports",
    title: "Read delivery reports and fix failures",
    subtitle: "Understand sent, delivered, read and failed, and follow up with the right people.",
    icon: "BarChart2",
    minutes: 6,
    before: ["A campaign that has started sending"],
    steps: [
      {
        title: "Open the campaign analytics",
        where: ["Campaigns", "Your campaign", "Open analytics"],
        body: ["The overview shows how many messages were sent, delivered, read and failed, with a chart over time and the estimated cost."],
      },
      {
        title: "Know what each status means",
        bullets: [
          "Sent: WhatsApp accepted the message.",
          "Delivered: it reached the customer's phone.",
          "Read: they opened it (only if they have read receipts on).",
          "Failed: it couldn't be delivered. The Why messages failed section groups failures by reason.",
        ],
        body: [],
      },
      {
        title: "Look at why messages failed",
        body: ["The most common reasons, and what to do:"],
        bullets: [
          "Number not on WhatsApp or invalid: clean your list and remove these numbers.",
          "Marketing message limit (131049): Meta limits how many marketing messages one person receives. Wait before messaging them again.",
          "Daily sending limit reached: verify your business to raise your limit, or spread the send over more days.",
          "Temporary errors: these often succeed on a resend.",
        ],
      },
      {
        title: "Retarget recipients",
        where: ["Analytics", "Retarget recipients"],
        body: ["Create a follow-up campaign for a specific group straight from the report:"],
        bullets: [
          "Delivered, not read: a gentle reminder.",
          "Your most engaged recipients: a follow-up offer.",
          "Failed with a temporary error: a resend. This skips opt-outs, Meta limits and invalid numbers.",
          "Selected recipients: the people you ticked in the table.",
        ],
      },
      {
        title: "Tag your audience for next time",
        body: ["Use Add tags to audience to tag everyone in a segment, for example everyone who read the message, so your next campaign can target them."],
      },
      {
        title: "Reply to responses",
        where: ["Live Chat"],
        body: ["Replies land in Live Chat. Click a row in the report to open that conversation. You can reply without a template within 24 hours of the customer's message. The first 1,000 replies a month are free for each number, then Meta charges per reply."],
      },
    ],
    faqs: [
      { q: "Why is my read rate low?", a: "Many people turn off read receipts, so read counts are always lower than actual reads. Compare delivered and clicked rates too." },
      { q: "Am I charged for failed messages?", a: "Funds for a campaign's messages are held in your wallet while they're pending and settled once delivery finishes. Check Wallet → View transactions for the final charges." },
    ],
    next: ["team", "first-campaign"],
  },
  {
    slug: "team",
    title: "Invite your team and manage roles",
    subtitle: "Add managers and agents, assign chats and review campaigns before they go out.",
    icon: "UserCog",
    minutes: 5,
    before: ["Owner access to your BigBrosAI workspace"],
    steps: [
      {
        title: "Understand the three roles",
        body: [],
        bullets: [
          "Owner: full access, including billing, the wallet and team management.",
          "Manager: runs projects day to day: templates, contacts, campaigns and approvals.",
          "Agent: works in Live Chat only, and only sees the conversations assigned to them.",
        ],
      },
      {
        title: "Invite people",
        where: ["Organization", "Teams"],
        body: ["Invite teammates by email and pick their role. They get an invite link to join your workspace. Basic and Pro include an owner and 4 agents; extra agents are ₹99 a month each."],
      },
      {
        title: "Assign conversations",
        where: ["Live Chat"],
        body: ["Managers assign chats to agents. Agents see their assigned conversations, the customer's details and history, and can send templates when the 24-hour window has closed."],
      },
      {
        title: "Review campaigns with approvals",
        where: ["Approvals"],
        body: [
          "When approvals are on, campaigns wait for review before sending. Reviewers see the template, audience size and estimated cost, and can approve or reject with a reason that's shown to the person who created it.",
        ],
      },
      {
        title: "Turn on campaign protection",
        where: ["Settings", "Campaign Protection"],
        body: ["Pause campaigns automatically if Meta recategorises a utility template as marketing, so you aren't charged marketing rates without noticing."],
      },
    ],
    faqs: [
      { q: "Can an agent see all chats?", a: "No. Agents only see conversations assigned to them. Managers and owners see everything." },
      { q: "How do I remove someone?", a: "Owners can remove members from Organization → Teams. Their assigned chats can then be reassigned." },
    ],
    next: ["first-campaign", "delivery-reports"],
  },
];

export const guideBySlug = Object.fromEntries(platformGuides.map((g) => [g.slug, g]));
