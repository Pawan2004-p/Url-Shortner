import { generateNanoId } from "../utils/helper.js";
import { saveShortUrl } from "../dao/short_url.dao.js";

export const createShortUrlWithUser = async (url, userId) => {
    const maxRetries = 5;

    for (let i = 0; i < maxRetries; i++) {
        const shortUrl = generateNanoId(7);

        try {
            await saveShortUrl(shortUrl, url, userId);
            return shortUrl;
        } catch (error) {
            if (error.code === "ER_DUP_ENTRY") {
                continue;
            }

            throw error;
        }
    }

    throw new Error("Failed to generate unique short URL");
};