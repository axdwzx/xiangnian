// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Home, Search, MessageCircle, User } from 'lucide-react';
// @ts-ignore;
import { Button } from '@/components/ui';

export function TabBar(props) {
  const currentPage = props.$w.page.dataset.params.pageId || 'home';
  const tabs = [{
    id: 'home',
    icon: Home,
    label: '首页'
  }, {
    id: 'match',
    icon: Search,
    label: '匹配'
  }, {
    id: 'chat',
    icon: MessageCircle,
    label: '消息'
  }, {
    id: 'profile',
    icon: User,
    label: '我的'
  }];
  const navigateTo = pageId => {
    if (pageId !== currentPage) {
      props.$w.utils.navigateTo({
        pageId: pageId,
        params: {}
      });
    }
  };
  return <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-white/20 p-2">
      <div className="grid grid-cols-4 gap-1">
        {tabs.map(tab => {
        const isActive = currentPage === tab.id;
        const Icon = tab.icon;
        return <Button key={tab.id} variant="ghost" className={`flex-col h-14 ${isActive ? 'text-[#F4A261]' : 'text-[#2A3B4C]/60'}`} onClick={() => navigateTo(tab.id)}>
              <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
              <span className="text-xs mt-1 font-sans">{tab.label}</span>
            </Button>;
      })}
      </div>
    </div>;
}