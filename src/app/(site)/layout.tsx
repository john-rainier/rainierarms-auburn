import Script from "next/script";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileQuickBar } from "@/components/MobileQuickBar";
import { getStoreContact } from "@/lib/cms";
import { localBusinessSchema } from "@/lib/schema";
import { GA_MEASUREMENT_ID } from "@/lib/site-config";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const contact = await getStoreContact();

  return (
    <>
      <JsonLd
        data={localBusinessSchema({
          telephone: contact.phoneTel,
          email: contact.emailDisplay,
        })}
      />
      <AnnouncementBanner />
      <Header
        phoneDisplay={contact.phoneDisplay}
        phoneTel={contact.phoneTel}
        hoursDisplay={contact.hoursDisplay}
      />
      <main>{children}</main>
      <Footer />
      <MobileQuickBar
        phoneTel={contact.phoneTel}
        hoursLabel={contact.hoursShort}
      />
      {GA_MEASUREMENT_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
          </Script>
        </>
      ) : null}
    </>
  );
}
