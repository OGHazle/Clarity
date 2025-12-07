import type {Message} from '../../types/interfaces'



export const ChatMessage: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.sender === 'user';
  
  // Logik für die semantisch korrekte Anzeige
  const alignmentClass = isUser ? 'justify-end' : 'justify-start';
  const bubbleColor = isUser ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-800 border border-gray-300';
  const icon = isUser ? '👤' : '🤖';
 

  return (
    <div className={`flex w-full ${alignmentClass} my-2`}>
      <div className={`flex items-start max-w-xs md:max-w-md ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Icon */}
        <div className={`text-xl mx-2 mt-1 ${isUser ? 'order-1' : 'order-2'}`}>{icon}</div>
        
        {/* Sprechblase */}
        <div 
          className={`px-4 py-2 rounded-xl shadow-md ${bubbleColor} ${isUser ? 'rounded-br-none order-2' : 'rounded-bl-none order-1'}`}
          style={{ wordBreak: 'break-word' }}
        >
          {message.text}
        </div>
      </div>
    </div>
  );
};