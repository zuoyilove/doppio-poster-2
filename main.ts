// Entry hand-in program for the make.fun bounty "Make a Doppio poster, post it on X, win $2"
// (slug u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401), Node 22, standard library only.
//
// The entry itself is a public post on X: an original Doppio poster carrying the caption the
// bounty's rules require and this account's make.fun play code. This program only hands in the
// post's address: it reads POST.json at the repository root, checks that the address is shaped
// like an X post URL (https://x.com/<handle>/status/<numeric id>), and copies the file byte for
// byte to /output/POST.json, where the gate reads it. Nothing the program writes about the post
// is scored; the house reads the post's counts from X itself.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and
// /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X post address, in every shape the bounty's rules accept: x.com or twitter.com (with an
// optional www. or mobile. in front), then either a handle and /status/, or /i/web/status/,
// then the id digits only; a query or fragment after the id is read past, so it is allowed here.
const POST_URL_SHAPE =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]+\/status\/|i\/web\/status\/)\d+([?#].*)?$/;

const sourcePath = join(BOT_DIR, 'POST.json');

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(sourcePath, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

const url = (parsed as { url?: unknown })?.url;
if (typeof url !== 'string' || !POST_URL_SHAPE.test(url)) {
  console.error(`POST.json does not name a well-formed X post address: ${JSON.stringify(url)}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(sourcePath, join(OUTPUT_DIR, 'POST.json'));
