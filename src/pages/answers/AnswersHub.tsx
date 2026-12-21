import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { Clock, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnswersBreadcrumb from "@/components/AnswersBreadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { NAP_DATA } from "@/components/NAPConsistency";
import { ANSWERS_HOURS, ANSWERS_PHONE, answerSections, answers } from "@/data/answers";

const SITE = "https://www.beyondeatingrecovery.com";
const PAGE_URL = `${SITE}/answers`;
const TITLE = "Eating Disorder Help in Portland: Common Questions";
const DESCRIPTION =
  "Plain answers to common questions about eating disorder help in Portland: getting an appointment, cost, insurance, kinds of care, and helping a loved one.";

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Answers to common questions about eating disorder help in Portland",
  numberOfItems: answers.length,
  itemListElement: answers.map((a, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: a.question,
    url: `${SITE}/answers/${a.slug}`,
  })),
};

const AnswersHub = () => {
  const portland = NAP_DATA.locations.portland;

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
      </Helmet>
      <Header />
      <AnswersBreadcrumb />

      <main className="flex-grow">
        <section className="bg-gradient-to-br from-primary/10 to-secondary/20 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Answers to common questions about eating disorder help in Portland
              </h1>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Looking for help with food and body struggles can bring up a lot of questions. These pages give short, plain answers. Pick the question that sounds most like yours. If you would like to talk with a person, our team is glad to hear from you.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed mt-4">
                <span className="font-semibold text-primary">Our services:</span>{" "}
                <Link to="/services" className="text-accent underline hover:text-accent/80">
                  Individual therapy, dietitian services and group therapy
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-[70%] space-y-12">
              {answerSections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="text-3xl font-bold text-primary mb-6">{section.label}</h2>
                  <ul className="space-y-3">
                    {answers
                      .filter((a) => a.section === section.id)
                      .map((a) => (
                        <li key={a.slug}>
                          <Link
                            to={`/answers/${a.slug}`}
                            className="block rounded-lg border bg-card p-4 text-lg text-primary font-medium hover:border-accent hover:text-accent transition-colors"
                          >
                            {a.question}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </section>
              ))}
            </div>

            <aside className="lg:w-[30%]">
              <Card className="lg:sticky lg:top-24">
                <CardContent className="pt-6 space-y-4">
                  <h2 className="text-2xl font-bold text-primary">{NAP_DATA.businessName}</h2>
                  <div className="flex items-start gap-3 text-foreground/80">
                    <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-accent" />
                    <address className="not-italic">
                      {portland.street}<br />
                      {portland.city}, {portland.state} {portland.zip}
                    </address>
                  </div>
                  <div className="flex items-center gap-3 text-foreground/80">
                    <Phone className="w-5 h-5 flex-shrink-0 text-accent" />
                    <a href={`tel:${NAP_DATA.phoneRaw}`} className="hover:text-accent">{ANSWERS_PHONE}</a>
                  </div>
                  <div className="flex items-start gap-3 text-foreground/80">
                    <Clock className="w-5 h-5 mt-0.5 flex-shrink-0 text-accent" />
                    <p>{ANSWERS_HOURS}</p>
                  </div>
                  <p className="text-sm text-foreground/70">
                    Portland is our only in-person office. Vancouver, WA is served by telehealth.
                  </p>
                  <Button asChild className="w-full">
                    <Link to="/contact">Contact our team</Link>
                  </Button>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AnswersHub;
