// Turns "images/anish.webp" into the right address, wherever the site is hosted
export const asset = path => import.meta.env.BASE_URL + path;