// text with class="reveal" appears word by word when it enters the screen
// add "reveal-lines" too, and it appears line by line instead (for longer texts)

// gives all words on the same line the same number, so they move together
function numberByLine(text) {
  let line = -1;
  let lastTop = null;

  text.querySelectorAll(".word").forEach((word) => {
    if (word.offsetTop !== lastTop) {
      line++;
      lastTop = word.offsetTop;
    }
    word.style.setProperty("--i", line);
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains("reveal-lines")) {
          numberByLine(entry.target);
        }
        entry.target.classList.add("visible"); // the css does the animation
        revealObserver.unobserve(entry.target); // only play it once
      }
    });
  },
  { threshold: 0.5 }, // start when half of the text is on the screen
);

document.querySelectorAll(".reveal").forEach((text) => {
  const nodes = [...text.childNodes]; // the text and tags inside
  let word = null; // the word we are building right now
  let i = 0;

  function addToWord(piece) {
    if (!word) {
      word = document.createElement("span");
      word.className = "word";
      word.style.setProperty("--i", i++); // the word's number, used for the delay
      text.append(word);
    }
    word.append(piece);
  }

  function endWord() {
    if (word) text.append(" ");
    word = null;
  }

  text.replaceChildren(); // empty it, then put everything back word by word

  nodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      // split at the spaces, but keep them so we know where words end
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (part.trim()) addToWord(part);
        else if (part) endWord();
      });
    } else if (node.nodeName === "BR") {
      endWord();
      text.append(node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      addToWord(node); // a tag like <span> stays in one piece
    }
  });

  revealObserver.observe(text);
});
