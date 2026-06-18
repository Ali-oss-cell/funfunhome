import React, { useState } from 'react';
import { Roomie } from '../types';

interface SettingsViewProps {
  roomies: Roomie[];
  onAddRoomie: (name: string, points: number, avatarUrl: string) => void;
  onSetCurrentUser: (id: string) => void;
  onResetData: () => void;
  householdName: string;
  onSetHouseholdName: (name: string) => void;
}

export default function SettingsView({
  roomies,
  onAddRoomie,
  onSetCurrentUser,
  onResetData,
  householdName,
  onSetHouseholdName,
}: SettingsViewProps) {
  const [showAddMember, setShowAddMember] = useState(false);
  const [newRoomieName, setNewRoomieName] = useState('');
  const [newRoomiePoints, setNewRoomiePoints] = useState(500);
  const [selectedAvatarUrl, setSelectedAvatarUrl] = useState('');

  // Preset Avatars from raw illustration URLs (Open Peeps style)
  const PRESET_AVATARS = [
    {
      id: 'av-1',
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLshiYUIbE_yOxhCbdmuWAgiGrbpDemR70MFeg-FyNM0MHKqsJyeUU6qS4mrDjkXqQ5ZVvrlO7-0hBIgzM9ZoWHl5mMQKtpWmzkQFXmWpInY59oCQ0syTLMFU2b8URB-M9KzQbjoqvmVl_9HMkzEjSmvhrFv8_lbhLw8fJntxvT4-u4zJ9kB9wN60RrGPRvOWkXAm78oLE5kyhSR9g5pb_O2Q3zZ__E7WnETsk_A3dQtffNkxS-mEN3FTg',
      label: 'Glasses & Hoodie (Alex)'
    },
    {
      id: 'av-2',
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLt294o8qPDi8hTsdtijWv8lryA72gAS44ovHbODe35vwGoGLaLFjQ7CfLjMDjqhQRlvIyX5rHLLwQicuT_7Pfqr1FFb2UuRwO0kulEYiFSJ9Z69a8gEvH4wMJtTesn-Qt_uSouKHpk6b_XXB3fplNVuJZYz_NtqRiL1DEaoAxlLF8ot3bBFScnBc_RVp_-Cb1lBC_WABSgaTnSojBHgiPCvlSqp0d7kmXYXtFmTHcEIxzWDex7zUuzlOA',
      label: 'Long Hair & Smile (Jordan)'
    },
    {
      id: 'av-3',
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLsswy9Ij03hjHifh0gvFFINRZjnc0OwQQC5b2-tft9zfO9gDfL_ridc1rpANETyIoWcs-ELMQP-KJTIbmuVHzZpPRhU6NiK8ds11Z8vcosTJMSRkPNJK4k4QENDCU1s2F3sN7berlKr92vK_n5h3vYKZJKpffy0-Xjjg_BuwLZvskBDKZK6r7v7TtdlK2w4rePYGqFsvRQyJfj8hNV80QGhRu9HB_q_SgPmomD5g-13STz3-5SGmI24Hg',
      label: 'Beanie & Beard (Casey)'
    },
    {
      id: 'av-4',
      url: 'https://lh3.googleusercontent.com/aida/AP1WRLuG_OEL0msEaXg9YB-UFOogja_DHFkIUquHInnEkvfQYmqqo4amtbA_khqtWFtcxpy3vFXU4OkIqhH5yyH8GYVTU2wfOoQIA8vNUNmEegrVtTuna-T4yQRVxfWgU33gpsW5TmOt7BE36hZRYfP0h0uZAIiaIrzZ_c6I0lyB-MvC_0xS8Dghyv0SNAJ4MB2MmP4ZK4ySl548GCqBsPJxoHGh3h6EWm-1jOhKxtQejT7E-cirDpiMUCPPDA',
      label: 'Cap & Focused (Sam)'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomieName.trim()) return;
    const finalAvatar = selectedAvatarUrl || PRESET_AVATARS[Math.floor(Math.random() * PRESET_AVATARS.length)].url;
    onAddRoomie(newRoomieName.toUpperCase(), newRoomiePoints, finalAvatar);
    setNewRoomieName('');
    setSelectedAvatarUrl('');
    setShowAddMember(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title */}
      <div className="border-b-[3px] border-black pb-4">
        <h2 className="font-mono text-2xl font-bold uppercase text-black">HOUSE SETTINGS</h2>
        <p className="text-gray-500 font-mono text-xs">Configure the shared environment properties, members list, and active context.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Side: General and switches */}
        <div className="space-y-6">
          {/* General Household Name Info */}
          <div className="bg-white border-[3px] border-black p-6 neo-shadow space-y-4">
            <h3 className="font-mono font-bold uppercase text-sm border-b-[2px] border-black pb-2 text-black">
              HOUSE BRANDING
            </h3>

            <div>
              <label className="block font-mono font-bold text-xs uppercase text-black mb-1">
                Household Title (E.g. The Bunker)
              </label>
              <input 
                type="text"
                value={householdName}
                onChange={(e) => onSetHouseholdName(e.target.value.toUpperCase())}
                placeholder="THE BUNKER"
                className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm uppercase text-black focus:bg-electric-yellow/10 focus:outline-hidden"
              />
            </div>
            <p className="text-gray-400 font-mono text-[10px] uppercase">
              Updates header displays and titles across all active device sessions.
            </p>
          </div>

          {/* Current User Switcher Context */}
          <div className="bg-white border-[3px] border-black p-6 neo-shadow space-y-4">
            <div>
              <h3 className="font-mono font-bold uppercase text-sm border-b-[2px] border-black pb-2 text-black">
                ACTIVE USER SIMULATOR
              </h3>
              <p className="text-xs text-gray-400 font-mono mt-1">Switch who you are to simulate consensus and permissions!</p>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {roomies.map((roomie) => {
                const isActiveUser = roomie.isCurrentUser;
                return (
                  <button 
                    key={roomie.id}
                    onClick={() => onSetCurrentUser(roomie.id)}
                    className={`w-full p-3 border-[2px] border-black font-mono text-xs font-bold uppercase transition-all flex items-center justify-between cursor-pointer ${
                      isActiveUser 
                        ? 'bg-electric-yellow border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]' 
                        : 'bg-cream hover:bg-white text-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img 
                        src={roomie.avatarUrl} 
                        alt={roomie.name} 
                        className="w-8 h-8 rounded-full border-2 border-black object-cover"
                      />
                      <span>{roomie.name}</span>
                    </div>
                    <span>{isActiveUser ? '✓ LOGGED IN' : 'SIMULATE'}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reset Action */}
          <div className="bg-white border-[3px] border-black p-6 neo-shadow space-y-4">
            <h3 className="font-mono font-bold uppercase text-sm text-red-600 border-b-[2px] border-red-200 pb-2">
              DANGER ZONE
            </h3>
            <p className="text-xs text-gray-500 font-mono">
              Restores list of household roomies, chores, bills, and bylaws to pre-authored initial template values.
            </p>
            <button 
              onClick={onResetData}
              className="w-full bg-white hover:bg-red-100 border-[3px] border-red-600 text-red-600 font-mono text-xs font-bold uppercase p-3 active-press transition-colors cursor-pointer"
            >
              Reset All Simulation Data
            </button>
          </div>
        </div>

        {/* Right Side: Members managing */}
        <div className="space-y-6">
          <div className="bg-white border-[3px] border-black p-6 neo-shadow space-y-4">
            <div className="flex justify-between items-center border-b-[2px] border-black pb-2">
              <h3 className="font-mono font-bold uppercase text-sm text-black">
                HOUSE SHARE MEMBERS ({roomies.length})
              </h3>
              
              <button 
                onClick={() => setShowAddMember(!showAddMember)}
                className="bg-electric-yellow hover:bg-yellow-300 px-2 py-1 border-[2px] border-black font-mono text-[10px] font-bold uppercase active-press cursor-pointer"
              >
                {showAddMember ? 'Close Form' : 'Invite New'}
              </button>
            </div>

            {showAddMember && (
              <form onSubmit={handleSubmit} className="border-[2px] border-black p-4 bg-cream/30 space-y-3">
                <h4 className="font-mono font-bold uppercase text-xs text-black">Invite Member</h4>
                
                <div>
                  <label className="block font-mono font-bold text-[10px] uppercase text-black mb-1">Roomie Name</label>
                  <input 
                    type="text"
                    value={newRoomieName}
                    onChange={(e) => setNewRoomieName(e.target.value)}
                    placeholder="E.g. Sam, Casey, Taylor"
                    className="w-full bg-white border-[2px] border-black p-1.5 font-mono text-xs uppercase focus:outline-hidden"
                    required
                  />
                </div>

                <div>
                  <label className="block font-mono font-bold text-[10px] uppercase text-black mb-1">Starting Point Balance</label>
                  <input 
                    type="number"
                    min="0"
                    value={newRoomiePoints}
                    onChange={(e) => setNewRoomiePoints(parseInt(e.target.value) || 0)}
                    className="w-full bg-white border-[2px] border-black p-1.5 font-mono text-xs focus:outline-hidden"
                    required
                  />
                </div>

                <div>
                  <label className="block font-mono font-bold text-[10px] uppercase mb-1 text-black">Select Peep Style Icon</label>
                  <div className="grid grid-cols-2 gap-2">
                    {PRESET_AVATARS.map((av) => (
                      <div 
                        key={av.id}
                        onClick={() => setSelectedAvatarUrl(av.url)}
                        className={`p-2 border-[2px] rounded-xs cursor-pointer flex items-center gap-2 select-none ${
                          selectedAvatarUrl === av.url 
                            ? 'bg-electric-yellow/20 border-black' 
                            : 'bg-white border-gray-200'
                        }`}
                      >
                        <img src={av.url} alt={av.label} className="w-8 h-8 rounded-full border border-black object-cover bg-cream" />
                        <span className="font-mono text-[9px] uppercase leading-tight font-bold text-gray-500">{av.label.split(' ')[0]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-black text-white hover:bg-electric-yellow hover:text-black py-2 font-mono text-xs font-bold uppercase active-press cursor-pointer"
                >
                  Confirm Invite Entry
                </button>
              </form>
            )}

            <div className="divide-y-[2px] divide-black pt-2">
              {roomies.map((roomie) => (
                <div key={roomie.id} className="py-3 flex justify-between items-center bg-white">
                  <div className="flex items-center gap-3">
                    <img 
                      src={roomie.avatarUrl} 
                      alt={roomie.name} 
                      className="w-10 h-10 rounded-full border-[2.5px] border-black object-cover bg-cream shadow-xs"
                    />
                    <div>
                      <span className="font-mono font-bold text-sm uppercase text-black flex items-center gap-1.5 leading-tight">
                        {roomie.name}
                        {roomie.isCurrentUser && (
                          <span className="bg-green-100 text-green-700 text-[8px] font-bold px-1 py-[1px] border border-green-700 tracking-wide uppercase">YOU</span>
                        )}
                      </span>
                      <p className="font-mono text-xs text-gray-400">Account status active</p>
                    </div>
                  </div>

                  <span className="font-mono text-xs font-bold text-black border-[2px] border-black px-2 py-1 bg-cream neo-shadow-sm shadow-xs">
                    {roomie.points.toLocaleString()} PTS
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
