import sharp from "sharp";

await sharp("out/ugc-reel-poster.png")
  .webp({quality: 90, smartSubsample: true})
  .toFile("out/ugc-reel-poster.webp");

console.log("Converted out/ugc-reel-poster.webp");
