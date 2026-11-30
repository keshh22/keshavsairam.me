---
title: "Image Steganography"
year: 2024
domain: "web"
order: 10
summary: "Hides messages in the least-significant bits of image pixels, invisible to the eye."
pipeline: ["Message", "LSB encode", "Stego image", "Decode"]
stack: ["LSB encoding", "JavaScript"]
repo: "https://github.com/keshh22/Steganography"
live: "https://imagesteganography.vercel.app"
---
Embeds text in the least-significant bits of an image's pixels. The change is invisible to the eye, but the message can be pulled back out with the right decoder, which makes it a simple way to send private data in plain sight.
