"use client";

import React, { useState, useMemo } from "react";
import { 
  Search, 
  Send, 
  Paperclip, 
  ArrowLeft, 
  Check, 
  CheckCheck,
  Smile,
  Filter,
  Building2,
  GraduationCap,
  Briefcase
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// --- IMPORT DATA ---
import { getChatsWithOrganizations } from "@/data/messages";

export default function InboxPage() {
  // State
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all"); // 'all' | 'unread'

  // Load Data
  const populatedChats = useMemo(() => getChatsWithOrganizations(), []);

  // Calculate Total Unread
  const totalUnread = useMemo(() => 
    populatedChats.reduce((acc, curr) => acc + curr.unreadCount, 0), 
  [populatedChats]);

  // Filter Logic
  const filteredChats = useMemo(() => {
    return populatedChats.filter((chat) => {
      // Filter 1: Tab Read/Unread
      if (filterType === "unread" && chat.unreadCount === 0) return false;

      // Filter 2: Search Query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchName = chat.recruiterName.toLowerCase().includes(query);
        const matchOrg = chat.organization?.name.toLowerCase().includes(query);
        const matchMsg = chat.lastMessage.toLowerCase().includes(query);
        return matchName || matchOrg || matchMsg;
      }

      return true;
    });
  }, [populatedChats, filterType, searchQuery]);

  const activeChat = populatedChats.find((chat) => chat.id === selectedChatId);

  // Helper untuk Icon Tipe Organisasi
  const getOrgIcon = (type) => {
    switch (type) {
      case 'education': return <GraduationCap className="w-3 h-3" />;
      case 'company': return <Building2 className="w-3 h-3" />;
      default: return <Briefcase className="w-3 h-3" />;
    }
  };

  // Handlers
  const handleChatClick = (id) => {
    setSelectedChatId(id);
    setIsMobileChatOpen(true);
  };

  const handleBackToMenu = () => {
    setIsMobileChatOpen(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-2rem)] md:h-[calc(100vh-4rem)] bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        
        {/* ================= SIDEBAR ================= */}
        <div
          className={`
            w-full md:w-80 lg:w-[24rem] flex flex-col bg-white border-r border-gray-200 z-10
            ${isMobileChatOpen ? "hidden md:flex" : "flex"}
          `}
        >
          {/* Header Sidebar Area */}
          <div className="px-5 pt-6 pb-4 border-b border-gray-100 flex flex-col gap-4 bg-white">
            {/* Title */}
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">Pesan</h2>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Cari pesan..."
                className="pl-9 bg-gray-50 border-gray-200 focus-visible:ring-1 focus-visible:ring-[#F04E30] h-10 rounded-xl text-sm transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filter Badges Row */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {/* Filter: Semua */}
              <button
                onClick={() => setFilterType("all")}
                className={`
                  px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border
                  ${filterType === "all" 
                    ? "bg-gray-900 text-white border-gray-900" 
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}
                `}
              >
                Semua
              </button>

              {/* Filter: Belum Dibaca */}
              <button
                onClick={() => setFilterType("unread")}
                className={`
                  px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border whitespace-nowrap
                  ${filterType === "unread" 
                    ? "bg-[#F04E30] text-white border-[#F04E30]" 
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}
                `}
              >
                Belum Dibaca
              </button>

              {/* Badge: Counter Baru (Info Only) */}
              {totalUnread > 0 && (
                <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-orange-50 border border-orange-100 ml-auto">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F04E30]"></span>
                  <span className="text-[11px] font-bold text-[#F04E30]">
                    {totalUnread} Baru
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* List Chat */}
          <ScrollArea className="flex-1 bg-white">
            <div className="flex flex-col py-2">
              {filteredChats.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                  <Filter className="w-8 h-8 mb-2 opacity-20" />
                  <p className="text-sm font-medium">Tidak ada pesan</p>
                </div>
              ) : (
                filteredChats.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => handleChatClick(chat.id)}
                    className={`
                      group relative flex items-start gap-3.5 px-5 py-3.5 text-left 
                      transition-all hover:bg-gray-50
                      ${selectedChatId === chat.id ? "bg-orange-50/50" : ""}
                    `}
                  >
                    {selectedChatId === chat.id && (
                      <div className="absolute left-0 top-3 bottom-3 w-1 bg-[#F04E30] rounded-r-full"></div>
                    )}

                    {/* Avatar */}
                    <div className="relative shrink-0 mt-0.5">
                      <Avatar className="h-10 w-10 border border-gray-100 shadow-sm rounded-full">
                        <AvatarImage src={chat.avatar} />
                        <AvatarFallback className="bg-orange-50 text-[#F04E30] text-xs font-bold">
                          {chat.recruiterName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      {chat.status === "online" && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                      )}
                    </div>

                    {/* Chat Content */}
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      {/* Top Row: Name & Time */}
                      <div className="flex justify-between items-start gap-2">
  <h3
    className={`
      text-sm font-semibold truncate
      ${chat.unreadCount > 0 ? "font-bold text-gray-900" : "text-gray-700"}
      max-w-[65%]   /* batas agar timestamp tidak turun */
    `}
  >
    {chat.recruiterName}
  </h3>

  <span
    className={`
      text-[10px] shrink-0 whitespace-nowrap   /* ⭐ supaya tidak melipat */
      ${chat.unreadCount > 0 ? "text-[#F04E30] font-semibold" : "text-gray-400"}
    `}
  >
    {/* {chat.timestamp} */}
  </span>
</div>



                      {/* Org Info */}
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                         {getOrgIcon(chat.organization?.type)}
                         <span className="truncate">{chat.organization?.name}</span>
                      </div>

                      {/* Bottom Row: Message & Badge */}
                      <div className="flex items-center justify-between mt-0.5">
                        <p
                          className={`text-xs truncate max-w-[85%] ${
                            chat.unreadCount > 0
                              ? "text-gray-900 font-medium"
                              : "text-gray-500"
                          }`}
                        >
                          {chat.lastMessage}
                        </p>
                        {chat.unreadCount > 0 && (
                          <span className="flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[#F04E30] text-white text-[9px] font-bold px-1">
                            {chat.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </ScrollArea>
        </div>

        {/* ================= MAIN (CHAT WINDOW) ================= */}
        <div className={`
            flex-1 flex flex-col bg-[#F9FAFB] relative transition-all
            ${isMobileChatOpen ? "flex fixed inset-0 z-50 bg-white" : "hidden md:flex"}
        `}>
          {activeChat ? (
            <>
              {/* Header Chat */}
              <div className="h-16 px-4 md:px-6 bg-white border-b border-gray-200 flex items-center justify-between shrink-0 shadow-sm z-20">
                <div className="flex items-center gap-3">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={handleBackToMenu}
                    className="md:hidden -ml-2 text-gray-500 hover:bg-gray-100 rounded-full"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </Button>

                  <Avatar className="h-9 w-9 border border-gray-200">
                    <AvatarImage src={activeChat.avatar} />
                    <AvatarFallback className="bg-orange-50 text-[#F04E30] font-bold text-sm">
                        {activeChat.recruiterName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex flex-col">
                    <h3 className="text-sm font-bold text-gray-900 leading-none">
                        {activeChat.recruiterName}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-500">
                       <span className="font-medium text-gray-600">{activeChat.role}</span>
                       <span className="text-gray-300">•</span>
                       <span className="truncate max-w-[150px]">{activeChat.organization?.name}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message List */}
              <ScrollArea className="flex-1 p-4 md:p-6 bg-[#F9FAFB]">
                 <div className="space-y-6 max-w-3xl mx-auto">
                    <div className="flex justify-center my-4">
                        <span className="text-[10px] font-semibold text-gray-400 bg-gray-100 px-3 py-1 rounded-full border border-gray-200/60">
                          Hari Ini
                        </span>
                    </div>

                    {activeChat.messages.map((msg) => {
                        const isMe = msg.sender === 'me';
                        return (
                            <div key={msg.id} className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'}`}>
                                <div className={`flex flex-col max-w-[85%] sm:max-w-[70%] ${isMe ? 'items-end' : 'items-start'}`}>
                                    
                                    <div className={`
                                        px-4 py-2.5 text-sm leading-relaxed shadow-sm relative
                                        ${isMe 
                                            ? 'bg-[#F04E30] text-white rounded-[1.25rem] rounded-tr-sm' 
                                            : 'bg-white text-gray-800 border border-gray-200 rounded-[1.25rem] rounded-tl-sm'
                                        }
                                    `}>
                                        {msg.text}
                                    </div>

                                    <div className="flex items-center gap-1 mt-1 px-1 opacity-80">
                                        <span className="text-[10px] text-gray-400 font-medium">{msg.time}</span>
                                        {isMe && (
                                            msg.status === 'read' 
                                            ? <CheckCheck className="w-3 h-3 text-blue-500" /> 
                                            : <Check className="w-3 h-3 text-gray-400" />
                                        )}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                 </div>
              </ScrollArea>

              {/* Input Area */}
              <div className="p-4 bg-white border-t border-gray-200">
                <div className="max-w-3xl mx-auto">
                    <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-3xl px-2 py-2 shadow-sm focus-within:ring-2 focus-within:ring-[#F04E30]/10 focus-within:border-[#F04E30]/50 focus-within:bg-white transition-all">
                        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full h-10 w-10 shrink-0">
                            <Paperclip className="w-5 h-5" />
                        </Button>
                        
                        <textarea 
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            placeholder="Tulis pesan balasan..."
                            className="flex-1 bg-transparent border-0 focus:ring-0 text-sm text-gray-800 placeholder:text-gray-400 resize-none max-h-32 py-2.5 px-1 outline-none"
                            rows={1}
                            style={{ minHeight: '2.5rem' }}
                        />

                        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full h-10 w-10 shrink-0 hidden sm:flex">
                            <Smile className="w-5 h-5" />
                        </Button>

                        <Button 
                            size="icon"
                            className={`
                                h-10 w-10 rounded-full shadow-sm shrink-0 transition-all duration-200
                                ${messageInput.trim() 
                                    ? "bg-[#F04E30] hover:bg-[#d64225] text-white" 
                                    : "bg-gray-200 text-gray-400 hover:bg-gray-300"
                                }
                            `}
                        >
                            <Send className="w-5 h-5 ml-0.5" />
                        </Button>
                    </div>
                </div>
              </div>
            </>
          ) : (
            // Empty State
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-gray-50/50">
               <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-100 animate-in zoom-in duration-300">
                  <Send className="w-10 h-10 text-[#F04E30]" />
               </div>
               <h3 className="text-xl font-bold text-gray-900">Mulai Percakapan</h3>
               <p className="text-gray-500 max-w-sm mt-2 leading-relaxed text-sm">
                 Pilih kontak recruiter atau perusahaan di sebelah kiri untuk melihat detail pesan.
               </p>
            </div>
          )}
        </div>
      
      </div>
    </div>
  );
}