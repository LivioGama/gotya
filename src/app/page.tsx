import CaptchaTerminal from "@/components/CaptchaTerminal";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "KiloCaptcha",
    description:
      "Humorous proof-of-humanity captcha. Enter the same password twice to prove you're human.",
    url: "https://kilocaptcha.liviogama.com",
    applicationCategory: "SecurityApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="w-full max-w-3xl">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-20">
          <h1 className="text-7xl font-bold tracking-tight text-brand-primary">
            KiloCaptcha
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Humorous proof-of-humanity using brute-force resistance
          </p>
        </div>

        {/* Captcha Component */}
        <div className="flex justify-center">
          <CaptchaTerminal />
        </div>
      </div>
    </main>
  );
}
