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
function loadExample() {
  setFormData({
    productName: "Handmade leather wallet",
    productType: "Minimalist wallet",
    benefits: "durable, elegant, compact, gift-ready",
    audience: "men who want a clean everyday wallet",
    tone: "Professional",
    platform: "Online store",
    language: "English",
  });

  setResult("");
}
function clearForm() {
  setFormData({
    productName: "",
    productType: "",
    benefits: "",
    audience: "",
    tone: "Professional",
    platform: "Online store",
    language: "English",
  });

  setResult("");
}
  function generateContent() {
  const productName = formData.productName.trim() || "Your product";
  const productType = formData.productType.trim() || "product";
  const benefits = formData.benefits.trim() || "useful benefits";
  const audience = formData.audience.trim() || "your ideal customers";
  const tone = formData.tone;
  const platform = formData.platform;
  const language = formData.language;

  const cleanHashtag = productName.replace(/[^a-zA-Z0-9]/g, "") || "Product";

  let platformContent = "";

  if (platform === "Etsy-style listing") {
    platformContent = `
ETSY-STYLE PRODUCT LISTING

PRODUCT TITLE
${productName} | ${tone} ${productType} for ${audience}

SHOP-STYLE DESCRIPTION
Bring more clarity and personality to your product page with ${productName}. This ${productType} is made for ${audience} and focuses on ${benefits}.

It works well for buyers who want something practical, easy to understand and thoughtfully presented. Use this description as a starting point, then adjust it to match your real product details, materials, size, shipping rules and shop policies.

KEY FEATURES
• Product type: ${productType}
• Made for: ${audience}
• Main benefits: ${benefits}
• Tone: ${tone}
• Good for: Gift pages, handmade-style listings, small shop products

BUYER-FRIENDLY NOTE
Please review the full product details before purchasing. Add your real materials, dimensions, care instructions and shipping information before publishing.

ETSY-STYLE TAG IDEAS
#HandmadeStyle #SmallShop #GiftIdea #ProductListing #${cleanHashtag}
`;
  } else if (platform === "Amazon-style listing") {
    platformContent = `
AMAZON-STYLE PRODUCT LISTING

PRODUCT TITLE
${productName} - ${productType} for ${audience} | ${benefits}

SHORT PRODUCT OVERVIEW
${productName} is a ${productType} designed for ${audience}. It helps customers understand ${benefits} in a clear and simple way.

FEATURE BULLETS
• CLEAR USE CASE: Built for ${audience}
• MAIN BENEFITS: Focused on ${benefits}
• PRODUCT TYPE: ${productType}
• EASY TO UNDERSTAND: Written in a ${tone.toLowerCase()} tone
• READY TO ADAPT: Add real specs, dimensions, materials and product details before publishing

SHORT AD COPY
Make your product easier to understand with ${productName}. A clear ${productType} option for ${audience}.

BUYER TRUST NOTE
Do not add claims that are not true. Avoid fake reviews, exaggerated promises or unsupported results.
`;
  } else if (platform === "Instagram") {
    platformContent = `
INSTAGRAM CONTENT PACK

CAPTION
Meet ${productName} ✨

A ${productType} made for ${audience}.

If you are looking for ${benefits}, this could be a simple option to check out.

Save this post, share it with someone who might like it, or tap to learn more.

SHORT AD COPY
Simple. Useful. Made for ${audience}.

${productName} helps highlight ${benefits} in a clear way.

STORY IDEAS
1. Show the product close-up.
2. Show the main benefit in one sentence.
3. Ask a simple poll: "Would you use this?"
4. Add a link or CTA.

CTA OPTIONS
• Tap to learn more
• Save this for later
• Check the product details
• Message us with your questions

HASHTAGS
#InstagramSeller #SmallBusiness #ProductPost #ShopOnline #${cleanHashtag}
`;
  } else if (platform === "TikTok / Reels / Shorts") {
    platformContent = `
SHORT VIDEO SCRIPT PACK

VIDEO IDEA
Create a short product video showing ${productName} clearly and explaining why it is useful for ${audience}.

HOOK OPTIONS
1. "Looking for a better ${productType}?"
2. "This is for anyone who wants ${benefits}."
3. "Here is a quick look at ${productName}."
4. "If you are ${audience}, this might help."
5. "Simple product, clear benefit."

SCRIPT
Scene 1:
Show ${productName} in good lighting.

Text on screen:
"${productType} for ${audience}"

Scene 2:
Show the product being used or displayed.

Voice/Text:
"It is designed to help with ${benefits}."

Scene 3:
Zoom in on the most important detail.

Voice/Text:
"Simple, clear and easy to understand."

Scene 4:
End with a soft CTA.

Voice/Text:
"Check out ${productName} and see if it fits your needs."

CTA OPTIONS
• Check the product details
• Save this idea
• Follow for more product finds
• Tap to learn more

HASHTAGS
#TikTokShop #ProductVideo #SmallBusiness #OnlineSelling #${cleanHashtag}
`;
  } else {
    platformContent = `
ONLINE STORE CONTENT PACK

PRODUCT TITLE
${productName} | ${tone} ${productType} for ${audience}

PRODUCT DESCRIPTION
${productName} is a ${productType} created for ${audience}. It is designed to make the product value clear by focusing on ${benefits}.

This description uses a ${tone.toLowerCase()} tone and can be adapted for your online store, landing page or product page.

KEY BENEFITS
• Made for ${audience}
• Focused on ${benefits}
• Clear product positioning
• Easy to adapt for your brand
• Suitable for product pages and basic ads

SHORT AD COPY
Present ${productName} in a clear and professional way. A ${productType} designed for ${audience}, with a focus on ${benefits}.

CTA
Check out ${productName} and see if it is the right fit for you.

HASHTAGS
#OnlineStore #ProductPage #SmallBusiness #Ecommerce #${cleanHashtag}
`;
  }

  const generatedText = `
CRELVEN AI CONTENT PACK

LANGUAGE
${language}

SELECTED PLATFORM
${platform}

${platformContent}

GENERAL SAFETY NOTE
Review and adapt this content before publishing. Do not use false claims, fake reviews, misleading promises, unauthorized brand names, or guaranteed-result language.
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
        <h1>Crelven AI</h1>
        <p className="subtitle">
  Create sales-ready content for online products faster.
</p>
        <p className="disclaimer">
          No guaranteed sales. Always review and adapt the content before
          publishing.
        </p>
      </section>
<section className="info-grid">
  <div className="info-card">
    <h3>For online sellers</h3>
    <p>
      Built for small businesses, creators and product sellers who need
      clear sales content faster.
    </p>
  </div>

  <div className="info-card">
    <h3>Ready-to-use content</h3>
    <p>
      Generate product descriptions, ad copy, hooks, captions and short
      video scripts from simple product details.
    </p>
  </div>

  <div className="info-card">
    <h3>Responsible AI use</h3>
    <p>
      Use the content as a starting point. Review it before publishing and
      avoid false or misleading claims.
    </p>
  </div>
</section>
<section className="trust-note">
  <strong>Responsible content creation:</strong> Crelven AI helps you draft
  sales content faster, but you should always review and adapt the output before
  publishing. Do not use it for false claims, fake reviews, spam, misleading
  promises or guaranteed-result language.
</section>
<section className="how-it-works">
  <h2>How it works</h2>

  <div className="steps-grid">
    <div className="step-card">
      <span>1</span>
      <h3>Add your product details</h3>
      <p>
        Enter the product name, type, benefits, audience and tone of voice.
      </p>
    </div>

    <div className="step-card">
      <span>2</span>
      <h3>Choose a platform</h3>
      <p>
        Select where you want to use the content, such as an online store,
        Instagram or short-form video.
      </p>
    </div>

    <div className="step-card">
      <span>3</span>
      <h3>Generate and copy</h3>
      <p>
        Create a sales content pack and copy it into your product page, ad or
        post.
      </p>
    </div>
  </div>
</section>
      <section className="layout">
        <div className="card">
<div className="form-header">
  <h2>Product details</h2>

  <div className="form-actions">
    <button className="secondary-button" onClick={loadExample}>
      Use example
    </button>

    <button className="ghost-button" onClick={clearForm}>
      Clear
    </button>
  </div>
</div>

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
      <section className="final-cta">
  <h2>Start creating product content faster</h2>
  <p>
    Use Crelven AI as a starting point for product pages, ads, captions and
    short video scripts. Review everything before publishing.
  </p>
</section>
<footer className="footer">
  <p>© 2026 Crelven AI. Built for responsible product content creation.</p>
  <p>
    No guaranteed sales. Review all generated content before publishing.
  </p>
</footer>
    </main>
  );
}

export default App;