import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsletterFooterSection from "@/components/NewsletterFooterSection";
import Breadcrumbs from "@/components/Breadcrumbs";
import { NAP_DATA, NAPAddress, NAPEmail, NAPPhone } from "@/components/NAPConsistency";
import krystalImage from "@/assets/krystal-mccleery.webp";

const title = "Krystal McCleery | Marriage and Family Therapy Intern";
const canonical = "https://www.beyondeatingrecovery.com/about/krystal-mccleery";
const imageUrl = `${NAP_DATA.website}${krystalImage}`;
const description = "Krystal McCleery is a Marriage and Family Therapy Intern working on her MFT master's degree. Learn about her collaborative, evidence-based approach.";
const bio = [
  "Through collaborative, evidence-based therapy, I help people, couples, and families break out of repetitive cycles. Mindfulness, communication skills, and strategies that focus on finding answers are all part of sessions that are tailored to your needs. I am a Marriage and Family Therapy intern, working on my MFT master's degree.",
  "I hold a master's in criminal justice, a bachelor's in criminal justice with a minor in psychology, have run cognitive behavioral therapy (CBT) groups for 16 years in the field of domestic violence, am trained in mediation, dialectical behavioral therapy (DBT), moral reconation therapy (MRT), motivational interviewing, and helping couples and families. I think therapy works best when it's a two-way street, and I'm here to help you find that way."
];

const KrystalMcCleery = () => {
  const location = NAP_DATA.locations.portland;
  const address = {
    "@type": "PostalAddress",
    streetAddress: location.street,
    addressLocality: location.city,
    addressRegion: location.state,
    postalCode: location.zip,
    addressCountry: location.countryCode
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={imageUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={imageUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Krystal McCleery",
            jobTitle: "Marriage and Family Therapy Intern",
            description,
            url: canonical,
            image: imageUrl,
            worksFor: {
              "@type": "MedicalBusiness",
              name: NAP_DATA.businessNameFull,
              url: NAP_DATA.website,
              address,
              telephone: NAP_DATA.phoneInternational
            },
            workLocation: {
              "@type": "Place",
              name: "Beyond Eating Recovery - Portland Office",
              address
            },
            telephone: NAP_DATA.phoneInternational
          })}
        </script>
      </Helmet>
      <Header />
      <Breadcrumbs />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-8 items-center">
            <div className="md:col-span-2">
              <img
                src={krystalImage}
                alt="Krystal McCleery, Marriage and Family Therapy Intern"
                width={855}
                height={1000}
                className="w-full max-w-md mx-auto rounded-lg shadow-lg object-cover object-center"
              />
            </div>
            <div className="md:col-span-3 space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a428a] leading-tight">Krystal McCleery</h1>
              <p className="text-xl md:text-2xl text-[#f49a39] font-medium leading-normal">Marriage and Family Therapy Intern</p>
              <div>
                <span className="inline-block bg-white border-2 border-[#1a428a] text-[#1a428a] px-4 py-2 rounded-lg text-sm font-medium">Supervised by Anne Cuthbert, MA, LPC, LMHC</span>
              </div>
              <p className="text-lg text-[#333333] leading-relaxed">{bio[0]}</p>
              <div className="flex flex-wrap gap-4">
                <Button asChild className="bg-[#f49a39] hover:bg-[#e88b28] text-white px-6 py-3 text-lg">
                  <Link to="/contact">Schedule with Krystal</Link>
                </Button>
                <Button asChild variant="outline" className="border-2 border-[#1a428a] text-[#1a428a] hover:bg-[#1a428a] hover:text-white px-6 py-3 text-lg">
                  <a href={`tel:${NAP_DATA.phoneRaw}`}>Call {NAP_DATA.phone}</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f8f9fa]">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a428a] text-center mb-12">Credentials &amp; Professional Background</h2>
          <Card className="bg-white shadow-lg">
            <CardContent className="p-8">
              <p className="text-lg text-[#333333] leading-relaxed">{bio[1]}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-[#1a428a] text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button asChild className="bg-[#f49a39] hover:bg-[#e88b28] text-white px-8 py-4 text-lg">
              <Link to="/contact">Schedule with Krystal</Link>
            </Button>
            <Button asChild variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1a428a] px-8 py-4 text-lg">
              <a href={`tel:${NAP_DATA.phoneRaw}`}>Call {NAP_DATA.phone}</a>
            </Button>
          </div>
          <div className="space-y-3 text-lg">
            <p>{NAP_DATA.businessNameFull}</p>
            <div><NAPAddress /></div>
            <div><NAPPhone /></div>
            <div><NAPEmail /></div>
            <p>Crisis line: <a href="tel:988" className="underline">988</a></p>
          </div>
          <div className="mt-8">
            <Button asChild variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1a428a] px-8 py-3">
              <Link to="/about">View Full Team</Link>
            </Button>
          </div>
        </div>
      </section>
      <NewsletterFooterSection />
      <Footer />
    </div>
  );
};

export default KrystalMcCleery;
