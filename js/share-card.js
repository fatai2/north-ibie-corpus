export function buildShareSummary({ village = "North Ibie", sessionClips = 0, verifiedTotal = 0, milestone = 500, url = window.location.href }) {
  return `I just contributed ${sessionClips} North Ibie voice prompts (${village}). Corpus progress: ${verifiedTotal}/${milestone} verified. Join here: ${url}`;
}

export async function shareProgress(summary) {
  if (navigator.share) {
    await navigator.share({ text: summary });
    return "shared";
  }
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(summary);
    return "copied";
  }
  return "unsupported";
}
