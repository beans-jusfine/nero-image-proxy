
const OWNER = "beans-jusfine";
const REPO = "nero-linux";
const TAG = "arch-latest-fcf9e9d8b2f37d1b";
const ASSET = "arch.erofs";

export default {
  async fetch(request) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
      "Access-Control-Allow-Headers": "Range, If-Range, If-None-Match, If-Modified-Since",
      "Access-Control-Expose-Headers": "Accept-Ranges, Content-Length, Content-Range, ETag, Last-Modified"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (!["GET", "HEAD"].includes(request.method) ||
        new URL(request.url).pathname !== "/arch.erofs") {
      return new Response("Not found", { status: 404, headers: cors });
    }

    const upstream = `https://github.com/${OWNER}/${REPO}/releases/download/${TAG}/${ASSET}`;
    const headers = new Headers();

    for (const name of ["Range", "If-Range", "If-None-Match", "If-Modified-Since"]) {
      const value = request.headers.get(name);
      if (value) headers.set(name, value);
    }

    const response = await fetch(upstream, {
      method: request.method,
      headers,
      redirect: "follow"
    });

    const outputHeaders = new Headers(cors);

    for (const name of [
      "Accept-Ranges", "Content-Length", "Content-Range",
      "Content-Type", "ETag", "Last-Modified"
    ]) {
      const value = response.headers.get(name);
      if (value) outputHeaders.set(name, value);
    }

    return new Response(
      request.method === "HEAD" ? null : response.body,
      { status: response.status, headers: outputHeaders }
    );
  }
};
