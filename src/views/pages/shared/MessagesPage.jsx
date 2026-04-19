import React, { useState } from 'react';
import { Card, Button } from '../../components';
import './MessagesPage.css';

const MessagesPage = () => {
  const [conversations, setConversations] = useState([
    {
      id: 1,
      other: 'صيدلية الشفاء',
      lastMessage: 'نعم، يمكن توصيل الطلب غداً',
      time: 'الآن',
      unread: 2,
    },
    {
      id: 2,
      other: 'مستودع الدواء العام',
      lastMessage: 'شكراً لطلبك، سيتم التجهيز قريباً',
      time: '5 دقائق',
      unread: 0,
    },
    {
      id: 3,
      other: 'صيدلية النور',
      lastMessage: 'هل لديكم منتجات إضافية متاحة؟',
      time: '10 دقائق',
      unread: 1,
    },
  ]);

  const [selectedConversation, setSelectedConversation] = useState(1);
  const [messageInput, setMessageInput] = useState('');

  const [messages, setMessages] = useState({
    1: [
      {
        id: 1,
        sender: 'صيدلية الشفاء',
        message: 'مرحباً، هل يمكن توصيل الطلب اليوم؟',
        time: '09:30',
        isOwn: false,
        date: '2024-04-18',
      },
      {
        id: 2,
        sender: 'أنت',
        message: 'أهلاً، نعم يمكننا التوصيل اليوم',
        time: '09:35',
        isOwn: true,
        date: '2024-04-18',
      },
      {
        id: 3,
        sender: 'صيدلية الشفاء',
        message: 'شكراً، الرجاء التوصيل قبل الساعة 6 مساءً',
        time: '09:40',
        isOwn: false,
        date: '2024-04-18',
      },
      {
        id: 4,
        sender: 'أنت',
        message: 'تمام، سيتم التوصيل حتماً قبل الساعة 6',
        time: '09:42',
        isOwn: true,
        date: '2024-04-18',
      },
      {
        id: 5,
        sender: 'صيدلية الشفاء',
        message: 'نعم، يمكن توصيل الطلب غداً',
        time: '10:15',
        isOwn: false,
        date: '2024-04-18',
      },
    ],
    2: [
      {
        id: 1,
        sender: 'مستودع الدواء العام',
        message: 'استلمنا طلبك بنجاح',
        time: '08:00',
        isOwn: false,
        date: '2024-04-18',
      },
      {
        id: 2,
        sender: 'أنت',
        message: 'شكراً، ما موعد التجهيز؟',
        time: '08:15',
        isOwn: true,
        date: '2024-04-18',
      },
      {
        id: 3,
        sender: 'مستودع الدواء العام',
        message: 'شكراً لطلبك، سيتم التجهيز قريباً',
        time: '08:20',
        isOwn: false,
        date: '2024-04-18',
      },
    ],
    3: [
      {
        id: 1,
        sender: 'صيدلية النور',
        message: 'السلام عليكم، كيف الأحوال؟',
        time: '09:00',
        isOwn: false,
        date: '2024-04-18',
      },
      {
        id: 2,
        sender: 'أنت',
        message: 'وعليكم السلام، الحمد لله بخير',
        time: '09:10',
        isOwn: true,
        date: '2024-04-18',
      },
      {
        id: 3,
        sender: 'صيدلية النور',
        message: 'هل لديكم منتجات إضافية متاحة؟',
        time: '09:20',
        isOwn: false,
        date: '2024-04-18',
      },
    ],
  });

  const currentConversation = conversations.find(
    (c) => c.id === selectedConversation
  );
  const currentMessages = messages[selectedConversation] || [];

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;

    const newMessage = {
      id: currentMessages.length + 1,
      sender: 'أنت',
      message: messageInput,
      time: new Date().toLocaleTimeString('ar-SA', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isOwn: true,
      date: new Date().toLocaleDateString('ar-SA'),
    };

    setMessages((prev) => ({
      ...prev,
      [selectedConversation]: [...(prev[selectedConversation] || []), newMessage],
    }));
    setMessageInput('');
  };

  const handleSelectConversation = (id) => {
    setSelectedConversation(id);
    // Mark as read
    setConversations(
      conversations.map((c) =>
        c.id === id ? { ...c, unread: 0 } : c
      )
    );
  };

  return (
    <div>
      <div className="container">
        <h1 className="pageTitle">الرسائل</h1>

        <div className="messagesLayout">
          {/* Conversations List */}
          <div className="conversationsList">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className={`conversationItem ${
                  selectedConversation === conv.id ? 'active' : ''
                }`}
                onClick={() => handleSelectConversation(conv.id)}
              >
                <div className="convHeader">
                  <div className="convTitle">{conv.other}</div>
                  {conv.unread > 0 && (
                    <span className="unreadBadge">{conv.unread}</span>
                  )}
                </div>
                <div className="convPreview">{conv.lastMessage}</div>
                <div className="convTime">{conv.time}</div>
              </div>
            ))}
          </div>

          {/* Chat Area */}
          <div className="chatArea">
            {currentConversation && (
              <>
                <div className="chatHeader">
                  <h2 className="chatTitle">
                    {currentConversation.other}
                  </h2>
                </div>

                <div className="messagesContainer">
                  {currentMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`messageWrapper ${
                        msg.isOwn ? 'ownMessage' : ''
                      }`}
                    >
                      {msg.date && (
                        <div className="dateSeparator">
                          {msg.date}
                        </div>
                      )}
                      <div
                        className={`messageBubble ${
                          msg.isOwn ? 'own' : 'other'
                        }`}
                      >
                        <p className="messageText">{msg.message}</p>
                        <span className="messageTime">{msg.time}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="messageInput">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSendMessage();
                    }}
                    placeholder="اكتب رسالتك..."
                    className="input"
                  />
                  <Button
                    variant="primary"
                    onClick={handleSendMessage}
                    size="sm"
                  >
                    إرسال
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
