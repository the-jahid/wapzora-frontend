import { Caveat } from "next/font/google";

/** For the pinned notes only, so it doesn't compete with the headline's font. */
export const handwriting = Caveat({ subsets: ["latin"], preload: false });
