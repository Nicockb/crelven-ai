import { useState } from "react";
import "./App.css";

const defaultFormData = {
  productName: "",
  productType: "",
  benefits: "",
  audience: "",
  tone: "Professional",
  platform: "Online store",
  language: "English",
};

function App() {
  const [pageLanguage, setPageLanguage] = useState("English");
  const [formData, setFormData] = useState(defaultFormData);
  const [result, setResult] = useState("");

  const isPageSpanish = pageLanguage === "Spanish";

  const t = {
    badge: isPageSpanish
      ? "Asistente de contenido comercial con IA"
      : "AI sales content assistant",
    title: "Crelven AI",
    subtitle: isPageSpanish
      ? "Creá contenido comercial para productos online más rápido."
      : "Create sales-ready content for online products faster.",
    disclaimer: isPageSpanish
      ? "Sin ventas garantizadas. Revisá y adaptá el contenido antes de publicarlo."
      : "No guaranteed sales. Always review and adapt the content before publishing.",
    pageLanguage: isPageSpanish ? "Idioma de la página" : "Page language",
    infoCards: [
      {
        title: isPageSpanish ? "Para vendedores online" : "For online sellers",
        text: isPageSpanish
          ? "Pensado para pequeños negocios, creadores y vendedores que necesitan contenido comercial claro más rápido."
          : "Built for small businesses, creators and product sellers who need clear sales content faster.",
      },
      {
        title: isPageSpanish ? "Contenido listo para adaptar" : "Ready-to-use content",
        text: isPageSpanish
          ? "Generá descripciones de producto, anuncios, hooks, captions y guiones cortos desde datos simples."
          : "Generate product descriptions, ad copy, hooks, captions and short video scripts from simple product details.",
      },
      {
        title: isPageSpanish ? "Uso responsable de IA" : "Responsible AI use",
        text: isPageSpanish
          ? "Usá el contenido como punto de partida. Revisalo antes de publicar y evitá afirmaciones falsas o engañosas."
          : "Use the content as a starting point. Review it before publishing and avoid false or misleading claims.",
      },
    ],
    trustTitle: isPageSpanish
      ? "Creación responsable de contenido:"
      : "Responsible content creation:",
    trustText: isPageSpanish
      ? "Crelven AI te ayuda a redactar contenido comercial más rápido, pero siempre debés revisar y adaptar el resultado antes de publicarlo. No lo uses para afirmaciones falsas, reseñas inventadas, spam, promesas engañosas o lenguaje de resultados garantizados."
      : "Crelven AI helps you draft sales content faster, but you should always review and adapt the output before publishing. Do not use it for false claims, fake reviews, spam, misleading promises or guaranteed-result language.",
    howItWorks: isPageSpanish ? "Cómo funciona" : "How it works",
    steps: [
      {
        number: "1",
        title: isPageSpanish
          ? "Agregá los datos del producto"
          : "Add your product details",
        text: isPageSpanish
          ? "Ingresá nombre, tipo de producto, beneficios, audiencia y tono de voz."
          : "Enter the product name, type, benefits, audience and tone of voice.",
      },
      {
        number: "2",
        title: isPageSpanish ? "Elegí una plataforma" : "Choose a platform",
        text: isPageSpanish
          ? "Seleccioná dónde vas a usar el contenido, como tienda online, Instagram o video corto."
          : "Select where you want to use the content, such as an online store, Instagram or short-form video.",
      },
      {
        number: "3",
        title: isPageSpanish ? "Generá y copiá" : "Generate and copy",
        text: isPageSpanish
          ? "Creá un pack de contenido comercial y copialo para usarlo como base."
          : "Create a sales content pack and copy it into your product page, ad or post.",
      },
    ],
    formTitle: isPageSpanish ? "Datos del producto" : "Product details",
    useExample: isPageSpanish ? "Usar ejemplo" : "Use example",
    clear: isPageSpanish ? "Limpiar" : "Clear",
    labels: {
      productName: isPageSpanish ? "Nombre del producto" : "Product name",
      productType: isPageSpanish ? "Tipo de producto" : "Product type",
      benefits: isPageSpanish ? "Beneficios principales" : "Main benefits",
      audience: isPageSpanish ? "Audiencia objetivo" : "Target audience",
      tone: isPageSpanish ? "Tono de voz" : "Tone of voice",
      platform: isPageSpanish ? "Plataforma" : "Platform",
      outputLanguage: isPageSpanish
        ? "Idioma del resultado"
        : "Output language",
    },
    placeholders: {
      productName: isPageSpanish
        ? "Ejemplo: Mochila de viaje Kodishi"
        : "Example: Handmade leather wallet",
      productType: isPageSpanish
        ? "Ejemplo: mochila, producto de skincare, guía digital"
        : "Example: wallet, skincare product, digital guide",
      benefits: isPageSpanish
        ? "Ejemplo: duradera, liviana, cómoda, fácil de llevar"
        : "Example: durable, elegant, compact, gift-ready",
      audience: isPageSpanish
        ? "Ejemplo: personas que viajan mucho"
        : "Example: men who want a minimalist wallet",
    },
    generate: isPageSpanish
      ? "Generar contenido comercial"
      : "Generate sales content",
    resultTitle: isPageSpanish ? "Contenido generado" : "Generated content",
    copy: isPageSpanish ? "Copiar" : "Copy",
    copied: isPageSpanish ? "Contenido copiado" : "Content copied!",
    empty: isPageSpanish
      ? "Completá los datos del producto y generá tu primer pack de contenido comercial."
      : "Fill in the product details and generate your first sales content pack.",
    finalTitle: isPageSpanish
      ? "Empezá a crear contenido para productos más rápido"
      : "Start creating product content faster",
    finalText: isPageSpanish
      ? "Usá Crelven AI como punto de partida para páginas de producto, anuncios, captions y guiones cortos. Revisá todo antes de publicar."
      : "Use Crelven AI as a starting point for product pages, ads, captions and short video scripts. Review everything before publishing.",
    footerOne: isPageSpanish
      ? "© 2026 Crelven AI. Creado para la creación responsable de contenido comercial."
      : "© 2026 Crelven AI. Built for responsible product content creation.",
    footerTwo: isPageSpanish
      ? "Sin ventas garantizadas. Revisá todo el contenido generado antes de publicarlo."
      : "No guaranteed sales. Review all generated content before publishing.",
  };

  const toneLabels = {
    Professional: isPageSpanish ? "Profesional" : "Professional",
    Friendly: isPageSpanish ? "Amigable" : "Friendly",
    Luxury: isPageSpanish ? "Premium" : "Luxury",
    Bold: isPageSpanish ? "Directo" : "Bold",
    Simple: isPageSpanish ? "Simple" : "Simple",
  };

  const platformLabels = {
    "Online store": isPageSpanish ? "Tienda online" : "Online store",
    "Etsy-style listing": isPageSpanish
      ? "Listing estilo Etsy"
      : "Etsy-style listing",
    "Amazon-style listing": isPageSpanish
      ? "Listing estilo Amazon"
      : "Amazon-style listing",
    Instagram: "Instagram",
    "TikTok / Reels / Shorts": "TikTok / Reels / Shorts",
  };

  const toneSpanish = {
    Professional: "profesional",
    Friendly: "amigable",
    Luxury: "premium",
    Bold: "directo",
    Simple: "simple",
  };

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function loadExample() {
    setFormData({
      productName: isPageSpanish ? "Mochila de viaje Kodishi" : "Handmade leather wallet",
      productType: isPageSpanish ? "mochila de viaje" : "minimalist wallet",
      benefits: isPageSpanish
        ? "duradera, liviana, cómoda y fácil de llevar"
        : "durable, elegant, compact, gift-ready",
      audience: isPageSpanish
        ? "personas que viajan mucho"
        : "men who want a clean everyday wallet",
      tone: "Professional",
      platform: "Online store",
      language: isPageSpanish ? "Spanish" : "English",
    });

    setResult("");
  }

  function clearForm() {
    setFormData(defaultFormData);
    setResult("");
  }

  function cleanAudienceForSpanish(text) {
    return text
      .trim()
      .replace(/^para\s+/i, "")
      .replace(/^a\s+/i, "");
  }

  function cleanAudienceForEnglish(text) {
    return text
      .trim()
      .replace(/^for\s+/i, "")
      .replace(/^to\s+/i, "");
  }

  function generateContent() {
    const productName = formData.productName.trim() || (formData.language === "Spanish" ? "Tu producto" : "Your product");
    const productType = formData.productType.trim() || (formData.language === "Spanish" ? "producto" : "product");
    const benefits = formData.benefits.trim() || (formData.language === "Spanish" ? "beneficios útiles" : "useful benefits");
    const rawAudience = formData.audience.trim() || (formData.language === "Spanish" ? "tus clientes ideales" : "your ideal customers");
    const tone = formData.tone;
    const platform = formData.platform;
    const language = formData.language;

    const cleanHashtag = productName.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ]/g, "") || "Product";
    const isSpanishOutput = language === "Spanish";

    let platformContent = "";

    if (isSpanishOutput) {
      const audience = cleanAudienceForSpanish(rawAudience);
      const toneText = toneSpanish[tone] || "profesional";

      if (platform === "Etsy-style listing") {
        platformContent = `
LISTING ESTILO ETSY

TÍTULO DEL PRODUCTO
${productName} | ${productType} para ${audience}

DESCRIPCIÓN PARA TIENDA
Presentá ${productName} de una forma clara, cercana y confiable. Es una opción dentro de la categoría "${productType}", pensada para ${audience}, con foco en estos beneficios: ${benefits}.

Este texto está pensado como base para una publicación de producto. Antes de publicarlo, agregá información real como materiales, medidas, colores, tiempos de envío, cuidados y políticas de tu tienda.

CARACTERÍSTICAS CLAVE
• Producto: ${productName}
• Categoría: ${productType}
• Audiencia ideal: ${audience}
• Beneficios principales: ${benefits}
• Tono recomendado: ${toneText}
• Útil para: tiendas pequeñas, productos artesanales o páginas de regalo

TEXTO CORTO PARA ANUNCIO
Mostrá ${productName} de una forma más atractiva y fácil de entender. Ideal para ${audience}, con foco en ${benefits}.

NOTA PARA PUBLICAR
Revisá que todos los datos sean reales antes de publicar. No agregues materiales, medidas, resultados o promesas que no puedas comprobar.

HASHTAGS SUGERIDOS
#TiendaOnline #Emprendedores #ProductoArtesanal #IdeaDeRegalo #${cleanHashtag}
`;
      } else if (platform === "Amazon-style listing") {
        platformContent = `
LISTING ESTILO AMAZON

TÍTULO DEL PRODUCTO
${productName} - ${productType} para ${audience} | ${benefits}

RESUMEN CORTO
${productName} es una opción dentro de "${productType}" pensada para ${audience}. Su propuesta principal es comunicar de forma simple estos beneficios: ${benefits}.

BULLETS DEL PRODUCTO
• USO CLARO: pensado para ${audience}
• BENEFICIOS PRINCIPALES: ${benefits}
• CATEGORÍA: ${productType}
• MENSAJE SIMPLE: redactado con un tono ${toneText}
• LISTO PARA ADAPTAR: agregá especificaciones reales, medidas, materiales y detalles antes de publicar

TEXTO CORTO PARA ANUNCIO
Presentá ${productName} con claridad. Una opción de ${productType} pensada para ${audience}, con foco en ${benefits}.

NOTA DE CONFIANZA
No agregues afirmaciones falsas, reseñas inventadas, promesas exageradas o resultados no comprobados.
`;
      } else if (platform === "Instagram") {
        platformContent = `
PACK DE CONTENIDO PARA INSTAGRAM

CAPTION
Conocé ${productName} ✨

Una opción de ${productType} pensada para ${audience}.

Si buscás ${benefits}, este producto puede ser una alternativa simple para revisar.

Guardá este post, compartilo con alguien a quien le pueda servir o revisá los detalles del producto.

TEXTO CORTO PARA ANUNCIO
Simple, claro y pensado para ${audience}.

${productName} ayuda a comunicar ${benefits} de una forma fácil de entender.

IDEAS PARA STORIES
1. Mostrá el producto de cerca.
2. Explicá el beneficio principal en una frase.
3. Agregá una encuesta simple: "¿Lo usarías?"
4. Cerrá con un enlace o llamada a la acción.

OPCIONES DE CTA
• Tocá para conocer más
• Guardalo para después
• Revisá los detalles del producto
• Escribinos si tenés preguntas

HASHTAGS
#VendedoresOnline #Emprendedores #ProductoOnline #CompraOnline #${cleanHashtag}
`;
      } else if (platform === "TikTok / Reels / Shorts") {
        platformContent = `
PACK DE GUIÓN PARA VIDEO CORTO

IDEA DE VIDEO
Creá un video corto mostrando ${productName} con buena luz y explicando por qué puede ser útil para ${audience}.

HOOKS
1. "¿Buscás una opción de ${productType}?"
2. "Esto puede servirte si querés ${benefits}."
3. "Mirá rápido ${productName}."
4. "Si sos parte de ${audience}, esto puede interesarte."
5. "Producto simple, beneficio claro."

GUIÓN
Escena 1:
Mostrá ${productName} con buena iluminación.

Texto en pantalla:
"${productType} para ${audience}"

Escena 2:
Mostrá el producto en uso o en detalle.

Voz o texto:
"Está pensado para quienes buscan ${benefits}."

Escena 3:
Mostrá el detalle más importante.

Voz o texto:
"Simple, claro y fácil de entender."

Escena 4:
Cerrá con una llamada a la acción suave.

Voz o texto:
"Revisá ${productName} y fijate si es para vos."

OPCIONES DE CTA
• Revisá los detalles del producto
• Guardá esta idea
• Seguinos para más productos
• Tocá para conocer más

HASHTAGS
#VideoDeProducto #Emprendedores #VentaOnline #ProductosOnline #${cleanHashtag}
`;
      } else {
        platformContent = `
PACK DE CONTENIDO PARA TIENDA ONLINE

TÍTULO DEL PRODUCTO
${productName} | ${productType} para ${audience}

DESCRIPCIÓN DEL PRODUCTO
${productName} es una opción dentro de "${productType}" pensada para ${audience}. Su objetivo es presentar el producto de forma clara, destacando estos beneficios: ${benefits}.

Este texto usa un tono ${toneText} y puede adaptarse para una tienda online, landing page, página de producto o anuncio simple.

BENEFICIOS CLAVE
• Pensado para ${audience}
• Enfocado en ${benefits}
• Mensaje claro y fácil de adaptar
• Útil para páginas de producto y anuncios simples
• Base editable para ajustar a tu marca

TEXTO CORTO PARA ANUNCIO
Presentá ${productName} de una forma clara y profesional. Una opción de ${productType} pensada para ${audience}, con foco en ${benefits}.

CTA
Revisá ${productName} y fijate si se adapta a tus necesidades.

HASHTAGS
#TiendaOnline #PaginaDeProducto #Emprendedores #Ecommerce #${cleanHashtag}
`;
      }

      const generatedText = `
CRELVEN AI CONTENT PACK

IDIOMA
Español

PLATAFORMA SELECCIONADA
${platformLabels[platform]}

${platformContent}

NOTA GENERAL DE USO RESPONSABLE
Revisá y adaptá este contenido antes de publicarlo. No uses afirmaciones falsas, reseñas inventadas, spam, promesas engañosas, nombres de marcas sin autorización ni lenguaje de resultados garantizados.
`;

      setResult(generatedText.trim());
      return;
    }

    const audience = cleanAudienceForEnglish(rawAudience);

    if (platform === "Etsy-style listing") {
      platformContent = `
ETSY-STYLE PRODUCT LISTING

PRODUCT TITLE
${productName} | ${productType} for ${audience}

SHOP-STYLE DESCRIPTION
Present ${productName} in a clear and trustworthy way. This ${productType} is designed for ${audience} and focuses on these benefits: ${benefits}.

Use this as a starting point for your product page. Before publishing, add real details such as materials, size, colors, shipping information, care instructions and shop policies.

KEY FEATURES
• Product: ${productName}
• Category: ${productType}
• Ideal audience: ${audience}
• Main benefits: ${benefits}
• Tone: ${tone.toLowerCase()}
• Good for: small shops, handmade-style listings and gift pages

SHORT AD COPY
Make ${productName} easier to understand and more attractive to potential buyers. A clear ${productType} option for ${audience}, focused on ${benefits}.

PUBLISHING NOTE
Review all details before publishing. Do not add materials, dimensions, results or promises that are not true.

HASHTAG IDEAS
#SmallShop #ProductListing #GiftIdea #OnlineSelling #${cleanHashtag}
`;
    } else if (platform === "Amazon-style listing") {
      platformContent = `
AMAZON-STYLE PRODUCT LISTING

PRODUCT TITLE
${productName} - ${productType} for ${audience} | ${benefits}

SHORT PRODUCT OVERVIEW
${productName} is a ${productType} designed for ${audience}. It helps communicate the product value clearly by focusing on: ${benefits}.

FEATURE BULLETS
• CLEAR USE CASE: made for ${audience}
• MAIN BENEFITS: ${benefits}
• CATEGORY: ${productType}
• SIMPLE MESSAGE: written in a ${tone.toLowerCase()} tone
• READY TO ADAPT: add real specifications, dimensions, materials and product details before publishing

SHORT AD COPY
Present ${productName} in a clear and professional way. A ${productType} option for ${audience}, focused on ${benefits}.

TRUST NOTE
Do not add false claims, fake reviews, exaggerated promises or unsupported results.
`;
    } else if (platform === "Instagram") {
      platformContent = `
INSTAGRAM CONTENT PACK

CAPTION
Meet ${productName} ✨

A ${productType} made for ${audience}.

If you are looking for ${benefits}, this product could be a simple option to check out.

Save this post, share it with someone who might like it, or check the product details.

SHORT AD COPY
Simple, clear and made for ${audience}.

${productName} helps communicate ${benefits} in an easy-to-understand way.

STORY IDEAS
1. Show the product close-up.
2. Explain the main benefit in one sentence.
3. Ask a simple poll: "Would you use this?"
4. End with a link or CTA.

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
Create a short product video showing ${productName} clearly and explaining why it can be useful for ${audience}.

HOOK OPTIONS
1. "Looking for a ${productType}?"
2. "This might help if you want ${benefits}."
3. "Here is a quick look at ${productName}."
4. "If you are ${audience}, this might be useful."
5. "Simple product, clear benefit."

SCRIPT
Scene 1:
Show ${productName} in good lighting.

Text on screen:
"${productType} for ${audience}"

Scene 2:
Show the product being used or displayed.

Voice/Text:
"It is designed for people who want ${benefits}."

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
#ProductVideo #SmallBusiness #OnlineSelling #TikTokShop #${cleanHashtag}
`;
    } else {
      platformContent = `
ONLINE STORE CONTENT PACK

PRODUCT TITLE
${productName} | ${productType} for ${audience}

PRODUCT DESCRIPTION
${productName} is a ${productType} created for ${audience}. It presents the product clearly by focusing on these benefits: ${benefits}.

This description uses a ${tone.toLowerCase()} tone and can be adapted for an online store, landing page, product page or simple ad.

KEY BENEFITS
• Made for ${audience}
• Focused on ${benefits}
• Clear and easy to adapt
• Useful for product pages and simple ads
• Editable base for your brand voice

SHORT AD COPY
Present ${productName} in a clear and professional way. A ${productType} option for ${audience}, focused on ${benefits}.

CTA
Check out ${productName} and see if it fits your needs.

HASHTAGS
#OnlineStore #ProductPage #SmallBusiness #Ecommerce #${cleanHashtag}
`;
    }

    const generatedText = `
CRELVEN AI CONTENT PACK

LANGUAGE
English

SELECTED PLATFORM
${platformLabels[platform]}

${platformContent}

GENERAL SAFETY NOTE
Review and adapt this content before publishing. Do not use false claims, fake reviews, misleading promises, unauthorized brand names, or guaranteed-result language.
`;

    setResult(generatedText.trim());
  }

  function copyResult() {
    navigator.clipboard.writeText(result);
    alert(t.copied);
  }

  return (
    <main className="app">
      <div className="top-bar">
        <label className="page-language">
          {t.pageLanguage}
          <select
            value={pageLanguage}
            onChange={(event) => setPageLanguage(event.target.value)}
          >
            <option value="English">English</option>
            <option value="Spanish">Español</option>
          </select>
        </label>
      </div>

      <section className="hero">
        <p className="badge">{t.badge}</p>
        <h1>{t.title}</h1>
        <p className="subtitle">{t.subtitle}</p>
        <p className="disclaimer">{t.disclaimer}</p>
      </section>

      <section className="info-grid">
        {t.infoCards.map((card) => (
          <div className="info-card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        ))}
      </section>

      <section className="trust-note">
        <strong>{t.trustTitle}</strong> {t.trustText}
      </section>

      <section className="how-it-works">
        <h2>{t.howItWorks}</h2>

        <div className="steps-grid">
          {t.steps.map((step) => (
            <div className="step-card" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="layout">
        <div className="card">
          <div className="form-header">
            <h2>{t.formTitle}</h2>

            <div className="form-actions">
              <button className="secondary-button" onClick={loadExample}>
                {t.useExample}
              </button>

              <button className="ghost-button" onClick={clearForm}>
                {t.clear}
              </button>
            </div>
          </div>

          <label>
            {t.labels.productName}
            <input
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              placeholder={t.placeholders.productName}
            />
          </label>

          <label>
            {t.labels.productType}
            <input
              name="productType"
              value={formData.productType}
              onChange={handleChange}
              placeholder={t.placeholders.productType}
            />
          </label>

          <label>
            {t.labels.benefits}
            <textarea
              name="benefits"
              value={formData.benefits}
              onChange={handleChange}
              placeholder={t.placeholders.benefits}
            />
          </label>

          <label>
            {t.labels.audience}
            <input
              name="audience"
              value={formData.audience}
              onChange={handleChange}
              placeholder={t.placeholders.audience}
            />
          </label>

          <label>
            {t.labels.tone}
            <select name="tone" value={formData.tone} onChange={handleChange}>
              {Object.keys(toneLabels).map((toneOption) => (
                <option key={toneOption} value={toneOption}>
                  {toneLabels[toneOption]}
                </option>
              ))}
            </select>
          </label>

          <label>
            {t.labels.platform}
            <select
              name="platform"
              value={formData.platform}
              onChange={handleChange}
            >
              {Object.keys(platformLabels).map((platformOption) => (
                <option key={platformOption} value={platformOption}>
                  {platformLabels[platformOption]}
                </option>
              ))}
            </select>
          </label>

          <label>
            {t.labels.outputLanguage}
            <select
              name="language"
              value={formData.language}
              onChange={handleChange}
            >
              <option value="English">English</option>
              <option value="Spanish">Español</option>
            </select>
          </label>

          <button onClick={generateContent}>{t.generate}</button>
        </div>

        <div className="card result-card">
          <div className="result-header">
            <h2>{t.resultTitle}</h2>
            {result && <button onClick={copyResult}>{t.copy}</button>}
          </div>

          {result ? <pre>{result}</pre> : <p className="empty">{t.empty}</p>}
        </div>
      </section>

      <section className="final-cta">
        <h2>{t.finalTitle}</h2>
        <p>{t.finalText}</p>
      </section>

      <footer className="footer">
        <p>{t.footerOne}</p>
        <p>{t.footerTwo}</p>
      </footer>
    </main>
  );
}

export default App;