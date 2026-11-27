# Tier 2 — Pyramid Design

## Design concept

We chose a pyramid to connect AI’s long history with its more recent capabilities. The wide base holds the ideas and discoveries that made the field possible. The layers above bring together early AI systems, learning methods, generative models, and open questions about the future.

This is a thematic structure rather than a strict division into time periods. Different approaches developed alongside one another, and earlier methods remain useful.

## Layers and event placement

| Layer | Theme | Events | Colour |
| --- | --- | --- | --- |
| 1 — Base | Foundations of AI | Early artificial beings and automata; mathematical neurons; Turing’s imitation game; Dartmouth | Rose |
| 2 | Symbolic AI and early systems | Logic Theorist; ELIZA; R1/XCON | Amber |
| Context marker | AI’s first winter | Approximate 1974–1980 downturn | Grey |
| 3 | Learning, search, and applied AI | Perceptron; backpropagation; Deep Blue; DARPA vehicle challenges; Netflix Prize; ImageNet; AlexNet; AlphaGo | Green |
| 4 | Generative AI and LLMs | GANs; Transformers; GPT-3; ChatGPT | Blue |
| 5 — Apex | Future questions | AGI outlook | Violet |

The AI winter appears as a separate context marker because it describes a period in the field’s history rather than a technical approach. The third layer explicitly includes search, allowing Deep Blue to sit alongside other applied systems without suggesting that it used deep learning. AlphaGo belongs in this layer because it combines learning and search.

## Visual narrative

Visitors can read upward from the foundation or select any event that interests them. The shape communicates accumulated groundwork and growing capabilities. The apex opens a question about general intelligence rather than presenting a guaranteed destination.

Colour separates the themes, while written layer names and subfield labels make their meaning clear. Colour is therefore a guide rather than the only way to understand the structure.

## Layout grid

The [wireframe](wireframe.svg) shows the main arrangement:

- A title and short introduction across the top.
- The pyramid in the larger left column.
- A milestone detail panel in the right column.
- Previous, Reset, and Next controls beneath the details.
- A chronological event selector below the pyramid.
- A legend and project credits at the bottom.

On a narrow screen, the detail panel moves below the pyramid. Selecting an event brings its explanation into view. The layers become less sharply tapered so that the event labels remain readable.

## Typography and colour

The presentation uses a light background, dark navy text, and teal accents. Soft layer colours keep the pyramid readable without competing with the content. Event cards use light surfaces; the selected card changes to a darker theme colour with white text.

Body text is 16px and event labels are 14px. Short dates and secondary labels are smaller. System fonts keep the presentation consistent without requiring external font downloads.

## Interaction

Each event opens a detail panel containing:

1. Year and milestone title.
2. AI subfield.
3. What happened.
4. Why it matters.
5. Industry and everyday-life impacts.
6. Supporting sources.

Previous and Next follow the research sequence, ending with the future outlook. Reset returns to the introduction. The event selector offers another route to each milestone.

Native buttons support keyboard use, selected events have a visible state, and the page announces changes to the detail panel. The same content is available in the written explanatory notes.

## Tools

Figma was used for the pyramid prototype and interaction concept. HTML, CSS, and JavaScript provide the final interactive presentation. The research register, notes, and presentation draw from the same milestone dataset, keeping titles, dates, and explanations consistent.

## Design reflection

The main challenge was balancing the pyramid shape with readable content. A narrow apex works well for the future outlook, but busy layers need more space for event cards. Separating the detailed explanations from the pyramid keeps the overall story visible while allowing each milestone enough room.
