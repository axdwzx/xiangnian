// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Settings, Heart, Clock, Gift, Users, Camera } from 'lucide-react';
// @ts-ignore;
import { useToast, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Avatar, AvatarFallback, AvatarImage, Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui';

import { TabBar } from '@/components/TabBar';
export default function Profile(props) {
  const {
    toast
  } = useToast();
  const [activeTab, setActiveTab] = useState('timeline');
  const user = props.$w.auth.currentUser;
  const timelineData = [{
    year: '2025',
    events: [{
      month: '12月',
      title: '圣诞祝福',
      count: 23,
      color: '#F4A261'
    }, {
      month: '8月',
      title: '夏日回忆',
      count: 15,
      color: '#A8D5BA'
    }, {
      month: '5月',
      title: '母亲节关怀',
      count: 12,
      color: '#F8D7DA'
    }]
  }, {
    year: '2024',
    events: [{
      month: '12月',
      title: '年度总结',
      count: 45,
      color: '#F4A261'
    }, {
      month: '6月',
      title: '毕业季',
      count: 28,
      color: '#A8D5BA'
    }, {
      month: '2月',
      title: '春节祝福',
      count: 36,
      color: '#F8D7DA'
    }]
  }];
  const stats = {
    totalConnections: 12,
    messagesSent: 156,
    giftsGiven: 8,
    aiAssists: 23
  };
  const handleEditProfile = () => {
    toast({
      title: "编辑个人资料",
      description: "功能开发中..."
    });
  };
  const handleViewMemory = memory => {
    toast({
      title: memory.title,
      description: `查看 ${memory.month} 的回忆`
    });
  };
  return <div className="min-h-screen bg-gradient-to-br from-[#F5F1E6] to-[#A8D5BA] p-4 pb-20">
      {/* 用户信息头部 */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 rounded-2xl mb-6">
        <CardContent className="p-6">
          <div className="flex items-center space-x-4">
            <Avatar className="w-20 h-20 border-4 border-[#F4A261]">
              <AvatarImage src={user?.avatarUrl} />
              <AvatarFallback className="bg-[#A8D5BA] text-2xl text-white">
                {user?.name?.charAt(0) || '我'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-2xl font-serif font-bold text-[#2A3B4C] mb-1">
                {user?.name || '想念用户'}
              </h1>
              <p className="text-[#2A3B4C]/70 font-sans mb-3">
                {user?.nickName || '用心连接每一份思念'}
              </p>
              <Button onClick={handleEditProfile} className="bg-[#A8D5BA] hover:bg-[#A8D5BA]/90 text-[#2A3B4C]">
                <Settings className="w-4 h-4 mr-2" />
                编辑资料
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 数据统计 */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Card className="bg-white/80 backdrop-blur-sm border-0 rounded-2xl">
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 text-[#F4A261] mx-auto mb-2" />
            <div className="font-serif font-bold text-2xl text-[#2A3B4C]">{stats.totalConnections}</div>
            <div className="text-sm text-[#2A3B4C]/70 font-sans">想念连接</div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 rounded-2xl">
          <CardContent className="p-4 text-center">
            <Heart className="w-8 h-8 text-[#F8D7DA] mx-auto mb-2" />
            <div className="font-serif font-bold text-2xl text-[#2A3B4C]">{stats.messagesSent}</div>
            <div className="text-sm text-[#2A3B4C]/70 font-sans">思念传递</div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 rounded-2xl">
          <CardContent className="p-4 text-center">
            <Gift className="w-8 h-8 text-[#A8D5BA] mx-auto mb-2" />
            <div className="font-serif font-bold text-2xl text-[#2A3B4C]">{stats.giftsGiven}</div>
            <div className="text-sm text-[#2A3B4C]/70 font-sans">礼物赠送</div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 rounded-2xl">
          <CardContent className="p-4 text-center">
            <Camera className="w-8 h-8 text-[#2A3B4C] mx-auto mb-2" />
            <div className="font-serif font-bold text-2xl text-[#2A3B4C]">{stats.aiAssists}</div>
            <div className="text-sm text-[#2A3B4C]/70 font-sans">AI辅助</div>
          </CardContent>
        </Card>
      </div>

      {/* 标签页 */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-white/50 backdrop-blur-sm mb-4">
          <TabsTrigger value="timeline" className="data-[state=active]:bg-[#F4A261] data-[state=active]:text-white">
            <Clock className="w-4 h-4 mr-2" />
            时间长廊
          </TabsTrigger>
          <TabsTrigger value="memories" className="data-[state=active]:bg-[#A8D5BA] data-[state=active]:text-[#2A3B4C]">
            <Heart className="w-4 h-4 mr-2" />
            珍贵回忆
          </TabsTrigger>
        </TabsList>

        <TabsContent value="timeline" className="space-y-4">
          {timelineData.map(yearData => <Card key={yearData.year} className="bg-white/80 backdrop-blur-sm border-0 rounded-2xl">
              <CardHeader>
                <CardTitle className="font-serif text-[#2A3B4C] flex items-center">
                  <div className="w-3 h-3 bg-[#F4A261] rounded-full mr-2"></div>
                  {yearData.year} 年
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {yearData.events.map((event, index) => <div key={index} className="flex items-center justify-between p-3 bg-white/50 rounded-xl cursor-pointer hover:bg-white/70 transition-colors" onClick={() => handleViewMemory(event)}>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-sans font-bold" style={{
                    backgroundColor: event.color
                  }}>
                          {event.month.replace('月', '')}
                        </div>
                        <div>
                          <h4 className="font-serif font-semibold text-[#2A3B4C]">{event.title}</h4>
                          <p className="text-sm text-[#2A3B4C]/60 font-sans">{event.month}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-serif font-bold text-lg text-[#2A3B4C]">{event.count}</div>
                        <div className="text-xs text-[#2A3B4C]/50 font-sans">次互动</div>
                      </div>
                    </div>)}
                </div>
              </CardContent>
            </Card>)}
        </TabsContent>

        <TabsContent value="memories">
          <Card className="bg-white/80 backdrop-blur-sm border-0 rounded-2xl">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-[#A8D5BA] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-[#2A3B4C]" />
              </div>
              <h3 className="font-serif font-semibold text-lg text-[#2A3B4C] mb-2">
                珍贵回忆收藏
              </h3>
              <p className="text-[#2A3B4C]/70 font-sans mb-4">
                这里收藏着您与想念之人最珍贵的瞬间
              </p>
              <Button className="bg-[#F4A261] hover:bg-[#F4A261]/90 text-white">
                查看回忆相册
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* 底部导航栏 */}
      <TabBar $w={props.$w} />
    </div>;
}