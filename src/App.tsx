/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OceanScene, BottleMessage, BeachTreasure } from './types/driftBottle';
import { INITIAL_BOTTLES, BEACH_TREASURES } from './data/driftData';
import { soundSystem } from './utils/audio';
import { BottleNavbar } from './components/BottleNavbar';
import { OceanCanvas } from './components/OceanCanvas';
import { OceanWhispersSection } from './components/OceanWhispersSection';
import { ThrowBottleModal } from './components/ThrowBottleModal';
import { OpenBottleModal } from './components/OpenBottleModal';
import { BeachCollectionDrawer } from './components/BeachCollectionDrawer';
import { OceanMapModal } from './components/OceanMapModal';
import { ShellOracleModal } from './components/ShellOracleModal';
import { CatchTreasureModal } from './components/CatchTreasureModal';

export default function App() {
  const [scene, setScene] = useState<OceanScene>('day');
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [bottles, setBottles] = useState<BottleMessage[]>(INITIAL_BOTTLES);
  const [myThrownBottles, setMyThrownBottles] = useState<BottleMessage[]>([]);
  const [savedBottles, setSavedBottles] = useState<BottleMessage[]>([INITIAL_BOTTLES[0]]);
  const [treasures, setTreasures] = useState<BeachTreasure[]>(BEACH_TREASURES);

  // Modals & Active Bottle
  const [activeBottle, setActiveBottle] = useState<BottleMessage | null>(null);
  const [isThrowOpen, setIsThrowOpen] = useState(false);
  const [isBeachOpen, setIsBeachOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isOracleOpen, setIsOracleOpen] = useState(false);
  const [isFishing, setIsFishing] = useState(false);
  const [caughtTreasure, setCaughtTreasure] = useState<BeachTreasure | null>(null);

  // Sound toggle
  const handleToggleAudio = () => {
    const isPlaying = soundSystem.toggleOceanAmbience();
    setIsAudioPlaying(isPlaying);
  };

  // Throw bottle success
  const handleThrowSuccess = (newBottle: BottleMessage) => {
    setBottles((prev) => [newBottle, ...prev]);
    setMyThrownBottles((prev) => [newBottle, ...prev]);
  };

  // Fishing / Catch a bottle or treasure
  const handleCatchBottle = () => {
    if (isFishing) return;
    setIsFishing(true);
    soundSystem.playSplashSound();

    setTimeout(() => {
      setIsFishing(false);
      // 80% chance: fish a bottle, 20% chance: fish a sea treasure
      const roll = Math.random();

      if (roll > 0.22 && bottles.length > 0) {
        soundSystem.playCorkSound();
        const randomIndex = Math.floor(Math.random() * bottles.length);
        const picked = bottles[randomIndex];
        setActiveBottle(picked);
      } else {
        soundSystem.playChimeSound();
        const bonusTreasures: BeachTreasure[] = [
          {
            id: `t-${Date.now()}`,
            name: '流光水母晶石',
            category: '星之石',
            rarity: 'rare',
            icon: '🪼',
            description: '在暮色潮汐湧上沙灘的發光膠質礦石，彷彿封存了整座海洋的脈搏。',
            discoveredAt: '落日浪湧'
          },
          {
            id: `t-${Date.now() + 1}`,
            name: '漂流瓶中的舊地圖殘片',
            category: '遠方信箋',
            rarity: 'legendary',
            icon: '📜',
            description: '泛黃的羊皮紙邊角，隱約描繪著一座只有在退潮時才會浮現的隱密小島。',
            discoveredAt: '黑潮暗礁'
          },
          {
            id: `t-${Date.now() + 2}`,
            name: '碧綠翡翠海玻璃',
            category: '海玻璃',
            rarity: 'common',
            icon: '🟢',
            description: '經歷數千次海浪翻滾磨圓的翠綠色玻璃石，觸感冰涼圓潤。',
            discoveredAt: '海灣細沙'
          }
        ];

        const randomT = bonusTreasures[Math.floor(Math.random() * bonusTreasures.length)];
        setTreasures((prev) => [randomT, ...prev]);
        setCaughtTreasure(randomT);
      }
    }, 750);
  };

  // Like a bottle
  const handleLikeBottle = (bottleId: string) => {
    setBottles((prev) =>
      prev.map((b) => (b.id === bottleId ? { ...b, likesCount: b.likesCount + 1 } : b))
    );
    setMyThrownBottles((prev) =>
      prev.map((b) => (b.id === bottleId ? { ...b, likesCount: b.likesCount + 1 } : b))
    );
    setSavedBottles((prev) =>
      prev.map((b) => (b.id === bottleId ? { ...b, likesCount: b.likesCount + 1 } : b))
    );
  };

  // Reply to a bottle
  const handleReplyBottle = (bottleId: string, replyContent: string, senderName: string) => {
    const newReply = {
      id: `r-${Date.now()}`,
      sender: senderName,
      senderAvatar: '🌊',
      content: replyContent,
      createdAt: '剛剛',
      isRead: false
    };

    const updateReplies = (b: BottleMessage) =>
      b.id === bottleId ? { ...b, replies: [...b.replies, newReply] } : b;

    setBottles((prev) => prev.map(updateReplies));
    setMyThrownBottles((prev) => prev.map(updateReplies));
    setSavedBottles((prev) => prev.map(updateReplies));

    if (activeBottle && activeBottle.id === bottleId) {
      setActiveBottle({
        ...activeBottle,
        replies: [...activeBottle.replies, newReply]
      });
    }
  };

  // Save bottle to beach collection
  const handleSaveToBeach = (bottleToSave: BottleMessage) => {
    if (!savedBottles.some((b) => b.id === bottleToSave.id)) {
      setSavedBottles((prev) => [bottleToSave, ...prev]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0284c7] via-[#0369a1] via-[#075985] to-[#021a2d] text-white flex flex-col font-sans selection:bg-cyan-400 selection:text-neutral-950 relative overflow-x-hidden">
      {/* Global Ocean Water Caustic Shimmer Background */}
      <div className="fixed inset-0 ocean-caustics pointer-events-none opacity-35 z-0" />


      {/* Top Navbar */}
      <BottleNavbar
        currentScene={scene}
        onSceneChange={setScene}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={handleToggleAudio}
        onOpenThrow={() => setIsThrowOpen(true)}
        onOpenMyBeach={() => setIsBeachOpen(true)}
        onOpenMap={() => setIsMapOpen(true)}
        onOpenOracle={() => setIsOracleOpen(true)}
        myBottlesCount={myThrownBottles.length}
      />

      {/* Main Interactive Ocean Canvas */}
      <main className="flex-1">
        <OceanCanvas
          scene={scene}
          bottles={bottles}
          onCatchBottle={handleCatchBottle}
          onOpenThrow={() => setIsThrowOpen(true)}
          onSelectBottle={(b) => {
            soundSystem.playCorkSound();
            setActiveBottle(b);
          }}
          isFishing={isFishing}
        />

        {/* Ocean Whispers Feed & Philosophy Section */}
        <OceanWhispersSection
          bottles={bottles}
          onOpenBottle={(b) => {
            soundSystem.playCorkSound();
            setActiveBottle(b);
          }}
          onOpenThrow={() => setIsThrowOpen(true)}
        />
      </main>

      {/* Throw Bottle Modal */}
      <ThrowBottleModal
        isOpen={isThrowOpen}
        onClose={() => setIsThrowOpen(false)}
        onThrowSuccess={handleThrowSuccess}
      />

      {/* Read & Open Bottle Modal */}
      <OpenBottleModal
        bottle={activeBottle}
        isOpen={!!activeBottle}
        onClose={() => setActiveBottle(null)}
        onLikeBottle={handleLikeBottle}
        onReplyBottle={handleReplyBottle}
        onSaveToBeach={handleSaveToBeach}
      />

      {/* My Beach & Treasures Drawer */}
      <BeachCollectionDrawer
        isOpen={isBeachOpen}
        onClose={() => setIsBeachOpen(false)}
        myThrownBottles={myThrownBottles}
        savedBottles={savedBottles}
        treasures={treasures}
        onOpenBottle={(b) => {
          setIsBeachOpen(false);
          setActiveBottle(b);
        }}
      />

      {/* Global Ocean Currents Map Modal */}
      <OceanMapModal
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        bottles={bottles}
        onSelectCurrent={(zoneName) => {
          setIsMapOpen(false);
        }}
      />

      {/* Daily Seashell Oracle Card Modal */}
      <ShellOracleModal
        isOpen={isOracleOpen}
        onClose={() => setIsOracleOpen(false)}
      />

      {/* Caught Sea Treasure Bonus Modal */}
      <CatchTreasureModal
        treasure={caughtTreasure}
        isOpen={!!caughtTreasure}
        onClose={() => setCaughtTreasure(null)}
        onOpenMyBeach={() => setIsBeachOpen(true)}
      />
    </div>
  );
}
