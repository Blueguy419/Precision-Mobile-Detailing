# Precision Mobile Detailing website

Plain HTML, CSS and JavaScript. No build step, accounts or subscriptions.

## Change your details

Open `config.js`. Every setting has a note beside it.

| To change | Edit |
| --- | --- |
| Phone for texts and calls | `phone`, then set `phoneConfirmed: true` |
| Services, what's included, prices | `services`, then set `servicesConfirmed: true` |
| Nearby cities | `nearbyCities` |
| Travel, water, power, time and payment answers | `faq` (blank answers stay hidden) |
| Google review links | `googleReadReviewsUrl`, `googleLeaveReviewUrl` |
| Customer quotes (real ones only) | `reviews` |
| Instagram | `instagram` |

Blank prices show "Request a quote." Blank Google links stay hidden.

## Change photos

Gallery photos are in `assets/`, with three widths each: 480, 800 and 1364 pixels (4:5 shape, WebP).
To replace one, save new files under the same names, then update its `alt` text in `index.html`.
To add one, copy a whole `<button data-shot="2">` block in `index.html` and number it `3`.

Before uploading any photo, crop or cover license plates, house numbers and people.

## Publish

GitHub Pages updates from the `main` branch within a few minutes of a change.

Before launch, confirm your details in `config.js`, then set `preview: false`. That removes the
yellow bar and lets search engines list the site.

After each change, open https://blueguy419.github.io/Precision-Mobile-Detailing/ on your phone
and send yourself a test quote.
