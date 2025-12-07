import { Template } from "../../assets/templates/PageTemplate";
import { useTheme } from "../../colors/schemes";

function KnowledgeNuggetsContent() {
  const { cardTheme } = useTheme();

  const nuggets = [
    {
      id: 1,
      title: "Finish The Application",
      description: "Someone on your team suggests that the next step is to finish the application and call it finished."
    },
    {
      id: 2,
      title: "Polish Details In The Application",
      description: "Someone on your team suggests that the next step is to refine the details of the app before finalizing it."
    }
  ];

  return (
    <div className="col-start-2 col-span-3 row-span-5 row-start-2 flex flex-col p-8 gap-8">
      {/* Subtitle (kein H1) */}
      <div className="text-center">
        <p className="text-blue-300/70 text-lg max-w-3xl mx-auto">
          These are some of the things I've learned from working together. 
          Help me determine if the information is accurate.
        </p>
      </div>

      {/* Nugget Cards */}
      <div className="grid grid-cols-2 gap-6 flex-1">
        {nuggets.map((nugget) => (
          <div 
            key={nugget.id}
            className={`${cardTheme} rounded-2xl p-8 flex flex-col hover:scale-[1.02] transition-transform cursor-pointer`}
          >
            <h2 className="text-blue-200 text-2xl font-bold mb-6 leading-tight">
              {nugget.title}
            </h2>
            <p className="text-blue-300/70 text-base leading-relaxed">
              {nugget.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function KnowledgeNuggets() {
  return (
    <Template>
      <KnowledgeNuggetsContent />
    </Template>
  );
}