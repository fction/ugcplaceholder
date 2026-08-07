import {loadFont as loadBarlowCondensed} from "@remotion/google-fonts/BarlowCondensed";
import {loadFont as loadInstrumentSerif} from "@remotion/google-fonts/InstrumentSerif";

export const {fontFamily: displayFont} = loadBarlowCondensed("normal", {
  weights: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const {fontFamily: serifFont} = loadInstrumentSerif("normal", {
  weights: ["400"],
  subsets: ["latin"],
});
