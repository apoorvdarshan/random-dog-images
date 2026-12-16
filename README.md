# Random Dog Images 🐾

[Open the live demo](https://random-dog-images.apoorvdarshan.com) and tap **Zoinks! Show Me!** to reveal a random dog photo. Tap again for another mystery pup, or use the download arrow to keep a favorite.

<p align="center">
  <a href="https://random-dog-images.apoorvdarshan.com">
    <img src="https://github.com/user-attachments/assets/29a54faf-1880-4cb3-a4e9-179f1ddd1ace" alt="Preview of the Scooby-Doo-themed random dog photo viewer" height="400" />
  </a>
</p>

**Saving a photo:** Some browsers open the photo directly because it comes from another site. If that happens, right-click or long-press the image and choose the save option.

## Run locally

Clone the [source code](https://github.com/apoorvdarshan/random-dog-images) and serve it with Python 3:

```sh
git clone https://github.com/apoorvdarshan/random-dog-images.git
cd random-dog-images
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000. There's no build step or API key. Stay online for the photos, Axios, fonts, and icons. The footer's visitor counter is disabled on localhost.

## How it works

Each click on **Zoinks! Show Me!** plays a sound and sends one request to the [Dog CEO random image endpoint](https://dog.ceo/api/breeds/image/random) using Axios. The response's `message` field holds the photo URL. [app.js](app.js) uses that same URL for the image and the download link, so saving a photo won't fetch a different dog.

To customize the Scooby-Doo theme, edit the heading and button text in [index.html](index.html) or the colors, bouncing paw, and responsive layout in [style.css](style.css).

Made by [Apoorv Darshan](https://github.com/apoorvdarshan). Feedback is welcome through the social links in the footer. If a mystery pup made you smile, give the repo a star!
