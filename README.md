# Image Slider

A simple, responsive image slider with clickable arrows. Displays **one image at a time**, and users can navigate using **left and right arrows**. Maintains **image aspect ratio** to avoid blur and works on all screen sizes.

---

## Features

- Displays **one image at a time**
- **Click left/right arrows** to navigate images
- **Infinite loop**: after last image, goes back to first
- Smooth **transition animation**
- Arrows with **hover effect** (color change + scale)
- Images maintain **original aspect ratio** to avoid blur
- Fully **responsive** (works on desktop & mobile)


---

## Usage

1. Clone the repository or download the project folder.
2. Make sure all images are inside the `img/` folder.
3. Open `index.html` in your browser.
4. Click the **left or right arrows** to navigate through the images.

---

## How It Works

- The `.slide` container is a **flex container**, displaying images side by side.
- JavaScript updates the `transform: translateX()` property on `.slide` to show the next/previous image.
- Only **one image is visible at a time** (width: 100% of the container).
- Arrows are absolutely positioned and vertically centered, with hover effects for interactivity.

---

## Customization

- Add or remove images in the `.slide` container.
- Change slider width in `.main` CSS.
- Adjust transition speed by modifying `transition: transform 0.5s ease-in-out;` in `style.css`.
- Modify arrow size or color in `.ar` CSS.

---

## Dependencies

- [Font Awesome](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css) for arrow icons.

---

## License

This project is open-source and free to use.




