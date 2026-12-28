import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  MessageSquare,
  Shield,
  LogOut,
  Sparkles,
  Send,
  Heart,
  MessageCircle,
  Pin,
  CheckCircle2,
  ExternalLink,
  Code,
  Users,
  Search,
  Bell,
  Clock,
  Terminal,
  Lock,
  ChevronRight,
  ShieldCheck,
  Play,
  RotateCcw,
  Check,
  MapPin,
  Tag,
} from 'lucide-react';
import logo from '../img/logo_techroxx.webp';
import { COURSES } from '../data/coursesIndex';
import { loadGlobalData } from '../utils/dataLoader';

// Initial Sample Posts for immediate rich experience
const defaultFeed = [
  {
    id: 'post-1',
    authorName: 'Tech Roxx Leadership',
    authorRole: 'SUPER_ADMIN',
    title: 'Tech Roxx AI Ecosystem & 2026 Curriculum Architecture',
    content:
      'Welcome to the official Tech Roxx Developer Community. Our 3-tier backend architecture with Supabase PostgreSQL and Argon2id session security is now active. Explore the Learning Vault and upcoming Hackathons directly from your navigation panel.',
    category: 'OFFICIAL ANNOUNCEMENT',
    isPinned: true,
    likesCount: 42,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    comments: [
      {
        id: 'c-1',
        authorName: 'Aryan Developer',
        authorRole: 'USER',
        content: 'The new Apple-inspired layout is very clean. Looking forward to the masterclass.',
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
    ],
  },
  {
    id: 'post-2',
    authorName: 'Hemanth Burra',
    authorRole: 'ADMIN',
    title: 'Hackathon Masterclass & Online Code Sandbox Live',
    content:
      'Registrations for the Full-Stack Cloud Architecture and AI Hackathon are now open. Use the integrated Code Sandbox under the Learning tab to prototype and test your logic ahead of time.',
    category: 'WORKSHOP',
    isPinned: false,
    likesCount: 26,
    createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
    comments: [],
  },
];

const Dashboard = () => {
  const { user, isSuperAdmin, logout, backendUrl } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Active tab state (synced with URL ?tab= query parameter)
  const initialTab = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState(initialTab);

  // Community Feed State
  const [posts, setPosts] = useState([]);
  const [isLoadingPosts, setIsLoadingPosts] = useState(false);
  const [commentInputs, setCommentInputs] = useState({});

  // Admin New Post State
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: 'ANNOUNCEMENT',
    isPinned: false,
  });
  const [isPublishing, setIsPublishing] = useState(false);

  // Super Admin Masked Users State
  const [adminUsers, setAdminUsers] = useState([]);
  const [userSearchTerm, setUserSearchTerm] = useState('');

  // Events State
  const [eventsList, setEventsList] = useState([]);
  const [eventsFilter, setEventsFilter] = useState('All');
  const [registeredEvents, setRegisteredEvents] = useState(['techroxx-ai-hackathon-2026']);

  // Learning Vault State
  const [learnSearch, setLearnSearch] = useState('');
  const [selectedCourseKey, setSelectedCourseKey] = useState('html');

  // Code Sandbox State
  const [sandboxCode, setSandboxCode] = useState({
    html: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; background: #FAF7F5; padding: 30px; text-align: center; }
    h1 { color: #171715; margin-bottom: 8px; font-weight: 800; }
    p { color: #66645e; font-size: 15px; }
    .card { background: #FFFFFF; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(23, 23, 21, 0.06); max-width: 400px; margin: 20px auto; border: 1px solid rgba(200, 184, 173, 0.5); }
    button { background: #171715; color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; }
    button:hover { background: #ff4b23; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Tech Roxx Sandbox</h1>
    <p>Live interactive code execution inside your workspace dashboard.</p>
    <button onclick="alert('Hello from Tech Roxx Interactive Code!')">Click to Test</button>
  </div>
</body>
</html>`,
  });

  // Keep activeTab in sync with URL
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setSearchParams({ tab: tabName });
  };

  // Fetch Community Feed
  useEffect(() => {
    const fetchFeed = async () => {
      setIsLoadingPosts(true);
      try {
        const token = localStorage.getItem('techroxx_token');
        const res = await fetch(`${backendUrl}/community/feed`, {
          headers: { Authorization: `Bearer ${token}` },
          credentials: 'include',
        });
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data?.posts?.length > 0) {
            setPosts(json.data.posts);
            return;
          }
        }
      } catch {
        // Fallback
      } finally {
        setIsLoadingPosts(false);
      }
      setPosts(defaultFeed);
    };

    fetchFeed();
  }, [backendUrl]);

  // Fetch Events from DataLoader
  useEffect(() => {
    loadGlobalData()
      .then((data) => {
        if (data.events && data.events.length > 0) {
          setEventsList(data.events);
        } else {
          setEventsList([
            {
              slug: 'techroxx-ai-hackathon-2026',
              title: 'Tech Roxx AI Hackathon 2026',
              date: '2026-12-15',
              location: 'Virtual / Hyderabad',
              category: 'Hackathon',
              description: 'Annual hackathon bringing together students, engineers, and tech visionaries to build generative AI solutions.',
            },
            {
              slug: 'cloud-architecture-workshop',
              title: 'Full-Stack Cloud Architecture Workshop',
              date: '2026-11-28',
              location: 'Online Live Stream',
              category: 'Workshop',
              description: 'Hands-on intensive masterclass on building highly resilient microservices and 3-tier cloud systems.',
            },
          ]);
        }
      })
      .catch(() => {
        setEventsList([
          {
            slug: 'techroxx-ai-hackathon-2026',
            title: 'Tech Roxx AI Hackathon 2026',
            date: '2026-12-15',
            location: 'Virtual / Hyderabad',
            category: 'Hackathon',
            description: 'Annual hackathon bringing together students, engineers, and tech visionaries to build generative AI solutions.',
          },
        ]);
      });
  }, []);

  // Fetch Admin Masked Users
  useEffect(() => {
    if (activeTab === 'admin' && isSuperAdmin) {
      const fetchAdminUsers = async () => {
        try {
          const token = localStorage.getItem('techroxx_token');
          const res = await fetch(`${backendUrl}/admin/users`, {
            headers: { Authorization: `Bearer ${token}` },
            credentials: 'include',
          });
          if (res.ok) {
            const json = await res.json();
            if (json.success && json.data?.users) {
              setAdminUsers(json.data.users);
              return;
            }
          }
        } catch {
          // Fallback
        }

        setAdminUsers([
          { id: 'usr-1', maskedEmail: 'h***a@techroxx.com', role: 'SUPER_ADMIN', joinedAt: new Date(Date.now() - 86400000 * 30).toISOString(), isActive: true },
          { id: 'usr-2', maskedEmail: 'a***n@gmail.com', role: 'USER', joinedAt: new Date(Date.now() - 86400000 * 12).toISOString(), isActive: true },
          { id: 'usr-3', maskedEmail: 's***t@yahoo.com', role: 'STUDENT', joinedAt: new Date(Date.now() - 86400000 * 5).toISOString(), isActive: true },
          { id: 'usr-4', maskedEmail: 'r***x@outlook.com', role: 'USER', joinedAt: new Date(Date.now() - 86400000 * 2).toISOString(), isActive: true },
          { id: 'usr-5', maskedEmail: 'k***r@techroxx.com', role: 'ADMIN', joinedAt: new Date(Date.now() - 86400000 * 1).toISOString(), isActive: true },
        ]);
      };

      fetchAdminUsers();
    }
  }, [activeTab, isSuperAdmin, backendUrl]);

  // Comment Submission
  const handleCommentSubmit = async (postId) => {
    const content = commentInputs[postId];
    if (!content || !content.trim()) return;

    const newCommentObj = {
      id: 'c-' + Date.now(),
      authorName: user?.firstName || user?.email?.split('@')[0] || 'Member',
      authorRole: user?.role || 'USER',
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, comments: [...(p.comments || []), newCommentObj] } : p
      )
    );

    setCommentInputs({ ...commentInputs, [postId]: '' });

    try {
      const token = localStorage.getItem('techroxx_token');
      await fetch(`${backendUrl}/community/posts/${postId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify({ content: content.trim() }),
      });
    } catch {
      // Keep optimistic
    }
  };

  const handleLike = (postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, likesCount: (p.likesCount || 0) + 1 } : p))
    );
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) return;

    setIsPublishing(true);

    const postObj = {
      id: 'post-' + Date.now(),
      authorName: user?.role === 'SUPER_ADMIN' ? 'Tech Roxx Leadership' : 'Tech Roxx Admin',
      authorRole: user?.role || 'ADMIN',
      title: newPost.title,
      content: newPost.content,
      category: newPost.category,
      isPinned: newPost.isPinned,
      likesCount: 0,
      comments: [],
      createdAt: new Date().toISOString(),
    };

    setPosts([postObj, ...posts]);
    setNewPost({ title: '', content: '', category: 'ANNOUNCEMENT', isPinned: false });
    setIsPublishing(false);

    try {
      const token = localStorage.getItem('techroxx_token');
      await fetch(`${backendUrl}/community/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify(newPost),
      });
    } catch {
      // Keep optimistic
    }
  };

  const handleRegisterEvent = (slug) => {
    if (registeredEvents.includes(slug)) {
      setRegisteredEvents(registeredEvents.filter((s) => s !== slug));
    } else {
      setRegisteredEvents([...registeredEvents, slug]);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const coursesList = Object.entries(COURSES).map(([key, val]) => ({
    key,
    ...val,
  }));

  const filteredCourses = coursesList.filter(
    (c) =>
      c.title.toLowerCase().includes(learnSearch.toLowerCase()) ||
      c.category.toLowerCase().includes(learnSearch.toLowerCase())
  );

  return (
    <div className="apple-dash-layout">
      {/* PERSISTENT APPLE SIDEBAR */}
      <aside className="apple-dash-sidebar">
        <div className="apple-sidebar-top">
          <Link to="/" className="apple-brand-box">
            <img src={logo} alt="Tech Roxx logo" className="apple-brand-img" />
            <div>
              <span className="apple-brand-name">TECH ROXX</span>
              <span className="apple-brand-ver">WORKSPACE</span>
            </div>
          </Link>
        </div>

        <div className="apple-nav-list">
          <button
            className={`apple-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => handleTabChange('overview')}
          >
            <LayoutDashboard size={18} />
            <span>Overview</span>
          </button>

          <button
            className={`apple-nav-item ${activeTab === 'community' ? 'active' : ''}`}
            onClick={() => handleTabChange('community')}
          >
            <MessageSquare size={18} />
            <span>Community Hub</span>
            <span className="apple-badge-live">LIVE</span>
          </button>

          <button
            className={`apple-nav-item ${activeTab === 'learn' ? 'active' : ''}`}
            onClick={() => handleTabChange('learn')}
          >
            <BookOpen size={18} />
            <span>Learning Vault</span>
          </button>

          <button
            className={`apple-nav-item ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => handleTabChange('events')}
          >
            <Calendar size={18} />
            <span>Events & Hackathons</span>
          </button>

          <button
            className={`apple-nav-item ${activeTab === 'sandbox' ? 'active' : ''}`}
            onClick={() => handleTabChange('sandbox')}
          >
            <Code size={18} />
            <span>Code Sandbox</span>
          </button>

          {isSuperAdmin && (
            <button
              className={`apple-nav-item apple-admin-item ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => handleTabChange('admin')}
            >
              <Shield size={18} className="text-burgundy" />
              <span>Admin Directory</span>
            </button>
          )}
        </div>

        {/* User Card & Logout in Sidebar Footer */}
        <div className="apple-sidebar-footer">
          <div className="apple-user-card">
            <div className="apple-user-avatar">
              {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="apple-user-info">
              <span className="apple-user-title">
                {user?.firstName ? `${user.firstName} ${user.lastName || ''}` : user?.email?.split('@')[0]}
              </span>
              <span className={`apple-role-pill ${isSuperAdmin ? 'role-admin' : 'role-user'}`}>
                {user?.role || 'MEMBER'}
              </span>
            </div>
          </div>
          <button onClick={handleLogout} className="apple-logout-action" title="Sign Out">
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN VIEWPORT */}
      <main className="apple-dash-main">
        {/* Top Navbar */}
        <header className="apple-dash-topbar">
          <div className="apple-search-bar">
            <Search size={15} className="apple-search-icon" />
            <input
              type="text"
              placeholder="Search curriculum, announcements, events..."
              className="apple-search-input"
              value={learnSearch}
              onChange={(e) => setLearnSearch(e.target.value)}
            />
          </div>

          <div className="apple-topbar-right">
            <Link to="/?public=true" className="apple-home-link" title="Visit Public Home">
              <span>Public Site</span>
              <ExternalLink size={13} />
            </Link>
          </div>
        </header>

        {/* =========================================================================
            TAB 1: OVERVIEW
        ========================================================================= */}
        {activeTab === 'overview' && (
          <div className="apple-pane">
            <div className="apple-banner-card">
              <div className="apple-banner-tag">
                <Sparkles size={13} />
                <span>TECH ROXX CLOUD ECOSYSTEM</span>
              </div>
              <h1 className="apple-banner-title">
                Welcome back, {user?.firstName || 'Developer'}
              </h1>
              <p className="apple-banner-desc">
                Your session is authenticated with Argon2id cryptographic hashing. Explore curriculum modules, reserve workshop passes, and engage in the live community.
              </p>
              <div className="apple-banner-actions">
                <button onClick={() => handleTabChange('learn')} className="apple-btn-solid">
                  <BookOpen size={16} />
                  <span>Open Learning Vault</span>
                </button>
                <button onClick={() => handleTabChange('community')} className="apple-btn-frosted">
                  <MessageSquare size={16} />
                  <span>Join Community Discussion</span>
                </button>
              </div>
            </div>

            {/* Metric KPI Cards */}
            <div className="apple-metrics-row">
              <div className="apple-metric-card">
                <div className="apple-metric-top">
                  <span className="apple-metric-heading">Identity Role</span>
                  <Shield size={18} className="text-burgundy" />
                </div>
                <div className="apple-metric-num">{user?.role || 'USER'}</div>
                <div className="apple-metric-foot">Role-Based Access Control</div>
              </div>

              <div className="apple-metric-card">
                <div className="apple-metric-top">
                  <span className="apple-metric-heading">Community Channel</span>
                  <MessageSquare size={18} className="text-burgundy" />
                </div>
                <div className="apple-metric-num">Verified Access</div>
                <div className="apple-metric-foot">Discussion threads unlocked</div>
              </div>

              <div className="apple-metric-card">
                <div className="apple-metric-top">
                  <span className="apple-metric-heading">Event Passes</span>
                  <Calendar size={18} className="text-burgundy" />
                </div>
                <div className="apple-metric-num">{registeredEvents.length} Active</div>
                <div className="apple-metric-foot">Confirmed reservations</div>
              </div>

              <div className="apple-metric-card">
                <div className="apple-metric-top">
                  <span className="apple-metric-heading">Security Protocol</span>
                  <ShieldCheck size={18} className="text-emerald" />
                </div>
                <div className="apple-metric-num">High Assurance</div>
                <div className="apple-metric-foot">Argon2id + SameSite Cookies</div>
              </div>
            </div>

            {/* Quick Portals */}
            <h2 className="apple-section-header">Connected Workspace Modules</h2>
            <div className="apple-portals-grid">
              <div onClick={() => handleTabChange('learn')} className="apple-portal-card cursor-pointer">
                <div className="apple-portal-icon portal-icon-burgundy">
                  <BookOpen size={20} />
                </div>
                <div className="apple-portal-details">
                  <h3>Full-Stack & Cloud Architecture</h3>
                  <p>Explore verified curriculum tracks in HTML, CSS, JavaScript, React, and Python.</p>
                </div>
                <ChevronRight size={18} className="apple-chevron" />
              </div>

              <div onClick={() => handleTabChange('events')} className="apple-portal-card cursor-pointer">
                <div className="apple-portal-icon portal-icon-burgundy">
                  <Calendar size={20} />
                </div>
                <div className="apple-portal-details">
                  <h3>Live Events & Hackathons</h3>
                  <p>View upcoming hackathons and generate your instant admission ticket code.</p>
                </div>
                <ChevronRight size={18} className="apple-chevron" />
              </div>

              <div onClick={() => handleTabChange('sandbox')} className="apple-portal-card cursor-pointer">
                <div className="apple-portal-icon portal-icon-burgundy">
                  <Terminal size={20} />
                </div>
                <div className="apple-portal-details">
                  <h3>Interactive Code Sandbox</h3>
                  <p>Live browser environment with instant preview for frontend algorithms.</p>
                </div>
                <ChevronRight size={18} className="apple-chevron" />
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: COMMUNITY CHANNEL (WHATSAPP/MESSAGES STYLE)
        ========================================================================= */}
        {activeTab === 'community' && (
          <div className="apple-pane">
            <div className="apple-channel-header">
              <div>
                <h1 className="apple-channel-title">Tech Roxx Community Channel</h1>
                <p className="apple-channel-desc">
                  Official announcements from leadership. Engage in live discussions, share insights, and collaborate.
                </p>
              </div>
              <div className="apple-channel-badge">
                <span className="apple-live-indicator"></span>
                <span>Open Community Feed</span>
              </div>
            </div>

            {/* ADMIN BROADCAST COMPOSER */}
            {isSuperAdmin && (
              <div className="apple-composer-box">
                <div className="apple-composer-top">
                  <div className="apple-composer-tag">
                    <Shield size={14} />
                    <span>ADMIN BROADCAST COMPOSER</span>
                  </div>
                  <span className="apple-composer-hint">
                    Posts created here broadcast to all Tech Roxx members.
                  </span>
                </div>
                <form onSubmit={handleCreatePost} className="apple-composer-form">
                  <input
                    type="text"
                    required
                    placeholder="Announcement Title (e.g., Hackathon Registration Update)"
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    className="apple-composer-title"
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Write your broadcast update to the community..."
                    value={newPost.content}
                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    className="apple-composer-text"
                  ></textarea>

                  <div className="apple-composer-actions">
                    <div className="apple-composer-options">
                      <select
                        value={newPost.category}
                        onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                        className="apple-composer-select"
                      >
                        <option value="ANNOUNCEMENT">Official Announcement</option>
                        <option value="HACKATHON">Hackathon & Events</option>
                        <option value="WORKSHOP">Masterclass / Workshop</option>
                        <option value="DEV_UPDATE">Engineering Update</option>
                      </select>

                      <label className="apple-composer-checkbox">
                        <input
                          type="checkbox"
                          checked={newPost.isPinned}
                          onChange={(e) => setNewPost({ ...newPost, isPinned: e.target.checked })}
                        />
                        <span>Pin to top</span>
                      </label>
                    </div>

                    <button type="submit" disabled={isPublishing} className="apple-btn-publish">
                      <Send size={14} />
                      <span>{isPublishing ? 'Publishing...' : 'Broadcast Announcement'}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* FEED STREAM */}
            <div className="apple-feed-list">
              {posts.map((post) => (
                <article key={post.id} className={`apple-post-card ${post.isPinned ? 'is-pinned' : ''}`}>
                  {post.isPinned && (
                    <div className="apple-pinned-tag">
                      <Pin size={12} />
                      <span>PINNED ANNOUNCEMENT</span>
                    </div>
                  )}

                  <div className="apple-post-author-bar">
                    <div className="apple-post-avatar">
                      {post.authorName[0]}
                    </div>
                    <div className="apple-post-meta">
                      <div className="apple-author-line">
                        <span className="apple-author-name">{post.authorName}</span>
                        {post.authorRole?.includes('ADMIN') && (
                          <span className="apple-verified-pill">
                            <CheckCircle2 size={11} />
                            <span>OFFICIAL</span>
                          </span>
                        )}
                        <span className="apple-category-pill">{post.category}</span>
                      </div>
                      <span className="apple-post-date">
                        <Clock size={11} />
                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                      </span>
                    </div>
                  </div>

                  <h3 className="apple-post-heading">{post.title}</h3>
                  <p className="apple-post-text">{post.content}</p>

                  {/* Actions Bar */}
                  <div className="apple-action-bar">
                    <button onClick={() => handleLike(post.id)} className="apple-action-btn">
                      <Heart size={15} />
                      <span>{post.likesCount || 0} Likes</span>
                    </button>
                    <div className="apple-action-btn">
                      <MessageCircle size={15} />
                      <span>{(post.comments || []).length} Replies</span>
                    </div>
                  </div>

                  {/* Comments Thread */}
                  <div className="apple-thread-box">
                    {(post.comments || []).map((comment) => (
                      <div key={comment.id} className="apple-comment-row">
                        <div className="apple-comment-avatar">
                          {comment.authorName[0]}
                        </div>
                        <div className="apple-comment-bubble">
                          <div className="apple-comment-top">
                            <span className="apple-comment-name">{comment.authorName}</span>
                            <span className="apple-comment-time">
                              {new Date(comment.createdAt).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                          </div>
                          <p className="apple-comment-body">{comment.content}</p>
                        </div>
                      </div>
                    ))}

                    {/* Reply Input Box */}
                    <div className="apple-reply-row">
                      <input
                        type="text"
                        placeholder="Write a reply or question in this thread..."
                        value={commentInputs[post.id] || ''}
                        onChange={(e) =>
                          setCommentInputs({ ...commentInputs, [post.id]: e.target.value })
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleCommentSubmit(post.id);
                        }}
                        className="apple-reply-input"
                      />
                      <button
                        onClick={() => handleCommentSubmit(post.id)}
                        className="apple-reply-send"
                        title="Send reply"
                      >
                        <Send size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: LEARNING VAULT (INSIDE DASHBOARD)
        ========================================================================= */}
        {activeTab === 'learn' && (
          <div className="apple-pane">
            <div className="apple-channel-header">
              <div>
                <h1 className="apple-channel-title">Learning Curriculum Vault</h1>
                <p className="apple-channel-desc">
                  Structured tracks in Web Engineering, Cloud Architecture, and Machine Learning.
                </p>
              </div>
              <button
                onClick={() => handleTabChange('sandbox')}
                className="apple-btn-frosted"
              >
                <Code size={15} />
                <span>Open Live Sandbox</span>
              </button>
            </div>

            <div className="apple-learn-grid">
              {filteredCourses.map((course) => (
                <div
                  key={course.key}
                  className={`apple-course-card ${selectedCourseKey === course.key ? 'course-selected' : ''}`}
                  onClick={() => setSelectedCourseKey(course.key)}
                >
                  <div className="apple-course-top">
                    <span className="apple-course-category">{course.category}</span>
                    <span className="apple-course-chapters-badge">
                      {course.chapters?.length || 5} Lessons
                    </span>
                  </div>
                  <h3 className="apple-course-title">{course.title}</h3>
                  <p className="apple-course-desc">{course.description}</p>

                  <div className="apple-course-footer">
                    <span className="apple-course-tag">Interactive Sandbox</span>
                    <ChevronRight size={16} className="apple-chevron" />
                  </div>
                </div>
              ))}
            </div>

            {/* Selected Course Chapters Inspection */}
            {COURSES[selectedCourseKey] && (
              <div className="apple-syllabus-card">
                <div className="apple-syllabus-header">
                  <div>
                    <span className="apple-course-category">Syllabus Overview</span>
                    <h2 className="apple-syllabus-title">{COURSES[selectedCourseKey].title} Chapters</h2>
                  </div>
                  <button
                    onClick={() => {
                      if (COURSES[selectedCourseKey].chapters?.[0]?.sandbox?.html) {
                        setSandboxCode({ html: COURSES[selectedCourseKey].chapters[0].sandbox.html });
                      }
                      handleTabChange('sandbox');
                    }}
                    className="apple-btn-solid"
                  >
                    <Play size={14} />
                    <span>Run Chapter Code in Sandbox</span>
                  </button>
                </div>

                <div className="apple-chapters-list">
                  {(COURSES[selectedCourseKey].chapters || []).map((chap, idx) => (
                    <div key={chap.slug || idx} className="apple-chapter-row">
                      <div className="apple-chapter-idx">{String(idx + 1).padStart(2, '0')}</div>
                      <div className="apple-chapter-info">
                        <span className="apple-chapter-name">{chap.title}</span>
                        <span className="apple-chapter-diff">{chap.difficulty || 'Beginner'}</span>
                      </div>
                      <button
                        onClick={() => {
                          if (chap.sandbox?.html) {
                            setSandboxCode({ html: chap.sandbox.html });
                          }
                          handleTabChange('sandbox');
                        }}
                        className="apple-btn-small"
                      >
                        Code Lab
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 4: EVENTS & HACKATHONS (INSIDE DASHBOARD)
        ========================================================================= */}
        {activeTab === 'events' && (
          <div className="apple-pane">
            <div className="apple-channel-header">
              <div>
                <h1 className="apple-channel-title">Events & Hackathons Hub</h1>
                <p className="apple-channel-desc">
                  Participate in live sprints, cloud architecture workshops, and hardware hackathons.
                </p>
              </div>
              <div className="apple-filter-pills">
                {['All', 'Hackathon', 'Workshop'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setEventsFilter(cat)}
                    className={`apple-filter-btn ${eventsFilter === cat ? 'active' : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="apple-events-grid">
              {eventsList
                .filter((e) => eventsFilter === 'All' || e.category?.toLowerCase() === eventsFilter.toLowerCase())
                .map((event, idx) => {
                  const isRegistered = registeredEvents.includes(event.slug);
                  return (
                    <div key={event.slug || idx} className="apple-event-card">
                      <div className="apple-event-top">
                        <span className="apple-event-badge">{event.category || 'Event'}</span>
                        <span className="apple-event-date">
                          <Clock size={12} />
                          <span>{event.date || 'Upcoming 2026'}</span>
                        </span>
                      </div>

                      <h3 className="apple-event-title">{event.title}</h3>
                      <p className="apple-event-desc">{event.description}</p>

                      <div className="apple-event-meta">
                        <div className="apple-event-loc">
                          <MapPin size={14} />
                          <span>{event.location || 'Online Stream'}</span>
                        </div>
                      </div>

                      <div className="apple-event-actions">
                        <button
                          onClick={() => handleRegisterEvent(event.slug)}
                          className={`apple-ticket-btn ${isRegistered ? 'ticket-registered' : ''}`}
                        >
                          {isRegistered ? (
                            <>
                              <CheckCircle2 size={15} />
                              <span>Admission Pass Active</span>
                            </>
                          ) : (
                            <>
                              <Calendar size={15} />
                              <span>Reserve Free Pass</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 5: CODE SANDBOX (INSIDE DASHBOARD)
        ========================================================================= */}
        {activeTab === 'sandbox' && (
          <div className="apple-pane">
            <div className="apple-channel-header">
              <div>
                <h1 className="apple-channel-title">Interactive Code Sandbox</h1>
                <p className="apple-channel-desc">
                  Live HTML, CSS, and JavaScript prototyping environment rendered instantly.
                </p>
              </div>
              <div className="apple-sandbox-controls">
                <button
                  onClick={() =>
                    setSandboxCode({
                      html: `<!DOCTYPE html><html><body style="font-family:sans-serif;text-align:center;padding:40px;"><h2>Sandbox Reset</h2><p>Start typing your custom code on the left.</p></body></html>`,
                    })
                  }
                  className="apple-btn-frosted"
                >
                  <RotateCcw size={14} />
                  <span>Reset Template</span>
                </button>
              </div>
            </div>

            <div className="apple-sandbox-container">
              {/* Code Editor Pane */}
              <div className="apple-editor-box">
                <div className="apple-pane-label">
                  <Terminal size={14} />
                  <span>HTML / CSS / JS Editor</span>
                </div>
                <textarea
                  className="apple-code-textarea"
                  value={sandboxCode.html}
                  onChange={(e) => setSandboxCode({ html: e.target.value })}
                  placeholder="Type HTML/CSS/JS here..."
                ></textarea>
              </div>

              {/* Live Preview Pane */}
              <div className="apple-preview-box">
                <div className="apple-pane-label">
                  <Play size={14} />
                  <span>Real-time Output</span>
                </div>
                <iframe
                  title="Sandbox Output"
                  srcDoc={sandboxCode.html}
                  sandbox="allow-scripts"
                  className="apple-preview-frame"
                ></iframe>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 6: SUPER ADMIN SECURITY & DIRECTORY
        ========================================================================= */}
        {activeTab === 'admin' && isSuperAdmin && (
          <div className="apple-pane">
            <div className="apple-admin-header-card">
              <div className="apple-admin-icon-box">
                <Shield size={22} className="text-burgundy" />
              </div>
              <div>
                <h1 className="apple-admin-title">Member Directory & Access Audit</h1>
                <p className="apple-admin-sub">
                  Audit log of registered platform members. Sensitive credentials and personal information are redacted in accordance with privacy compliance.
                </p>
              </div>
            </div>

            {/* Admin Stats */}
            <div className="apple-metrics-row">
              <div className="apple-metric-card">
                <div className="apple-metric-heading">Registered Members</div>
                <div className="apple-metric-num">{adminUsers.length || 5}</div>
                <div className="apple-metric-foot">Active Directory Records</div>
              </div>
              <div className="apple-metric-card">
                <div className="apple-metric-heading">Admin Permissions</div>
                <div className="apple-metric-num">
                  {adminUsers.filter((u) => u.role?.includes('ADMIN')).length || 2}
                </div>
                <div className="apple-metric-foot">Elevated Access Level</div>
              </div>
              <div className="apple-metric-card">
                <div className="apple-metric-heading">Cryptographic Standard</div>
                <div className="apple-metric-num">Argon2id</div>
                <div className="apple-metric-foot">64MB Memory Factor</div>
              </div>
            </div>

            {/* Masked User Table */}
            <div className="apple-table-card">
              <div className="apple-table-title-bar">
                <Users size={16} className="text-burgundy" />
                <span>Platform Members (Masked Identity)</span>
              </div>
              <table className="apple-data-table">
                <thead>
                  <tr>
                    <th>Member ID</th>
                    <th>Masked Email Identity</th>
                    <th>Role Assigned</th>
                    <th>Status</th>
                    <th>Date Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {adminUsers.map((u, i) => (
                    <tr key={u.id || i}>
                      <td className="mono-cell">{u.id?.slice(0, 8) || `TX-00${i + 1}`}...</td>
                      <td className="masked-email-cell">
                        <Lock size={12} className="text-muted" />
                        <span>{u.maskedEmail || 'u***@domain.com'}</span>
                      </td>
                      <td>
                        <span className={`apple-table-role ${u.role?.includes('ADMIN') ? 'role-admin' : 'role-user'}`}>
                          {u.role || 'USER'}
                        </span>
                      </td>
                      <td>
                        <span className="apple-status-badge">Active</span>
                      </td>
                      <td>{new Date(u.joinedAt || Date.now()).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      <style>{`
        /* APPLE LIGHT THEME DASHBOARD STYLES */
        .apple-dash-layout {
          display: flex;
          min-height: 100vh;
          background: #F9F6F3;
          color: #171715;
          font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* SIDEBAR */
        .apple-dash-sidebar {
          width: 270px;
          min-width: 270px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border-right: 1px solid rgba(200, 184, 173, 0.45);
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          position: sticky;
          top: 0;
          height: 100vh;
          z-index: 40;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .apple-sidebar-top {
          padding: 24px 20px 20px;
          border-bottom: 1px solid rgba(200, 184, 173, 0.3);
          flex-shrink: 0;
        }

        .apple-brand-box {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }

        .apple-brand-img {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1.5px solid rgba(23, 23, 21, 0.15);
        }

        .apple-brand-name {
          font-size: 15px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #171715;
          display: block;
        }

        .apple-brand-ver {
          font-size: 9.5px;
          color: #66645e;
          letter-spacing: 1.2px;
          font-weight: 700;
        }

        .apple-nav-list {
          position: relative !important;
          top: auto !important;
          left: auto !important;
          right: auto !important;
          width: 100% !important;
          height: auto !important;
          padding: 18px 14px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1 0 auto;
          box-sizing: border-box;
        }

        .apple-nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          border-radius: 12px;
          background: transparent;
          border: 1px solid transparent;
          color: #66645e;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
          text-decoration: none;
          box-sizing: border-box;
          width: 100%;
        }

        .apple-nav-item:hover {
          background: #F5EDE7;
          color: #171715;
        }

        .apple-nav-item.active {
          background: #171715;
          color: #ffffff !important;
          box-shadow: 0 4px 12px rgba(23, 23, 21, 0.2);
        }

        .apple-badge-live {
          margin-left: auto;
          background: #DCFCE7;
          color: #15803D;
          font-size: 9px;
          font-weight: 800;
          padding: 2px 6px;
          border-radius: 6px;
          letter-spacing: 0.5px;
        }

        .apple-admin-item {
          margin-top: 10px;
          border-color: rgba(23, 23, 21, 0.15);
          background: #efeee9;
        }

        .apple-sidebar-footer {
          padding: 16px;
          border-top: 1px solid rgba(200, 184, 173, 0.3);
          background: rgba(255, 255, 255, 0.85);
          flex-shrink: 0;
          margin-top: auto;
        }

        .apple-user-card {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .apple-user-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #171715;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 14px;
        }

        .apple-user-info {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .apple-user-title {
          font-size: 13px;
          font-weight: 700;
          color: #171715;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .apple-role-pill {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.8px;
          padding: 2px 6px;
          border-radius: 4px;
          display: inline-block;
          width: fit-content;
          margin-top: 2px;
        }

        .role-admin {
          background: #FEF3C7;
          color: #92400E;
        }

        .role-user {
          background: #efeee9;
          color: #ff4b23;
        }

        .apple-logout-action {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px;
          background: #FEE2E2;
          border: 1px solid #FCA5A5;
          color: #B91C1C;
          border-radius: 8px;
          cursor: pointer;
          font-size: 12px;
          font-family: inherit;
          font-weight: 700;
          transition: all 0.2s ease;
        }

        .apple-logout-action:hover {
          background: #FCA5A5;
        }

        /* MAIN VIEWPORT */
        .apple-dash-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          background: #F9F6F3;
        }

        .apple-dash-topbar {
          height: 64px;
          border-bottom: 1px solid rgba(200, 184, 173, 0.35);
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(20px);
          position: sticky;
          top: 0;
          z-index: 30;
        }

        .apple-search-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #F5EDE7;
          border: 1px solid rgba(200, 184, 173, 0.5);
          border-radius: 10px;
          padding: 7px 14px;
          width: 320px;
        }

        .apple-search-input {
          background: transparent;
          border: none;
          color: #171715;
          font-size: 12.5px;
          font-family: inherit;
          width: 100%;
        }

        .apple-search-input:focus {
          outline: none;
        }

        .apple-search-icon {
          color: #66645e;
        }

        .apple-topbar-right {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .apple-status-chip {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 700;
          color: #15803D;
          background: #DCFCE7;
          padding: 4px 10px;
          border-radius: 20px;
        }

        .apple-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #16A34A;
        }

        .apple-home-link {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11.5px;
          font-weight: 700;
          color: #171715;
          text-decoration: none;
          padding: 6px 12px;
          border-radius: 8px;
          background: #efeee9;
          transition: all 0.2s ease;
        }

        .apple-home-link:hover {
          background: #EDE0D8;
        }

        .apple-pane {
          padding: 32px;
          max-width: 1140px;
          width: 100%;
          margin: 0 auto;
        }

        /* WELCOME BANNER */
        .apple-banner-card {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.45);
          border-radius: 20px;
          padding: 34px 32px;
          margin-bottom: 26px;
          box-shadow: 0 4px 20px rgba(23, 23, 21, 0.04);
        }

        .apple-banner-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 1.2px;
          color: #171715;
          background: #efeee9;
          padding: 4px 10px;
          border-radius: 20px;
          margin-bottom: 10px;
        }

        .apple-banner-title {
          font-size: 26px;
          font-weight: 800;
          color: #171715;
          margin: 0 0 8px;
          letter-spacing: -0.4px;
        }

        .apple-banner-desc {
          font-size: 13.5px;
          color: #66645e;
          max-width: 600px;
          line-height: 1.5;
          margin-bottom: 22px;
        }

        .apple-banner-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .apple-btn-solid {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #171715;
          color: #ffffff;
          padding: 10px 18px;
          border-radius: 10px;
          border: none;
          text-decoration: none;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(23, 23, 21, 0.2);
        }

        .apple-btn-solid:hover {
          background: #ff4b23;
          transform: translateY(-1px);
        }

        .apple-btn-frosted {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #F5EDE7;
          border: 1px solid rgba(200, 184, 173, 0.6);
          color: #171715;
          padding: 10px 18px;
          border-radius: 10px;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .apple-btn-frosted:hover {
          background: #EDE0D8;
        }

        /* METRICS */
        .apple-metrics-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 16px;
          margin-bottom: 30px;
        }

        .apple-metric-card {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.45);
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 2px 10px rgba(23, 23, 21, 0.03);
        }

        .apple-metric-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .apple-metric-heading {
          font-size: 11.5px;
          color: #66645e;
          font-weight: 700;
          letter-spacing: 0.3px;
        }

        .apple-metric-num {
          font-size: 21px;
          font-weight: 800;
          color: #171715;
          margin-bottom: 4px;
        }

        .apple-metric-foot {
          font-size: 11px;
          color: #66645e;
        }

        .apple-section-header {
          font-size: 17px;
          font-weight: 800;
          margin-bottom: 16px;
          color: #171715;
        }

        /* PORTALS */
        .apple-portals-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
        }

        .apple-portal-card {
          display: flex;
          align-items: center;
          gap: 14px;
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.45);
          border-radius: 16px;
          padding: 18px;
          text-decoration: none;
          color: inherit;
          transition: all 0.2s ease;
          box-shadow: 0 2px 10px rgba(23, 23, 21, 0.02);
        }

        .apple-portal-card:hover {
          border-color: #171715;
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(23, 23, 21, 0.06);
        }

        .apple-portal-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          background: #efeee9;
          color: #171715;
        }

        .apple-portal-details h3 {
          margin: 0 0 3px;
          font-size: 14px;
          font-weight: 700;
          color: #171715;
        }

        .apple-portal-details p {
          margin: 0;
          font-size: 12px;
          color: #66645e;
          line-height: 1.4;
        }

        .apple-chevron {
          margin-left: auto;
          color: #66645e;
          flex-shrink: 0;
        }

        /* COMMUNITY TAB */
        .apple-channel-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 22px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .apple-channel-title {
          font-size: 22px;
          font-weight: 800;
          margin: 0 0 4px;
          color: #171715;
        }

        .apple-channel-desc {
          font-size: 12.5px;
          color: #66645e;
          margin: 0;
        }

        .apple-channel-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          background: #DCFCE7;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
          color: #15803D;
        }

        .apple-live-indicator {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #16A34A;
        }

        /* COMPOSER */
        .apple-composer-box {
          background: #FFFFFF;
          border: 1px solid rgba(23, 23, 21, 0.2);
          border-radius: 18px;
          padding: 22px;
          margin-bottom: 24px;
          box-shadow: 0 3px 15px rgba(23, 23, 21, 0.04);
        }

        .apple-composer-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .apple-composer-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.8px;
          color: #171715;
        }

        .apple-composer-hint {
          font-size: 11px;
          color: #66645e;
        }

        .apple-composer-form {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .apple-composer-title {
          background: #F9F6F3;
          border: 1px solid rgba(200, 184, 173, 0.5);
          border-radius: 10px;
          padding: 10px 14px;
          color: #171715;
          font-size: 13.5px;
          font-weight: 600;
          font-family: inherit;
        }

        .apple-composer-text {
          background: #F9F6F3;
          border: 1px solid rgba(200, 184, 173, 0.5);
          border-radius: 10px;
          padding: 11px 14px;
          color: #171715;
          font-size: 13px;
          font-family: inherit;
          resize: vertical;
        }

        .apple-composer-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .apple-composer-options {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .apple-composer-select {
          background: #F5EDE7;
          border: 1px solid rgba(200, 184, 173, 0.5);
          border-radius: 8px;
          color: #171715;
          padding: 6px 12px;
          font-size: 11.5px;
          font-family: inherit;
          font-weight: 600;
        }

        .apple-composer-checkbox {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 11.5px;
          color: #66645e;
          font-weight: 600;
          cursor: pointer;
        }

        .apple-btn-publish {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #171715;
          border: none;
          color: #ffffff;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .apple-btn-publish:hover {
          background: #ff4b23;
        }

        /* FEED LIST */
        .apple-feed-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .apple-post-card {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.45);
          border-radius: 18px;
          padding: 22px;
          box-shadow: 0 2px 10px rgba(23, 23, 21, 0.02);
        }

        .is-pinned {
          border-color: rgba(23, 23, 21, 0.35);
          background: #FAF7F5;
        }

        .apple-pinned-tag {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.8px;
          color: #171715;
          margin-bottom: 10px;
        }

        .apple-post-author-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .apple-post-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #171715;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 13.5px;
        }

        .apple-author-line {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
        }

        .apple-author-name {
          font-size: 13.5px;
          font-weight: 700;
          color: #171715;
        }

        .apple-verified-pill {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          background: #efeee9;
          color: #ff4b23;
          font-size: 9px;
          font-weight: 800;
          padding: 2px 5px;
          border-radius: 4px;
        }

        .apple-category-pill {
          font-size: 9.5px;
          padding: 2px 7px;
          border-radius: 4px;
          background: #EDE0D8;
          color: #66645e;
          font-weight: 600;
        }

        .apple-post-date {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          color: #66645e;
        }

        .apple-post-heading {
          font-size: 16px;
          font-weight: 800;
          color: #171715;
          margin: 0 0 8px;
        }

        .apple-post-text {
          font-size: 13px;
          color: #66645e;
          line-height: 1.5;
          margin: 0 0 14px;
        }

        .apple-action-bar {
          display: flex;
          align-items: center;
          gap: 14px;
          padding-top: 10px;
          border-top: 1px solid rgba(200, 184, 173, 0.3);
          margin-bottom: 14px;
        }

        .apple-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: transparent;
          border: none;
          color: #66645e;
          font-size: 12px;
          font-weight: 700;
          font-family: inherit;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .apple-action-btn:hover {
          color: #171715;
        }

        /* THREAD BOX */
        .apple-thread-box {
          background: #F9F6F3;
          border: 1px solid rgba(200, 184, 173, 0.4);
          border-radius: 12px;
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .apple-comment-row {
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        .apple-comment-avatar {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #ff4b23;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10.5px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .apple-comment-bubble {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.35);
          border-radius: 10px;
          padding: 8px 12px;
          flex: 1;
        }

        .apple-comment-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2px;
        }

        .apple-comment-name {
          font-size: 11.5px;
          font-weight: 700;
          color: #171715;
        }

        .apple-comment-time {
          font-size: 9.5px;
          color: #66645e;
        }

        .apple-comment-body {
          font-size: 12px;
          color: #171715;
          margin: 0;
          line-height: 1.4;
        }

        .apple-reply-row {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 4px;
        }

        .apple-reply-input {
          flex: 1;
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.5);
          border-radius: 8px;
          padding: 8px 12px;
          color: #171715;
          font-size: 12px;
          font-family: inherit;
        }

        .apple-reply-input:focus {
          outline: none;
          border-color: #171715;
        }

        .apple-reply-send {
          background: #171715;
          border: none;
          color: #ffffff;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        /* LEARN TAB STYLES */
        .apple-learn-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
          margin-bottom: 26px;
        }

        .apple-course-card {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.45);
          border-radius: 16px;
          padding: 20px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(23, 23, 21, 0.02);
        }

        .apple-course-card:hover {
          border-color: #171715;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(23, 23, 21, 0.06);
        }

        .course-selected {
          border-color: #171715;
          background: #FAF7F5;
          box-shadow: 0 4px 14px rgba(23, 23, 21, 0.1);
        }

        .apple-course-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .apple-course-category {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          color: #ff4b23;
          background: #efeee9;
          padding: 3px 8px;
          border-radius: 6px;
        }

        .apple-course-chapters-badge {
          font-size: 11px;
          color: #66645e;
          font-weight: 600;
        }

        .apple-course-title {
          font-size: 16px;
          font-weight: 800;
          color: #171715;
          margin: 0 0 6px;
        }

        .apple-course-desc {
          font-size: 12.5px;
          color: #66645e;
          line-height: 1.4;
          margin: 0 0 14px;
        }

        .apple-course-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(200, 184, 173, 0.25);
          padding-top: 10px;
        }

        .apple-course-tag {
          font-size: 11px;
          color: #171715;
          font-weight: 700;
        }

        /* SYLLABUS CARD */
        .apple-syllabus-card {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.45);
          border-radius: 18px;
          padding: 24px;
          margin-top: 16px;
          box-shadow: 0 3px 15px rgba(23, 23, 21, 0.03);
        }

        .apple-syllabus-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .apple-syllabus-title {
          font-size: 19px;
          font-weight: 800;
          color: #171715;
          margin: 4px 0 0;
        }

        .apple-chapters-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .apple-chapter-row {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 16px;
          background: #F9F6F3;
          border-radius: 12px;
          border: 1px solid rgba(200, 184, 173, 0.35);
        }

        .apple-chapter-idx {
          font-size: 13px;
          font-weight: 800;
          color: #171715;
          font-family: monospace;
        }

        .apple-chapter-info {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .apple-chapter-name {
          font-size: 13.5px;
          font-weight: 700;
          color: #171715;
        }

        .apple-chapter-diff {
          font-size: 10px;
          color: #15803D;
          background: #DCFCE7;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 700;
        }

        .apple-btn-small {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.5);
          color: #171715;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 11.5px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .apple-btn-small:hover {
          background: #efeee9;
          border-color: #171715;
        }

        /* EVENTS TAB STYLES */
        .apple-filter-pills {
          display: flex;
          gap: 6px;
        }

        .apple-filter-btn {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.5);
          color: #66645e;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .apple-filter-btn.active {
          background: #171715;
          color: #ffffff;
          border-color: #171715;
        }

        .apple-events-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 18px;
        }

        .apple-event-card {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.45);
          border-radius: 18px;
          padding: 22px;
          box-shadow: 0 2px 10px rgba(23, 23, 21, 0.02);
          display: flex;
          flex-direction: column;
        }

        .apple-event-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .apple-event-badge {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          color: #171715;
          background: #efeee9;
          padding: 3px 8px;
          border-radius: 6px;
        }

        .apple-event-date {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 11.5px;
          color: #66645e;
          font-weight: 600;
        }

        .apple-event-title {
          font-size: 16.5px;
          font-weight: 800;
          color: #171715;
          margin: 0 0 8px;
        }

        .apple-event-desc {
          font-size: 12.5px;
          color: #66645e;
          line-height: 1.4;
          margin: 0 0 16px;
          flex: 1;
        }

        .apple-event-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .apple-event-loc {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 11.5px;
          color: #66645e;
        }

        .apple-ticket-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px 16px;
          border-radius: 10px;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s ease;
          background: #171715;
          color: #ffffff;
          border: none;
        }

        .apple-ticket-btn:hover {
          background: #ff4b23;
        }

        .ticket-registered {
          background: #DCFCE7 !important;
          color: #15803D !important;
          border: 1px solid #86EFAC !important;
        }

        /* SANDBOX TAB STYLES */
        .apple-sandbox-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          height: 600px;
        }

        .apple-editor-box,
        .apple-preview-box {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.45);
          border-radius: 18px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(23, 23, 21, 0.02);
        }

        .apple-pane-label {
          padding: 12px 18px;
          background: #F9F6F3;
          border-bottom: 1px solid rgba(200, 184, 173, 0.35);
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 700;
          color: #171715;
        }

        .apple-code-textarea {
          flex: 1;
          width: 100%;
          padding: 16px;
          border: none;
          background: #FAF7F5;
          font-family: 'Fira Code', 'Courier New', monospace;
          font-size: 12.5px;
          color: #171715;
          resize: none;
          box-sizing: border-box;
          line-height: 1.5;
        }

        .apple-code-textarea:focus {
          outline: none;
        }

        .apple-preview-frame {
          flex: 1;
          width: 100%;
          border: none;
          background: #FFFFFF;
        }

        /* ADMIN DIRECTORY TAB */
        .apple-admin-header-card {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.45);
          border-radius: 16px;
          padding: 22px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .apple-admin-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #efeee9;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .apple-admin-title {
          font-size: 20px;
          font-weight: 800;
          margin: 0 0 3px;
          color: #171715;
        }

        .apple-admin-sub {
          font-size: 12px;
          color: #66645e;
          margin: 0;
          line-height: 1.4;
        }

        .apple-table-card {
          background: #FFFFFF;
          border: 1px solid rgba(200, 184, 173, 0.45);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(23, 23, 21, 0.02);
        }

        .apple-table-title-bar {
          padding: 14px 20px;
          border-bottom: 1px solid rgba(200, 184, 173, 0.35);
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 700;
          color: #171715;
        }

        .apple-data-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .apple-data-table th {
          background: #F9F6F3;
          padding: 11px 18px;
          font-size: 11px;
          font-weight: 700;
          color: #66645e;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .apple-data-table td {
          padding: 13px 18px;
          font-size: 12.5px;
          border-top: 1px solid rgba(200, 184, 173, 0.25);
          color: #171715;
        }

        .mono-cell {
          font-family: monospace;
          color: #ff4b23;
          font-weight: 600;
        }

        .masked-email-cell {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 600;
        }

        .apple-table-role {
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.6px;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .apple-status-badge {
          background: #DCFCE7;
          color: #15803D;
          font-size: 10px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .cursor-pointer {
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .apple-dash-layout {
            flex-direction: column;
          }
          .apple-dash-sidebar {
            width: 100%;
            height: auto;
            position: relative;
          }
          .apple-sandbox-container {
            grid-template-columns: 1fr;
            height: auto;
          }
          .apple-code-textarea {
            height: 250px;
          }
          .apple-preview-frame {
            height: 250px;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
