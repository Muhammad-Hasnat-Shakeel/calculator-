# MHS Calculator

A clean, modern, and fully functional calculator built with pure HTML, CSS, and JavaScript.
No frameworks. No libraries. Just well-crafted front-end fundamentals.

Live Demo → https://muhammad-hasnat-shakeel.github.io/calculator-/
GitHub Repo → https://github.com/Muhammad-Hasnat-Shakeel/calculator- 
---

## About The Project

MHS Calculator is a lightweight web-based calculator designed with a glassmorphism UI and
a custom-built math engine. Unlike most beginner calculators, this project avoids the
insecure eval() function entirely — instead using a hand-written expression parser that
correctly handles operator precedence (BODMAS/PEMDAS).

The goal was simple: build something that looks polished, works reliably, and reflects
real front-end engineering thinking.

---

## Features

- Addition, subtraction, multiplication, and division
- Expression preview line — shows your full input above the result
- Smart post-evaluation reset — type a new number instantly after hitting equals
- Floating point precision fix — 0.1 + 0.2 returns 0.3, not 0.30000000004
- Full keyboard support — numbers, operators, Enter, Backspace, Escape all work
- Button press pop animation on result
- Glassmorphism card UI with soft blur and gradient background
- Fully responsive — works on all screen sizes including small mobile (360px)
- Accessible — focus-visible keyboard styles included
- Respects prefers-reduced-motion for users who prefer no animations
- Zero dependencies — no npm, no build step, no frameworks

---

## Tech Stack

- HTML5
- CSS3 — Custom Properties, CSS Grid, Glassmorphism, Keyframe Animations
- JavaScript — Vanilla ES6+, Custom Expression Parser

---

## Project Structure

calculator/
├── index.html       →  App structure and button layout
├── style.css        →  All styling, animations, and responsive rules
└── script.js        →  Calculator logic, expression parser, keyboard support

---

## Getting Started

No installation needed. Just clone and open.

  git clone https://github.com/your-username/calculator.git
  cd calculator

Then open index.html in any browser. Done.

---

## How It Works — The Expression Parser

Most beginner calculators use eval() to process math. This is a security risk.

This project uses a custom two-pass parser:

  Pass 1 — Scans for * and / and resolves them first (operator precedence)
  Pass 2 — Resolves remaining + and - left to right

This correctly handles expressions like 2 + 3 * 4 = 14, not 20.

---

## Live Demo

Try it here → https://muhammad-hasnat-shakeel.github.io/calculator-/

---

## Preview

<img width="1911" height="876" alt="image" src="https://github.com/user-attachments/assets/f1c1f96a-68d2-4407-89a5-1577d4fe3f18" />



---

## What I Learned

- Writing a custom math expression parser without eval()
- Implementing correct operator precedence (BODMAS) manually
- CSS glassmorphism — backdrop-filter, blur, transparency layering
- CSS custom properties for clean, themeable styling
- Keyboard event handling with edge case coverage
- Accessibility — focus-visible, prefers-reduced-motion
- Building a complete project with clean, separated concerns

---

## Future Improvements

- Dark / light mode toggle
- Scientific calculator mode (square root, percentage, power)
- Calculation history panel
- Smooth slide-in animation for expression line
- PWA support — installable on mobile

---

## Author

Muhammad Hasnat Shakeel
Frontend Developer

GitHub   → https://github.com/Muhammad-Hasnat-Shakeel
<br/>
LinkedIn → www.linkedin.com/in/muhammad-hasnat-shakeel

---

## License

Open source under the MIT License.
Feel free to fork, use, and build on this project.

---

If this project was helpful or you liked the work, drop a star on GitHub.
It genuinely encourages me to keep building and sharing.
