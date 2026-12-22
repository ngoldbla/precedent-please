/** Reopens the consent banner (public/consent.js) and links the privacy page. */
export function PrivacyLinks() {
  return (
    <p className="privacy-links">
      <a href="/privacy" data-consent-open="">
        Privacy choices
      </a>
      {" · "}
      <a href="/privacy">Privacy</a>
    </p>
  );
}
