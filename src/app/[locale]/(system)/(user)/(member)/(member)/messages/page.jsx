"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Search,
  Paperclip,
  Inbox,
  File as FileIcon,
  Send as SendIcon,
  AlertOctagon,
  Trash2,
  Archive,
  Users,
  Bell,
  Tag,
  Clock,
  Send,
  ChevronLeft,
  Info,
  Phone,
  Video,
  MoreVertical,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

// --- DUMMY DATA ---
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
    const data = getChatsWithOrganizations ? getChatsWithOrganizations() : [];
    setChats(data);
  }, []);

  const scrollToBottom = (behavior = "smooth") => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({
        behavior: behavior,
        block: "nearest",
      });
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [chats]);

  useEffect(() => {
    if (selectedChatId) {
      scrollToBottom("auto");
    }
  }, [selectedChatId]);

  // --- LOGIC ---
  const filteredChats = useMemo(() => {
    return chats.filter((chat) => {
      if (activeTab === "unread" && chat.unreadCount === 0) return false;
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
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)),
    );
  };

  const handleBackToList = () => {
    setIsMobileChatOpen(false);
    setSelectedChatId(null);
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedChatId) return;
    const newMessage = {
      id: Date.now(),
      text: messageInput,
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "sent",
    };
    setChats((prev) =>
      prev.map((chat) => {
        if (chat.id === selectedChatId) {
          return {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastMessage: messageInput,
            timestamp: "Just now",
          };
        }
        return chat;
      }),
    );
    setMessageInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getTagStyle = (type) => {
    switch (type) {
      case "company":
        return "bg-orange-50 text-[#F04E30] border-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-900/30";
      case "education":
        return "bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900/30";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700";
    }
  };

  return (
    <div className="flex w-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 overflow-hidden h-[calc(100vh-3.5rem)] md:h-[calc(100vh-4rem)] rounded-none shadow-sm transition-colors duration-300">
      {/* ================= KOLOM 1: NAVIGASI ================= */}
      <div className="hidden lg:flex flex-col w-[240px] border-r border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 h-full shrink-0">
        <div className="h-16 flex items-center px-5 border-b border-gray-200 dark:border-gray-800 shrink-0">
          <div className="flex items-center gap-3 font-bold text-gray-800 dark:text-white">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F04E30] to-[#d64225] flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
              <Inbox className="w-4 h-4" />
            </div>
            <span className="tracking-tight text-lg">Kotak Pesan</span>
          </div>
        </div>
        <ScrollArea className="flex-1 py-4">
          <div className="px-3 space-y-1">
            <NavButton
              active={activeTab === "inbox"}
              onClick={() => setActiveTab("inbox")}
              icon={<Inbox className="w-4 h-4" />}
              label="Pesan"
              count={totalUnread || null}
            />
            <NavButton
              active={activeTab === "drafts"}
              onClick={() => setActiveTab("drafts")}
              icon={<FileIcon className="w-4 h-4" />}
              label="Drafts"
              count={2}
            />
            <NavButton
              active={activeTab === "sent"}
              onClick={() => setActiveTab("sent")}
              icon={<SendIcon className="w-4 h-4" />}
              label="Sent"
            />
            <NavButton
              active={activeTab === "junk"}
              onClick={() => setActiveTab("junk")}
              icon={<AlertOctagon className="w-4 h-4" />}
              label="Junk"
              count={5}
            />
            <NavButton
              active={activeTab === "trash"}
              onClick={() => setActiveTab("trash")}
              icon={<Trash2 className="w-4 h-4" />}
              label="Trash"
            />
            <NavButton
              active={activeTab === "archive"}
              onClick={() => setActiveTab("archive")}
              icon={<Archive className="w-4 h-4" />}
              label="Archive"
            />

            <div className="pt-6 pb-2 px-3 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              Labels
            </div>
            <NavButton
              icon={<Users className="w-4 h-4 text-blue-500" />}
              label="Social"
              count={12}
            />
            <NavButton
              icon={<Bell className="w-4 h-4 text-emerald-500" />}
              label="Updates"
              count={4}
            />
            <NavButton
              icon={<Tag className="w-4 h-4 text-purple-500" />}
              label="Promotions"
            />
          </div>
        </ScrollArea>
      </div>

      {/* ================= KOLOM 2: DAFTAR PESAN ================= */}
      <div
        className={`flex flex-col w-full lg:w-[380px] xl:w-[420px] border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 h-full shrink-0 ${isMobileChatOpen ? "hidden md:flex" : "flex"}`}
      >
        <div className="px-5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between h-16 shrink-0 bg-white dark:bg-gray-950 z-10 sticky top-0">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white capitalize flex items-center gap-2">
            {activeTab}
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2.5 py-0.5 rounded-full border border-gray-200 dark:border-gray-700">
              {filteredChats.length}
            </span>
          </h2>
          <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg flex items-center shadow-inner">
            <button
              onClick={() => setFilterType("all")}
              className={`px-3 py-1 text-[11px] font-semibold rounded-md transition-all ${filterType === "all" ? "bg-white dark:bg-gray-700 shadow-sm text-[#F04E30]" : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"}`}
            >
              All
            </button>
            <button
              onClick={() => setFilterType("unread")}
              className={`px-3 py-1 text-[11px] font-semibold rounded-md transition-all ${filterType === "unread" ? "bg-white dark:bg-gray-700 shadow-sm text-[#F04E30]" : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"}`}
            >
              Unread
            </button>
          </div>
        </div>

        <div className="px-5 py-4 shrink-0 bg-white dark:bg-gray-950">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-[#F04E30] transition-colors" />
            <Input
              placeholder="Cari pesan, nama, atau perusahaan..."
              className="pl-9 bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 focus-visible:ring-2 focus-visible:ring-[#F04E30]/20 focus-visible:border-[#F04E30] h-11 rounded-xl text-sm transition-all focus:bg-white dark:focus:bg-gray-950 text-gray-900 dark:text-gray-100 placeholder:text-gray-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <ScrollArea className="flex-1 h-0 w-full px-3">
          <div className="flex flex-col gap-2 pb-4">
            {filteredChats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => handleChatClick(chat.id)}
                className={`
    group relative flex flex-col gap-1 p-3 rounded-xl text-left transition-all duration-200
    ${
      selectedChatId === chat.id
        ? "bg-orange-50/50 dark:bg-[#F04E30]/10"
        : "hover:bg-gray-50 dark:hover:bg-gray-900"
    }
  `}
              >
                {/* Header */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 max-w-[70%]">
                    <h3
                      className={`text-sm truncate ${
                        chat.unreadCount > 0
                          ? "font-bold text-gray-900 dark:text-white"
                          : "font-medium text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {chat.recruiterName}
                    </h3>
                    {chat.unreadCount > 0 && (
                      <span className="w-2 h-2 rounded-full bg-[#F04E30]" />
                    )}
                  </div>

                  <span className="text-[10px] text-gray-400 dark:text-gray-500">
                    {chat.timestamp || chat.messages.at(-1)?.time}
                  </span>
                </div>

                {/* Last message + unread badge (SELINE) */}
                <div className="flex items-center gap-2">
                  <p
                    className={`text-xs truncate flex-1 ${
                      chat.unreadCount > 0
                        ? "text-gray-800 dark:text-gray-200 font-medium"
                        : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    {chat.messages.at(-1)?.sender === "me" && (
                      <span className="text-gray-400">You: </span>
                    )}
                    {chat.lastMessage}
                  </p>

                  {chat.unreadCount > 0 && (
                    <span className="bg-[#F04E30] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                      {chat.unreadCount}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* ================= KOLOM 3: DETAIL PESAN (Chat Room) ================= */}
      <div
        className={`flex-1 flex flex-col bg-white dark:bg-black h-full relative border-l border-gray-200 dark:border-gray-800 transition-all duration-300 ${isMobileChatOpen ? "fixed inset-0 z-50 w-full" : "hidden md:flex"}`}
      >
        {activeChat ? (
          <>
            {/* --- UNIFIED HEADER (Profil + Actions) --- */}
            {/* Ini bagian yang diubah agar rapi: Profil di kiri, tombol aksi di kanan */}
            <div className="h-18 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 md:px-6 shrink-0 bg-white/90 dark:bg-black/90 backdrop-blur-md z-30 absolute top-0 w-full shadow-sm">
              {/* KIRI: Back Button (Mobile) & Profil Info */}
              <div className="flex items-center gap-3 overflow-hidden">
                <button
                  onClick={handleBackToList}
                  className="md:hidden p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Profil Avatar & Nama */}
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border border-gray-200 dark:border-gray-700 shadow-sm cursor-pointer hover:opacity-90 transition-opacity">
                    <AvatarImage
                      src={activeChat.avatar}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-gradient-to-br from-[#F04E30] to-[#d64225] text-white font-bold text-sm">
                      {activeChat.recruiterName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col overflow-hidden">
                    <h2 className="text-sm font-bold text-gray-900 dark:text-white leading-tight truncate">
                      {activeChat.recruiterName}
                    </h2>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                      <span className="font-medium truncate">
                        {activeChat.role}
                      </span>
                      <span className="w-0.5 h-0.5 bg-gray-400 rounded-full"></span>
                      <span className="truncate">
                        {activeChat.organization?.name}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* KANAN: Action Buttons */}
              <div className="flex items-center gap-1 sm:gap-2 pl-2">
                <div className="hidden sm:flex items-center gap-1 pr-2 border-r border-gray-200 dark:border-gray-800">
                  <TooltipButton
                    icon={<Phone className="w-4 h-4" />}
                    tooltip="Call"
                  />
                  <TooltipButton
                    icon={<Video className="w-4 h-4" />}
                    tooltip="Video Call"
                  />
                </div>
                <TooltipButton
                  icon={<Search className="w-4 h-4" />}
                  tooltip="Search in chat"
                />
                <TooltipButton
                  icon={<Archive className="w-4 h-4" />}
                  tooltip="Archive"
                />

                {/* Menu Dropdown untuk Mobile/Desktop */}
                <button className="h-9 w-9 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* --- ISI PESAN (Scrollable) --- */}
            <ScrollArea className="flex-1 h-0 w-full bg-[#F9FAFB] dark:bg-[#09090b] pt-20">
              {" "}
              {/* pt-20 untuk kompensasi header fixed */}
              <div className="px-4 md:px-8 max-w-4xl mx-auto w-full pb-6 space-y-2">
                {/* Timestamp Info */}
                <div className="flex items-center justify-center my-6">
                  <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest bg-gray-100 dark:bg-gray-900 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-800">
                    Started {activeChat.messages[0]?.time}
                  </span>
                </div>

                {activeChat.messages.map((msg) => {
                  const isMe = msg.sender === "me";
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col gap-1 w-full group animate-in slide-in-from-bottom-2 fade-in duration-300 ${isMe ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`flex items-baseline gap-2 mb-1 ${isMe ? "flex-row-reverse" : "flex-row"}`}
                      >
                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                          {isMe ? "Anda" : activeChat.recruiterName}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          {msg.time}
                        </span>
                      </div>
                      <div
                        className={`
                                    relative max-w-[85%] sm:max-w-[75%] px-5 py-3.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm 
                                    ${
                                      isMe
                                        ? "bg-[#F04E30] text-white rounded-tr-sm selection:bg-white/30"
                                        : "bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-sm selection:bg-orange-100 dark:selection:bg-orange-900/30"
                                    }
                              `}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} className="h-1" />
              </div>
            </ScrollArea>

            {/* --- INPUT AREA (Fixed Bottom) --- */}
            <div className="shrink-0 p-4 md:p-6 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 z-20">
              <div className="max-w-4xl mx-auto w-full">
                <div
                  className={`
                        border rounded-2xl shadow-sm overflow-hidden transition-all duration-200 bg-white dark:bg-gray-900 
                        ${messageInput ? "border-[#F04E30] ring-1 ring-[#F04E30]/20" : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"}
                    `}
                >
                  <textarea
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={`Ketik pesan untuk ${activeChat.recruiterName}...`}
                    className="w-full min-h-[50px] md:min-h-[60px] p-4 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none resize-none bg-transparent"
                  />
                  <div className="bg-gray-50/50 dark:bg-gray-800/30 px-3 py-2 flex items-center justify-between border-t border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-4">
                      <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
                        <Switch
                          id="mute-mode"
                          checked={muteThread}
                          onCheckedChange={setMuteThread}
                          className="scale-75 data-[state=checked]:bg-[#F04E30]"
                        />
                        <label
                          htmlFor="mute-mode"
                          className="cursor-pointer select-none font-medium"
                        >
                          Mute thread
                        </label>
                      </div>
                      <button className="sm:hidden p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                        <Bell className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <TooltipButton
                        icon={<Paperclip className="w-4 h-4" />}
                        tooltip="Lampirkan File"
                      />
                      <Button
                        onClick={handleSendMessage}
                        disabled={!messageInput.trim()}
                        className={`ml-2 h-9 px-4 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${messageInput.trim() ? "bg-[#F04E30] hover:bg-[#d64225] text-white shadow-md shadow-orange-500/20" : "bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed"}`}
                      >
                        Send <Send className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          // EMPTY STATE
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-gray-50/30 dark:bg-gray-900/30">
            <div className="w-24 h-24 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-100 dark:border-gray-800 animate-in zoom-in duration-500">
              <Inbox className="w-10 h-10 text-gray-300 dark:text-gray-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Belum ada pesan dipilih
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 max-w-xs mx-auto">
              Pilih salah satu percakapan dari daftar di sebelah kiri untuk
              mulai membaca.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---

function NavButton({ icon, label, count, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
            w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all duration-200 mb-0.5 group 
            ${
              active
                ? "bg-[#F04E30] text-white font-medium shadow-md shadow-orange-500/20"
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
            }
        `}
    >
      <div className="flex items-center gap-3">
        <span
          className={`${active ? "text-white" : "text-gray-500 dark:text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300"} transition-colors`}
        >
          {icon}
        </span>
        <span>{label}</span>
      </div>
      {count && (
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${active ? "bg-white/20 text-white" : "bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 group-hover:bg-white dark:group-hover:bg-gray-700"}`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

function TooltipButton({ icon, tooltip, onClick }) {
  return (
    <button
      onClick={onClick}
      className="h-9 w-9 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-[#F04E30] dark:hover:text-[#F04E30] transition-colors"
      title={tooltip}
    >
      {icon}
    </button>
  );
}
