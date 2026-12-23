import { ExternalLink } from "../components/ExternalLink";
import { Link } from "../components/LocaleLink";
import { APPLE_STANDARD_EULA_URL } from "../site/config";
import { paths } from "../site/paths";
import type { Messages } from "./ja";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** 画面の文言（英語）。各項目の役割は ja.tsx のコメントを参照 */
export const en: Messages = {
  siteName: "Tontonbo",
  siteTaglinePhrases: ["I build apps and ", "skills for AI agents"],
  siteDescription: "The portfolio of Tontonbo (Kaito Muraoka), an indie developer building iOS apps, web apps, and skills for AI agents.",
  withNote: (text, note) => `${text} (${note})`,
  note: (text) => ` (${text})`,
  withColon: (label) => `${label}: `,
  joinPair: (a, b) => `${a} / ${b}`,
  externalSite: " (external site)",

  skipToContent: "Skip to content",
  mainNav: "Main",
  privacyPolicy: "Privacy Policy",
  terms: "Terms of Use",
  guide: "User Guide",
  contact: "Contact",
  viewAll: "View all",
  viewAllNote: (name) => ` ${name}`,
  backToHome: "Back to home",
  lastUpdated: "Last updated",
  established: "Effective date",
  formatDate: (date) => {
    const [y, m, d] = date.split("-").map(Number);
    return `${MONTHS[m - 1]} ${d}, ${y}`;
  },

  error: {
    title: "Something went wrong",
    body: "This page could not be displayed. Please try again later.",
  },
  notFound: {
    title: "Page not found",
    description: "The page you are looking for could not be found.",
    body: "The page may have been moved or deleted, or the URL may be incorrect.",
  },

  home: {
    appsSub: undefined,
    skillsSub: "Skills for AI agents such as Claude",
    moreProfile: "More about me",
  },

  about: {
    description: (name) => `About ${name}: tech stack and work history.`,
    techStackSub: undefined,
    workHistorySub: undefined,
    contactSub: undefined,
    avatarAlt: (name) => `${name}'s avatar (an illustration of a dragonfly)`,
    periodTo: "to",
    techUsed: (name) => `Technologies used: ${name}`,
    projectsOf: (name) => `Projects: ${name}`,
  },

  contactNote: {
    work: (x) => <>For work inquiries or anything else, reach me on {x}.</>,
    apps: (link) => <>For bug reports, requests, and other questions about an app, please use {link("the app's support page")}.</>,
    appsWithoutSupport:
      "For bug reports, requests, and other questions about an app, please use the official site listed on the app's page, or contact me on X.",
  },

  apps: {
    description: "Apps made by Tontonbo, for iOS, macOS, and the web.",
    platformDescription: (listTitle) => `${listTitle} made by Tontonbo.`,
    lead: "Apps I develop and publish as an indie developer.",
    filterLabel: "Filter by platform",
    all: "All",
  },

  app: {
    status: { active: "Available", beta: "Beta", "in-development": "In development", archived: "Discontinued" },
    description: (name, tagline) => `${name}: ${tagline}`,
    about: "About this app",
    screenshots: "Screenshots",
    screenshotsLabel: (name) => `${name} screenshots (scrolls horizontally)`,
    screenshotAlt: (name, n) => `${name} screenshot ${n}`,
    iconAlt: (name) => `${name} icon`,
    imageAlt: (name) => `${name} artwork`,
    info: "Information",
    platform: "Platform",
    techStack: "Tech stack",
    mainTech: "Main technologies",
    tags: "Tags",
    publishedAt: "Released",
    devices: "Devices",
    minimumOs: "Requirements",
    links: "Related links",
    support: "Support",
    officialSite: "Official site",
    officialSiteNotice: "For the latest information and support for this app, please visit the official site.",
    openSite: "Open site",
    unpublished: {
      active: "The public URL is coming soon.",
      beta: "The beta version is coming soon.",
      "in-development": "This app is in development. Please stay tuned for its release.",
      archived: "This app is no longer available.",
    },
    downloadAlt: (store, name) => `Download ${name} on the ${store}`,
  },

  support: {
    title: (name) => `${name} Support`,
    description: (name) => `Frequently asked questions about ${name}, and a contact form for bug reports and requests.`,
    lead: (app, hasGuide) => (
      <>
        Please check the FAQ
        {hasGuide && (
          <>
            {" "}
            and the <Link to={paths.appGuide(app.slug)}>user guide</Link>
          </>
        )}{" "}
        first. If that doesn&apos;t solve your problem, contact me using the form below.
      </>
    ),
    faq: "Frequently asked questions",
    noFaq: "There are no frequently asked questions yet.",
    form: "Contact form",
    formLead: "Send a bug report or a request. If a reply is needed, I'll contact you at the email address you enter.",
    honeypot: "Please leave this field empty",
    email: "Email address",
    type: "Type of inquiry",
    message: "Message",
    required: " (required)",
    privacyNote: (app, hasPrivacy) => (
      <>
        The information you submit (your email address, the type of inquiry, and your message, plus the app version, OS version, and device model if you
        opened this page from the app) is used only to answer your inquiry and to investigate and fix problems with the app. For details, see{" "}
        {hasPrivacy && (
          <>
            the <Link to={paths.appPrivacy(app.slug)}>{app.name} Privacy Policy</Link> and{" "}
          </>
        )}
        the <Link to={paths.privacy()}>site-wide Privacy Policy</Link>.
      </>
    ),
    submit: "Send",
    fallback: (x) => <>If the form doesn&apos;t work for you, you can also contact me on {x}.</>,
  },

  thanks: {
    title: "Message sent",
    metaTitle: (name) => `Message sent (${name} Support)`,
    description: (name) => `Your inquiry about ${name} has been received.`,
    body: (name) => `Thank you for contacting me about ${name}. I'll review your message and reply to the email address you entered if needed.`,
    backToApp: (name) => `Back to ${name}`,
  },

  doc: {
    contactTitle: "Contact",
    contactSupport: (app) => (
      <>
        For questions about {app.name}, please use the contact form on the <Link to={paths.appSupport(app.slug)}>{app.name} support page</Link>.
      </>
    ),
    contactApp: (app) => (
      <>
        For questions, please use the contact information on the <Link to={paths.app(app.slug)}>{app.name} page</Link>.
      </>
    ),
    translationNotice: (original) => <>This is an English translation. The original text is {original("in Japanese")}.</>,
    privacyTitle: (name) => `${name} Privacy Policy`,
    privacyDescription: (name) => `The privacy policy for ${name}, explaining what information the app handles and how it is used.`,
    termsTitle: (name) => `${name} Terms of Use`,
    termsDescription: (name) => `The terms of use (license agreement) for ${name}.`,
    guideTitle: (name) => `${name} User Guide`,
    guideDescription: (name) => `How to use ${name}.`,
    commonPrivacyDescription: "The privacy policy that applies to Tontonbo's website and to all published apps and skills.",
    appleEula: (name) => (
      <>
        <h2>License Agreement (EULA)</h2>
        <p>
          {name} is covered by Apple&apos;s standard Licensed Application End User License Agreement (the &quot;Standard EULA&quot;). There are no
          additional terms of use specific to this app.
        </p>
        <p>
          Please read the Standard EULA on Apple&apos;s website.
          <br />
          <ExternalLink href={APPLE_STANDARD_EULA_URL}>Apple Standard EULA (Licensed Application End User License Agreement)</ExternalLink>
        </p>
      </>
    ),
  },

  skills: {
    description: "Skills for AI agents such as Claude, made by Tontonbo.",
    listName: "Skills for AI agents",
    lead: "Skills for AI agents such as Claude. Each card links to where the skill is published, such as GitHub.",
    contact: (x) => (
      <>
        For questions about a skill, use the place where it is published (such as GitHub Issues) or contact me on{" "}
        <ExternalLink href={x.url}>{x.label}</ExternalLink>.
      </>
    ),
    targets: "Works with",
  },
};
