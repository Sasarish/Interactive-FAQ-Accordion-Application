// Import React hook for managing component state
import { useState } from "react";

// Import CSS styles for the application
import "./App.css";

/*
  FAQ Data
  This array contains the list of questions and answers
  that will be displayed in the FAQ accordion.
*/
const data = [
  {
    id: 1,
    question: "How much is PS5 in Sri Lanka?",
    answer:
      "The Sony PlayStation 5 – PS5 Digital in Sri Lanka is available at LKR 159,000.00, updated on 2026-03-01. A next-generation gaming console offering high-performance gaming experiences, stunning graphics, and immersive sound",
  },
  {
    id: 2,
    question: "What is better, PS5 or Xbox?",
    answer:
      "The PS5 offers higher native resolution and more power overall. Games often run smoother and look better on the PS5 thanks to its hardware capabilities. The Xbox Series S still supports 1440p resolution with upscaling to 4K and has solid performance for casual or younger gamers.",
  },
  {
    id: 3,
    question: "Does the PS5 support 4K?",
    answer:
      "The PS5 console supports the HDMI 2.1 specification, and it also supports 4K 120Hz video output.",
  },
  {
    id: 4,
    question: "What is the difference between a PS5 and PS5 Pro?",
    answer:
      "Both consoles support 4K gaming, but the PS5 Pro is built to push graphics further. PS5: 4K gaming with smooth frame rates, ray tracing support, fast load times. PS5 Pro: Upscaled 8K gaming, improved ray tracing, higher frame rates, better performance in graphically demanding games.",
  },
];

/*
  FaqItem Component
  -----------------
  This component represents a single FAQ item.
  It receives 'question' and 'answer' as props.

  When the header is clicked, it toggles the visibility
  of the answer using React state.
*/
const FaqItem = ({ question, answer }) => {
  // State to control whether the answer is visible
  const [show, setShow] = useState(false);

  // Function to toggle the visibility of the answer
  const toggleShow = () => {
    setShow(!show);
  };

  return (
    <div className={`faq_item ${show ? "active" : ""}`}>
      {/* FAQ Question */}
      <div className="faq_item_header" onClick={toggleShow}>
        {question}
      </div>

      {/* FAQ Answer */}
      <div className="faq_item_body">
        <div className="faq_item_body_content">{answer}</div>
      </div>
    </div>
  );
};

/*
  FaqAccordion Component
  ----------------------
  This component receives the FAQ data and
  renders a list of FaqItem components.
*/
const FaqAccordion = ({ data }) => {
  return (
    <div className="faq_accordion">
      <h2>Frequently Asked Questions</h2>

      {/* Loop through the data and render FAQ items */}
      {data.map((item) => (
        <FaqItem
          key={item.id}
          question={item.question}
          answer={item.answer}
        />
      ))}
    </div>
  );
};

/*
  Main App Component
  ------------------
  This is the root component that renders
  the FAQ Accordion and passes the data to it.
*/
function App() {
  return (
    <div className="App">
      <FaqAccordion data={data} />
    </div>
  );
}

// Export the App component so it can be used in index.js
export default App;