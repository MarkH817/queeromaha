// Pins the footer to the visual viewport with position: fixed (see the
// `.footer-fixed` rules in theme.css) and reserves matching space at the end
// of the page, so it behaves like the old `position: sticky; bottom: 0`
// footer: always at the bottom of the screen, and at the end of the content on
// a short page.
//
// Why not just keep sticky: on mobile browsers whose toolbar collapses while
// scrolling, a sticky footer is laid out against the toolbar-sized viewport
// and can detach, leaving a strip of page background beneath it (#272).
// Fixed elements follow the visual viewport instead.
//
// Progressive enhancement: without JS (or ResizeObserver) the footer stays
// sticky, exactly as before.

function init() {
    const footer = document.querySelector<HTMLElement>('body > footer')
    if (!footer || typeof ResizeObserver === 'undefined') return

    const root = document.documentElement
    const sync = () => {
        root.style.setProperty('--footer-height', `${footer.offsetHeight}px`)
    }

    // Set the height before switching the footer to fixed, so the page never
    // renders without the space reserved for it.
    sync()
    root.classList.add('footer-fixed')
    new ResizeObserver(sync).observe(footer)
}

if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', init)
else init()

export {}
