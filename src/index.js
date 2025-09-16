import products from "./products.json";

addEventListener("fetch", (event) => event.respondWith(handleRequest(event)));

async function handleRequest(event) {
  const url = new URL(event.request.url);

  if (url.pathname === "/") {
    const productCards = products.map(product => `
      <div class="product">
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <p>Price: $${product.price}</p>
      </div>
    `).join("");

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Business Sales</title>
          <link rel="stylesheet" href="/style.css">
        </head>
        <body>
          <h1>Our Products</h1>
          <div id="products">
            ${productCards}
          </div>
        </body>
      </html>
    `;

    return new Response(html, {
      headers: { "Content-Type": "text/html" },
    });
  }

  // Return a 404 for any other path
  return new Response("Not Found", { status: 404 });
}
