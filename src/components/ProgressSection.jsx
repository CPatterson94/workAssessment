import { useState } from "react";
import SectionCard from "./SectionCard";

const ProgressSection = ({ completedSections, onSectionComplete }) => {
  const [openSection, setOpenSection] = useState("start");

  const sections = [
    {
      id: "start",
      title: "Click Here to Start",
      content: {
        title: "January: Who and What Are We?",
        description:
          "Who we are as the body of Christ in 2019 has everything to do with the wisdom and sacrifice of those who came before us. Unfortunately, we often live as if the contemporary church were an island in time, cut off from the influence of the past and without regard for its impact on the future. So, join us this month as we learn the value of church history and explore our personal spiritual roots.",
        isCompleted: completedSections.start,
      },
    },
    {
      id: "download",
      title: "Download",
      content: {
        title: "My Spiritual Family Tree",
        description:
          "Think about the people that shaped your walk with God. In what ways does your faith look like theirs? What beliefs and behaviors did you inherit from them? Download this Spiritual Family Tree to record the names of those who have influenced your walk of faith. When finished, you can save and frame this document to create a special family heirloom.",
        isCompleted: completedSections.download,
      },
    },
    {
      id: "reflect",
      title: "Reflect",
      content: {
        title: "Let’s Pray…",
        description:
          "Help us, Lord, to be humble and curious as we look beyond our personal experience of faith in the here and now. Show us how You’ve been working in ways, places, and people that are foreign to us. Guide us, Holy Spirit, as You open our eyes to the history of the faithful.",
        isCompleted: completedSections.reflect,
      },
    },
    {
      id: "nextSteps",
      title: "Next Steps",
      content: {
        title: "Great Job!",
        description:
          "Now that you've finished this months digital discipleship content, feel free to share it with a friend or someone in your church small group. Commit to applying this lesson to your life throughout the month and be sure to come back in February for next month's emphasis on our part in the body of Christ.",
        isCompleted: completedSections.nextSteps,
      },
    },
  ];

  const handleSectionClick = (sectionId) => {
    // Toggle open/close for any section
    setOpenSection(openSection === sectionId ? null : sectionId);
  };

  const handleSectionComplete = (sectionId) => {
    // Only toggle completion status, don't affect open/close state
    onSectionComplete(sectionId);
  };

  return (
    <div className="space-y-4">
      {sections.map((section, index) => (
        <div key={section.id}>
          <SectionCard
            section={section}
            isOpen={openSection === section.id}
            onClick={() => handleSectionClick(section.id)}
            onComplete={() => handleSectionComplete(section.id)}
          />
          {/* Add blue separator line between sections, except after the last one */}
          {index < sections.length - 1 && (
            <div className="my-4 flex justify-center">
              <div className="w-full max-w-4xl h-0.5 bg-blue-900/90"></div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProgressSection;
