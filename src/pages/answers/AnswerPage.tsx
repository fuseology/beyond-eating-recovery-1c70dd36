import { Helmet } from "react-helmet";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import AnswersBreadcrumb from "@/components/AnswersBreadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import NotFound from "@/pages/NotFound";
import { ANSWERS_HOURS, ANSWERS_PHONE, getAnswer } from "@/data/answers";

const SITE = "https://www.beyondeatingrecovery.com";

const AnswerPage = () => {
  const { slug } = useParams();
  const answer = getAnswer(slug);

  if (!answer) {
    return <NotFound />;
  }

  const url = `${SITE}/answers/${answer.slug}`;
  const related = answer.related.map((s) => getAnswer(s)).filter(Boolean);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: answer.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{answer.metaTitle}</title>
        <meta name="description" content={answer.metaDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={answer.metaTitle} />
        <meta property="og:description" content={answer.metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={answer.metaTitle} />
        <meta name="twitter:description" content={answer.metaDescription} />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <BreadcrumbSchema
        customItems={[
          { name: "Home", url: SITE },
          { name: "Answers", url: `${SITE}/answers` },
          { name: answer.question, url },
        ]}
      />
      <Header />
      <AnswersBreadcrumb current={answer.question} />

      <main className="flex-grow">
        {/* Hero with micro-answer */}
        <section className="bg-gradient-to-br from-primary/10 to-secondary/20 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8">{answer.question}</h1>
              <div className="bg-background border-l-4 border-accent rounded-r-lg p-6 shadow-sm" data-testid="micro-answer">
                <p className="text-sm font-semibold uppercase tracking-wide text-accent mb-2">Short answer</p>
                <p className="text-lg text-foreground leading-relaxed">{answer.micro}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            {/* Fuller answer */}
            <section className="mb-12" data-testid="full-answer">
              <h2 className="text-3xl font-bold text-primary mb-6">The fuller answer</h2>
              <div className="space-y-4 text-lg text-foreground/80 leading-relaxed">
                {answer.body.map((block, i) =>
                  typeof block === "string" ? (
                    <p key={i}>{block}</p>
                  ) : (
                    <ul key={i} className="list-disc pl-6 space-y-2">
                      {block.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )
                )}
              </div>
            </section>

            {/* Service links */}
            <section className="mb-12" data-testid="care-that-may-help">
              <h2 className="text-3xl font-bold text-primary mb-6">Care that may help</h2>
              <div className="bg-muted/50 rounded-lg p-6">
                <ul className="space-y-3 text-lg">
                  {answer.serviceLinks.map((link) => (
                    <li key={link.href}>
                      <Link to={link.href} className="text-accent underline hover:text-accent/80">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* FAQ */}
            <section className="mb-12" data-testid="faq-block">
              <h2 className="text-3xl font-bold text-primary mb-6">Quick questions</h2>
              <div className="space-y-4">
                {answer.faqs.map((f) => (
                  <Card key={f.q}>
                    <CardContent className="pt-6">
                      <h3 className="text-xl font-semibold text-primary mb-2">{f.q}</h3>
                      <p className="text-lg text-foreground/80">{f.a}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Links */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-primary mb-6">Keep reading</h2>
              <ul className="space-y-3 text-lg">
                {answer.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-accent underline hover:text-accent/80">{l.label}</Link>
                  </li>
                ))}
                {related.map((r) => (
                  <li key={r!.slug}>
                    <Link to={`/answers/${r!.slug}`} className="text-accent underline hover:text-accent/80">{r!.question}</Link>
                  </li>
                ))}
                <li>
                  <Link to="/answers" className="text-accent underline hover:text-accent/80">See all answers to common questions</Link>
                </li>
                <li>
                  <Link to="/" className="text-accent underline hover:text-accent/80">Go to the Beyond Eating Recovery homepage</Link>
                </li>
              </ul>
            </section>

            {/* Soft next step */}
            <section className="mb-12 bg-secondary/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-primary mb-3">A gentle next step</h2>
              <p className="text-lg text-foreground/80 mb-2">
                When you are ready, call{" "}
                <a href="tel:3607264141" className="text-accent font-semibold underline hover:text-accent/80">{ANSWERS_PHONE}</a>{" "}
                or send us a message.
              </p>
              <p className="text-foreground/70 mb-6">Hours: {ANSWERS_HOURS}</p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="tel:3607264141"><Phone className="w-4 h-4 mr-2" />Call {ANSWERS_PHONE}</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/contact">Use our contact page<ArrowRight className="w-4 h-4 ml-2" /></Link>
                </Button>
              </div>
            </section>

            {/* Safety box */}
            <aside className="border-2 border-accent/40 bg-accent/10 rounded-lg p-6" data-testid="safety-box" aria-label="Safety information">
              <p className="text-lg font-semibold text-foreground mb-2">If you or someone you love is in crisis, call or text 988.</p>
              <p className="text-foreground/80">This page is general information, not medical advice or a diagnosis. A licensed clinician can help you with your situation.</p>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AnswerPage;
