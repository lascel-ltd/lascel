import type { Metadata } from "next";
import { site } from "@/site.config";
import Breakable from "../components/breakable";
import { pageMetadata } from "../lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: "What the Lascel website does with information about you: analytics only if you agree, one cookie to remember your answer, your light or dark choice kept on your device, and no forms.",
  path: "/privacy/",
});

/*
  Keep this page true. It must change if the site ever adds another cookie, a
  form, other analytics, a script, font or image from another website, or a
  different host. "Cookies and analytics" describes app/lib/consent.ts and
  app/components/consent-notice.tsx: change them together. How long Vercel
  keeps the figures comes from Vercel's "Pricing for Web Analytics" page (the
  reporting window of each plan): check it if Vercel changes the windows.
  "Light and dark mode" describes app/lib/theme.ts: change them together.
  It must always give a way to contact us: the address in site.config.ts, or
  the VAYRENO website when the address is null.
*/

const updated = new Date(`${site.lastUpdated}T00:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function EmailLink({ email }: { email: string }) {
  return (
    <a className="link" href={`mailto:${email}`}>
      <Breakable text={email} />
    </a>
  );
}

function VayrenoLink() {
  return (
    <a className="link" href={site.vayreno.url}>
      <Breakable text={site.vayreno.displayUrl} />
    </a>
  );
}

export default function Privacy() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Privacy</h1>
        <p className="lede">
          What this website does with information about you. In short, very little.
        </p>
        <p className="updated">
          Last updated <time dateTime={site.lastUpdated}>{updated}</time>
        </p>
      </header>

      <div className="prose">
        <h2>Who we are</h2>
        <p>
          This website is run by {site.name}, a small software engineering company in {site.location}.{" "}
          {site.contactEmail ? (
            <>
              You can contact us at <EmailLink email={site.contactEmail} />.
            </>
          ) : (
            <>
              You can contact us through <VayrenoLink />.
            </>
          )}
        </p>
        {site.registeredDetails ? <p>{site.registeredDetails}</p> : null}

        <h2>What the site does not do</h2>
        <ul>
          <li>It sets no cookies, except one that remembers your answer about analytics.</li>
          <li>
            It stores nothing else on your device, except your choice of light or dark mode if you
            use the switch at the top of the page.
          </li>
          <li>It runs no analytics unless you agree to it.</li>
          <li>
            It loads no scripts, fonts or images from other websites. Everything on it is served
            from this site.
          </li>
          <li>It has no forms, so it collects nothing you type.</li>
        </ul>

        <h2>Hosting</h2>
        <p>
          The site is hosted by Vercel. To deliver the site and keep it secure, Vercel processes the
          IP address of everyone who visits, the approximate location that address suggests, and
          technical details of the browser and device. Vercel keeps technical records of visits. We
          can see those records in our hosting account, and we use them only to keep the site
          working and secure. Vercel is a company in the United States, so this information may be
          processed outside the United Kingdom. Vercel&apos;s data processing terms include the
          contractual safeguards that UK data protection law provides for such transfers.
        </p>

        <h2 id="cookies">Cookies and analytics</h2>
        <p>
          We count visits to this site with Vercel Web Analytics, but only if you agree. A notice at
          the bottom of the page asks you. Until you answer, and if you say no, the analytics is not
          loaded at all.
        </p>
        <p>
          If you say yes, it records these details for each page you open: the address of the page,
          the time, the address of the website that sent you here (if any), your country and rough
          location, the type of device, and its operating system and browser. We use the figures to
          see which pages people read and how they find the site.
        </p>
        <p>
          The analytics sets no cookie. To tell visits apart, Vercel uses a short-lived code made
          from details of your request. Vercel says it discards that code after 24 hours.
        </p>
        <p>
          Vercel keeps the figures for at least as long as our plan with Vercel lets us view them.
          Depending on the plan, that is one month, 12 months or 24 months. Vercel says it may keep
          them for longer.
        </p>
        <p>
          Vercel provides the analytics as our processor. Vercel is a company in the United States,
          so this information may be processed outside the United Kingdom, with the safeguards
          described under Hosting.
        </p>
        <p>
          Our legal basis for the analytics is your consent. You can withdraw it at any time with
          Cookie settings, at the foot of every page. Once you say no, nothing more is counted.
          Visits counted before then stay in the figures for as long as Vercel keeps them.
        </p>
        <p>
          The site sets one cookie, named lascel_consent. It holds your answer: analytics=granted if
          you said yes, or analytics=denied if you said no. It lasts up to 180 days. Some browsers,
          such as Safari, may delete it after 7 days. Once it has gone, the notice asks again.
        </p>
        <p>
          If your browser sends a Global Privacy Control signal and you have not answered, we take
          that as a no. The analytics is not loaded and the notice does not appear. You can still
          say yes with Cookie settings.
        </p>

        <h2 id="theme">Light and dark mode</h2>
        <p>
          The site follows your device&rsquo;s light or dark setting. If you use the switch at the top
          of the page, your browser remembers your choice in its local storage, under the name
          lascel_theme. It holds only &ldquo;light&rdquo; or &ldquo;dark&rdquo;. It is not a cookie,
          it is never sent to us, and it stays until you clear your browser&rsquo;s data for this
          site. We store it only because you asked the site to remember your choice.
        </p>

        <h2>If you email us</h2>
        <p>
          If you email us, we use your email address and your message to reply to you and to deal
          with what you asked about. We do this because it is in our legitimate interests to answer
          people who write to us. Our email provider stores the messages for us. We delete them when
          we no longer need them for that purpose.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask for a copy of the information we hold about you. You can also ask us to
          correct it, delete it or limit how we use it, and you can object to our using it. To do
          any of these,{" "}
          {site.contactEmail ? (
            <>
              write to <EmailLink email={site.contactEmail} />.
            </>
          ) : (
            <>
              get in touch through <VayrenoLink />.
            </>
          )}
        </p>
        <p>
          If you are unhappy with how we have handled your information, you can complain to the
          Information Commissioner&rsquo;s Office at{" "}
          <a className="link" href="https://ico.org.uk/make-a-complaint/">
            ico.org.uk
          </a>
          .
        </p>

        <h2>Other websites</h2>
        <p>
          This site links to <VayrenoLink />,{" "}
          <a className="link" href={site.assetframe.url}>
            <Breakable text={site.assetframe.displayUrl} />
          </a>{" "}
          and the Information Commissioner&rsquo;s Office.
          Those websites are separate and have their own privacy notices.
        </p>
      </div>
    </div>
  );
}
