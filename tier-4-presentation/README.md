
# The AI Timeline Pyramid

An interactive exploration of the history and evolution of Artificial Intelligence, from its philosophical and mathematical foundations to modern generative AI, large language models, and future possibilities.

## Project Overview

The AI Timeline Pyramid presents significant milestones in AI history through five progressive layers. Its pyramid structure represents how early philosophical ideas, computing principles, and research foundations contributed to increasingly specialised and capable AI systems.

Users can select individual milestones to explore what happened, why it matters, the AI subfield involved, and its real-world impact.

## The Five Pyramid Layers

| Layer | Theme | Colour |
|---|---|---|
| 1 | Foundations of Artificial Intelligence | Coral |
| 2 | Symbolic AI and Early AI Systems | Amber |
| 3 | Machine Learning, Deep Learning and Applied AI | Green |
| 4 | Generative AI and Large Language Models | Blue |
| 5 | The Future of Artificial Intelligence | Purple |

The timeline contains 21 milestones, including a historical transition marker for the First AI Winter.

## Interactive Features

- Five colour-coded pyramid layers.
- Clickable milestone cards.
- Detailed explanations for each milestone.
- Historical context and real-world impact.
- Previous and Next navigation.
- Reset control to return to the initial state.
- Responsive layout for different screen sizes.
- A visible legend explaining the layers and their associated AI subfields.

## Technologies Used

- HTML5 — page structure and content.
- CSS3 — layout, visual design and responsive styling.
- JavaScript — milestone rendering, selection, navigation and interactions.
- JSON — structured milestone data.

The project uses plain HTML, CSS and JavaScript without a frontend framework or build dependency.

## Project Structure

```text
tier-4-presentation/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── data/
    └── milestones.json
```

## How to Run Locally

1. Clone or download the project repository.
2. Open a terminal in the `tier-4-presentation` directory.
3. Start a local HTTP server:

```bash
python3 -m http.server 8000
```

4. Open the following address in your browser:

```text
http://127.0.0.1:8000
```

5. Select any milestone to explore its explanation and navigate through the timeline.

The application should be served over HTTP rather than opened directly as a file, because it loads milestone data from a JSON file.

## Design Prototype

The interactive presentation follows the squad's Figma design:

[View the Figma Prototype](https://www.figma.com/proto/J4DcirUg6HXGyHNjlweilP/AI-Timeline-Pyramid?page-id=0%3A1&node-id=6-2&viewport=-808%2C936%2C0.2&t=Ga5KaXahtokqUlwJ-1&scaling=min-zoom&content-scaling=fixed)

## Related Project Deliverables

- Research: `../tier-1-research/research-document.md`
- Design documentation: `../tier-2-design/design-documentation.md`
- Figma prototype documentation: `../tier-2-design/figma-prototype.md`
- Explanatory notes: `../tier-3-content/explanatory-notes.md`
- Historical sources: `../tier-3-content/source-references.md`

## Squad

- Abdulbaaqi Busari
- Joshua Olayiwola
- Abdulqudus Muhammed
- Hammed Shehu
- TAOFEEK OYETUNJI

## Mission

**PY-SECTION 2 MISSION: AI Insights — The Timeline Pyramid**

This project demonstrates the historical development of AI and the progression of its subfields through research, visual design, explanatory content, and an interactive digital presentation.
