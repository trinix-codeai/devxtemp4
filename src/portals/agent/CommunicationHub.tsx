import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Paperclip, Search, Mail, Phone, MoreVertical } from 'lucide-react';
import { messageThreads } from '../../data/mockData';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const mockMessages = [
    { id: 'm1', direction: 'inbound', content: 'Hi David, I was wondering if we could arrange a private catamaran for the 18th of May?', time: '10:12', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
    { id: 'm2', direction: 'outbound', content: 'Hi Emma! Absolutely, I can check availability for private catamarans on that date. Do you have a preference on time or duration?', time: '10:24', avatar: '' },
    { id: 'm3', direction: 'inbound', content: 'We would love a sunset cruise, maybe 4-5 hours? Budget around $800-1000 for two people.', time: '10:31', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
    { id: 'm4', direction: 'outbound', content: 'Perfect! I have found a couple of great options. Let me put together a quick quotation and send it over.', time: '10:45', avatar: '' },
    { id: 'm5', direction: 'inbound', content: 'Could you arrange a private catamaran for the 18th?', time: '10:30', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
];

const templates = [
    'Booking confirmation with all details attached.',
    'Your payment reminder is due on [DATE].',
    'Pre-departure checklist for your upcoming trip.',
    'Your visa documents are required by [DATE].',
];

export default function CommunicationHub() {
    const [selectedThread, setSelectedThread] = useState(messageThreads[0].id);
    const [message, setMessage] = useState('');
    const [activeChannel, setActiveChannel] = useState('all');
    const thread = messageThreads.find(t => t.id === selectedThread);

    const channels = ['all', 'whatsapp', 'email', 'sms', 'in-app'];
    const filtered = activeChannel === 'all' ? messageThreads : messageThreads.filter(t => t.channel === activeChannel);

    const sentimentColor = (s?: string) => s === 'positive' ? 'text-[#1B9C85]' : s === 'negative' ? 'text-red-500' : 'text-slate-400';
    const sentimentEmoji = (s?: string) => s === 'positive' ? '😊' : s === 'negative' ? '😟' : '😐';

    return (
        <div className="flex h-[calc(100vh-0px)] max-h-full">
            {/* Thread List */}
            <div className="w-80 flex-shrink-0 border-r border-slate-100 dark:border-[#1A2D45] flex flex-col bg-white dark:bg-[#0D1B2E]">
                <div className="p-4 border-b border-slate-100 dark:border-[#1A2D45]">
                    <h2 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 mb-3">Messages</h2>
                    <Input placeholder="Search conversations..." icon={<Search size={16} />} />
                    <div className="flex gap-1 mt-3 overflow-x-auto no-scrollbar">
                        {channels.map(ch => (
                            <button key={ch} onClick={() => setActiveChannel(ch)}
                                className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize whitespace-nowrap transition-all ${activeChannel === ch ? 'bg-[#1B9C85] text-white' : 'bg-slate-100 dark:bg-[#1A2D45] text-slate-600 dark:text-slate-400'}`}>
                                {ch}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {filtered.map(t => (
                        <div key={t.id} onClick={() => setSelectedThread(t.id)}
                            className={`p-4 cursor-pointer border-b border-slate-50 dark:border-[#1A2D45]/50 hover:bg-slate-50 dark:hover:bg-[#1A2D45]/30 transition-colors ${selectedThread === t.id ? 'bg-[#1B9C85]/5 border-l-2 border-l-[#1B9C85]' : ''}`}>
                            <div className="flex items-start gap-3">
                                <div className="relative">
                                    <img src={t.customerAvatar} className="w-10 h-10 rounded-full" alt={t.customerName} />
                                    {t.unreadCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF6B4A] text-white text-xs rounded-full flex items-center justify-center font-bold">{t.unreadCount}</span>}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-0.5">
                                        <span className="font-semibold text-sm text-slate-800 dark:text-slate-100">{t.customerName}</span>
                                        <span className={sentimentColor(t.sentiment)}>{sentimentEmoji(t.sentiment)}</span>
                                    </div>
                                    <p className="text-xs text-slate-500 truncate">{t.lastMessage}</p>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="text-xs text-slate-400">{new Date(t.lastMessageAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                                        <Badge variant="default" size="sm" className="capitalize">{t.channel}</Badge>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
                {/* Chat Header */}
                {thread && (
                    <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-[#1A2D45] bg-white dark:bg-[#0D1B2E]">
                        <div className="flex items-center gap-3">
                            <img src={thread.customerAvatar} className="w-10 h-10 rounded-full" alt={thread.customerName} />
                            <div>
                                <div className="font-semibold text-slate-800 dark:text-slate-100">{thread.customerName}</div>
                                <div className="text-xs text-slate-500">Booking: {thread.bookingRef} · {thread.channel}</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2 hover:bg-slate-100 dark:hover:bg-[#1A2D45] rounded-lg transition-colors"><Mail size={16} className="text-slate-500" /></button>
                            <button className="p-2 hover:bg-slate-100 dark:hover:bg-[#1A2D45] rounded-lg transition-colors"><Phone size={16} className="text-slate-500" /></button>
                            <button className="p-2 hover:bg-slate-100 dark:hover:bg-[#1A2D45] rounded-lg transition-colors"><MoreVertical size={16} className="text-slate-500" /></button>
                        </div>
                    </div>
                )}

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50 dark:bg-[#060E1A]">
                    {mockMessages.map(msg => (
                        <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.direction === 'outbound' ? 'flex-row-reverse' : 'flex-row'} gap-3 items-end`}>
                            {msg.direction === 'inbound' && <img src={msg.avatar} className="w-7 h-7 rounded-full flex-shrink-0" alt="" />}
                            <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl text-sm ${msg.direction === 'outbound'
                                ? 'bg-[#1B9C85] text-white rounded-br-sm'
                                : 'bg-white dark:bg-[#0D1B2E] text-slate-800 dark:text-slate-100 border border-slate-100 dark:border-[#1A2D45] rounded-bl-sm'
                                }`}>
                                {msg.content}
                                <div className={`text-xs mt-1.5 ${msg.direction === 'outbound' ? 'text-white/60 text-right' : 'text-slate-400'}`}>{msg.time}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Quick Templates */}
                <div className="px-6 py-2 bg-white dark:bg-[#0D1B2E] border-t border-slate-100 dark:border-[#1A2D45] overflow-x-auto no-scrollbar">
                    <div className="flex gap-2 pb-1">
                        {templates.map((t, i) => (
                            <button key={i} onClick={() => setMessage(t)}
                                className="text-xs bg-slate-100 dark:bg-[#1A2D45] text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-full whitespace-nowrap hover:bg-[#1B9C85]/10 hover:text-[#1B9C85] transition-colors">
                                {t.slice(0, 30)}...
                            </button>
                        ))}
                    </div>
                </div>

                {/* Input */}
                <div className="flex items-center gap-3 px-6 py-4 bg-white dark:bg-[#0D1B2E] border-t border-slate-100 dark:border-[#1A2D45]">
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-[#1A2D45] rounded-xl transition-colors"><Paperclip size={18} className="text-slate-500" /></button>
                    <input value={message} onChange={e => setMessage(e.target.value)} placeholder="Type a message..."
                        className="flex-1 bg-slate-100 dark:bg-[#1A2D45] rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1B9C85]/30" />
                    <Button variant="teal" size="sm" icon={<Send size={15} />}
                        onClick={() => setMessage('')} disabled={!message}>Send</Button>
                </div>
            </div>
        </div>
    );
}
