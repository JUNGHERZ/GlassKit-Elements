// What a finger feels (since 1.52.0, #135). Two moments are worth a tick
// under the finger: a long press has taken hold, and letting go of a swipe
// would do something now. The elements say what happened, and the browser's
// navigator.vibrate() answers, on Android alone. A page in a container has
// the phone's own haptics, on an iPhone too, and puts them in here:
//
//   import { setHaptics } from '@jungherz-de/glasskit-elements/haptics.js';
//   import { Haptics, ImpactStyle } from '@capacitor/haptics';
//
//   setHaptics(what => Haptics.impact({ style: what === 'press' ? ImpactStyle.Medium : ImpactStyle.Light }));
//
// what names the occasion and no duration: "press", a long press has opened
// a menu or lifted a row that is sorted; "threshold", a swiped row has come
// to the point from which on letting go counts. null turns it off, for
// people who do not want it, and undefined gives it back to the browser.

const MS = { press: 10, threshold: 8 };

// Shared by every copy of the library on the page, as the words are.
const STORE = '__glkHaptics';
const store = globalThis[STORE] ??= { feel: undefined };

/** Sets what is felt: a function that gets the occasion, null for nothing, undefined for the browser's own. */
function setHaptics(feel) {
  store.feel = feel;
}

/** Called by the elements. A page's function that throws breaks no gesture. */
function tick(what) {
  const { feel } = store;
  if (typeof feel === 'function') queueMicrotask(() => feel(what));
  // Before the first tap on the page a browser refuses, and says so in the console.
  else if (feel !== null && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(MS[what]);
}

export { setHaptics, tick };
