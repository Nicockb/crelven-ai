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
    const productName = formData.productName || "Your product";
    const productType = formData.productType || "product";
    const benefits = formData.benefits || "useful benefits";
    const audience = formData.audience || "your ideal customers";
    const tone = formData.tone;
    const platform = formData.platform;
    const language = formData.language;

    const generatedText = `
PRODUCT TITLE
${productName} - ${tone} ${productType} for ${audience}

SEO PRODUCT DESCRIPTION
Introducing ${productName}, a ${productType} designed for ${audience}. It helps with ${benefits}. This listing is written in a ${tone.toLowerCase()} tone and prepared for ${platform}.

BULLET POINTS
• Designed for ${audience}
• Highlights: ${benefits}
• Easy to understand and ready to adapt
• Written for ${platform}
• Created in ${language}

SHORT AD COPY
Looking for a better ${productType}? Try ${productName}. Built for ${audience}, it helps you with ${benefits}. Discover it today.

SHORT VIDEO SCRIPT
Hook: Need a better way to improve ${benefits}?
Scene 1: Show the product clearly.
Scene 2: Explain who it is for: ${audience}.
Scene 3: Show the main benefit.
CTA: Check out ${productName} today.

CALL TO ACTION
Shop ${productName} today and see if it is the right fit for you.

HASHTAGS
#OnlineSelling #SmallBusiness #ProductListing #ShopNow #${productName.replaceAll(" ", "")}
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