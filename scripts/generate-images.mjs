// scripts/generate-images.mjs
// Nykia B Luxury Hair — AI Image Generation Script
// Run with: npm run generate:images

import Replicate from "replicate";
import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

const BRAND_STYLE = `
warm cream and caramel studio background, 
soft diffused ambient lighting with subtle warm golden accent from the left, 
luxury premium hair brand editorial photography, 
warm skin tones, 
photorealistic, ultra sharp focus on hair texture, 
no watermark, no text overlay, 8k
`;

const NEGATIVE = `
cartoon, anime, illustration, painting, blurry, low quality,
watermark, text, logo, harsh shadows, cold blue lighting,
white background, dark background, factory, industrial,
synthetic looking hair, visible wig cap, visible glue,
multiple people, extra limbs, deformed, busy background,
fashion editorial with clothing focus, accessories heavy
`;

const images = [
  {
    output: "public/images/hero/hero-desktop.jpg",
    width: 1248,
    height: 702,
    prompt: `
      Striking beautiful woman with warm brown skin wearing a luxurious long natural black 
      HD lace front wig, ultra-smooth silky waves cascading past her shoulders, 
      invisible undetectable hairline melting into her skin, 
      confident elegant expression, slight three-quarter face angle, 
      gold silk blouse, soft warm cream and caramel background, 
      cinematic beauty editorial lighting, luxury hair brand campaign hero image,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/hero/hero-mobile.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Close portrait of a beautiful woman with warm brown skin wearing a long natural black 
      HD lace front wig, silky smooth waves, flawless undetectable lace hairline, 
      serene confident expression, face and upper body visible, 
      caramel silk top, warm beige cream background,
      soft dramatic side lighting, luxury hair brand campaign,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/products/amina-unit-main.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Elegant woman with warm deep brown skin wearing a 22-inch natural black lace front wig, 
      bone straight silky hair with a subtle natural movement, 
      perfectly melted undetectable HD lace hairline, sharp hairline detail visible, 
      three-quarter portrait, confident sophisticated expression, 
      cream silk blouse, warm ivory and beige background, 
      soft cinematic side lighting, luxury wig brand product hero,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/products/amina-unit-hairline.jpg",
    width: 832,
    height: 832,
    prompt: `
      Extreme close-up detail shot of a perfect undetectable HD lace hairline on a natural black wig, 
      individual baby hairs visible, lace completely invisible against warm brown skin tone, 
      ultra sharp macro photography, warm caramel background, 
      luxury wig quality detail shot, product photography,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/products/amina-unit-texture.jpg",
    width: 832,
    height: 832,
    prompt: `
      Close-up detail of ultra-silky straight natural black human hair wig strands, 
      mirror-like shine and gloss visible on each strand, 
      sharp focus on hair texture and quality, soft warm light catching the hair sheen, 
      luxury premium hair product detail photography,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/products/amina-unit-side.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Side profile portrait of elegant woman wearing a 22-inch natural black straight lace wig, 
      silhouette showing full length of hair, lace front invisible, 
      warm caramel background with soft directional light from behind creating a subtle hair glow,
      luxury hair brand editorial, profile beauty shot,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/products/chloe-bob-main.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Stylish confident woman with warm medium brown skin wearing a sleek short honey blonde bob wig, 
      12 inches, jaw-length precision cut, smooth polished finish, 
      warm golden blonde tones catching the light, pre-plucked natural hairline, 
      bold elegant expression, gold turtleneck, champagne beige background, 
      golden hour warm directional lighting, luxury hair brand editorial,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/products/chloe-bob-side.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Side view of a woman wearing a honey blonde short bob wig, 12 inches, 
      sleek straight strands, sharp blunt cut ends, 
      natural scalp parting visible, flawless hairline,  warm golden background with soft ambient light, luxury wig product shot,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/products/sienna-wave-main.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Beautiful woman with warm brown skin wearing a voluminous 26-inch chocolate brown 
      deep body wave wig, rich warm brown tones, luscious bouncy waves with natural movement, 
      glossy healthy hair texture, undetectable lace front hairline, 
      romantic yet sophisticated expression, warm caramel background,
      soft warm diffused lighting showing hair movement and volume, 
      luxury hair brand editorial photography,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/products/sienna-wave-texture.jpg",
    width: 832,
    height: 832,
    prompt: `
      Close-up of rich chocolate brown deep body wave human hair wig texture, 
      individual waves defined and glossy, warm brown tones with subtle caramel highlights, 
      luxury hair quality detail shot, warm amber light catching the wave pattern,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/products/luxe-straight-main.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Powerful elegant woman with warm brown skin wearing an ultra-long 30-inch jet black 
      bone straight wig, mirror-like silky shine on every strand, 
      hair falls perfectly straight to the waist, razor sharp blunt ends, 
      strong sophisticated expression, deep v-neck gold blouse, 
      warm cream background with subtle warm amber side light, 
      dramatic luxury beauty editorial, premium hair brand campaign,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/collections/raw-collection.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Premium raw virgin human hair bundles displayed elegantly on a warm cream surface, 
      rich dark brown and natural black hair, silky smooth texture visible, 
      bundled with a gold ribbon, minimal elegant flat lay composition, 
      soft overhead warm light, luxury hair brand product photography,
      warm cream beige background, no people,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/collections/hd-lace-frontals.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Extreme close-up of ultra-thin HD lace frontal wig laid on a warm cream surface, 
      individual hand-tied hair strands visible through the transparent lace, 
      natural black hair, undetectable lace texture detail, 
      soft warm overhead lighting highlighting the lace quality, 
      luxury wig brand product detail photography, no people,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/collections/bespoke-wigs.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Beautiful woman with deep warm brown skin wearing a custom handcrafted lace front wig, 
      natural black hair styled in loose elegant waves, 
      bespoke fitted cap construction visible at the hairline, 
      confident regal expression, cream background, 
      luxury custom wig brand editorial photography,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/collections/care-essentials.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Elegant luxury wig care product collection flat lay, 
      premium matte bottles with gold accents, a fine-tooth wig comb, 
      silk preservation bag, arranged on warm cream surface with soft linen fabric, 
      minimal editorial product photography, warm soft overhead lighting, 
      luxury hair care brand aesthetic, no people,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/collections/medical-collection.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Gentle compassionate portrait of a woman with warm brown skin wearing a soft 
      natural-looking lace front wig, natural black hair, gentle serene expression, 
      soft warm cream background, delicate warm diffused lighting, 
      dignified elegant atmosphere, premium medical wig brand editorial,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/brand/artisan-hands.jpg",
    width: 1040,
    height: 832,
    prompt: `
      Close-up of skilled West African artisan hands meticulously hand-tying individual 
      hair strands onto an HD lace wig cap stretched on a professional wig stand, 
      extreme detail on fingers and lace texture, 
      warm brown skin tones, soft golden workshop lighting, 
      thread and needle visible, no face visible — only hands and craftsmanship, 
      authentic documentary premium craftsmanship photography,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/brand/quality-inspection.jpg",
    width: 1040,
    height: 832,
    prompt: `
      Careful hands of a West African craftsperson gently inspecting a finished 
      natural black lace front wig laid flat on a clean cream surface, 
      checking hairline and lace quality up close, 
      warm soft studio lighting, luxury quality control photography, 
      no face — hands and wig only, trust and precision atmosphere,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/brand/artisan-portrait.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Portrait of a proud skilled West African woman artisan in a warm bright workshop, 
      holding a completed handcrafted natural black lace front wig with confidence and pride, 
      soft warm natural light from a nearby window, 
      authentic dignified expression, professional yet warm atmosphere, 
      luxury artisan brand documentary photography, empowering and trustworthy,
      ${BRAND_STYLE}
    `,
  },
  {
    output: "public/images/consultation/consultation-hero.jpg",
    width: 832,
    height: 1040,
    prompt: `
      Warm and approachable portrait of a beautiful woman with warm brown skin 
      wearing a natural black lace front wig, long and silky, 
      soft welcoming smile, direct eye contact with camera, 
      cream and warm beige background, soft diffused lighting, 
      the feeling of trust, confidence, and personal service, 
      luxury hair brand consultation campaign photography,
      ${BRAND_STYLE}
    `,
  },
];

async function downloadImage(url, outputPath) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const file = fs.createWriteStream(outputPath);
    https
      .get(url, (response) => {
        if (response.statusCode && response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
          https.get(response.headers.location, (redirect) => {
            redirect.pipe(file);
            file.on("finish", () => {
              file.close();
              resolve();
            });
          }).on("error", reject);
          return;
        }
        response.pipe(file);
        file.on("finish", () => {
          file.close();
          resolve();
        });
      })
      .on("error", (err) => {
        fs.unlink(outputPath, () => {});
        reject(err);
      });
  });
}

async function generateImage(imageConfig, index, total, skipExisting) {
  const { output, width, height, prompt } = imageConfig;
  const outputPath = path.join(ROOT, output);

  if (skipExisting && fs.existsSync(outputPath)) {
    console.log(`\n[${index + 1}/${total}] Skipping (exists): ${output}`);
    return { success: true, output, skipped: true };
  }

  console.log(`\n[${index + 1}/${total}] Generating: ${output}`);
  console.log(`  Size: ${width}×${height}`);

  try {
    const result = await replicate.run("black-forest-labs/flux-schnell", {
      input: {
        prompt: prompt.trim().replace(/\s+/g, " "),
        width,
        height,
        num_outputs: 1,
        num_inference_steps: 4,
        output_format: "jpg",
        output_quality: 95,
        // flux-schnell ignores negative_prompt on some versions; kept for future models
        negative_prompt: NEGATIVE.trim().replace(/\s+/g, " "),
      },
    });

    const imageUrl = Array.isArray(result) ? result[0] : result;
    if (typeof imageUrl !== "string" || !imageUrl.startsWith("http")) {
      throw new Error(`Unexpected API response: ${JSON.stringify(result)}`);
    }

    await downloadImage(imageUrl, outputPath);
    console.log(`  ✓ Saved to ${output}`);
    return { success: true, output };
  } catch (error) {
    console.error(`  ✗ Failed: ${error.message}`);
    return { success: false, output, error: error.message };
  }
}

async function main() {
  const skipExisting = process.argv.includes("--skip-existing");
  const onlyArg = process.argv.find((arg) => arg.startsWith("--only="));
  const onlyPattern = onlyArg ? onlyArg.replace("--only=", "") : null;

  let toGenerate = images;
  if (onlyPattern) {
    toGenerate = images.filter((img) => img.output.includes(onlyPattern));
    if (toGenerate.length === 0) {
      console.error(`No images match pattern: ${onlyPattern}`);
      process.exit(1);
    }
  }

  console.log("═══════════════════════════════════════════");
  console.log("  Nykia B Luxury Hair — Image Generator");
  console.log(`  ${toGenerate.length} images to generate`);
  if (skipExisting) console.log("  (--skip-existing: keeping existing files)");
  console.log("═══════════════════════════════════════════");

  if (!process.env.REPLICATE_API_TOKEN) {
    console.error("ERROR: REPLICATE_API_TOKEN not found in environment variables.");
    console.error("Add it to .env.local and run: npm run generate:images");
    console.error("Get a token at https://replicate.com/account/api-tokens");
    process.exit(1);
  }

  const results = [];
  for (let i = 0; i < toGenerate.length; i++) {
    const result = await generateImage(toGenerate[i], i, toGenerate.length, skipExisting);
    results.push(result);
    if (i < toGenerate.length - 1 && !result.skipped) {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }

  const succeeded = results.filter((r) => r.success).length;
  const skipped = results.filter((r) => r.skipped).length;
  const failed = results.filter((r) => !r.success);

  console.log("\n═══════════════════════════════════════════");
  console.log(`  Done! ${succeeded}/${toGenerate.length} images ready.`);
  if (skipped > 0) console.log(`  Skipped ${skipped} existing file(s).`);
  if (failed.length > 0) {
    console.log(`  Failed (${failed.length}):`);
    failed.forEach((f) => console.log(`    - ${f.output}: ${f.error}`));
    console.log("  Re-run the script to retry failed images.");
  }
  console.log("═══════════════════════════════════════════");
}

main();
