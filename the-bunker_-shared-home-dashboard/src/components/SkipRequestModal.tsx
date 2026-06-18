import { Roomie, ConsensusStatus, SkipRequest } from '../types';

interface SkipRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  skipRequest: SkipRequest;
  roomies: Roomie[];
  onToggleConsensus: (roomieId: string, status: ConsensusStatus) => void;
  onApproveSkip: () => void;
  onDenySkip: () => void;
}

export default function SkipRequestModal({
  isOpen,
  onClose,
  skipRequest,
  roomies,
  onToggleConsensus,
  onApproveSkip,
  onDenySkip,
}: SkipRequestModalProps) {
  if (!isOpen) return null;

  // Let's count how many roomies there are and split points
  const totalRoomiesCount = roomies.length;
  // Calculate points received per other roomie
  const pointsSplitValue = Math.floor(skipRequest.cost / (totalRoomiesCount - 1 || 1));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 overflow-y-auto">
      <div 
        className="relative bg-[#F5F5F0] border-[3px] border-black w-full max-w-2xl neo-shadow-lg flex flex-col my-8 animate-fade-in"
        id="skip-request-modal-container"
      >
        {/* Modal Header */}
        <div className="p-6 border-b-[3px] border-black bg-white">
          <div className="flex justify-between items-start mb-2">
            <h2 className="font-mono text-xl sm:text-2xl font-bold uppercase text-black leading-tight">
              Skip Request: {skipRequest.choreTitle}
            </h2>
            <button 
              onClick={onClose}
              className="w-10 h-10 border-[3px] border-black flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors active-press cursor-pointer"
              aria-label="Close modal"
              id="close-modal-btn"
            >
              <span className="material-symbols-outlined font-bold text-lg">close</span>
            </button>
          </div>
          <p className="font-mono text-md sm:text-lg font-bold text-gray-500 uppercase">
            Cost: <span className="text-black">{skipRequest.cost} Points</span>. <span className="text-black bg-electric-yellow/20 px-1 border-b-2 border-electric-yellow">Awaiting housemate consensus.</span>
          </p>
        </div>

        {/* Status Grid */}
        <div className="p-6 bg-white/50 border-b-[3px] border-black">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-mono font-bold text-sm uppercase text-black">Current Consensus</h3>
            <span className="text-xs text-gray-400 font-mono hidden sm:inline">💡 Tip: Tap profiles to cycle response state</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {roomies.map((roomie) => {
              const status = skipRequest.consensus[roomie.id] || 'PENDING';
              
              // Define style based on status
              let statusColor = 'text-[#B8860B]';
              let statusBg = 'bg-[#e2e2e2]';
              let statusIcon = 'schedule';
              let statusText = 'Pending';

              if (status === 'APPROVED') {
                statusColor = 'text-green-700';
                statusBg = 'bg-[#c0eaeb]';
                statusIcon = 'check_circle';
                statusText = 'Approved';
              } else if (status === 'DENIED') {
                statusColor = 'text-red-600';
                statusBg = 'bg-red-100';
                statusIcon = 'cancel';
                statusText = 'Denied';
              }

              // Double cycle status for other roomies
              const handleCycleStatus = () => {
                const nextStatus: Record<ConsensusStatus, ConsensusStatus> = {
                  'PENDING': 'APPROVED',
                  'APPROVED': 'DENIED',
                  'DENIED': 'PENDING'
                };
                onToggleConsensus(roomie.id, nextStatus[status]);
              };

              return (
                <div 
                  key={roomie.id} 
                  onClick={handleCycleStatus}
                  className="flex flex-col items-center p-4 border-[3px] border-black bg-white neo-shadow hover:bg-gray-50 active-press cursor-pointer transition-all select-none group"
                  id={`roomie-modal-card-${roomie.id}`}
                >
                  <div className="relative mb-4">
                    <img 
                      alt={roomie.name} 
                      className={`w-20 h-20 border-[3px] border-black rounded-full object-cover grayscale transition-transform group-hover:scale-105 ${statusBg}`}
                      src={roomie.avatarUrl}
                    />
                    {roomie.isCurrentUser && (
                      <div className="absolute -bottom-1 -right-1 bg-white border-[2px] border-black px-2 py-0.5 font-mono font-bold text-[10px] text-green-700 uppercase neo-shadow">
                        YOU
                      </div>
                    )}
                  </div>
                  
                  <span className="font-mono font-bold text-md uppercase text-black mb-1">
                    {roomie.name}
                  </span>
                  
                  <div className={`flex items-center gap-1 font-mono font-bold text-xs uppercase ${statusColor}`}>
                    <span className="material-symbols-outlined text-sm font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {statusIcon}
                    </span>
                    {statusText}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Area */}
        <div className="p-6 bg-[#F5F5F0] flex flex-col gap-4">
          <button 
            onClick={onApproveSkip}
            className="w-full bg-electric-yellow py-4 border-[3px] border-black neo-shadow-lg active-press-lg group cursor-pointer"
            id="approve-modal-btn"
          >
            <div className="flex flex-col items-center justify-center transition-transform group-hover:scale-102">
              <span className="font-mono text-lg font-bold uppercase text-black">
                Approve & Share Point Tax
              </span>
              <span className="font-mono text-xs font-bold text-gray-600 opacity-85 mt-1">
                Take +{pointsSplitValue} PTS (Alex transfers {skipRequest.cost} PTS to roommates)
              </span>
            </div>
          </button>
          
          <button 
            onClick={onDenySkip}
            className="w-full bg-white hover:bg-red-50 py-4 border-[3px] border-black neo-shadow active-press flex items-center justify-center gap-2 cursor-pointer text-red-600 font-mono font-bold uppercase text-md"
            id="deny-modal-btn"
          >
            <span className="material-symbols-outlined font-bold">gavel</span>
            Deny & Force Completion
          </button>
        </div>
      </div>
    </div>
  );
}
