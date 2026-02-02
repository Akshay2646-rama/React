import {useRef, useEffect } from 'react'
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css'


function useAutoScroll(deps) {
        const ref = useRef(null);

        useEffect(() => {
          if (ref.current) {
            ref.current.scrollTop = ref.current.scrollHeight;
          }
        }, [deps]);

        return ref;
      }

 function ChatMessages({ chatMessages }) {
        const ref = useAutoScroll([chatMessages]);

        return (
          <div className="chat-message-container" ref={ref}>
            {chatMessages.map((msg) => (
              <ChatMessage key={msg.id} {...msg} />
            ))}
          </div>
        );
      }
export default ChatMessages;