import { useState } from 'react'
import './App.css'

type TabType = 'topics' | 'videos' | 'user' | 'friends'

interface Topic {
  id: number
  title: string
  description: string
  author: string
  likes: number
  comments: number
  createdAt: string
}

interface Video {
  id: number
  title: string
  description: string
  author: string
  views: number
  duration: string
  thumbnail: string
}

interface Friend {
  id: number
  name: string
  avatar: string
  status: 'online' | 'offline'
  lastMessage: string
  lastActive: string
}

const generateMockTopics = (page: number): Topic[] => {
  const topics: Topic[] = []
  for (let i = 1; i <= 10; i++) {
    topics.push({
      id: (page - 1) * 10 + i,
      title: `话题 ${(page - 1) * 10 + i}: 关于前端开发的讨论`,
      description: '这是一个关于现代前端开发技术栈的深入讨论，包括 React、TypeScript、Vite 等技术的最佳实践和应用场景。',
      author: `用户${Math.floor(Math.random() * 100) + 1}`,
      likes: Math.floor(Math.random() * 1000),
      comments: Math.floor(Math.random() * 100),
      createdAt: `2024-0${Math.floor(Math.random() * 9) + 1}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`
    })
  }
  return topics
}

const generateMockVideos = (page: number): Video[] => {
  const videos: Video[] = []
  for (let i = 1; i <= 8; i++) {
    videos.push({
      id: (page - 1) * 8 + i,
      title: `短视频 ${(page - 1) * 8 + i}: React 入门教程`,
      description: '这是一个关于 React 基础概念和实际应用的短视频教程，适合初学者快速上手。',
      author: `创作者${Math.floor(Math.random() * 50) + 1}`,
      views: Math.floor(Math.random() * 10000),
      duration: `${Math.floor(Math.random() * 10) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      thumbnail: `https://picsum.photos/seed/video${(page - 1) * 8 + i}/400/250`
    })
  }
  return videos
}

const generateMockFriends = (): Friend[] => {
  const friends: Friend[] = []
  for (let i = 1; i <= 20; i++) {
    friends.push({
      id: i,
      name: `好友${i}`,
      avatar: `https://picsum.photos/seed/friend${i}/100/100`,
      status: Math.random() > 0.5 ? 'online' : 'offline',
      lastMessage: Math.random() > 0.5 ? '最近在忙什么？' : '好的，明天见！',
      lastActive: Math.random() > 0.5 ? '刚刚' : `${Math.floor(Math.random() * 24) + 1}小时前`
    })
  }
  return friends
}

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('topics')
  const [topicsPage, setTopicsPage] = useState(1)
  const [videosPage, setVideosPage] = useState(1)
  const [topics, setTopics] = useState<Topic[]>(generateMockTopics(1))
  const [videos, setVideos] = useState<Video[]>(generateMockVideos(1))
  const [friends] = useState<Friend[]>(generateMockFriends())
  const [isLoading, setIsLoading] = useState(false)

  const tabs = [
    { id: 'topics' as TabType, name: '话题广场', icon: '💬' },
    { id: 'videos' as TabType, name: '短视频', icon: '🎬' },
    { id: 'user' as TabType, name: '用户信息', icon: '👤' },
    { id: 'friends' as TabType, name: '好友列表', icon: '👥' }
  ]

  const loadMoreTopics = () => {
    if (isLoading) return
    setIsLoading(true)
    setTimeout(() => {
      const newPage = topicsPage + 1
      setTopicsPage(newPage)
      setTopics(prev => [...prev, ...generateMockTopics(newPage)])
      setIsLoading(false)
    }, 500)
  }

  const loadMoreVideos = () => {
    if (isLoading) return
    setIsLoading(true)
    setTimeout(() => {
      const newPage = videosPage + 1
      setVideosPage(newPage)
      setVideos(prev => [...prev, ...generateMockVideos(newPage)])
      setIsLoading(false)
    }, 500)
  }

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget
    if (scrollTop + clientHeight >= scrollHeight - 100) {
      if (activeTab === 'topics') {
        loadMoreTopics()
      } else if (activeTab === 'videos') {
        loadMoreVideos()
      }
    }
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'topics':
        return (
          <div className="content-scroll" onScroll={handleScroll}>
            <h2 className="section-title">话题广场</h2>
            <div className="topics-list">
              {topics.map(topic => (
                <div key={topic.id} className="topic-card">
                  <h3 className="topic-title">{topic.title}</h3>
                  <p className="topic-description">{topic.description}</p>
                  <div className="topic-meta">
                    <span className="topic-author">作者: {topic.author}</span>
                    <span className="topic-date">发布于: {topic.createdAt}</span>
                    <div className="topic-stats">
                      <span>❤️ {topic.likes}</span>
                      <span>💬 {topic.comments}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {isLoading && <div className="loading">加载中...</div>}
          </div>
        )
      case 'videos':
        return (
          <div className="content-scroll" onScroll={handleScroll}>
            <h2 className="section-title">短视频</h2>
            <div className="videos-grid">
              {videos.map(video => (
                <div key={video.id} className="video-card">
                  <div className="video-thumbnail">
                    <img src={video.thumbnail} alt={video.title} />
                    <span className="video-duration">{video.duration}</span>
                  </div>
                  <div className="video-info">
                    <h3 className="video-title">{video.title}</h3>
                    <p className="video-description">{video.description}</p>
                    <div className="video-meta">
                      <span className="video-author">创作者: {video.author}</span>
                      <span className="video-views">👁️ {video.views} 次观看</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {isLoading && <div className="loading">加载中...</div>}
          </div>
        )
      case 'user':
        return (
          <div className="content-scroll">
            <h2 className="section-title">用户信息</h2>
            <div className="user-profile">
              <div className="user-avatar">
                <img src="https://picsum.photos/seed/user/200/200" alt="用户头像" />
              </div>
              <div className="user-info">
                <h3 className="user-name">张三</h3>
                <p className="user-bio">热爱技术，专注于前端开发和用户体验设计。</p>
                <div className="user-stats">
                  <div className="stat-item">
                    <span className="stat-value">128</span>
                    <span className="stat-label">关注</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">256</span>
                    <span className="stat-label">粉丝</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">32</span>
                    <span className="stat-label">动态</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="user-details">
              <div className="detail-section">
                <h4>基本信息</h4>
                <div className="detail-item">
                  <span className="detail-label">邮箱:</span>
                  <span className="detail-value">zhangsan@example.com</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">位置:</span>
                  <span className="detail-value">中国，北京</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">加入时间:</span>
                  <span className="detail-value">2023年1月</span>
                </div>
              </div>
              <div className="detail-section">
                <h4>兴趣标签</h4>
                <div className="tags">
                  <span className="tag">React</span>
                  <span className="tag">TypeScript</span>
                  <span className="tag">前端开发</span>
                  <span className="tag">UI设计</span>
                  <span className="tag">JavaScript</span>
                  <span className="tag">CSS</span>
                </div>
              </div>
            </div>
          </div>
        )
      case 'friends':
        return (
          <div className="content-scroll">
            <h2 className="section-title">好友列表</h2>
            <div className="friends-list">
              {friends.map(friend => (
                <div key={friend.id} className="friend-card">
                  <div className="friend-avatar">
                    <img src={friend.avatar} alt={friend.name} />
                    <span className={`friend-status ${friend.status}`}></span>
                  </div>
                  <div className="friend-info">
                    <h4 className="friend-name">{friend.name}</h4>
                    <p className="friend-message">{friend.lastMessage}</p>
                    <span className="friend-active">{friend.lastActive}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>RAG 应用</h1>
        </div>
        <nav className="sidebar-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-icon">{tab.icon}</span>
              <span className="nav-name">{tab.name}</span>
            </button>
          ))}
        </nav>
      </aside>
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  )
}

export default App
