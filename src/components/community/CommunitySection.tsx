'use client';

import React, { useState, useEffect } from 'react';
import { Users, MessageSquare, Search, PlusCircle, ThumbsUp, Send, UserCheck, School, BookOpen, Star, Mail, Sparkles, X } from 'lucide-react';
import { ForumPost, Mentor } from '../../models/Community';
import { APP_CONFIG } from '../../config/app.config';

interface CommunitySectionProps {
  studentName?: string;
  studentUniversity?: string;
}

export const CommunitySection: React.FC<CommunitySectionProps> = ({
  studentName = 'Estudiante',
  studentUniversity = 'Universidad Autónoma de Yucatán (UADY)',
}) => {
  const [activeTab, setActiveTab] = useState<'forum' | 'mentors'>('forum');
  
  // Forum State
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [forumCategory, setForumCategory] = useState<string>('all');
  const [forumQuery, setForumQuery] = useState<string>('');
  const [isCreatePostOpen, setIsCreatePostOpen] = useState<boolean>(false);

  // New Post Form State
  const [newTitle, setNewTitle] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<ForumPost['category']>('general');
  const [newContent, setNewContent] = useState('');

  // Comment Form State for selected post
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');

  // Mentors State
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [selectedUniversity, setSelectedUniversity] = useState<string>('all');
  const [mentorQuery, setMentorQuery] = useState<string>('');

  // Contact Mentor Modal
  const [contactingMentor, setContactingMentor] = useState<Mentor | null>(null);

  const fetchPosts = async () => {
    try {
      const params = new URLSearchParams();
      params.append('type', 'posts');
      if (forumCategory !== 'all') params.append('category', forumCategory);
      if (forumQuery) params.append('q', forumQuery);

      const res = await fetch(`/api/community?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setPosts(data.posts);
      }
    } catch (e) {
      console.error('Error fetching posts:', e);
    }
  };

  const fetchMentors = async () => {
    try {
      const params = new URLSearchParams();
      params.append('type', 'mentors');
      if (selectedUniversity !== 'all') params.append('university', selectedUniversity);
      if (mentorQuery) params.append('q', mentorQuery);

      const res = await fetch(`/api/community?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setMentors(data.mentors);
      }
    } catch (e) {
      console.error('Error fetching mentors:', e);
    }
  };

  useEffect(() => {
    if (activeTab === 'forum') {
      fetchPosts();
    } else {
      fetchMentors();
    }
  }, [activeTab, forumCategory, forumQuery, selectedUniversity, mentorQuery]);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: studentName,
          authorUniversity: studentUniversity,
          category: newPostCategory,
          title: newTitle.trim(),
          content: newContent.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setNewTitle('');
        setNewContent('');
        setIsCreatePostOpen(false);
        fetchPosts();
      }
    } catch (e) {
      console.error('Error creating post:', e);
    }
  };

  const handleAddComment = async (postId: string, e: React.FormEvent) => {
    e.preventDefault();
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
            content: newCommentText.trim(),
          },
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

  return (
    <section id="community" className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-slate-200 pb-6">
          <div>
            <div className="flex items-center gap-2 text-amber-600 text-xs font-black uppercase tracking-wider mb-1">
              <Users className="w-4 h-4" />
              <span>Red de Apoyo Universitario</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Comunidad Estudiantil
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Foros de dudas, anuncios de vivienda, intercambio de consejos y búsqueda de mentores de tu carrera.
            </p>
          </div>

          {/* Main Tab Switcher */}
          <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border border-slate-200 shadow-sm shrink-0">
            <button
              onClick={() => setActiveTab('forum')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'forum'
                  ? 'bg-slate-900 text-amber-400 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Foro & Discusiones</span>
            </button>

            <button
              onClick={() => setActiveTab('mentors')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'mentors'
                  ? 'bg-slate-900 text-amber-400 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Buscar Mentores & Pares</span>
            </button>
          </div>
        </div>

        {/* TAB 1: FORUM & QUESTIONS */}
        {activeTab === 'forum' && (
          <div className="space-y-6">
            
            {/* Filter & Create Post Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
                {['all', 'general', 'housing', 'academics', 'transport', 'qa'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setForumCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                      forumCategory === cat
                        ? 'bg-amber-500 text-slate-950 font-black'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat === 'all' ? 'Todos' : cat}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setIsCreatePostOpen(true)}
                className="w-full sm:w-auto px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Nueva Publicación</span>
              </button>
            </div>

            {/* Forum Posts List */}
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-all space-y-4">
                  
                  {/* Post Author Info */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-slate-900 text-amber-400 font-black flex items-center justify-center text-xs">
                        {post.authorName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm leading-none">{post.authorName}</h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">{post.authorUniversity} {post.authorDegree ? `• ${post.authorDegree}` : ''}</p>
                      </div>
                    </div>

                    <span className="bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                      {post.category}
                    </span>
                  </div>

                  {/* Title & Body */}
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 mb-1">{post.title}</h3>
                    <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">{post.content}</p>
                  </div>

                  {/* Footer Actions & Comments Counter */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1 hover:text-amber-600 font-semibold transition-colors">
                        <ThumbsUp className="w-3.5 h-3.5 text-amber-500" />
                        <span>{post.likes} Me gusta</span>
                      </button>

                      <button
                        onClick={() => setActivePostId(activePostId === post.id ? null : post.id)}
                        className="flex items-center gap-1 hover:text-slate-900 font-semibold transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                        <span>{post.comments.length} Comentarios</span>
                      </button>
                    </div>
                  </div>

                  {/* Comments Thread (Expandable) */}
                  {activePostId === post.id && (
                    <div className="pt-4 border-t border-slate-100 space-y-3 bg-slate-50/80 p-4 rounded-2xl">
                      <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Respuestas de la Comunidad</h5>

                      {post.comments.map((c) => (
                        <div key={c.id} className="p-3 bg-white rounded-xl border border-slate-200/60 text-xs space-y-1">
                          <div className="flex items-center justify-between font-bold text-slate-900">
                            <span>{c.authorName} ({c.authorUniversity})</span>
                            <span className="text-[10px] text-slate-400 font-normal">{c.createdAt}</span>
                          </div>
                          <p className="text-slate-700">{c.content}</p>
                        </div>
                      ))}

                      {/* Add Comment Form */}
                      <form onSubmit={(e) => handleAddComment(post.id, e)} className="flex items-center gap-2 pt-2">
                        <input
                          type="text"
                          placeholder="Escribe una respuesta para este tema..."
                          value={newCommentText}
                          onChange={(e) => setNewCommentText(e.target.value)}
                          className="flex-1 px-3 py-2 text-xs text-slate-900 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl hover:bg-amber-600 flex items-center gap-1 shadow-sm"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Responder</span>
                        </button>
                      </form>
                    </div>
                  )}

                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 2: FIND MENTORS & PEERS */}
        {activeTab === 'mentors' && (
          <div className="space-y-6">
            
            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
                <School className="w-4 h-4 text-amber-500 shrink-0" />
                <select
                  value={selectedUniversity}
                  onChange={(e) => setSelectedUniversity(e.target.value)}
                  className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none"
                >
                  <option value="all">Todas las Universidades</option>
                  {APP_CONFIG.universities.map(u => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>

              <div className="relative min-w-[260px] w-full sm:w-auto">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar por carrera o tema..."
                  value={mentorQuery}
                  onChange={(e) => setMentorQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            {/* Mentors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mentors.map((mentor) => (
                <div key={mentor.id} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all space-y-4 flex flex-col justify-between">
                  
                  <div>
                    {/* Mentor Header */}
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={mentor.avatar}
                        alt={mentor.name}
                        className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-sm"
                      />
                      <div>
                        <h3 className="font-bold text-slate-900 text-base leading-tight">{mentor.name}</h3>
                        <p className="text-xs text-amber-600 font-semibold">{mentor.degree} ({mentor.semester})</p>
                        <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <span>Originario de: {mentor.hometown}</span>
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                      "{mentor.bio}"
                    </p>

                    {/* Topics List */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Temas en que puede ayudarte:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {mentor.topics.map((t, idx) => (
                          <span key={idx} className="bg-amber-100/70 text-amber-900 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-200">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Mentor Footer */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{mentor.rating} Mentor Verificado</span>
                    </div>

                    <button
                      onClick={() => setContactingMentor(mentor)}
                      className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 text-xs font-bold rounded-xl flex items-center gap-1 shadow-sm transition-all"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Contactar</span>
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

      </div>

      {/* Modal to Create Post */}
      {isCreatePostOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl space-y-4">
            <button onClick={() => setIsCreatePostOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-900">
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-extrabold text-slate-900">Nueva Publicación en la Comunidad</h3>

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Categoría</label>
                <select
                  value={newPostCategory}
                  onChange={(e) => setNewPostCategory(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 text-slate-900"
                >
                  <option value="general">General</option>
                  <option value="housing">Alojamiento & Roomies</option>
                  <option value="academics">Dudas Académicas</option>
                  <option value="transport">Transporte & Rutas</option>
                  <option value="qa">Preguntas & Respuestas</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Título *</label>
                <input
                  type="text"
                  placeholder="Ej. ¿Buscas roomie o tienes dudas de la zona?"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Contenido *</label>
                <textarea
                  rows={4}
                  placeholder="Escribe los detalles para que otros estudiantes puedan responderte..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreatePostOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold rounded-xl"
                >
                  Publicar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal to Contact Mentor */}
      {contactingMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl text-center space-y-4">
            <button onClick={() => setContactingMentor(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-900">
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-full mx-auto overflow-hidden border-2 border-amber-500 shadow-md">
              <img src={contactingMentor.avatar} alt={contactingMentor.name} className="w-full h-full object-cover" />
            </div>

            <h3 className="text-lg font-bold text-slate-900">Contactar a {contactingMentor.name}</h3>
            <p className="text-xs text-slate-600">
              Mentor(a) de <strong className="text-slate-900">{contactingMentor.degree}</strong> en <strong className="text-slate-900">{contactingMentor.university}</strong>.
            </p>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2">
              <div className="flex items-center justify-between text-slate-700 font-semibold">
                <span>Correo Institucional:</span>
                <span className="text-amber-600 font-bold">{contactingMentor.contactEmail}</span>
              </div>
            </div>

            <a
              href={`mailto:${contactingMentor.contactEmail}?subject=Contacto%20desde%20Nidus%20Mérida`}
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all block"
            >
              <Mail className="w-4 h-4" />
              <span>Enviar Correo Directo</span>
            </a>
          </div>
        </div>
      )}

    </section>
  );
};
