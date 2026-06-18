import { useState, useEffect } from 'react';
import { 
  INITIAL_ROOMIES, 
  INITIAL_CHORES, 
  INITIAL_SKIP_REQUESTS, 
  INITIAL_LEDGER, 
  INITIAL_BYLAWS 
} from '../data';
import { Roomie, Chore, SkipRequest, LedgerEntry, Bylaw, ConsensusStatus } from '../types';

// Importing sub-views
import DashboardView from '../components/DashboardView';
import ChoresView from '../components/ChoresView';
import LedgerView from '../components/LedgerView';
import RulesView from '../components/RulesView';
import SettingsView from '../components/SettingsView';
import SkipRequestModal from '../components/SkipRequestModal';
import { getSession } from '../lib/auth';

export default function BunkerApp() {
  // --- Persistent Storage State ---
  const [householdName, setHouseholdName] = useState<string>('THE BUNKER');
  const [roomies, setRoomies] = useState<Roomie[]>(INITIAL_ROOMIES);
  const [chores, setChores] = useState<Chore[]>(INITIAL_CHORES);
  const [skipRequests, setSkipRequests] = useState<SkipRequest[]>(INITIAL_SKIP_REQUESTS);
  const [ledger, setLedger] = useState<LedgerEntry[]>(INITIAL_LEDGER);
  const [bylaws, setBylaws] = useState<Bylaw[]>(INITIAL_BYLAWS);

  // Layout tabs state
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  // Custom Toast States
  const [toast, setToast] = useState<{ text: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Interactive modal trigger
  const [activeSkipRequestId, setActiveSkipRequestId] = useState<string | null>(null);
  const [isAddRoomieOpen, setIsAddRoomieOpen] = useState(false);

  // --- Initialize state from LocalStorage ---
  useEffect(() => {
    try {
      const storedName = localStorage.getItem('bunker_household_name');
      const storedRoomies = localStorage.getItem('bunker_roomies');
      const storedChores = localStorage.getItem('bunker_chores');
      const storedSkips = localStorage.getItem('bunker_skips');
      const storedLedger = localStorage.getItem('bunker_ledger');
      const storedBylaws = localStorage.getItem('bunker_bylaws');

      if (storedName) setHouseholdName(storedName);
      if (storedChores) setChores(JSON.parse(storedChores));
      if (storedSkips) setSkipRequests(JSON.parse(storedSkips));
      if (storedLedger) setLedger(JSON.parse(storedLedger));
      if (storedBylaws) setBylaws(JSON.parse(storedBylaws));

      let loadedRoomies: Roomie[] = storedRoomies
        ? JSON.parse(storedRoomies)
        : INITIAL_ROOMIES;

      const session = getSession();
      if (session?.memberId) {
        loadedRoomies = loadedRoomies.map((roomie) => ({
          ...roomie,
          isCurrentUser: roomie.id === session.memberId,
        }));
      }

      setRoomies(loadedRoomies);
    } catch (e) {
      console.warn('Could not read from localStorage', e);
    }
  }, []);

  // --- Save states to LocalStorage on updates ---
  const saveState = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn('Could not write state to localStorage', e);
    }
  };

  // Utilities to trigger dynamic toasts
  const triggerToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ text, type });
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Current logged-in active simulator profile
  const currentUser = roomies.find((r) => r.isCurrentUser) || roomies[0] || {
    id: 'unknown',
    name: 'GUEST',
    points: 0,
    avatarUrl: ''
  };

  // Outstanding house debt total
  const houseDebt = ledger
    .filter((entry) => !entry.isPaid)
    .reduce((sum, entry) => sum + entry.amount, 0);

  // --- Handlers & Controllers ---

  // 1. Swapping active user context
  const handleSetCurrentUser = (id: string) => {
    const updated = roomies.map((roomie) => ({
      ...roomie,
      isCurrentUser: roomie.id === id,
    }));
    setRoomies(updated);
    saveState('bunker_roomies', updated);
    
    const switchedUser = updated.find((r) => r.id === id);
    triggerToast(`Simulation profile switched to ${switchedUser?.name}!`, 'info');
  };

  // 2. Chores handlers
  const handleAddChore = (newChoreData: Omit<Chore, 'id' | 'isCompleted'>) => {
    const newChore: Chore = {
      ...newChoreData,
      id: `chore-${Date.now()}`,
      isCompleted: false,
    };
    const updated = [newChore, ...chores];
    setChores(updated);
    saveState('bunker_chores', updated);
    triggerToast(`Chore "${newChore.title}" proposed successfully!`, 'success');
  };

  const handleToggleCompleteChore = (choreId: string) => {
    const matchChore = chores.find((c) => c.id === choreId);
    if (!matchChore) return;

    const nextCompletedState = !matchChore.isCompleted;
    
    // Adjust points of the assignee
    const updatedRoomies = roomies.map((roomie) => {
      if (roomie.id === matchChore.assignedToId) {
        return {
          ...roomie,
          points: Math.max(0, roomie.points + (nextCompletedState ? matchChore.reward : -matchChore.reward)),
        };
      }
      return roomie;
    });

    const updatedChores = chores.map((chore) => {
      if (chore.id === choreId) {
        return { ...chore, isCompleted: nextCompletedState };
      }
      return chore;
    });

    setRoomies(updatedRoomies);
    setChores(updatedChores);
    saveState('bunker_roomies', updatedRoomies);
    saveState('bunker_chores', updatedChores);

    const pointsWord = nextCompletedState ? 'added' : 'subtracted';
    triggerToast(
      `Chore marked ${nextCompletedState ? 'completed' : 'active'}! ${matchChore.reward} PTS ${pointsWord} to assignee.`,
      nextCompletedState ? 'success' : 'info'
    );
  };

  const handleDeleteChore = (choreId: string) => {
    const updated = chores.filter((c) => c.id !== choreId);
    setChores(updated);
    saveState('bunker_chores', updated);
    triggerToast('Chore removed from household system.', 'info');
  };

  // 3. Skip Request consensus triggers
  const handleOpenSkipRequestModal = (skipId: string) => {
    if (skipId === 'skip-instant') {
      // Propose custom skip for Alex's bathroom cleaning duty
      const tempSkipRequestId = `skip-${Date.now()}`;
      
      // Let's check if Alex's Clean Bathroom chore exists, if so link it
      const bathroomChore = chores.find((c) => c.id === 'chore-1' || c.title.includes('BATHROOM'));
      const targetChoreId = bathroomChore?.id || 'chore-1';
      
      const newSkip: SkipRequest = {
        id: tempSkipRequestId,
        choreId: targetChoreId,
        choreTitle: bathroomChore?.title || 'CLEAN THE BATHROOM',
        cost: 500,
        consensus: {
          'roomie-alex': 'APPROVED',
          'roomie-jordan': 'PENDING',
          'roomie-sam': 'DENIED'
        }
      };

      // Connect it is list
      const updatedSkips = [newSkip, ...skipRequests.filter((s) => s.choreId !== targetChoreId)];
      const updatedChores = chores.map((c) => {
        if (c.id === targetChoreId) {
          return { ...c, skipRequestId: tempSkipRequestId };
        }
        return c;
      });

      setSkipRequests(updatedSkips);
      setChores(updatedChores);
      saveState('bunker_skips', updatedSkips);
      saveState('bunker_chores', updatedChores);
      
      setActiveSkipRequestId(tempSkipRequestId);
      triggerToast('Skip consensus pending house review!', 'info');
    } else {
      setActiveSkipRequestId(skipId);
    }
  };

  // Handle toggling other roommates status inside the modal mockup
  const handleToggleConsensus = (roomieId: string, status: ConsensusStatus) => {
    const updatedSkips = skipRequests.map((skip) => {
      if (skip.id === activeSkipRequestId) {
        return {
          ...skip,
          consensus: {
            ...skip.consensus,
            [roomieId]: status
          }
        };
      }
      return skip;
    });
    setSkipRequests(updatedSkips);
    saveState('bunker_skips', updatedSkips);
  };

  // Distribute point tax and execute consensus completion of skip card
  const handleApproveSkipConsensus = () => {
    const targetSkip = skipRequests.find((s) => s.id === activeSkipRequestId);
    if (!targetSkip) return;

    const finePayer = roomies.find((roomie) => roomie.isCurrentUser) || roomies[0];
    if (finePayer.points < targetSkip.cost) {
      triggerToast(`Insufficient points! Alex needs ${targetSkip.cost} PTS to skip, currently has ${finePayer.points} PTS.`, 'error');
      return;
    }

    // Deduct cost from fine payer, split reward to other members
    const eligibleRoomiesCount = roomies.length - 1 || 1;
    const splitRewardValue = Math.floor(targetSkip.cost / eligibleRoomiesCount);

    const updatedRoomies = roomies.map((member) => {
      if (member.id === finePayer.id) {
        // Payer loses point fine
        return { ...member, points: Math.max(0, member.points - targetSkip.cost) };
      } else {
        // Other members gain split tax
        return { ...member, points: member.points + splitRewardValue };
      }
    });

    // Remove the bypassed chore from active list, or mark bypassed
    const updatedChores = chores.filter((c) => c.id !== targetSkip.choreId);
    const updatedSkips = skipRequests.filter((s) => s.id !== activeSkipRequestId);

    setRoomies(updatedRoomies);
    setChores(updatedChores);
    setSkipRequests(updatedSkips);
    setActiveSkipRequestId(null);

    saveState('bunker_roomies', updatedRoomies);
    saveState('bunker_chores', updatedChores);
    saveState('bunker_skips', updatedSkips);

    triggerToast(`Skip approved! Point fine of ${targetSkip.cost} PTS shared among remaining roommates (+${splitRewardValue} PTS each).`, 'success');
  };

  const handleDenySkipConsensus = () => {
    const targetSkip = skipRequests.find((s) => s.id === activeSkipRequestId);
    if (!targetSkip) return;

    // Reject the skip requested
    const updatedChores = chores.map((c) => {
      if (c.id === targetSkip.choreId) {
        return { ...c, skipRequestId: undefined }; // remove link
      }
      return c;
    });
    const updatedSkips = skipRequests.filter((s) => s.id !== activeSkipRequestId);

    setChores(updatedChores);
    setSkipRequests(updatedSkips);
    setActiveSkipRequestId(null);

    saveState('bunker_chores', updatedChores);
    saveState('bunker_skips', updatedSkips);

    triggerToast(`Skip Request denied by consensus. Assignee must complete the chore manually!`, 'error');
  };

  // 4. Ledger bill logs
  const handleAddBill = (newBillData: Omit<LedgerEntry, 'id' | 'isPaid'>) => {
    const newBill: LedgerEntry = {
      ...newBillData,
      id: `bill-${Date.now()}`,
      isPaid: false,
    };
    const updated = [newBill, ...ledger];
    setLedger(updated);
    saveState('bunker_ledger', updated);
    triggerToast(`Shared bill "${newBill.title}" recorded!`, 'success');
  };

  const handlePayBill = (id: string) => {
    const updated = ledger.map((item) => {
      if (item.id === id) {
        return { ...item, isPaid: true };
      }
      return item;
    });
    setLedger(updated);
    saveState('bunker_ledger', updated);
    triggerToast('Utilities bill split settles successfully!', 'success');
  };

  const handlePayAllDebt = () => {
    const updated = ledger.map((item) => ({ ...item, isPaid: true }));
    setLedger(updated);
    saveState('bunker_ledger', updated);
    triggerToast('All outstanding shared household bills settled!', 'success');
  };

  // 5. Bylaws triggers
  const handleAddBylaw = (newBylawData: Omit<Bylaw, 'id' | 'votes' | 'isActive' | 'date'>) => {
    const newBylaw: Bylaw = {
      ...newBylawData,
      id: `rule-${Date.now()}`,
      votes: 1,
      isActive: true, // starts active by default
      date: new Date().toISOString().split('T')[0],
    };
    const updated = [newBylaw, ...bylaws];
    setBylaws(updated);
    saveState('bunker_bylaws', updated);
    triggerToast(`House bylaws proposed: "${newBylaw.title}"`, 'success');
  };

  const handleVoteBylaw = (id: string, amount: number) => {
    const updated = bylaws.map((rule) => {
      if (rule.id === id) {
        return { ...rule, votes: Math.max(0, rule.votes + amount) };
      }
      return rule;
    });
    setBylaws(updated);
    saveState('bunker_bylaws', updated);
  };

  const handleToggleActiveBylaw = (id: string) => {
    const updated = bylaws.map((rule) => {
      if (rule.id === id) {
        return { ...rule, isActive: !rule.isActive };
      }
      return rule;
    });
    setBylaws(updated);
    saveState('bunker_bylaws', updated);
    const rule = updated.find((r) => r.id === id);
    triggerToast(`Bylaw status changed to: ${rule?.isActive ? 'ACTIVE' : 'SUSPENDED DISCUSSION'}`, 'info');
  };

  // Settings: Adding roomie manually
  const handleAddRoomie = (name: string, points: number, avatarUrl: string) => {
    const newRoomie: Roomie = {
      id: `roomie-${Date.now()}`,
      name: name.toUpperCase(),
      points,
      avatarUrl,
    };
    const updated = [...roomies, newRoomie];
    setRoomies(updated);
    saveState('bunker_roomies', updated);
    triggerToast(`New housemate ${newRoomie.name} welcome to ${householdName}!`, 'success');
  };

  // Reset simulator
  const handleResetData = () => {
    localStorage.removeItem('bunker_household_name');
    localStorage.removeItem('bunker_roomies');
    localStorage.removeItem('bunker_chores');
    localStorage.removeItem('bunker_skips');
    localStorage.removeItem('bunker_ledger');
    localStorage.removeItem('bunker_bylaws');

    setHouseholdName('THE BUNKER');
    setRoomies(INITIAL_ROOMIES);
    setChores(INITIAL_CHORES);
    setSkipRequests(INITIAL_SKIP_REQUESTS);
    setLedger(INITIAL_LEDGER);
    setBylaws(INITIAL_BYLAWS);

    triggerToast('All simulation databases successfully restored to initial state.', 'info');
  };

  const handleSetHouseholdName = (name: string) => {
    setHouseholdName(name);
    localStorage.setItem('bunker_household_name', name);
  };

  // Retrieve current active consensus modal records
  const currentSkipRequest = skipRequests.find((s) => s.id === activeSkipRequestId);

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-black font-sans selection:bg-electric-yellow pb-28">
      
      {/* Toast Notifier */}
      {toast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md animate-bounce">
          <div className={`p-4 border-[3px] border-black text-black font-mono font-bold text-xs uppercase neo-shadow flex items-center justify-between ${
            toast.type === 'success' 
              ? 'bg-[#c0eaeb]' 
              : toast.type === 'error' 
                ? 'bg-red-200' 
                : 'bg-white'
          }`}>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined font-bold text-lg">
                {toast.type === 'success' ? 'check_circle' : toast.type === 'error' ? 'report' : 'info'}
              </span>
              <span>{toast.text}</span>
            </div>
            <button onClick={() => setToast(null)} className="font-bold text-sm tracking-widest pl-2">×</button>
          </div>
        </div>
      )}

      {/* Top Header Navigation Bar */}
      <header className="flex justify-between items-center px-4 sm:px-8 py-3 w-full bg-white border-b-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sticky top-0 z-40">
        <div className="flex items-center gap-3">
          {/* Home button resets view to dashboard */}
          <button 
            onClick={() => setActiveTab('dashboard')}
            className="w-10 h-10 border-[3px] border-black bg-electric-yellow hover:bg-yellow-300 transition-colors flex items-center justify-center cursor-pointer active-press"
            aria-label="Home"
          >
            <span className="material-symbols-outlined text-black font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
              home
            </span>
          </button>
          <h1 className="font-mono text-md sm:text-lg md:text-xl font-bold uppercase text-black tracking-wide">
            {householdName}
          </h1>
        </div>

        {/* Dynamic points balance representing current logged in simulated context */}
        <div 
          onClick={() => setActiveTab('settings')}
          className="bg-electric-yellow hover:bg-yellow-300 transition-colors border-[3px] border-black px-4 py-1.5 neo-shadow font-mono font-bold text-xs sm:text-sm text-black flex items-center gap-2 cursor-pointer active-press"
          title={`Click to switch character profile. Current: ${currentUser.name}`}
        >
          <span className="material-symbols-outlined text-xs sm:text-sm">account_balance_wallet</span>
          <span>{currentUser.name}: {currentUser.points.toLocaleString()} PTS</span>
        </div>
      </header>

      {/* Main Container Screen */}
      <main className="px-4 md:px-8 py-8 max-w-5xl mx-auto">
        {activeTab === 'dashboard' && (
          <DashboardView 
            roomies={roomies}
            chores={chores}
            skipRequests={skipRequests}
            onSelectTab={setActiveTab}
            onOpenSkipRequest={handleOpenSkipRequestModal}
            onCompleteChore={handleToggleCompleteChore}
            onOpenAddRoomie={() => {
              setActiveTab('settings');
              setIsAddRoomieOpen(true);
            }}
            houseDebt={houseDebt}
            onPayAllDebt={handlePayAllDebt}
            activeBylawsCount={bylaws.filter((b) => b.isActive).length}
          />
        )}

        {activeTab === 'chores' && (
          <ChoresView 
            chores={chores}
            roomies={roomies}
            onAddChore={handleAddChore}
            onToggleCompleteChore={handleToggleCompleteChore}
            onDeleteChore={handleDeleteChore}
            onOpenSkipRequest={handleOpenSkipRequestModal}
          />
        )}

        {activeTab === 'ledger' && (
          <LedgerView 
            ledger={ledger}
            roomies={roomies}
            onAddBill={handleAddBill}
            onPayBill={handlePayBill}
            onPayAllDebt={handlePayAllDebt}
          />
        )}

        {activeTab === 'rules' && (
          <RulesView 
            bylaws={bylaws}
            roomies={roomies}
            onAddBylaw={handleAddBylaw}
            onVoteBylaw={handleVoteBylaw}
            onToggleActiveBylaw={handleToggleActiveBylaw}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView 
            roomies={roomies}
            onAddRoomie={handleAddRoomie}
            onSetCurrentUser={handleSetCurrentUser}
            onResetData={handleResetData}
            householdName={householdName}
            onSetHouseholdName={handleSetHouseholdName}
          />
        )}
      </main>

      {/* Bottom Sticky Tab Controls */}
      <nav className="fixed bottom-0 left-0 w-full h-20 bg-[#F5F5F0] border-t-[3px] border-black flex justify-around items-center px-4 z-45" id="bunker-bottom-nav">
        
        {/* Dashboard */}
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 transition-transform active:scale-95 cursor-pointer ${
            activeTab === 'dashboard' 
              ? 'bg-electric-yellow text-black border-[2px] border-black rounded-lg neo-shadow' 
              : 'text-gray-500 hover:text-black'
          }`}
        >
          <span className="material-symbols-outlined text-md sm:text-lg" style={activeTab === 'dashboard' ? { fontVariationSettings: "'FILL' 1" } : {}}>
            dashboard
          </span>
          <span className="font-mono font-bold text-[9px] sm:text-[11px] uppercase tracking-wider mt-0.5">DASHBOARD</span>
        </button>

        {/* Chores */}
        <button 
          onClick={() => setActiveTab('chores')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 transition-transform active:scale-95 cursor-pointer ${
            activeTab === 'chores' 
              ? 'bg-electric-yellow text-black border-[2px] border-black rounded-lg neo-shadow' 
              : 'text-gray-500 hover:text-black'
          }`}
        >
          <span className="material-symbols-outlined text-md sm:text-lg" style={activeTab === 'chores' ? { fontVariationSettings: "'FILL' 1" } : {}}>
            checklist
          </span>
          <span className="font-mono font-bold text-[9px] sm:text-[11px] uppercase tracking-wider mt-0.5">CHORES</span>
        </button>

        {/* Ledger */}
        <button 
          onClick={() => setActiveTab('ledger')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 transition-transform active:scale-95 cursor-pointer ${
            activeTab === 'ledger' 
              ? 'bg-electric-yellow text-black border-[2px] border-black rounded-lg neo-shadow' 
              : 'text-gray-500 hover:text-black'
          }`}
        >
          <span className="material-symbols-outlined text-md sm:text-lg" style={activeTab === 'ledger' ? { fontVariationSettings: "'FILL' 1" } : {}}>
            payments
          </span>
          <span className="font-mono font-bold text-[9px] sm:text-[11px] uppercase tracking-wider mt-0.5">WALLETS</span>
        </button>

        {/* Rules */}
        <button 
          onClick={() => setActiveTab('rules')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 transition-transform active:scale-95 cursor-pointer ${
            activeTab === 'rules' 
              ? 'bg-electric-yellow text-black border-[2px] border-black rounded-lg neo-shadow' 
              : 'text-gray-500 hover:text-black'
          }`}
        >
          <span className="material-symbols-outlined text-md sm:text-lg" style={activeTab === 'rules' ? { fontVariationSettings: "'FILL' 1" } : {}}>
            gavel
          </span>
          <span className="font-mono font-bold text-[9px] sm:text-[11px] uppercase tracking-wider mt-0.5">RULES</span>
        </button>

        {/* Settings */}
        <button 
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 transition-transform active:scale-95 cursor-pointer ${
            activeTab === 'settings' 
              ? 'bg-electric-yellow text-black border-[2px] border-black rounded-lg neo-shadow' 
              : 'text-gray-500 hover:text-black'
          }`}
        >
          <span className="material-symbols-outlined text-md sm:text-lg" style={activeTab === 'settings' ? { fontVariationSettings: "'FILL' 1" } : {}}>
            settings
          </span>
          <span className="font-mono font-bold text-[9px] sm:text-[11px] uppercase tracking-wider mt-0.5">SETTINGS</span>
        </button>
      </nav>

      {/* Floating Action Button (FAB) triggers fast chore proposition */}
      <button 
        onClick={() => {
          setActiveTab('chores');
          // Give small scroll or interaction highlight to top
          window.scrollTo({ top: 0, behavior: 'smooth' });
          triggerToast("Use 'Propose New Chore' button to add chores!", "info");
        }}
        className="fixed right-6 bottom-24 w-14 h-14 bg-electric-yellow border-[3px] border-black rounded-full neo-shadow hover:bg-yellow-300 transition-all flex items-center justify-center active-press cursor-pointer z-30 shadow-md"
        title="Quick propose chore"
      >
        <span className="material-symbols-outlined text-2xl font-bold text-black">add</span>
      </button>

      {/* Consensus Skip Request Modal Overlay */}
      {currentSkipRequest && (
        <SkipRequestModal 
          isOpen={true}
          onClose={() => setActiveSkipRequestId(null)}
          skipRequest={currentSkipRequest}
          roomies={roomies}
          onToggleConsensus={handleToggleConsensus}
          onApproveSkip={handleApproveSkipConsensus}
          onDenySkip={handleDenySkipConsensus}
        />
      )}
    </div>
  );
}
