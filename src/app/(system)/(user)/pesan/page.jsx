"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { 
  Search, Paperclip, ArrowLeft, Inbox, File as FileIcon, Send as SendIcon, 
  AlertOctagon, Trash2, Archive, Users, Bell, MessageSquare, ShoppingBag, 
  Tag, MoreVertical, Reply, ReplyAll, Forward, Clock, Send
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

// --- IMPORT DATA ---
import { getChatsWithOrganizations } from "@/data/messages";

export default function InboxPage() {
  // --- STATE ---
  const [chats, setChats] = useState([]);
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [activeTab, setActiveTab] = useState("inbox"); 
  const [filterType, setFilterType] = useState("all"); 
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);
  const [muteThread, setMuteThread] = useState(false);
  const [messageInput, setMessageInput] = useState("");

  const messagesEndRef = useRef(null);

  // --- EFFECTS ---
  useEffect(() => {
    setChats(getChatsWithOrganizations());
  }, []);

  const scrollToBottom = () => {
    // Timeout agar DOM render dulu
    setTimeout(() => {
        // FIX: block: "nearest" mencegah browser men-scroll seluruh halaman body
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [chats]); // Scroll saat ada chat baru
  
  // Efek khusus saat ganti chat: Langsung ke bawah tanpa animasi berlebihan
  useEffect(() => {
      if (selectedChatId) {
        setTimeout(() => {
            messagesEndRef.current?.scrollIntoView({ block: "nearest" });
        }, 50);
      }
  }, [selectedChatId]);

  // --- LOGIC ---
  const filteredChats = useMemo(() => {
    return chats.filter((chat) => {
      if (filterType === "unread" && chat.unreadCount === 0) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          chat.recruiterName.toLowerCase().includes(query) ||
          chat.organization?.name.toLowerCase().includes(query) ||
          chat.lastMessage.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [chats, filterType, searchQuery, activeTab]);

  const activeChat = chats.find((chat) => chat.id === selectedChatId);
  const totalUnread = chats.reduce((acc, curr) => acc + curr.unreadCount, 0);

  // --- HANDLERS ---
  const handleChatClick = (id) => {
    setSelectedChatId(id);
    setIsMobileChatOpen(true);
    setChats(prev => prev.map(c => c.id === id ? { ...c, unreadCount: 0 } : c));
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedChatId) return;
    const newMessage = {
      id: Date.now(),
      text: messageInput,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };
    setChats(prev => prev.map(chat => {
        if (chat.id === selectedChatId) {
          return {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastMessage: messageInput,
            timestamp: 'Just now'
          };
        }
        return chat;
    }));
    setMessageInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Helper Style
  const getTagStyle = (type) => {
    switch (type) {
      case 'company': return "bg-[#F04E30]/10 text-[#F04E30] border border-[#F04E30]/20";
      case 'education': return "bg-blue-50 text-blue-600 border border-blue-100";
      default: return "bg-gray-100 text-gray-600 border border-gray-200";
    }
  };

  return (
    // CONTAINER UTAMA: Fixed height agar tidak jebol ke bawah
    <div className="flex w-full bg-white border border-gray-200 overflow-hidden h-[calc(100vh-3rem)]">
        
        {/* ================= KOLOM 1: NAVIGASI (Kiri) ================= */}
        <div className="hidden lg:flex flex-col w-[220px] border-r border-gray-200 bg-gray-50/50 h-full shrink-0">
          <div className="h-16 flex items-center px-4 border-b border-gray-100 bg-white/50 backdrop-blur-sm shrink-0">
             <div className="flex items-center gap-2 font-bold text-gray-800">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F04E30] to-[#d64225] flex items-center justify-center text-white shadow-sm shadow-orange-200">
                    <Inbox className="w-4 h-4" />
                </span>
                <span>Mailbox</span>
             </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-3 space-y-1">
              <NavButton active={activeTab === 'inbox'} onClick={() => setActiveTab('inbox')} icon={<Inbox className="w-4 h-4" />} label="Inbox" count={totalUnread || null} />
              <NavButton active={activeTab === 'drafts'} onClick={() => setActiveTab('drafts')} icon={<FileIcon className="w-4 h-4" />} label="Drafts" count={9} />
              <NavButton active={activeTab === 'sent'} onClick={() => setActiveTab('sent')} icon={<SendIcon className="w-4 h-4" />} label="Sent" />
              <NavButton active={activeTab === 'junk'} onClick={() => setActiveTab('junk')} icon={<AlertOctagon className="w-4 h-4" />} label="Junk" count={23} />
              <NavButton active={activeTab === 'trash'} onClick={() => setActiveTab('trash')} icon={<Trash2 className="w-4 h-4" />} label="Trash" />
              <NavButton active={activeTab === 'archive'} onClick={() => setActiveTab('archive')} icon={<Archive className="w-4 h-4" />} label="Archive" />
              <div className="pt-6 pb-2 px-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Kategori</div>
              <NavButton icon={<Users className="w-4 h-4 text-blue-500" />} label="Social" count={972} />
              <NavButton icon={<Bell className="w-4 h-4 text-teal-500" />} label="Updates" count={342} />
            </div>
          </ScrollArea>
        </div>

        {/* ================= KOLOM 2: DAFTAR PESAN (Tengah) ================= */}
        <div className={`flex flex-col w-full lg:w-[380px] xl:w-[400px] border-r border-gray-200 bg-white h-full shrink-0 ${isMobileChatOpen ? "hidden md:flex" : "flex"}`}>
          <div className="px-4 border-b border-gray-100 flex items-center justify-between h-16 shrink-0 bg-white z-10">
            <h2 className="text-lg font-bold text-gray-900 capitalize flex items-center gap-2">
                {activeTab}
                <span className="text-xs font-normal text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{filteredChats.length}</span>
            </h2>
            <div className="bg-gray-100/80 p-1 rounded-lg flex items-center">
               <button onClick={() => setFilterType("all")} className={`px-3 py-1 text-[11px] font-semibold rounded-md transition-all ${filterType === 'all' ? 'bg-white shadow-sm text-[#F04E30]' : 'text-gray-500 hover:text-gray-700'}`}>All</button>
               <button onClick={() => setFilterType("unread")} className={`px-3 py-1 text-[11px] font-semibold rounded-md transition-all ${filterType === 'unread' ? 'bg-white shadow-sm text-[#F04E30]' : 'text-gray-500 hover:text-gray-700'}`}>Unread</button>
            </div>
          </div>
          <div className="px-4 py-3 shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input placeholder="Cari pesan..." className="pl-9 bg-gray-50 border-gray-100 focus-visible:ring-1 focus-visible:ring-[#F04E30] h-10 rounded-xl text-sm transition-all focus:bg-white" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
          </div>
          
          <ScrollArea className="flex-1 h-0 w-full">
            <div className="flex flex-col px-3 pb-3 gap-2">
              {filteredChats.map((chat) => (
                <button key={chat.id} onClick={() => handleChatClick(chat.id)} className={`relative flex flex-col gap-2 p-3.5 rounded-xl text-left transition-all duration-200 border ${selectedChatId === chat.id ? "bg-orange-50/40 border-[#F04E30]/20 shadow-sm" : "bg-white border-transparent hover:bg-gray-50 border-b-gray-50"}`}>
                   {selectedChatId === chat.id && <div className="absolute left-0 top-4 bottom-4 w-1 bg-[#F04E30] rounded-r-full"></div>}
                   <div className="flex justify-between items-start w-full pl-2">
                      <h3 className={`text-sm truncate max-w-[70%] ${chat.unreadCount > 0 ? "font-bold text-gray-900" : "font-semibold text-gray-700"}`}>{chat.recruiterName}</h3>
                      <span className={`text-[10px] whitespace-nowrap ${chat.unreadCount > 0 ? "text-[#F04E30] font-bold" : "text-gray-400"}`}>{chat.timestamp || chat.messages[chat.messages.length-1]?.time}</span>
                   </div>
                   <div className="pl-2">
                      <p className={`text-xs line-clamp-2 leading-relaxed ${chat.unreadCount > 0 ? "text-gray-800 font-medium" : "text-gray-500"}`}>{chat.messages[chat.messages.length-1]?.sender === 'me' && <span className="text-gray-400">You: </span>}{chat.lastMessage}</p>
                   </div>
                   <div className="flex items-center gap-2 mt-1 pl-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${getTagStyle(chat.organization?.type)}`}>{chat.organization?.type || 'Work'}</span>
                      {chat.unreadCount > 0 && <span className="ml-auto bg-[#F04E30] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-sm shadow-orange-200">{chat.unreadCount}</span>}
                   </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* ================= KOLOM 3: DETAIL PESAN (Kanan) ================= */}
        <div className={`flex-1 flex flex-col bg-white h-full relative ${isMobileChatOpen ? "flex fixed inset-0 z-50 bg-white" : "hidden md:flex"}`}>
          {activeChat ? (
            <>
              {/* --- 1. TOOLBAR (Fixed) --- */}
              <div className="h-14 border-b border-gray-100 flex items-center justify-between px-6 shrink-0 bg-white z-20">
                 <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-gray-500">
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-[#F04E30] hover:bg-orange-50 rounded-full"><Archive className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-[#F04E30] hover:bg-orange-50 rounded-full"><AlertOctagon className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-[#F04E30] hover:bg-orange-50 rounded-full"><Trash2 className="w-4 h-4" /></Button>
                    </div>
                 </div>
                 <div className="flex items-center gap-1 text-gray-500">
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-gray-100 rounded-full"><MoreVertical className="w-4 h-4" /></Button>
                 </div>
              </div>

              {/* --- 2. PROFIL HEADER (Fixed - Tidak ikut Scroll) --- */}
              <div className="shrink-0 bg-white px-6 py-4 border-b border-gray-100 z-10">
                 <div className="flex items-start justify-between">
                     <div className="flex items-start gap-4">
                        <Avatar className="h-10 w-10 border border-white shadow-sm ring-1 ring-gray-100">
                          <AvatarImage src={activeChat.avatar} />
                          <AvatarFallback className="bg-gradient-to-br from-[#F04E30] to-[#d64225] text-white font-bold text-sm">{activeChat.recruiterName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                           <h2 className="text-lg font-bold text-gray-900 leading-tight">{activeChat.recruiterName}</h2>
                           <div className="text-sm text-gray-500 mt-1 flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-gray-700">{activeChat.role}</span>
                              <span className="hidden sm:inline w-1 h-1 bg-gray-300 rounded-full"></span>
                              <span className="text-xs bg-gray-50 px-2 py-0.5 rounded border border-gray-200 text-gray-600">{activeChat.organization?.name}</span>
                           </div>
                        </div>
                     </div>
                     <div className="text-xs text-gray-400 font-medium whitespace-nowrap bg-gray-50 px-2 py-1 rounded border border-gray-100">
                        {activeChat.messages[0]?.time}
                     </div>
                 </div>
              </div>

              {/* --- 3. ISI PESAN (Flexible Scroll) --- */}
              <ScrollArea className="flex-1 h-0 w-full bg-[#F9FAFB]/50">
                 <div className="p-4 md:p-8 max-w-4xl mx-auto w-full">
                    {/* Chat Bubbles */}
                    <div className="space-y-6 pb-2">
                       {activeChat.messages.map((msg) => {
                         const isMe = msg.sender === 'me';
                         return (
                           <div key={msg.id} className={`flex flex-col gap-1 w-full animate-in fade-in slide-in-from-bottom-2 duration-300 ${isMe ? "items-end" : "items-start"}`}>
                              <div className={`flex items-baseline gap-2 mb-1 ${isMe ? "flex-row-reverse" : "flex-row"}`}>
                                <span className="text-xs font-bold text-gray-700">{isMe ? "Anda" : activeChat.recruiterName}</span>
                                <span className="text-[10px] text-gray-400">{msg.time}</span>
                              </div>
                              <div className={`relative max-w-[85%] sm:max-w-[75%] px-5 py-3.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm border ${isMe ? "bg-gradient-to-br from-[#F04E30] to-[#E04020] border-transparent text-white rounded-tr-sm" : "bg-white border-gray-100 text-gray-800 rounded-tl-sm"}`}>
                                 {msg.text}
                              </div>
                           </div>
                         )
                       })}
                       {/* Element Target Scroll */}
                       <div ref={messagesEndRef} className="h-1" />
                    </div>
                 </div>
              </ScrollArea>

              {/* --- 4. INPUT AREA (Fixed) --- */}
              <div className="shrink-0 p-6 bg-white border-t border-gray-100 z-20">
                 <div className="max-w-4xl mx-auto w-full">
                    <div className={`border rounded-2xl shadow-sm overflow-hidden transition-all duration-200 bg-white ${messageInput ? "border-[#F04E30] ring-1 ring-[#F04E30]/20" : "border-gray-200 hover:border-gray-300"}`}>
                       <textarea
                         value={messageInput}
                         onChange={(e) => setMessageInput(e.target.value)}
                         onKeyDown={handleKeyDown}
                         placeholder={`Balas pesan ke ${activeChat.recruiterName}...`}
                         className="w-full min-h-[80px] p-4 text-sm text-gray-800 placeholder:text-gray-400 outline-none resize-none bg-transparent"
                       />
                       <div className="bg-gray-50/50 px-3 py-2 flex items-center justify-between border-t border-gray-100">
                          <div className="flex items-center gap-4">
                             <div className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
                                <Switch id="mute-mode" checked={muteThread} onCheckedChange={setMuteThread} className="scale-75 data-[state=checked]:bg-[#F04E30]" />
                                <label htmlFor="mute-mode" className="cursor-pointer select-none font-medium">Mute thread</label>
                             </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full"><Paperclip className="w-4 h-4" /></Button>
                            <Button onClick={handleSendMessage} disabled={!messageInput.trim()} className={`ml-2 h-9 px-4 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${messageInput.trim() ? "bg-[#F04E30] hover:bg-[#d64225] text-white shadow-md shadow-orange-200" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                               Send <Send className="w-3 h-3" />
                            </Button>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

            </>
          ) : (
            // Empty State
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-gray-50/30">
               <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-100"><Inbox className="w-10 h-10 text-gray-300" /></div>
               <h3 className="text-lg font-bold text-gray-900">Belum ada pesan dipilih</h3>
               <p className="text-gray-500 text-sm mt-2 max-w-xs mx-auto">Pilih salah satu percakapan dari daftar di sebelah kiri.</p>
            </div>
          )}
        </div>
    </div>
  );
}

// Komponen Helper
function NavButton({ icon, label, count, active, onClick }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all duration-200 mb-0.5 group ${active ? "bg-[#F04E30] text-white font-medium shadow-md shadow-orange-200" : "text-gray-600 hover:bg-gray-200/50 hover:text-gray-900"}`}>
      <div className="flex items-center gap-3"><span className={`${active ? "text-white" : "text-gray-500 group-hover:text-gray-700"} transition-colors`}>{icon}</span><span>{label}</span></div>
      {count && <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500 group-hover:bg-white"}`}>{count}</span>}
    </button>
  );
}