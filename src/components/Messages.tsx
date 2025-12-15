import { useState } from 'react';
import { Search, Send, MessageCircle } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

// Dummy data - replace with API calls
const conversations = [
  {
    id: 1,
    user: { name: 'أحمد حسن', initials: 'أﺣ' },
    trip: 'دبي → أبوظبي',
    lastMessage: 'أشوفك بكرة الساعة 8 الصبح!',
    lastMessageTime: 'قبل دقيقتين',
    unread: 1,
    messages: [
      { text: 'أهلاً، حجزت مقعدين لبكرة', sent: false, time: '10:23 ص' },
      { text: 'ممتاز! وين تحب يكون مكان الانطلاق؟', sent: true, time: '10:25 ص' },
      { text: 'عند دبي مول بيكون ممتاز', sent: false, time: '10:26 ص' },
      { text: 'تمام، بكون هناك الساعة 8 بالضبط', sent: true, time: '10:28 ص' },
      { text: 'أشوفك بكرة الساعة 8 الصبح!', sent: false, time: '10:30 ص' },
    ]
  },
  // More conversations...
];

export function Messages() {
  const [selectedChat, setSelectedChat] = useState(conversations[0]);
  const [messageText, setMessageText] = useState('');

  if (!selectedChat) {
      return (
          <div className="flex flex-col items-center justify-center h-full text-center">
              <MessageCircle className="w-16 h-16 text-gray-300 mb-4" />
              <h2 className="text-xl font-bold">الرسائل</h2>
              <p className="text-gray-500">اختر محادثة من القائمة لبدء الدردشة.</p>
          </div>
      )
  }

  return (
    <div className="max-w-7xl mx-auto font-sans">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">الرسائل</h1>
        <p className="text-gray-600">تواصل مع الكباتن والركاب المشاركين معك في الرحلات</p>
      </div>

      <Card className="h-[calc(100vh-16rem)] flex">
        {/* Conversations List */}
        <div className="w-full md:w-96 border-l flex flex-col">
          <div className="p-4 border-b">
            <Input placeholder="ابحث في الرسائل..." />
          </div>

          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedChat(conv)}
                className={`w-full p-4 border-b text-right hover:bg-gray-50 transition-colors ${selectedChat.id === conv.id ? 'bg-primary/5' : ''}`}>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span>{conv.user.initials}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium truncate">{conv.user.name}</p>
                      <span className="text-xs text-gray-500 flex-shrink-0 mr-2">{conv.lastMessageTime}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                    <p className="text-xs text-gray-500 mt-1">رحلة: {conv.trip}</p>
                  </div>
                  {conv.unread > 0 && (
                    <Badge className="bg-primary text-primary-foreground flex-shrink-0">{conv.unread}</Badge>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          <div className="p-4 border-b">
            <p className="font-medium text-center">{selectedChat.user.name}</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {selectedChat.messages.map((message, idx) => (
              <div key={idx} className={`flex ${message.sent ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${message.sent ? 'bg-primary text-primary-foreground' : 'bg-white shadow-sm'}`}>
                  <p>{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sent ? 'text-primary-foreground/70' : 'text-gray-500'}`}>{message.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t bg-white">
            <div className="flex gap-2">
              <Input placeholder="اكتب رسالتك..." value={messageText} onChange={(e) => setMessageText(e.target.value)} />
              <Button><Send className="w-4 h-4" /></Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
