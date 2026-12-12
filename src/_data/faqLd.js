// FAQPage entities, generated from faq.json so the page and the JSON-LD share one source.
const faq = require("./faq.json");
module.exports = faq.map((f) => ({
  "@type": "Question",
  name: f.q,
  acceptedAnswer: { "@type": "Answer", text: f.a },
}));
