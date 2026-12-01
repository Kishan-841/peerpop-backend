import "server-only";
import { after } from "next/server";
import { sendFirstJodiList } from "./auto";

/**
 * Call after any save that can complete a profile (niche, followers, YouTube, Instagram).
 * Once the page is on its way, a member who now has a niche and followers and never had
 * a Jodi list gets one straight away. Does nothing for everyone else.
 */
export function firstJodisSoon(userId: string) {
  after(() => sendFirstJodiList(userId, Date.now()).catch((err) => console.error("first jodi list", err)));
}
