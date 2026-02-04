// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Heart, MessageCircle, Users, Clock, Search } from 'lucide-react';
// @ts-ignore;
import { useToast, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Avatar, AvatarFallback, AvatarImage } from '@/components/ui';

import { TabBar } from '@/components/TabBar';
export default function Home(props) {
  const {
    toast
  } = useToast();
  const [matches, setMatches] = useState([]);
  const [connections, setConnections] = useState([]);
  useEffect(() => {
    // 模拟数据
    setMatches([{
      id: 1,
      name: '小美',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      similarity: 85,
      sharedItems: ['咖啡', '海边', '《小王子》']
    }, {
      id: 2,
      name: '小明',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      similarity: 78,
      sharedItems: ['音乐', '旅行', '摄影']
    }]);
    setConnections([{
      id: 1,
      name: '家人群',
      avatar: 'https://images.unsplash.com/photo-1579546929662-711aa81148cf?w=150&h=150&fit=crop',
      lastMessage: '今天天气真好，想你们了',
      time: '2小时前',
      unread: 3
    }, {
      id: 2,
      name: '大学好友',
      avatar: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=150&h=150&fit=crop',
      lastMessage: '还记得我们常去的那家店吗？',
      time: '1天前',
      unread: 0
    }]);
  }, []);
  const handleStartMatch = () => {
    props.$w.utils.navigateTo({
      pageId: 'match',
      params: {}
    });
  };
  const handleViewConnection = connection => {
    props.$w.utils.navigateTo({
      pageId: 'chat',
      params: {
        connectionId: connection.id
      }
    });
  };
  return <div className="min-h-screen bg-gradient-to-br from-[#F5F1E6] to-[#A8D5BA] p-4 pb-20">
      {/* 头部 */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold text-[#2A3B4C]">想念</h1>
            <p className="text-[#2A3B4C]/70 font-sans">连接你心中的思念</p>
          </div>
          <Avatar className="w-12 h-12 border-2 border-white">
            <AvatarImage src={props.$w.auth.currentUser?.avatarUrl} />
            <AvatarFallback className="bg-[#F4A261] text-white">
              {props.$w.auth.currentUser?.name?.charAt(0) || '我'}
            </AvatarFallback>
          </Avatar>
        </div>
      </header>

      {/* 快速操作 */}
      <div className="grid grid-cols-4 gap-3 mb-8">
        <Button className="bg-[#F4A261] hover:bg-[#F4A261]/90 text-white h-16 rounded-2xl" onClick={handleStartMatch}>
          <Search className="w-6 h-6 mr-2" />
          寻找想念
        </Button>
        <Button className="bg-[#A8D5BA] hover:bg-[#A8D5BA]/90 text-[#2A3B4C] h-16 rounded-2xl">
          <Heart className="w-6 h-6 mr-2" />
          发送关怀
        </Button>
        <Button className="bg-[#F8D7DA] hover:bg-[#F8D7DA]/90 text-[#2A3B4C] h-16 rounded-2xl">
          <MessageCircle className="w-6 h-6 mr-2" />
          智能问候
        </Button>
        <Button className="bg-white/80 hover:bg-white text-[#2A3B4C] h-16 rounded-2xl">
          <Clock className="w-6 h-6 mr-2" />
          时间长廊
        </Button>
      </div>

      {/* 匹配推荐 */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-serif font-semibold text-[#2A3B4C]">可能想念的人</h2>
          <span className="text-sm text-[#2A3B4C]/60">相似度匹配</span>
        </div>
        <div className="space-y-4">
          {matches.map(match => <Card key={match.id} className="bg-white/80 backdrop-blur-sm border-0 rounded-2xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16 border-2 border-[#F4A261]">
                    <AvatarImage src={match.avatar} />
                    <AvatarFallback className="bg-[#A8D5BA]">{match.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif font-semibold text-lg text-[#2A3B4C]">{match.name}</h3>
                      <span className="text-sm bg-[#F4A261] text-white px-2 py-1 rounded-full">
                        {match.similarity}% 匹配
                      </span>
                    </div>
                    <p className="text-sm text-[#2A3B4C]/70 font-sans mt-1">
                      共同点：{match.sharedItems.slice(0, 2).join('、')}
                    </p>
                    <div className="flex space-x-2 mt-2">
                      <Button size="sm" className="bg-[#A8D5BA] hover:bg-[#A8D5BA]/90 text-[#2A3B4C]">
                        发送问候
                      </Button>
                      <Button size="sm" variant="outline" className="border-[#F4A261] text-[#F4A261]">
                        查看详情
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>)}
        </div>
      </section>

      {/* 已建立的联系 */}
      <section>
        <h2 className="text-xl font-serif font-semibold text-[#2A3B4C] mb-4">我的想念</h2>
        <div className="space-y-3">
          {connections.map(connection => <Card key={connection.id} className="bg-white/80 backdrop-blur-sm border-0 rounded-2xl cursor-pointer hover:bg-white/90 transition-all" onClick={() => handleViewConnection(connection)}>
              <CardContent className="p-3">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-12 h-12 border-2 border-[#A8D5BA]">
                    <AvatarImage src={connection.avatar} />
                    <AvatarFallback className="bg-[#F8D7DA]">{connection.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif font-medium text-[#2A3B4C]">{connection.name}</h3>
                      <span className="text-xs text-[#2A3B4C]/50">{connection.time}</span>
                    </div>
                    <p className="text-sm text-[#2A3B4C]/70 font-sans truncate">{connection.lastMessage}</p>
                  </div>
                  {connection.unread > 0 && <span className="bg-[#F4A261] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {connection.unread}
                    </span>}
                </div>
              </CardContent>
            </Card>)}
        </div>
      </section>
      
      {/* 底部导航栏 */}
      <TabBar $w={props.$w} />
    </div>;
}