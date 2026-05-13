import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    productName: "",
    productType: "",
    benefits: "",
    audience: "",
    tone: "Professional",
    platform: "Online store",
    language: "English",
  });

  const [result, setResult] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function generateContent() {
  const productName = formData.productName.trim() || "Your product";
  const productType = formData.productType.trim() || "product";
  const benefits = formData.benefits.trim() || "useful benefits";
  const audience = formData.audience.trim() || "your ideal customers";
  const tone = formData.tone;
  const platform = formData.platform;
  const language = formData.language;

  const cleanHashtag = productName.replace(/[^a-zA-Z0-9]/g, "");

  const generatedText = `
PRODUCT TITLE
${productName} | ${tone} ${productType} for ${audience}

SEO PRODUCT DESCRIPTION
${productName} is a ${productType} created for ${audience}. It is designed to help with ${benefits}, while keeping the message clear, useful and easy to understand.

This content is written in a ${tone.toLowerCase()} tone and adapted for ${platform}. You can use it as a starting point for your product page, ad, caption or short-form video script.

BULLET POINTS
• Made for: ${audience}
• Product type: ${productType}
• Main benefits: ${benefits}
• Tone: ${tone}
• Suggested platform: ${platform}
• Language: ${language}

SHORT AD COPY
Make your product easier to understand with ${productName}. A ${productType} designed for ${audience}, focused on ${benefits}. Clear, simple and ready to adapt to your brand.

INSTAGRAM CAPTION
Meet ${productName} ✨

A ${productType} made for ${audience}. Perfect if you are looking for ${benefits}.

Simple, useful and easy to fit into your everyday needs.

Tap to learn more or save this for later.

TIKTOK / REELS / SHORTS SCRIPT
Hook:
Looking for a better ${productType}?

Scene 1:
Show ${productName} clearly in good lighting.

Scene 2:
Point out who it is for:
"${audience}"

Scene 3:
Show or explain the main benefits:
"${benefits}"

Scene 4:
End with a simple call to action:
"Check out ${productName} and see if it is right for you."

HOOK IDEAS
1. "This ${productType} was made for people who want ${benefits}."
2. "If you are looking for a simple ${productType}, this might help."
3. "Here is why ${productName} could be useful for ${audience}."
4. "A quick look at ${productName} and what makes it different."
5. "Need ${benefits}? Take a look at this."

CALL TO ACTION
Check out ${productName} today and see if it fits your needs.

HASHTAGS
#OnlineSelling #SmallBusiness #ProductListing #ShopNow #${cleanHashtag || "Product"}

SAFETY NOTE
Review and adapt this content before publishing. Avoid false claims, fake reviews, misleading promises or guaranteed results.
`;

  setResult(generatedText.trim());
}

  function copyResult() {
    navigator.clipboard.writeText(result);
    alert("Content copied!");
  }

  return (
    <main className="app">
      <section className="hero">
        <p className="badge">AI sales content assistant</p>
        <h1>SellScript AI</h1>
        <p className="subtitle">
          Create product listings, ad copy and short video scripts faster for
          your online products.
        </p>
        <p className="disclaimer">
          No guaranteed sales. Always review and adapt the content before
          publishing.
        </p>
      </section>

      <section className="layout">
        <div className="card">
          <h2>Product details</h2>

          <label>
            Product name
            <input
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              placeholder="Example: Handmade leather wallet"
            />
          </label>

          <label>
            Product type
            <input
              name="productType"
              value={formData.productType}
              onChange={handleChange}
              placeholder="Example: wallet, skincare product, digital guide"
            />
          </label>

          <label>
            Main benefits
            <textarea
              name="benefits"
              value={formData.benefits}
              onChange={handleChange}
              placeholder="Example: durable, elegant, compact, gift-ready"
            />
          </label>

          <label>
            Target audience
            <input
              name="audience"
              value={formData.audience}
              onChange={handleChange}
              placeholder="Example: men who want a minimalist wallet"
            />
          </label>

          <label>
            Tone of voice
            <select name="tone" value={formData.tone} onChange={handleChange}>
              <option>Professional</option>
              <option>Friendly</option>
              <option>Luxury</option>
              <option>Bold</option>
              <option>Simple</option>
            </select>
          </label>

          <label>
            Platform
            <select
              name="platform"
              value={formData.platform}
              onChange={handleChange}
            >
              <option>Online store</option>
              <option>Etsy-style listing</option>
              <option>Amazon-style listing</option>
              <option>Instagram</option>
              <option>TikTok / Reels / Shorts</option>
            </select>
          </label>

          <label>
            Language
            <select
              name="language"
              value={formData.language}
              onChange={handleChange}
            >
              <option>English</option>
              <option>Spanish</option>
            </select>
          </label>

          <button onClick={generateContent}>Generate sales content</button>
        </div>

        <div className="card result-card">
          <div className="result-header">
            <h2>Generated content</h2>
            {result && <button onClick={copyResult}>Copy</button>}
          </div>

          {result ? (
            <pre>{result}</pre>
          ) : (
            <p className="empty">
              Fill in the product details and generate your first sales content
              pack.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;