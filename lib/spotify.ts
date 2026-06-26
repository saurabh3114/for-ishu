/**
 * Converts a Spotify share link to an embed player URL.
 * Supports track, playlist, album, episode.
 *
 * Example share links:
 * - https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO
 * - https://open.spotify.com/track/3n3Ppam7vgaVa1iaRUc9Lp
 */
export function toSpotifyEmbedUrl(shareUrl: string): string {
    try {
        const url = new URL(shareUrl.trim());
        const parts = url.pathname.split("/").filter(Boolean);

        if (parts.length < 2) return shareUrl;

        const [type, id] = parts;
        const valid = ["track", "playlist", "album", "episode", "show", "artist"];

        if (!valid.includes(type)) return shareUrl;

        return `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`;
    } catch {
        return shareUrl;
    }
}
