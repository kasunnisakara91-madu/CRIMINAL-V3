// Safe local replacement for the npm package "google-img-scrap", which was
// delisted from the npm registry for containing malicious code
// (GHSA-mwh7-p59x-2f4g / MAL-2026-15985).
//
// This shim exists only so that packages which statically import named
// exports from "google-img-scrap" (e.g. @myno_21/pinterest-scraper) do not
// crash at load time. It performs no network requests and returns empty
// results instead of the real (now-unsafe) functionality.

export async function GOOGLE_IMG_SCRAP() {
  return { url: '', search: '', result: [] };
}

export async function GOOGLE_IMG_INVERSE_ENGINE_URL() {
  return { result: [] };
}

export async function GOOGLE_IMG_INVERSE_ENGINE_UPLOAD() {
  return { result: [] };
}

export const GOOGLE_QUERY = {
  SIZE: { LARGE: '', MEDIUM: '', ICON: '' },
  COLOR: {},
  TYPE: {},
  EXTENSION: {},
  DATE: {},
  LICENCE: {}
};

export default {
  GOOGLE_IMG_SCRAP,
  GOOGLE_IMG_INVERSE_ENGINE_URL,
  GOOGLE_IMG_INVERSE_ENGINE_UPLOAD,
  GOOGLE_QUERY
};
