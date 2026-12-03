import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageSquare, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { EmptyState } from '../components/common/EmptyState';

export const MessagesPage: React.FC = () => {
  const { chats, sendMessage, markChatAsRead } = useStore();
  const [searchParams] = useSearchParams();
  const initialChatId = searchParams.get('chat') || chats[0]?.id || '';

  const [selectedChatId, setSelectedChatId] = useState(initialChatId);
  const [draft, setDraft] = useState('');

  const activeChat = chats.find((c) => c.id === selectedChatId) || chats[0];

  useEffect(() => {
    if (activeChat && activeChat.unreadCount > 0) {
      markChatAsRead(activeChat.id);
    }
  }, [activeChat?.id]);

  if (chats.length === 0) {
    return (
      <EmptyState
        icon={<MessageSquare size={30} />}
        title="У вас ще немає діалогів"
        description="Відкрийте сторінку будь-якого товару та натисніть «Написати продавцю», щоб поставити запитання."
      />
    );
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !activeChat) return;
    sendMessage(activeChat.id, draft.trim());
    setDraft('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Повідомлення та чати</h1>

      <div
        className="surface-card"
        style={{
          display: 'grid',
          gridTemplateColumns: '300px minmax(0, 1fr)',
          minHeight: 480,
          overflow: 'hidden'
        }}
        className-responsive="chat-grid"
      >
        {/* Список діалогів */}
        <div style={{ borderRight: '1px solid var(--border-color)', background: 'var(--bg-subtle)' }}>
          {chats.map((chat) => {
            const active = chat.id === activeChat?.id;
            const lastMsg = chat.messages[chat.messages.length - 1];
            return (
              <button
                key={chat.id}
                type="button"
                onClick={() => {
                  setSelectedChatId(chat.id);
                  markChatAsRead(chat.id);
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: 14,
                  border: 'none',
                  borderBottom: '1px solid var(--border-color)',
                  background: active ? '#fff' : 'transparent',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center'
                }}
              >
                <img
                  src={chat.productImage}
                  alt=""
                  style={{ width: 44, height: 44, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: 14 }}>{chat.sellerName}</strong>
                    {chat.unreadCount > 0 && <span className="badge badge-new">{chat.unreadCount}</span>}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--accent-brand)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {chat.productTitle}
                  </div>
                  {lastMsg && (
                    <div
                      style={{
                        fontSize: 12.5,
                        color: 'var(--text-secondary)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {lastMsg.text}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Вікно листування */}
        {activeChat && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div
              style={{
                padding: '14px 18px',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                gap: 12
              }}
            >
              <img
                src={activeChat.productImage}
                alt=""
                style={{ width: 40, height: 40, borderRadius: 8, objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{activeChat.sellerName}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  Товар: {activeChat.productTitle}
                </div>
              </div>
            </div>

            <div
              style={{
                flex: 1,
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                overflowY: 'auto',
                maxHeight: 350
              }}
            >
              {activeChat.messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    style={{
                      alignSelf: isUser ? 'flex-end' : 'flex-start',
                      maxWidth: '75%',
                      background: isUser ? 'var(--accent-primary)' : 'var(--bg-sidebar)',
                      color: isUser ? '#fff' : 'var(--text-primary)',
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: 14
                    }}
                  >
                    <div>{msg.text}</div>
                    <div
                      style={{
                        fontSize: 11,
                        opacity: 0.72,
                        textAlign: 'right',
                        marginTop: 4
                      }}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleSend}
              style={{
                padding: 14,
                borderTop: '1px solid var(--border-color)',
                display: 'flex',
                gap: 10
              }}
            >
              <input
                type="text"
                className="form-input"
                placeholder="Напишіть повідомлення продавцю..."
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                <span>Надіслати</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
