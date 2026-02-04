// @ts-ignore;
import React, { useState, useRef, useEffect } from 'react';
// @ts-ignore;
import { ArrowLeft, Send, Image, Gift, Heart, Camera } from 'lucide-react';
// @ts-ignore;
import { useToast, Button, Input, Avatar, AvatarFallback, AvatarImage, Card, CardContent } from '@/components/ui';

import { TabBar } from '@/components/TabBar';
export default function Chat(props) {
  const {
    toast
  } = useToast();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);
  const connectionId = props.$w.page.dataset.params.connectionId;
  const [currentConnection, setCurrentConnection] = useState(null);
  useEffect(() => {
    // 模拟连接数据
    const connections = {
      '1': {
        id: 1,
        name: '家人群',
        avatar: 'https://images.unsplash.com/photo-1579546929662-711aa81148cf?w=150&h=150&fit=crop',
        type: 'group'
      },
      '2': {
        id: 2,
        name: '大学好友',
        avatar: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=150&h=150&fit=crop',
        type: 'group'
      }
    };
    setCurrentConnection(connections[connectionId]);

    // 模拟消息数据
    setMessages([{
      id: 1,
      text: '今天天气真好，想你们了',
      sender: 'other',
      time: '10:30',
      type: 'text'
    }, {
      id: 2,
      text: '我也很想念大家，最近怎么样？',
      sender: 'me',
      time: '10:32',
      type: 'text'
    }, {
      id: 3,
      text: '还记得我们上次一起去海边吗？',
      sender: 'other',
      time: '10:35',
      type: 'text',
      burnAfterRead: true
    }]);
  }, [connectionId]);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages]);
  const sendMessage = () => {
    if (!message.trim()) return;
    const newMessage = {
      id: messages.length + 1,
      text: message,
      sender: 'me',
      time: new Date().toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
      }),
      type: 'text'
    };
    setMessages(prev => [...prev, newMessage]);
    setMessage('');

    // 模拟回复
    setTimeout(() => {
      const reply = {
        id: messages.length + 2,
        text: '收到你的想念了，我也很想你！',
        sender: 'other',
        time: new Date().toLocaleTimeString('zh-CN', {
          hour: '2-digit',
          minute: '2-digit'
        }),
        type: 'text'
      };
      setMessages(prev => [...prev, reply]);
    }, 1000);
  };
  const sendBurnAfterReadImage = () => {
    toast({
      title: "发送阅后即焚图片",
      description: "选择一张图片发送，对方查看后自动销毁"
    });
  };
  const sendGift = () => {
    toast({
      title: "发送礼物",
      description: "选择礼物或发送红包"
    });
  };
  const generateAIMessage = () => {
    const aiMessages = ['今天阳光明媚，让我想起了我们在一起的快乐时光', '愿你今天有个美好的一天，想念你的笑容', '距离虽远，心意相连，期待下次相聚', '在这个特别的日子里，送上我最真挚的祝福'];
    const randomMessage = aiMessages[Math.floor(Math.random() * aiMessages.length)];
    setMessage(randomMessage);
    toast({
      title: "AI生成问候",
      description: "已为您生成温馨问候语"
    });
  };
  if (!currentConnection) {
    return <div className="min-h-screen bg-gradient-to-br from-[#F5F1E6] to-[#A8D5BA] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-[#F4A261] rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h3 className="font-serif font-semibold text-lg text-[#2A3B4C]">加载中...</h3>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-gradient-to-br from-[#F5F1E6] to-[#A8D5BA] flex flex-col pb-20">
      {/* 聊天头部 */}
      <header className="bg-white/80 backdrop-blur-sm p-4 border-b border-white/20">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="icon" onClick={() => props.$w.utils.navigateBack()} className="text-[#2A3B4C]">
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <Avatar className="w-10 h-10 border-2 border-[#A8D5BA]">
            <AvatarImage src={currentConnection.avatar} />
            <AvatarFallback className="bg-[#F8D7DA]">{currentConnection.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-serif font-semibold text-[#2A3B4C]">{currentConnection.name}</h2>
            <p className="text-xs text-[#2A3B4C]/60 font-sans">在线</p>
          </div>
        </div>
      </header>

      {/* 消息区域 */}
      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        {messages.map(msg => <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <Card className={`max-w-xs ${msg.sender === 'me' ? 'bg-[#F4A261] text-white rounded-2xl rounded-tr-none' : 'bg-white/80 text-[#2A3B4C] rounded-2xl rounded-tl-none'} ${msg.burnAfterRead ? 'border-2 border-dashed border-yellow-400' : ''}`}>
              <CardContent className="p-3">
                <p className="text-sm font-sans">{msg.text}</p>
                {msg.burnAfterRead && <div className="flex items-center mt-1 text-xs opacity-70">
                    <Camera className="w-3 h-3 mr-1" />
                    阅后即焚
                  </div>}
                <span className="text-xs opacity-70 block mt-1 text-right">{msg.time}</span>
              </CardContent>
            </Card>
          </div>)}
        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <div className="bg-white/80 backdrop-blur-sm p-3 border-t border-white/20">
        <div className="flex space-x-2 mb-2">
          <Button variant="outline" size="sm" onClick={generateAIMessage} className="flex-1 border-[#A8D5BA] text-[#2A3B4C]">
            <Heart className="w-4 h-4 mr-1" />
            AI问候
          </Button>
          <Button variant="outline" size="sm" onClick={sendBurnAfterReadImage} className="border-[#F4A261] text-[#F4A261]">
            <Image className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={sendGift} className="border-[#F8D7DA] text-[#F8D7DA]">
            <Gift className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="flex space-x-2">
          <Input value={message} onChange={e => setMessage(e.target.value)} placeholder="输入你的想念..." className="flex-1 border-[#A8D5BA] focus:border-[#F4A261]" onKeyPress={e => e.key === 'Enter' && sendMessage()} />
          <Button onClick={sendMessage} className="bg-[#F4A261] hover:bg-[#F4A261]/90 text-white" disabled={!message.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      {/* 底部导航栏 */}
      <TabBar $w={props.$w} />
    </div>;
}