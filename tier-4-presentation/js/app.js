// ==========================================
// AI TIMELINE PYRAMID
// ==========================================

// 1. Get the main elements from the HTML document.

const pyramid = document.getElementById("pyramid");
const detailsPanel = document.getElementById("milestone-details");
const previousButton = document.getElementById("previous-btn");
const nextButton = document.getElementById("next-btn");
const resetButton = document.getElementById("reset-btn");
const legend = document.getElementById("layer-legend");


// 2. Define the five pyramid layers.


const layers = [
    {
        id: 1,
        title: "Foundations of Artificial Intelligence",
        description: "The ideas, theories and mathematical foundations that made AI possible."
    },
    {
        id: 2,
        title: "Symbolic AI and Early AI Systems",
        description: "Early attempts to represent knowledge, solve problems and imitate human conversation."
    },
    {
        id: 3,
        title: "Machine Learning, Deep Learning and Applied AI",
        description: "The development of systems that learn from data and solve practical problems."
    },
    {
        id: 4,
        title: "Generative AI and Large Language Models",
        description: "Systems capable of generating text, images and other forms of content."
    },
    {
        id: 5,
        title: "The Future of Artificial Intelligence",
        description: "The continuing pursuit of artificial general intelligence."
    }
];



const cardTitles = {
    "Artificial Being and Machine Intelligence":
        "Artificial Beings & Machines",

    "McCulloch and Pitts' Artificial Neuron Model":
        "Mathematical Neurons",

    "Alan Turing and Computing Machinery and Intelligence":
        "Turing's Imitation Game",

    "Dartmouth Summer Research Project on Artificial Intelligence":
        "Dartmouth AI Project",

    "The Logic Theorist":
        "Logic Theorist",

    "The Perceptron":
        "The Perceptron",

    "ELIZA":
        "ELIZA",

    "R1/XCON Expert System":
        "R1/XCON Expert System",

    "Backpropagation":
        "Backpropagation",

    "Deep Blue Defeats Garry Kasparov":
        "Deep Blue",

    "DARPA Grand and Urban Challenges":
        "DARPA Vehicle Challenges",

    "Netflix Prize Competition":
        "Netflix Prize",

    "ImageNet Is Introduced":
        "ImageNet Database",

    "AlexNet Wins the ImageNet Challenge":
        "AlexNet",

    "Generative Adversarial Networks":
        "GANs",

    "AlphaGo Defeats Lee Sedol":
        "AlphaGo",

    "Transformer Architecture":
        "Transformer Architecture",

    "GPT-3 Demonstrates Large-Scale Few-Shot Language Learning":
        "GPT-3",

    "ChatGPT Is Publicly Introduced":
        "ChatGPT",

    "Artificial General Intelligence (AGI)":
        "Artificial General Intelligence"
};

// 3. Store the application's current state.

let milestones = [];
let selectedIndex = -1;


// 4. Load the milestone data.

async function loadMilestones() {
    try {
        const response = await fetch("data/milestones.json");

        if (!response.ok) {
            throw new Error("Could not load the milestone data.");
        }

        milestones = await response.json();

        console.log("Milestones loaded:", milestones.length);

        renderPyramid();
        renderLegend();

    } catch (error) {
        console.error("Error loading milestones:", error);

        pyramid.textContent =
            "Unable to load the timeline. Please check the data file and try again.";
    }
}

// ==========================================
// 5. BUILD THE PYRAMID
// ==========================================


function renderPyramid() {

    // Clear the pyramid before rendering it again.
    pyramid.innerHTML = "";

    // Render from the smallest layer at the top to the base.
    const displayOrder = [5, 4, 3, 2, 1];

    displayOrder.forEach(layerNumber => {

        // Get the descriptive information for this layer.
        const layer = layers.find(item => item.id === layerNumber);

        // Create the main layer container.
        const layerContainer = document.createElement("div");

        layerContainer.className = `pyramid-layer layer-${layerNumber}`;
        layerContainer.dataset.layer = layerNumber;


        // ======================================
        // CREATE THE LEFT-HAND LAYER LABEL
        // ======================================

        const layerLabel = document.createElement("div");
        layerLabel.className = "layer-label";

        const layerNumberText = document.createElement("span");
        layerNumberText.className = "layer-number";
        layerNumberText.textContent = String(layerNumber).padStart(2, "0");

        const heading = document.createElement("h3");
        heading.className = "layer-heading";
        heading.textContent = layer.title;

        const description = document.createElement("p");
        description.className = "layer-description";
        description.textContent = layer.description;

        layerLabel.appendChild(layerNumberText);
        layerLabel.appendChild(heading);
        layerLabel.appendChild(description);


        // ======================================
        // CREATE THE MILESTONE CARDS
        // ======================================

        const milestoneList = document.createElement("div");
        milestoneList.className = "milestone-list";

        // Exclude transition markers from ordinary milestone cards.
        const layerMilestones = milestones.filter(
            milestone =>
                milestone.layer === layerNumber &&
                milestone.type !== "transition"
        );

        layerMilestones.forEach(milestone => {

            const card = document.createElement("button");

            card.type = "button";
            card.className = "milestone-card";
            card.dataset.id = milestone.id;

            const year = document.createElement("span");
            year.className = "milestone-year";
            year.textContent = milestone.year;

            const title = document.createElement("span");
            title.className = "milestone-title";
            title.textContent = cardTitles[milestone.title] || milestone.title;

            card.appendChild(year);
            card.appendChild(title);

            // Open the milestone details when clicked.
            card.addEventListener("click", () => {
                selectMilestone(milestone.id);
            });

            milestoneList.appendChild(card);
        });


        // Add the label and milestone cards to the layer.
        layerContainer.appendChild(layerLabel);
        layerContainer.appendChild(milestoneList);

        pyramid.appendChild(layerContainer);


        // ======================================
        // PLACE AI WINTER BETWEEN LAYERS 3 AND 2
        // ======================================

        if (layerNumber === 3) {

            const transitionMilestone = milestones.find(
                milestone => milestone.type === "transition"
            );

            if (transitionMilestone) {

                const transition = document.createElement("button");

                transition.type = "button";
                transition.className = "transition-marker";
                transition.dataset.id = transitionMilestone.id;

                const transitionYear = document.createElement("span");
                transitionYear.className = "transition-year";
                transitionYear.textContent = transitionMilestone.year;

                const transitionTitle = document.createElement("span");
                transitionTitle.className = "transition-title";
                transitionTitle.textContent = transitionMilestone.title;

                const transitionAction = document.createElement("span");
                transitionAction.className = "transition-action";
                transitionAction.textContent = "EXPLORE →";

                transition.appendChild(transitionYear);
                transition.appendChild(transitionTitle);
                transition.appendChild(transitionAction);

                transition.addEventListener("click", () => {
                    selectMilestone(transitionMilestone.id);
                });

                pyramid.appendChild(transition);
            }
        }

    });
}


// ==========================================
// 6. DISPLAY MILESTONE DETAILS
// ==========================================

function selectMilestone(milestoneId) {

    // Find the selected milestone.
    const index = milestones.findIndex(
        milestone => milestone.id === milestoneId
    );

    // Stop if the milestone does not exist.
    if (index === -1) {
        return;
    }

    // Remember the selected milestone's position.
    selectedIndex = index;

    const milestone = milestones[selectedIndex];

    // Clear the previous details.
    detailsPanel.innerHTML = "";

    // Create the year.
    const year = document.createElement("p");
    year.className = "detail-year";
    year.textContent = milestone.year;

    // Create the title.
    const title = document.createElement("h3");
    title.className = "detail-title";
    title.textContent = milestone.title;

    // Create the AI subfield label.
    const subfield = document.createElement("span");
    subfield.className = "subfield-tag";
    subfield.textContent = milestone.subfield;

    // Create the What Happened section.
    const whatSection = createDetailSection(
        "What Happened",
        milestone.what
    );

    // Create the Why It Matters section.
    const whySection = createDetailSection(
        "Why It Matters",
        milestone.why
    );

    // Create the Real-World Impact section.
    const impactSection = createDetailSection(
        "Real-World Impact",
        milestone.impact
    );

    // Add the information to the panel.
    detailsPanel.appendChild(year);
    detailsPanel.appendChild(title);
    detailsPanel.appendChild(subfield);
    detailsPanel.appendChild(whatSection);
    detailsPanel.appendChild(whySection);
    detailsPanel.appendChild(impactSection);

    // Display historical clarification if available.
    if (milestone.historicalClarification) {

        const clarification = createDetailSection(
            "Historical Clarification",
            milestone.historicalClarification
        );

        clarification.classList.add("historical-note");

        detailsPanel.appendChild(clarification);
    }

    // Update the selected card and navigation buttons.
    updateNavigation();
    updateActiveCard();
}


// Helper function for creating detail sections.
function createDetailSection(headingText, paragraphText) {

    const section = document.createElement("section");
    section.className = "detail-section";

    const heading = document.createElement("h4");
    heading.textContent = headingText;

    const paragraph = document.createElement("p");
    paragraph.textContent = paragraphText;

    section.appendChild(heading);
    section.appendChild(paragraph);

    return section;
}

// ==========================================
// 7. NAVIGATION CONTROLS
// ==========================================


// Enable or disable navigation buttons.
function updateNavigation() {

    previousButton.disabled = selectedIndex <= 0;

    nextButton.disabled =
        selectedIndex === -1 ||
        selectedIndex >= milestones.length - 1;
}


// Move to the previous milestone.
function showPrevious() {

    if (selectedIndex > 0) {

        selectMilestone(milestones[selectedIndex - 1].id);
    }
}


// Move to the next milestone.
function showNext() {

    if (selectedIndex < milestones.length - 1) {

        selectMilestone(milestones[selectedIndex + 1].id);
    }
}


// Return the application to its initial state.

function resetTimeline() {

    // Return to the state where no milestone is selected.
    selectedIndex = -1;

    // Restore the original Journey Guide empty state.
    detailsPanel.innerHTML = `
        <div class="empty-state">

            <div class="guide-decoration" aria-hidden="true">
                <span></span>
            </div>

            <p class="guide-eyebrow">START ANYWHERE</p>

            <h2>
                Explore the evolution of
                artificial intelligence.
            </h2>

            <p class="guide-description">
                Select any milestone in the pyramid
                to discover the breakthrough, the
                people behind it and why it matters.
            </p>

            <div class="guide-stat">
                <strong>70+</strong>
                <span>YEARS OF MODERN AI RESEARCH</span>
            </div>

        </div>
    `;

    // Update navigation buttons and remove active highlights.
    updateNavigation();
    updateActiveCard();
}



// Connect the buttons to their functions.
previousButton.addEventListener("click", showPrevious);

nextButton.addEventListener("click", showNext);

resetButton.addEventListener("click", resetTimeline);

// ==========================================
// 8. HIGHLIGHT THE ACTIVE MILESTONE
// ==========================================

function renderLegend() {

    legend.innerHTML = "";

    const layerDetails = {
        1: {
            colour: "#E96F70",
            subfields: "Philosophy, Computing and AI Foundations"
        },
        2: {
            colour: "#E9A332",
            subfields: "Symbolic AI, Expert Systems and NLP"
        },
        3: {
            colour: "#398B61",
            subfields: "Machine Learning, Neural Networks, Deep Learning and Robotics"
        },
        4: {
            colour: "#397FBE",
            subfields: "Generative AI, Transformers and Large Language Models"
        },
        5: {
            colour: "#8261B2",
            subfields: "Artificial General Intelligence and Future AI"
        }
    };

    layers.forEach(layer => {

        const details = layerDetails[layer.id];

        const item = document.createElement("div");
        item.className = "legend-item";

        const swatch = document.createElement("span");
        swatch.className = "legend-swatch";
        swatch.style.backgroundColor = details.colour;

        const content = document.createElement("div");
        content.className = "legend-content";

        const title = document.createElement("strong");
        title.textContent = `Layer ${layer.id}: ${layer.title}`;

        const description = document.createElement("span");
        description.textContent = details.subfields;

        content.appendChild(title);
        content.appendChild(description);

        item.appendChild(swatch);
        item.appendChild(content);

        legend.appendChild(item);
    });
}

// ==========================================
// 10. START THE APPLICATION
// ==========================================

updateNavigation();
loadMilestones();