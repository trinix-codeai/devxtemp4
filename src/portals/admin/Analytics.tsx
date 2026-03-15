import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Line } from 'recharts';
import { Calendar, Download, Filter, TrendingUp, Users, Target } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import StatCard from '../../components/ui/StatCard';

const performanceData = [
    { month: 'Jan', revenue: 120000, bookings: 450, margin: 18.5 },
    { month: 'Feb', revenue: 145000, bookings: 520, margin: 19.2 },
    { month: 'Mar', revenue: 180000, bookings: 610, margin: 18.8 },
    { month: 'Apr', revenue: 165000, bookings: 580, margin: 19.5 },
    { month: 'May', revenue: 210000, bookings: 720, margin: 20.1 },
    { month: 'Jun', revenue: 250000, bookings: 850, margin: 21.0 },
];

const destData = [
    { name: 'Europe', value: 45 },
    { name: 'Asia', value: 25 },
    { name: 'Americas', value: 20 },
    { name: 'Africa', value: 10 },
];

const COLORS = ['#0A2647', '#1B9C85', '#FF6B4A', '#FFB800'];

export default function Analytics() {
    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">Analytics & Insights</h1>
                    <p className="text-slate-500 text-sm mt-1">Comprehensive platform performance metrics</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" icon={<Calendar size={16} />}>Last 6 Months</Button>
                    <Button variant="primary" icon={<Download size={16} />}>Export Report</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Total Revenue (YTD)" value="$1.07M" change={24.5} icon={<TrendingUp size={18} />} />
                <StatCard label="Total Bookings" value="3,730" change={18.2} icon={<Target size={18} />} delay={0.1} />
                <StatCard label="Active Clients" value="12,450" change={8.4} icon={<Users size={18} />} delay={0.2} />
                <StatCard label="Avg. Margin" value="19.4%" change={1.2} icon={<TrendingUp size={18} />} delay={0.3} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Revenue & Booking Correlation</CardTitle>
                        <Button variant="ghost" size="xs" icon={<Filter size={14} />}>Filter</Button>
                    </CardHeader>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={performanceData}>
                            <defs>
                                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#1B9C85" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#1B9C85" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
                            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
                            <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#1B9C85" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} name="Revenue" />
                            <Line yAxisId="right" type="monotone" dataKey="bookings" stroke="#0A2647" strokeWidth={3} dot={{ r: 4 }} name="Bookings" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Top Destinations</CardTitle></CardHeader>
                    <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                            <Pie data={destData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                {destData.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                        {destData.map((d, i) => (
                            <div key={d.name} className="flex items-center gap-2 text-sm">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                                <span className="text-slate-600 dark:text-slate-400">{d.name}</span>
                                <span className="font-semibold text-slate-800 dark:text-slate-100 ml-auto">{d.value}%</span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="lg:col-span-3">
                    <CardHeader><CardTitle>Profit Margin Analysis</CardTitle></CardHeader>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={performanceData} barSize={40}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[15, 25]} />
                            <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} cursor={{ fill: 'rgba(148,163,184,0.05)' }} />
                            <Bar dataKey="margin" fill="#FFB800" radius={[6, 6, 0, 0]} name="Margin %">
                                {performanceData.map((d, index) => (
                                    <Cell key={`cell-${index}`} fill={d.margin > 20 ? '#1B9C85' : '#FFB800'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>
        </div>
    );
}
