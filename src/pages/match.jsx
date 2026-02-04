// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { ArrowLeft, Plus, X, Search } from 'lucide-react';
// @ts-ignore;
import { useToast, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Badge } from '@/components/ui';

import { TabBar } from '@/components/TabBar';
export default function Match(props) {
  const {
    toast
  } = useToast();
  const [activeTab, setActiveTab] = useState('setup');
  const [searchQuery, setSearchQuery] = useState('');

  // 想念特征
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [sharedItem, setSharedItem] = useState('');
  const [sharedPhrase, setSharedPhrase] = useState('');
  const [selectedTimes, setSelectedTimes] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedPhrases, setSelectedPhrases] = useState([]);
  const addFeature = (type, value) => {
    if (!value.trim()) return;
    const setters = {
      time: setSelectedTimes,
      location: setSelectedLocations,
      item: setSelectedItems,
      phrase: setSelectedPhrases
    };
    const values = {
      time: setTime,
      location: setLocation,
      item: setSharedItem,
      phrase: setSharedPhrase
    };
    setters[type](prev => [...prev, value.trim()]);
    values[type]('');
  };
  const removeFeature = (type, index) => {
    const setters = {
      time: setSelectedTimes,
      location: setSelectedLocations,
      item: setSelectedItems,
      phrase: setSelectedPhrases
    };
    setters[type](prev => prev.filter((_, i) => i !== index));
  };
  const handleStartMatch = () => {
    if (selectedTimes.length === 0 || selectedLocations.length === 0 || selectedItems.length === 0 || selectedPhrases.length === 0) {
      toast({
        title: "请完善想念特征",
        description: "请至少为每个类别添加一个特征",
        variant: "destructive"
      });
      return;
    }
    setActiveTab('results');
    toast({
      title: "开始匹配",
      description: "正在寻找与您有共同想念的人..."
    });
  };
  const FeatureInput = ({
    title,
    value,
    setValue,
    selected,
    onAdd,
    onRemove,
    placeholder
  }) => <div className="mb-6">
      <label className="block font-serif font-medium text-[#2A3B4C] mb-2">{title}</label>
      <div className="flex space-x-2 mb-2">
        <Input value={value} onChange={e => setValue(e.target.value)} placeholder={placeholder} className="flex-1 border-[#A8D5BA] focus:border-[#F4A261]" />
        <Button type="button" onClick={() => onAdd(value)} className="bg-[#A8D5BA] hover:bg-[#A8D5BA]/90 text-[#2A3B4C]">
          <Plus className="w-4 h-4" />
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {selected.map((item, index) => <Badge key={index} variant="secondary" className="bg-[#F8D7DA] text-[#2A3B4C]">
            {item}
            <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => onRemove(index)} />
          </Badge>)}
      </div>
    </div>;
  return <div className="min-h-screen bg-gradient-to-br from-[#F5F1E6] to-[#A8D5BA] p-4 pb-20">
      {/* 头部 */}
      <header className="mb-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" onClick={() => props.$w.utils.navigateBack()} className="text-[#2A3B4C]">
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <div>
            <h1 className="text-2xl font-serif font-bold text-[#2A3B4C]">设置想念特征</h1>
            <p className="text-[#2A3B4C]/70 font-sans">找到与你有共同回忆的人</p>
          </div>
        </div>
      </header>

      {/* 标签页 */}
      <div className="flex space-x-2 mb-6">
        <Button variant={activeTab === 'setup' ? 'default' : 'outline'} onClick={() => setActiveTab('setup')} className={`${activeTab === 'setup' ? 'bg-[#F4A261] text-white' : 'text-[#2A3B4C] border-[#A8D5BA]'}`}>
          设置特征
        </Button>
        <Button variant={activeTab === 'results' ? 'default' : 'outline'} onClick={() => setActiveTab('results')} className={`${activeTab === 'results' ? 'bg-[#F4A261] text-white' : 'text-[#2A3B4C] border-[#A8D5BA]'}`}>
          匹配结果
        </Button>
      </div>

      {activeTab === 'setup' ? <Card className="bg-white/80 backdrop-blur-sm border-0 rounded-2xl">
          <CardHeader>
            <CardTitle className="font-serif text-[#2A3B4C]">我的想念特征</CardTitle>
            <CardDescription className="font-sans">
              至少填写每个类别的一项特征，系统将根据共同特征进行匹配
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FeatureInput title="想念的时间" value={time} setValue={setTime} selected={selectedTimes} onAdd={value => addFeature('time', value)} onRemove={index => removeFeature('time', index)} placeholder="如：春天、傍晚、生日" />
            
            <FeatureInput title="想念的地点" value={location} setValue={setLocation} selected={selectedLocations} onAdd={value => addFeature('location', value)} onRemove={index => removeFeature('location', index)} placeholder="如：海边、校园、咖啡馆" />
            
            <FeatureInput title="共同之物" value={sharedItem} setValue={setSharedItem} selected={selectedItems} onAdd={value => addFeature('item', value)} onRemove={index => removeFeature('item', index)} placeholder="如：一本书、一首歌、一种食物" />
            
            <FeatureInput title="互知之语" value={sharedPhrase} setValue={setSharedPhrase} selected={selectedPhrases} onAdd={value => addFeature('phrase', value)} onRemove={index => removeFeature('phrase', index)} placeholder="如：暗号、昵称、共同回忆" />
            
            <Button className="w-full bg-[#F4A261] hover:bg-[#F4A261]/90 text-white h-12 rounded-xl" onClick={handleStartMatch}>
              <Search className="w-5 h-5 mr-2" />
              开始匹配
            </Button>
          </CardContent>
        </Card> : <div className="space-y-4">
          {/* 匹配结果将在这里显示 */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 rounded-2xl">
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#A8D5BA] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-[#2A3B4C]" />
                </div>
                <h3 className="font-serif font-semibold text-lg text-[#2A3B4C] mb-2">
                  正在寻找匹配...
                </h3>
                <p className="text-[#2A3B4C]/70 font-sans">
                  系统正在根据您的想念特征寻找有共同回忆的人
                </p>
              </div>
            </CardContent>
          </Card>
        </div>}
      
      {/* 底部导航栏 */}
      <TabBar $w={props.$w} />
    </div>;
}