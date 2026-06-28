# Vishnu Vardhan Kurmindla - VLSI Physical Design Engineer Portfolio

A professional, technical, CAD/Blueprint style portfolio website tailored for physical design engineers. Built with clean HTML5, Vanilla CSS, and JavaScript.

## 🚀 Live Demo & Preview
To run this portfolio locally, launch a local web server (such as Python's HTTP server or Live Server in VS Code) from this directory:
```bash
python -m http.server 8080
```
Then navigate to `http://localhost:8080` in your web browser.

## 🛠️ Tech Stack & Features
* **Languages**: HTML5, Vanilla CSS, JavaScript.
* **Typography**: Google Fonts (Inter, Share Tech Mono, Fira Code).
* **Silicon Wafer Visualizer**: A custom CSS layout representing an ASIC Core and die boundaries, complete with standard cell rows, logic macro blocks, and CTS trees.
* **Interactive ASIC Pipeline**: Recruiters can step through the RTL-to-GDSII flow stages (Floorplanning, Placement, CTS, Routing, STA, DRC/LVS) to inspect primary EDA tools (ICC2, PrimeTime, StarRC, DC Compiler) and parameters.
* **Case Study Dashboard**: A specification table showing parameters of a 28nm ORCA_TOP Block level tape-out (58.47K instances, 450MHz, 9 routing layers).
* **Layout**: Structural light-mode blueprint grid representing traditional engineering datasheets.

## 📂 Project Structure
* `index.html` - Semantic structure.
* `styles.css` - Blueprint CAD grid backgrounds, design variables, and structural rules.
* `script.js` - ASIC flow stepper switcher data-handling, intersection observer transitions, and scrollspy link highlights.
* `profile.jpg` - Professional portrait.
