'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Users,
  MessageSquare,
  Search,
  PlusCircle,
  ThumbsUp,
  Send,
  UserCheck,
  GraduationCap,
  Sparkles,
  X,
  Trophy,
  Gamepad2,
  Utensils,
  Camera,
  Rocket,
  Hash,
  UserPlus,
  CheckCircle2,
  Star
} from 'lucide-react';
import { ForumCategory, ForumPost, Mentor, CommunityGroup } from '@/models/Community';

interface CommunitySectionProps {
  studentName?: string;
  studentUniversity?: string;
}

export const CommunitySection: React.FC<CommunitySectionProps> = ({
  studentName = 'Estudiante',
  studentUniversity = 'Universidad Autónoma de Yucatán (UADY)',
}) => {
  const [activeTab, setActiveTab] = useState<'forum' | 'interest' | 'university' | 'mentors'>('forum');

  // Forum Posts State
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [forumCategory, setForumCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCreatePostOpen, setIsCreatePostOpen] = useState<boolean>(false);

  // New Post State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ForumPost['category']>('general');
  const [newContent, setNewContent] = useState('');
  const [newTagInput, setNewTagInput] = useState('');

  // Comment State
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');

  // Community Groups State
  const [interestGroups, setInterestGroups] = useState<CommunityGroup[]>([]);
  const [universityGroups, setUniversityGroups] = useState<CommunityGroup[]>([]);
  const [currentStudentId, setCurrentStudentId] = useState<string>('');

  // Mentors State
  const [mentors, setMentors] = useState<Mentor[]>([]);

  // Fetch Forum Posts
  const fetchPosts = async () => {
    try {
      const params = new URLSearchParams();
      params.append('type', 'posts');
      if (forumCategory !== 'all') params.append('category', forumCategory);
      if (searchQuery) params.append('q', searchQuery);

      const res = await fetch(`/api/community?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setPosts(data.posts);
      }
    } catch (e) {
      console.error('Error fetching posts:', e);
    }
  };

  // Fetch Community Groups
  const fetchGroups = async () => {
    try {
      const res = await fetch('/api/community?type=groups');
      const data = await res.json();
      if (data.success) {
        setInterestGroups(data.groups.filter((g: CommunityGroup) => g.type === 'interest'));
        setUniversityGroups(data.groups.filter((g: CommunityGroup) => g.type === 'university'));
        if (data.currentStudentId) setCurrentStudentId(data.currentStudentId);
      }
    } catch (e) {
      console.error('Error fetching groups:', e);
    }
  };

  // Fetch Mentors
  const fetchMentors = async () => {
    try {
      const res = await fetch('/api/community?type=mentors');
      const data = await res.json();
      if (data.success) {
        setMentors(data.mentors);
      }
    } catch (e) {
      console.error('Error fetching mentors:', e);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchPosts();
      void fetchGroups();
      void fetchMentors();
    }, 0);

    return () => window.clearTimeout(timer);
  // The filters, rather than the function identity, determine when to refetch.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forumCategory, searchQuery]);

  // Handle Create Post
  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    try {
      const tags = newTagInput.split(',').map(t => t.trim()).filter(Boolean);
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: studentName,
          authorUniversity: studentUniversity,
          category: newCategory,
          title: newTitle.trim(),
          content: newContent.trim(),
          tags
        }),
      });
      const data = await res.json();
      if (data.success) {
        setNewTitle('');
        setNewContent('');
        setNewTagInput('');
        setIsCreatePostOpen(false);
        fetchPosts();
      }
    } catch (err) {
      console.error('Error creating post:', err);
    }
  };

  // Handle Add Comment
  const handleAddComment = async (postId: string) => {
    if (!newCommentText.trim()) return;

    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'comment',
          postId,
          comment: {
            authorName: studentName,
            authorUniversity: studentUniversity,
            content: newCommentText.trim()
          }
        }),
      });
      const data = await res.json();
      if (data.success) {
        setNewCommentText('');
        fetchPosts();
      }
    } catch (e) {
      console.error('Error adding comment:', e);
    }
  };

  // Handle Toggle Join Group
  const handleToggleJoinGroup = async (groupId: string) => {
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'join-group',
          groupId
        }),
      });
      const data = await res.json();
      if (data.success) {
        fetchGroups();
      }
    } catch (e) {
      console.error('Error joining group:', e);
    }
  };

  const renderGroupIcon = (iconName: string) => {
    switch (iconName) {
      case 'Trophy': return <Trophy className="h-6 w-6 text-amber-400" />;
      case 'Gamepad2': return <Gamepad2 className="h-6 w-6 text-indigo-400" />;
      case 'Utensils': return <Utensils className="h-6 w-6 text-emerald-400" />;
      case 'Camera': return <Camera className="h-6 w-6 text-rose-400" />;
      case 'Rocket': return <Rocket className="h-6 w-6 text-sky-400" />;
      default: return <GraduationCap className="h-6 w-6 text-[#f5b800]" />;
    }
  };

  return (
    <section className="space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-[#1b2a4a] via-[#16233d] to-[#0f172a] p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-64 h-64 bg-[#f5b800]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-[#f5b800] text-xs font-bold border border-amber-500/30">
              <Users className="h-3.5 w-3.5" />
              <span>Red Estudiantil Nidus</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Comunidad Universitaria
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Conéctate con estudiantes de tu misma universidad o grupos con tus mismos pasatiempos. Comparte vivienda, grupos de estudio, eventos y datos locales.
            </p>
          </div>

          <button
            onClick={() => setIsCreatePostOpen(true)}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#f5b800] text-[#1b2a4a] font-extrabold text-sm shadow-lg shadow-amber-500/20 hover:brightness-110 active:scale-95 transition-all"
          >
            <PlusCircle className="h-5 w-5" />
            <span>Crear Publicación</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-700/60 pt-4">
          <button
            onClick={() => setActiveTab('forum')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'forum'
                ? 'bg-white text-[#1b2a4a] shadow-md'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            <span>Foro General</span>
          </button>

          <button
            onClick={() => setActiveTab('interest')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'interest'
                ? 'bg-[#f5b800] text-[#1b2a4a] shadow-md'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>Comunidades por Interés</span>
          </button>

          <button
            onClick={() => setActiveTab('university')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'university'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            <span>Comunidades Universitarias</span>
          </button>

          <button
            onClick={() => setActiveTab('mentors')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'mentors'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <UserCheck className="h-4 w-4" />
            <span>Mentores Estudiantiles</span>
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-sm flex items-center gap-3">
        <Search className="h-4 w-4 text-slate-400 shrink-0" />
        <input
          type="text"
          placeholder="Buscar publicaciones, etiquetas, grupos o universidades..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-slate-600">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* TAB 1: FORO GENERAL */}
      {activeTab === 'forum' && (
        <div className="space-y-6">
          {/* Categories bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {[
              { id: 'all', label: 'Todos los Temas' },
              { id: 'general', label: '💬 Discusión General' },
              { id: 'housing', label: '🏠 Vivienda & Roomies' },
              { id: 'academics', label: '📖 Académico & Tareas' },
              { id: 'events', label: '🎉 Eventos & Fiestas' },
              { id: 'qa', label: '❓ Preguntas & Consejos' },
              { id: 'transport', label: '🚌 Transporte Va-y-Ven' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setForumCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                  forumCategory === cat.id
                    ? 'bg-[#1b2a4a] text-[#f5b800] shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Posts List */}
          {posts.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center space-y-3">
              <MessageSquare className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="text-lg font-bold text-slate-800">No hay publicaciones encontradas</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Sé el primero en iniciar una conversación en el foro de la comunidad.
              </p>
              <button
                onClick={() => setIsCreatePostOpen(true)}
                className="mt-2 px-4 py-2 rounded-xl bg-[#f5b800] text-[#1b2a4a] text-xs font-bold"
              >
                Crear Publicación
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm space-y-4 hover:shadow-md transition-all">
                  {/* Author Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1b2a4a] text-[#f5b800] font-black text-sm">
                        {post.authorName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-slate-900">{post.authorName}</p>
                        <p className="text-[11px] text-slate-500 font-medium">
                          {post.authorUniversity} {post.authorDegree ? `• ${post.authorDegree}` : ''}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 border border-amber-200/50 uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>

                  {/* Post Body */}
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">{post.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">{post.content}</p>
                  </div>

                  {/* Tags */}
                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {post.tags.map((t, idx) => (
                        <span key={idx} className="flex items-center gap-0.5 text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                          <Hash className="h-2.5 w-2.5" />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Actions & Comments Footer */}
                  <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1.5 hover:text-[#1b2a4a] font-bold">
                        <ThumbsUp className="h-4 w-4 text-slate-400" />
                        <span>{post.likes} Me gusta</span>
                      </button>

                      <button
                        onClick={() => setActiveCommentPostId(activeCommentPostId === post.id ? null : post.id)}
                        className="flex items-center gap-1.5 hover:text-[#1b2a4a] font-bold"
                      >
                        <MessageSquare className="h-4 w-4 text-slate-400" />
                        <span>{post.comments.length} Comentarios</span>
                      </button>
                    </div>

                    <span className="text-[10px] text-slate-400">
                      {new Date(post.createdAt).toLocaleDateString('es-MX')}
                    </span>
                  </div>

                  {/* Comments Expansion */}
                  {activeCommentPostId === post.id && (
                    <div className="border-t border-slate-100 pt-4 space-y-3 bg-slate-50/50 p-4 rounded-xl">
                      {/* Comments list */}
                      <div className="space-y-2">
                        {post.comments.map((comm) => (
                          <div key={comm.id} className="rounded-xl bg-white p-3 border border-slate-100 text-xs space-y-1">
                            <div className="flex items-center justify-between font-bold text-slate-900">
                              <span>{comm.authorName} <span className="text-[10px] text-slate-400 font-normal">({comm.authorUniversity})</span></span>
                              <span className="text-[10px] text-slate-400 font-normal">{comm.createdAt}</span>
                            </div>
                            <p className="text-slate-600">{comm.content}</p>
                          </div>
                        ))}
                      </div>

                      {/* Add comment input */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Escribe una respuesta..."
                          value={newCommentText}
                          onChange={(e) => setNewCommentText(e.target.value)}
                          className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#1b2a4a]"
                        />
                        <button
                          onClick={() => handleAddComment(post.id)}
                          className="px-4 py-2 rounded-xl bg-[#1b2a4a] text-[#f5b800] text-xs font-bold hover:bg-slate-800"
                        >
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: COMUNIDADES POR INTERÉS */}
      {activeTab === 'interest' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {interestGroups.map((grp) => {
            const isMember = grp.members.includes(currentStudentId);
            return (
              <div key={grp.id} className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                {/* Banner Header */}
                <div className={`h-24 bg-gradient-to-r ${grp.bannerGradient} p-4 flex items-start justify-between text-white relative`}>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-white/20 backdrop-blur-md">
                      {renderGroupIcon(grp.iconName)}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base leading-tight drop-shadow-sm">{grp.name}</h3>
                      <p className="text-[11px] text-white/80 font-medium">{grp.memberCount} miembros activos</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 space-y-4 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-slate-600 leading-relaxed">{grp.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {grp.tags.map((tag, idx) => (
                        <span key={idx} className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Join Action */}
                  <button
                    onClick={() => handleToggleJoinGroup(grp.id)}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                      isMember
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                        : 'bg-[#1b2a4a] text-[#f5b800] hover:bg-slate-800 shadow-sm'
                    }`}
                  >
                    {isMember ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Miembro de la comunidad</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4" />
                        <span>Unirme a esta comunidad</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: COMUNIDADES UNIVERSITARIAS */}
      {activeTab === 'university' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universityGroups.map((grp) => {
            const isMember = grp.members.includes(currentStudentId);
            return (
              <div key={grp.id} className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                {/* Banner */}
                <div className={`h-24 bg-gradient-to-r ${grp.bannerGradient} p-4 flex items-center gap-3 text-white`}>
                  <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-md">
                    <GraduationCap className="h-7 w-7 text-[#f5b800]" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base leading-tight">{grp.name}</h3>
                    <p className="text-xs text-white/80 font-semibold">{grp.memberCount} estudiantes registrados</p>
                  </div>
                </div>

                <div className="p-5 flex-1 space-y-4 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-slate-600 leading-relaxed">{grp.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {grp.tags.map((tag, idx) => (
                        <span key={idx} className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleJoinGroup(grp.id)}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                      isMember
                        ? 'bg-indigo-50 text-indigo-900 border border-indigo-200 hover:bg-indigo-100'
                        : 'bg-[#1b2a4a] text-[#f5b800] hover:bg-slate-800 shadow-sm'
                    }`}
                  >
                    {isMember ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Universidad Vinculada</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4" />
                        <span>Unirme a mi Universidad</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: MENTORES ESTUDIANTILES */}
      {activeTab === 'mentors' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mentors.map((men) => (
            <div key={men.id} className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm space-y-4 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="flex items-start gap-4">
                <Image src={men.avatar} alt={men.name} width={56} height={56} className="h-14 w-14 rounded-2xl object-cover shadow-sm border border-slate-200" />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-base text-slate-900">{men.name}</h3>
                    <span className="flex items-center gap-0.5 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                      <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                      <span>{men.rating}</span>
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#1b2a4a]">
                    {men.university} • {men.degree} ({men.semester})
                  </p>
                  <p className="text-[11px] text-slate-500">Origen: {men.hometown}</p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                &ldquo;{men.bio}&rdquo;
              </p>

              <div className="space-y-3 border-t border-slate-100 pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {men.topics.map((top, idx) => (
                    <span key={idx} className="rounded-md bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-900 border border-amber-200/60">
                      {top}
                    </span>
                  ))}
                </div>

                <a
                  href={`mailto:${men.contactEmail}`}
                  className="w-full py-2.5 rounded-xl bg-[#1b2a4a] text-[#f5b800] font-bold text-xs flex items-center justify-center gap-2 shadow-sm hover:bg-slate-800 transition-all"
                >
                  <span>Contactar Mentor</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CREATE POST MODAL */}
      {isCreatePostOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl space-y-4 border border-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">Nueva Publicación</h3>
              <button onClick={() => setIsCreatePostOpen(false)} className="rounded-full p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Título</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: ¿Alguien rentando cuarto cerca de UADY?"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Categoría</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as ForumCategory)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a] bg-white cursor-pointer"
                >
                  <option value="general">Discusión General</option>
                  <option value="housing">Vivienda & Roomies</option>
                  <option value="academics">Académico & Tareas</option>
                  <option value="events">Eventos & Fiestas</option>
                  <option value="qa">Preguntas & Consejos</option>
                  <option value="transport">Transporte Va-y-Ven</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Etiquetas (separadas por coma)</label>
                <input
                  type="text"
                  placeholder="Ej: Roomie, Altabrisa, Renta"
                  value={newTagInput}
                  onChange={(e) => setNewTagInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Contenido de la publicación</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Escribe tu mensaje o duda detalladamente..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreatePostOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#1b2a4a] text-[#f5b800] font-black shadow hover:bg-slate-800"
                >
                  Publicar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
