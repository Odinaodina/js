const colors = document.querySelectorAll(".color")
const body = document.body

colors.forEach((item) => {
    item.addEventListener('click', () => {
        body.style.background = item.style.background;

    })
})

const shapes = document.querySelectorAll(".shape")
const rectangles = document.querySelectorAll(".rectangle")

shapes.forEach((shape) => {
    shape.addEventListener('click', () => {
        rectangles.forEach((rect) => {
            const color = shape.style.background;
            rect.style.background = color
            if (color === "red") {
        rect.style.clipPath = "polygon(50% 0, 0 100%, 100% 100%)"; // uchburchak
        rect.style.borderRadius = "0";
      } else if (color === "blue") {
        rect.style.borderRadius = "50%"; // doira
        rect.style.clipPath = "none";
      } else if (color === "yellow") {
        rect.style.borderRadius = "0"; // kvadrat
        rect.style.clipPath = "none";
      } else if (color === "purple") {
        rect.style.clipPath = "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"; // yulduz
        rect.style.borderRadius = "0";
      } else if (color === "white") {
        rect.style.clipPath = "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)"; // romb
        rect.style.borderRadius = "0";
      }
        });
    })
})