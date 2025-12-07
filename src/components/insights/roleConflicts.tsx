import { Template } from "../../assets/templates/PageTemplate";
import { useTheme } from "../../colors/schemes";

function RoleConflictsContent() {
  const { cardTheme } = useTheme();

  return (
    <div className="col-start-2 col-span-3 row-span-5 row-start-2 flex flex-col p-8 gap-8">
      {/* Subtitle (kein H1) */}
      <div className="text-center">
        <p className="text-blue-300/70 text-lg">
          Select the correct information
        </p>
      </div>

      {/* Content Cards */}
      <div className="grid grid-cols-2 gap-6 flex-1">
        {/* Current State Card */}
        <div className={`${cardTheme} rounded-2xl p-8 flex flex-col`}>
          <h2 className="text-blue-200 text-2xl font-bold mb-6">
            Current State<br/>of Role
          </h2>
          <div className="flex-1 flex items-center justify-center">
            <p className="text-blue-300/70 text-lg">
              Content Manager (CM)
            </p>
          </div>
        </div>

        {/* Changes Suggested Card */}
        <div className={`${cardTheme} rounded-2xl p-8 flex flex-col relative`}>
          {/* Decorative arrows */}
          <div className="absolute top-4 right-4 text-blue-400/30 text-2xl">▼</div>
          <div className="absolute bottom-4 left-4 text-blue-400/30 text-2xl">◄</div>
          
          <h2 className="text-blue-200 text-2xl font-bold mb-6">
            Changes<br/>Suggested
          </h2>
          <div className="flex-1 flex items-center justify-center">
            <p className="text-blue-300/70 text-lg">
              Clarity thinks that your role is<br/>Community Manager (CM).
            </p>
          </div>
          <div className="absolute top-4 left-1/3 text-blue-400/30 text-2xl">►</div>
        </div>
      </div>

      {/* Bottom Option */}
      <div className="text-center">
        <button className="text-blue-300/50 hover:text-blue-300 transition-colors">
          Neither of the two
        </button>
      </div>
    </div>
  );
}

export function RoleConflicts() {
  return (
    <Template>
      <RoleConflictsContent />
    </Template>
  );
}