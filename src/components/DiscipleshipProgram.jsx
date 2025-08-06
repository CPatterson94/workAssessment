import { useState } from "react";
import Header from "./Header";
import ProgressSection from "./ProgressSection";

const DiscipleshipProgram = () => {
  const [completedSections, setCompletedSections] = useState({
    start: false,
    download: false,
    reflect: false,
    nextSteps: false,
  });

  const handleSectionComplete = (section) => {
    setCompletedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Welcome Message */}
        <div className="p-6 mb-8">
          <p className="text-gray-600 leading-relaxed mb-6 md:text-xl lg:text-2xl">
            <strong className="text-gray-800">
              We're so glad you're here!
            </strong>{" "}
            We hope you'll join us for this special discipleship program
            focusing on what it means to be a part of God's church. With
            exclusive resources designed to equip both new and seasoned
            believers alike, you'll have the opportunity to examine your unique
            place in the story of God's people throughout the year. To get
            started, sign up for the guide and then click below to take
            advantage of our exclusive online resources.
          </p>
        </div>

        <ProgressSection
          completedSections={completedSections}
          onSectionComplete={handleSectionComplete}
        />
      </div>
    </div>
  );
};

export default DiscipleshipProgram;
