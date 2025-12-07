import { Template } from "../../assets/templates/PageTemplate";
import { useTheme } from "../../colors/schemes";
import { useState } from "react";

interface Email {
  id: number;
  sender: string;
  email: string;
  tag: string;
  subject: string;
  time: string;
}

function EmailAssistantContent() {
  const { cardTheme } = useTheme();

  const [searchQuery, setSearchQuery] = useState("");
  const [emails] = useState<Email[]>([
    {
      id: 1,
      sender: "James Siena",
      email: "jamessiena@gmail.com",
      tag: "For me",
      subject: "Weekly Project Update",
      time: "11:20 am"
    },
    {
      id: 2,
      sender: "Linoa Ryser",
      email: "",
      tag: "",
      subject: "Request for feedback on the kickoff meeting",
      time: "Thu 3:00 pm"
    }
  ]);

  const filteredEmails = emails.filter(email => 
    email.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
    email.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="col-start-2 col-span-3 row-span-5 row-start-2 flex flex-col p-8 gap-6">
      {/* Search Bar */}
      <div className="w-full max-w-md">
        <input
          type="text"
          placeholder="Search emails..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-blue-900/20 border border-blue-300/30 text-blue-200 placeholder-blue-300/50 focus:outline-none focus:border-blue-300/60 transition-colors"
        />
      </div>

      {/* Pending Emails Section */}
      <div>
        <h2 className="text-blue-300/70 text-lg mb-4">Pending emails</h2>
        <div className="flex flex-col gap-4">
          {filteredEmails.map((email) => (
            <div 
              key={email.id}
              className={`${cardTheme} rounded-2xl p-6 hover:scale-[1.01] transition-transform cursor-pointer`}
            >
              {/* Email Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-blue-200 font-bold text-lg">
                    {email.sender}
                  </h3>
                  {email.email && (
                    <p className="text-blue-300/50 text-sm">
                      &lt;{email.email}&gt;
                    </p>
                  )}
                  {email.tag && (
                    <span className="inline-block mt-2 text-blue-300/70 text-sm font-medium">
                      {email.tag}
                    </span>
                  )}
                </div>
              </div>

              {/* Email Subject */}
              <h4 className="text-blue-200 font-semibold text-base mb-4">
                {email.subject}
              </h4>

              {/* Email Time */}
              <p className="text-blue-300/50 text-sm">
                {email.time}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EmailAssistant() {
  return (
    <Template>
      <EmailAssistantContent />
    </Template>
  );
}