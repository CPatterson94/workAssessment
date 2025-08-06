const SectionCard = ({ section, isOpen, onClick, onComplete }) => {
  const getStatusIndicator = () => {
    if (section.content?.isCompleted) {
      return (
        <div className="flex items-center">
          <span className="text-white font-semibold mr-2">COMPLETE!</span>
          <div
            className="bg-green-500 rounded-full p-2 cursor-pointer hover:opacity-80 border-2 border-white"
            onClick={(e) => {
              e.stopPropagation(); // Prevent header click
              onComplete(); // Toggle back to incomplete
            }}
          >
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      );
    }

    // Show "Mark Complete" always, but only make the circle clickable when section is open
    return (
      <div className="flex items-center">
        <span className="text-white font-semibold mr-2">Mark Complete</span>
        <div
          className={`bg-white rounded-full p-1 border-2 border-white ${
            isOpen ? "cursor-pointer hover:opacity-80" : "cursor-not-allowed"
          }`}
          onClick={
            isOpen
              ? (e) => {
                  e.stopPropagation(); // Prevent header click
                  onComplete();
                }
              : undefined
          }
        >
          <div className="w-4 h-4"></div>
        </div>
      </div>
    );
  };

  const getChevronIcon = () => {
    return (
      <svg
        className={`w-8 h-8 text-white transition-transform duration-300 ${
          isOpen ? "rotate-90" : "rotate-0"
        }`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    );
  };

  return (
    <div className="bg-gray-100 overflow-hidden">
      <div
        className="bg-blue-900/90 px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-blue-800/90 transition-colors min-h-[60px]"
        onClick={onClick}
      >
        <div className="flex items-center space-x-4 flex-1">
          <h3 className="text-white text-lg font-semibold leading-tight">
            {section.title}
          </h3>
          {getChevronIcon()}
        </div>
        <div className="flex items-center">{getStatusIndicator()}</div>
      </div>

      {isOpen && section.content && (
        <div className="p-6 bg-gray-100 border-t">
          <h4 className="text-lg font-semibold text-gray-800 mb-3 text-left">
            {section.content.title}
          </h4>
          <p className="text-gray-600 leading-relaxed text-left">
            {section.content.description}
          </p>
        </div>
      )}
    </div>
  );
};

export default SectionCard;
