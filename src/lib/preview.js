// Ideas to try before deciding, turned on by ?try= in the address. Remove once decided.
// "light": only the small photo already on screen travels; the large one and the rest
// of the profile arrive after it lands.
export const LIGHT = new URLSearchParams(window.location.search).get('try') === 'light'
if (LIGHT) document.documentElement.dataset.try = 'light'
