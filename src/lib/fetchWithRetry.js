// The TMDB API intermittently resets connections; retry transient network
// failures with backoff rather than failing the whole build. The reset can
// happen while streaming the response body (not just on connect), so the
// body is drained here too and rebuilt into a fresh Response for the caller.
export async function fetchWithRetry(url, options, retries = 5) {
    for (let attempt = 1; ; attempt++) {
        try {
            const res = await fetch(url, options);
            const buffer = await res.arrayBuffer();
            return new Response(buffer, res);
        } catch (err) {
            if (attempt >= retries) throw err;
            await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
        }
    }
}
