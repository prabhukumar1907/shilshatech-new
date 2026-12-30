import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SEO = ({ title, description, keywords, canonical, faqItems = [], ogImage }) => {
  const { pathname } = useLocation();
  const pathSegments = pathname.split("/").filter(Boolean);
  const pageUrl =
    canonical || new URL(pathname, "https://www.shilshatech.com").toString();
  const defaultOgImage = "https://www.shilshatech.com/shilshalogo.jpg";
  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.shilshatech.com/",
    },
    ...pathSegments.map((segment, index) => ({
      "@type": "ListItem",
      position: index + 2,
      name:
        index === pathSegments.length - 1
          ? title
          : segment
              .split("-")
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(" "),
      item: `https://www.shilshatech.com/${pathSegments
        .slice(0, index + 1)
        .join("/")}`,
    })),
  ];
  const serializeJsonLd = (schema) =>
    JSON.stringify(schema).replace(/</g, "\\u003c");
  const breadcrumbSchema = serializeJsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  });
  const faqSchema =
    faqItems.length > 0
      ? serializeJsonLd({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: {
              "@type": "Answer",
              text: answer,
            },
          })),
        })
      : null;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      {canonical && <link rel="canonical" href={canonical} />}
      <link rel="alternate" hrefLang="x-default" href={pageUrl} />
      <link rel="alternate" hrefLang="en-US" href={pageUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:image" content={ogImage || defaultOgImage} />
      <meta property="og:image:secure_url" content={ogImage || defaultOgImage} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Shilsha Technologies logo" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage || defaultOgImage} />
      <script type="application/ld+json">{breadcrumbSchema}</script>
      {faqSchema && (
        <script type="application/ld+json">{faqSchema}</script>
      )}
    </Helmet>
  );
};

export default SEO;
