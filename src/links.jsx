// Google Forms with file uploads don't work when embedded in the site,
// so these always open in a new tab.
export const GAME_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdFHzN0fT0ZuBfrrXY_h78xr5Y730bLTwm-WJKhR39RkIUbOg/viewform';
export const PHOTO_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSey8Qo12SB1c4ILGwX00c4K-q7OrzGuDVd65UbCSTO8-CwjqA/viewform';

// The Apps Script web app behind the Submit a Game page (see apps-script/README.md).
// Empty until it is deployed; the page then points players to the Google Form.
export const SCAN_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxUMjU8i0akdHVLvn4Lr6Xu4dh-uh8t7xY6HIKqN6oGIFzqUmbiDlbIT-W49uyGs2pG/exec';

// Chickenfoot Dominoes app. Android is in closed testing: joining the Google Group
// gives testers access on Google Play.
export const APP_STORE_URL = 'https://apps.apple.com/us/app/chickenfoot-dominoes/id6823343401';
export const ANDROID_TESTERS_URL = 'https://groups.google.com/g/chickenfoot-android-testers';

export const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' };

// The arrow shown after links that open a new tab, with the same warning
// spelled out for screen readers.
export function NewTab() {
  return (
    <>
      <span aria-hidden="true">↗</span>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </>
  );
}
