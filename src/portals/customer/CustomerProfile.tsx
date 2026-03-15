import { useState } from 'react';

import { User, Shield, Plane, Edit3, Save, Award } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';

const tiers = ['bronze', 'silver', 'gold', 'platinum'] as const;

export default function CustomerProfile() {
    const { user } = useAuthStore();
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">My Profile</h1>
                    <p className="text-slate-500 mt-1">Manage your personal details and preferences</p>
                </div>
                <Button variant={editing ? 'teal' : 'outline'} icon={editing ? <Save size={16} /> : <Edit3 size={16} />}
                    onClick={() => setEditing(!editing)}>
                    {editing ? 'Save Changes' : 'Edit Profile'}
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                    <Card>
                        <div className="text-center">
                            <div className="relative inline-block mb-4">
                                <img src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`}
                                    className="w-24 h-24 rounded-full" alt="avatar" />
                                {editing && (
                                    <button className="absolute bottom-0 right-0 w-7 h-7 bg-[#FF6B4A] text-white rounded-full flex items-center justify-center">
                                        <Edit3 size={12} />
                                    </button>
                                )}
                            </div>
                            <h2 className="font-display font-bold text-xl text-slate-800 dark:text-slate-100">{user?.name}</h2>
                            <p className="text-slate-500 text-sm">{user?.email}</p>
                            <div className="mt-3 flex justify-center">
                                <Badge variant="gold">Gold Member</Badge>
                            </div>
                        </div>
                    </Card>

                    {/* Loyalty */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Loyalty Status</CardTitle>
                            <Award size={18} className="text-[#FFB800]" />
                        </CardHeader>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Points Balance</span>
                                <span className="font-bold text-slate-800 dark:text-slate-100">12,400</span>
                            </div>
                            <div className="h-2 bg-slate-100 dark:bg-[#1A2D45] rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-[#FFB800] to-[#FF6B4A] rounded-full" style={{ width: '62%' }} />
                            </div>
                            <p className="text-xs text-slate-500">7,600 more points to Platinum</p>
                            <div className="grid grid-cols-4 gap-1 mt-2">
                                {tiers.map(tier => (
                                    <div key={tier} className={`text-xs text-center py-1 rounded-lg font-medium ${tier === 'gold' ? 'bg-[#FFB800]/15 text-[#FFB800]' : 'text-slate-400'}`}>
                                        {tier.charAt(0).toUpperCase() + tier.slice(1)}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                            <User size={18} className="text-slate-400" />
                        </CardHeader>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Full Name" value={name} onChange={e => setName(e.target.value)} disabled={!editing} />
                            <Input label="Email Address" value={email} onChange={e => setEmail(e.target.value)} disabled={!editing} />
                            <Input label="Phone Number" defaultValue="+44 7700 900123" disabled={!editing} />
                            <Input label="Nationality" defaultValue="British" disabled={!editing} />
                            <Input label="Date of Birth" type="date" defaultValue="1990-06-15" disabled={!editing} />
                            <Input label="Preferred Language" defaultValue="English" disabled={!editing} />
                        </div>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Passport & Documents</CardTitle>
                            <Shield size={18} className="text-slate-400" />
                        </CardHeader>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Passport Number" defaultValue="GB1234567" disabled={!editing} />
                            <Input label="Expiry Date" type="date" defaultValue="2027-08-15" disabled={!editing} />
                            <Input label="Issuing Country" defaultValue="United Kingdom" disabled={!editing} />
                            <Input label="Visa Type" defaultValue="British Passport" disabled={!editing} />
                        </div>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Travel Preferences</CardTitle>
                            <Plane size={18} className="text-slate-400" />
                        </CardHeader>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Preferred Seat" defaultValue="Window" disabled={!editing} />
                            <Input label="Meal Type" defaultValue="Standard" disabled={!editing} />
                            <Input label="Frequent Flyer" defaultValue="BA Executive Club" disabled={!editing} />
                            <Input label="Cabin Class" defaultValue="Business" disabled={!editing} />
                        </div>
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Dietary Restrictions</label>
                            <div className="flex gap-2 flex-wrap">
                                {['None', 'Vegetarian', 'Vegan', 'Halal', 'Kosher', 'Gluten-free'].map(d => (
                                    <button key={d} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${d === 'None' ? 'bg-[#1B9C85] text-white' : 'bg-slate-100 dark:bg-[#1A2D45] text-slate-600 dark:text-slate-400'}`} disabled={!editing}>
                                        {d}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
