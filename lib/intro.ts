/** set NEXT_PUBLIC_ENABLE_INTRO=false (e.g. in .env) to skip the home intro while developing; restart the dev server after changing it */
export const INTRO_ENABLED = process.env.NEXT_PUBLIC_ENABLE_INTRO !== "false";

/**
 * Runs in <head> before first paint, so there is no flash of the page before the intro.
 * Plays on every home page load (not on a #section link), never with reduced motion.
 * It plays from the top: a refresh further down the page would otherwise be restored there and miss the intro,
 * so scroll restoration is held while it plays, and handed back to the browser after it.
 * data-intro on <html>: "play" while it runs, "done" once the last entrance animation ends, "off" when skipped.
 * "done" follows the clock animation ([data-intro-clock] in Intro.tsx) (not a fixed timer), so a slow first load can't cut the intro short;
 * the 10s fallback only covers animations that never run (e.g. a background tab).
 */
export const introScript = `try{var d=document.documentElement,h=history;if(location.pathname!=="/"||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="off"}else{d.dataset.intro="play";h.scrollRestoration="manual";scrollTo(0,0);var t,f=function(){clearTimeout(t);document.removeEventListener("animationend",e);d.dataset.intro="done";h.scrollRestoration="auto"},e=function(v){if(v.target.hasAttribute&&v.target.hasAttribute("data-intro-clock"))f()};document.addEventListener("animationend",e);t=setTimeout(f,10000)}}catch(x){}`;
