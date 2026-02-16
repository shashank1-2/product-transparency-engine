export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type"); // name | barcode
  const query = searchParams.get("query");

  if (!query) {
    return new Response(JSON.stringify({ error: "No query provided" }), {
      status: 400,
    });
  }

  let url = "";

  if (type === "barcode") {
    url = `https://world.openfoodfacts.org/api/v0/product/${query}.json`;
  } else {
    url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${query}&search_simple=1&action=process&json=1&page_size=5`;
  }

  try {
    const res = await fetch(url);
    const data = await res.json();

    return Response.json(data);
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch data" }), {
      status: 500,
    });
  }
}
