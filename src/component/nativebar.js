import {
    Building,
    ChevronDown,
    ChevronUp,
    Gamepad2,
    Gift,
    Home,
    Menu,
    MessageCircle,
    MessageSquare,
    Monitor,
    Newspaper,
    Play,
    ShoppingBag,
    Star,
    Store,
    Users
} from 'lucide-react';
import { useState } from 'react';

export default function BahamutNavbar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAllItems, setShowAllItems] = useState(false);

  const toggleNavbar = () => {
    setIsExpanded(!isExpanded);
  };

  const toggleShowAll = () => {
    setShowAllItems(!showAllItems);
  };

  const primaryNavItems = [
    { icon: Home, text: '首頁', color: '#40a3a3' },
    { icon: Star, text: '追蹤內容', color: '#666' },
  ];

  const secondaryNavItems = [
    { icon: Newspaper, text: 'GNN新聞', color: '#666' },
    { icon: MessageCircle, text: '哈啦區', color: '#666' },
    { icon: Play, text: '動畫瘋', color: '#666' },
    { icon: ShoppingBag, text: '巴哈商城', color: '#666' },
    { icon: MessageSquare, text: 'NOW！', color: '#666' },
    { icon: Building, text: '創作大廳', color: '#666' },
    { icon: Users, text: '公會大廳', color: '#666' },
    { icon: Gamepad2, text: '實況大廳', color: '#666' },
    { icon: Gift, text: '勇者福利社', color: '#666' },
    { icon: Monitor, text: '巴哈電競館', color: '#666' },
    { icon: Store, text: '貼圖商店', color: '#666' },
  ];

  const visibleSecondaryItems = showAllItems 
    ? secondaryNavItems 
    : secondaryNavItems.slice(0, 3);

  return (
    <div className="relative">
      <div
        className={`fixed top-0 left-0 h-full bg-gray-100 shadow-xl z-40 transition-all duration-300 ease-in-out ${
          isExpanded ? 'w-80' : 'w-20'
        }`}
      >
        <nav className="flex flex-col">
          <div
            className={`flex items-center hover:bg-gray-200 transition-colors border-b border-gray-200 ${
              isExpanded 
                ? 'px-6 py-4' 
                : 'flex-col justify-center p-4'
            }`}
          >
            <button
              onClick={toggleNavbar}
              className="flex items-center justify-center hover:bg-gray-300 rounded p-1 transition-colors"
              aria-label="切換選單"
            >
              <Menu 
                size={isExpanded ? 24 : 20} 
                className={isExpanded ? 'mr-4' : 'mb-1'} 
                color="#666"
              />
            </button>
            
            {isExpanded && (
              <span className="text-lg font-medium text-gray-600">
                選單
              </span>
            )}
          </div>

          {primaryNavItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <a
                key={index}
                href="#"
                className={`flex items-center hover:bg-gray-200 transition-colors relative ${
                  isExpanded 
                    ? 'px-6 py-4 border-b border-gray-100' 
                    : 'flex-col justify-center p-4'
                } ${
                  index === 0 ? 'bg-teal-100' : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  console.log(`點擊了 ${item.text}`);
                }}
                title={!isExpanded ? item.text : ''}
              >
                <IconComponent 
                  size={isExpanded ? 24 : 20} 
                  className={isExpanded ? 'mr-4 flex-shrink-0' : 'mb-1'} 
                  style={{ color: item.color }}
                />
                
                {isExpanded && (
                  <span 
                    className="text-lg font-medium"
                    style={{ color: item.color }}
                  >
                    {item.text}
                  </span>
                )}
                
                {index === 0 && (
                  <div className={`absolute left-0 bg-teal-500 ${
                    isExpanded 
                      ? 'ml-auto w-1 h-8 rounded-full' 
                      : 'w-1 h-12 rounded-r-full'
                  }`} />
                )}
              </a>
            );
          })}

          <div className="border-t-2 border-gray-300 mx-2 my-2"></div>

          {visibleSecondaryItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <a
                key={`secondary-${index}`}
                href="#"
                className={`flex items-center hover:bg-gray-200 transition-colors ${
                  isExpanded 
                    ? 'px-6 py-4 border-b border-gray-100' 
                    : 'flex-col justify-center p-4'
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  console.log(`點擊了 ${item.text}`);
                }}
                title={!isExpanded ? item.text : ''}
              >
                <IconComponent 
                  size={isExpanded ? 24 : 20} 
                  className={isExpanded ? 'mr-4 flex-shrink-0' : 'mb-1'} 
                  style={{ color: item.color }}
                />
                
                {isExpanded && (
                  <span 
                    className="text-lg font-medium"
                    style={{ color: item.color }}
                  >
                    {item.text}
                  </span>
                )}
              </a>
            );
          })}

          <button
            onClick={toggleShowAll}
            className={`flex items-center hover:bg-gray-200 transition-colors text-gray-600 ${
              isExpanded 
                ? 'px-6 py-4 border-b border-gray-100' 
                : 'flex-col justify-center p-4'
            }`}
            title={!isExpanded ? (showAllItems ? '收起' : '顯示更多') : ''}
          >
            {showAllItems ? (
              <ChevronUp 
                size={isExpanded ? 24 : 20} 
                className={isExpanded ? 'mr-4 flex-shrink-0' : 'mb-1'} 
                color="#666"
              />
            ) : (
              <ChevronDown 
                size={isExpanded ? 24 : 20} 
                className={isExpanded ? 'mr-4 flex-shrink-0' : 'mb-1'} 
                color="#666"
              />
            )}
            
            {isExpanded && (
              <span className="text-lg font-medium text-gray-600">
                {showAllItems ? '收起' : '顯示更多'}
              </span>
            )}
          </button>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 to-blue-400" />
      </div>

      {isExpanded && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={toggleNavbar}
        />
      )}

      <div className="min-h-screen bg-white">
      </div>
    </div>
  );
}