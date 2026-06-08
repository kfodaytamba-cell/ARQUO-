"use client";
import React, { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { MessageSquare, X, Users, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

let socket: Socket | null = null;

export default function LiveSession({ projectId, user }: { projectId: string, user: string }) {
  const [activeUsers, setActiveUsers] = useState<any[]>([]);
  const [cursors, setCursors] = useState<{ [id: string]: { x: number, y: number, name: string } }>({});
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{name: string, text: string, time: Date}[]>([]);
  const [text, setText] = useState('');
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Connect to websocket
    socket = io({ path: '/api/socket' });

    socket.emit('join_project', { projectId, user });

    socket.on('user_joined', ({ activeUsers }) => {
      setActiveUsers(activeUsers);
    });

    socket.on('user_left', ({ activeUsers }) => {
      setActiveUsers(activeUsers);
      setCursors(prev => {
         // simplified: not removing cursors perfectly but good enough for demo
         return prev;
      });
    });

    socket.on('cursor_moved', ({ id, cursor }) => {
      setCursors(prev => ({ ...prev, [id]: cursor }));
    });

    socket.on('chat_message', (msg) => {
      setMessages(prev => [...prev, Object.assign(msg, { time: new Date(msg.time) })]);
    });

    const onMouseMove = (e: MouseEvent) => {
      if (!socket) return;
      socket.emit('cursor_move', {
        projectId,
        cursor: { x: e.clientX, y: e.clientY, name: user }
      });
    };

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (socket) socket.disconnect();
    };
  }, [projectId, user]);

  useEffect(() => {
    if (chatBottomRef.current) {
       chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, chatOpen]);

  const sendMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !socket) return;
    const msg = { name: user, text: text.trim(), time: new Date().toISOString() };
    socket.emit('send_chat', { projectId, message: msg });
    setText('');
  };

  const generateColor = (str: string) => {
     let hash = 0;
     for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
     return `hsl(${hash % 360}, 70%, 60%)`;
  };

  return (
    <>
      {/* Cursors Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {Object.entries(cursors).map(([id, c]) => (
          <motion.div
            key={id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, x: c.x, y: c.y }}
            transition={{ type: 'spring', damping: 40, stiffness: 400, mass: 0.5 }}
            className="absolute top-0 left-0 flex flex-col items-start drop-shadow-md"
            style={{ color: generateColor(c.name) }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform -translate-x-1/2 -translate-y-1/2">
               <path d="M4 4l16 5.333-7.222 2.778L10 19.333z" />
            </svg>
            <div className="bg-current text-white text-xs px-2 py-1 rounded shadow-lg ml-3 mt-1 font-medium bg-opacity-90 tracking-wide">
              {c.name}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Collaboration Status Bar */}
      <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
        <div className="bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-full px-4 py-2 flex items-center gap-3">
          <div className="flex -space-x-2">
            {activeUsers.map((u, i) => (
              <div key={i} className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-zinc-900" style={{ backgroundColor: generateColor(u) }}>
                {u.charAt(0).toUpperCase()}
              </div>
            ))}
          </div>
          <p className="text-xs font-medium text-zinc-400">Team Active</p>
        </div>
        <button 
           onClick={() => setChatOpen(!chatOpen)}
           className={`p-3 rounded-full border shadow-lg transition-colors relative ${chatOpen ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-zinc-900/80 backdrop-blur border-zinc-800 text-zinc-300 hover:bg-zinc-800'}`}
        >
          <MessageSquare className="w-5 h-5" />
          {messages.length > 0 && !chatOpen && (
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-zinc-900"></span>
          )}
        </button>
      </div>

      {/* Chat Windows */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-80 bg-zinc-900/95 backdrop-blur-xl border border-zinc-800 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
            style={{ maxHeight: '60vh' }}
          >
            <div className="flex items-center justify-between p-4 border-b border-zinc-800/50 bg-zinc-950/50">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-indigo-400" />
                <h3 className="font-display font-medium text-sm">Project Chat</h3>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && <p className="text-zinc-500 text-xs text-center">No messages yet. Start the conversation!</p>}
              {messages.map((m, i) => {
                const isMe = m.name === user;
                return (
                  <div key={i} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <span className="text-[10px] text-zinc-500 mb-1 px-1">{m.name} • {m.time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    <div className={`px-3 py-2 rounded-xl text-sm max-w-[85%] ${isMe ? 'bg-indigo-600 text-white rounded-tr-sm' : 'bg-zinc-800 text-zinc-200 rounded-tl-sm'}`}>
                      {m.text}
                    </div>
                  </div>
                );
              })}
              <div ref={chatBottomRef}></div>
            </div>

            <form onSubmit={sendMsg} className="p-3 border-t border-zinc-800/50 bg-zinc-950/50 flex gap-2">
              <input 
                type="text" 
                value={text} 
                onChange={e => setText(e.target.value)} 
                placeholder="Message team..." 
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 text-white"
              />
              <button type="submit" disabled={!text.trim()} className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 text-white p-2 rounded-lg transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
