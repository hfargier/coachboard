import React, { useState, useRef } from 'react';
import { Stage, Layer, Rect, Line, Group } from 'react-konva';
import { gsap } from 'gsap';
import { Play, Plus, Save, User, Disc, ShoppingCart, Triangle, RotateCcw } from 'lucide-react';

// Imports de configuration et types
import type { ElementPosition, Frame, ElementType } from './types';
import { 
    JSA, 
    CANVAS_W, 
    CANVAS_H, 
    COURT_W, 
    COURT_H, 
    COURT_X, 
    COURT_Y 
} from './constants';
import { 
    TacticalPlayerIcon, 
    TacticalBallIcon, 
    TacticalCaddieIcon, 
    TacticalConeIcon 
} from './components/TacticalIcons';

import './App.css';

const App: React.FC = () => {
    // --- ÉTATS ---
    const [frames, setFrames] = useState<Frame[]>([
        { id: Date.now(), elements: [] }
    ]);
    const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    // --- RÉFÉRENCES ---
    const stageRef = useRef<any>(null);
    const elementRefs = useRef<{ [key: string]: any }>({});

    // --- LOGIQUE DE DRAG & DROP (DEPUIS LE MENU GAUCHE) ---
    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const type = e.dataTransfer.getData('elementType') as ElementType;
        if (!type || !stageRef.current) return;

        const stage = stageRef.current;
        stage.setPointersPositions(e);
        const pos = stage.getPointerPosition();

        if (pos) {
            const newId = `${type}-${Date.now()}`;
            const updatedFrames = [...frames];
            
            updatedFrames.forEach(frame => {
                frame.elements.push({
                    id: newId,
                    type,
                    x: pos.x,
                    y: pos.y,
                    rotation: 0,
                    label: type.includes('player') ? (type === 'player_A' ? 'A' : 'B') : ''
                });
            });
            setFrames(updatedFrames);
        }
    };

    // --- LOGIQUE D'ÉDITION ---
    const handleDragEnd = (id: string, x: number, y: number) => {
        const updated = [...frames];
        const el = updated[currentFrameIndex].elements.find(i => i.id === id);
        if (el) {
            el.x = x;
            el.y = y;
            setFrames(updated);
        }
    };

    /**
     * ROTATION DIRECTIONNELLE
     * @param direction 'left' (-45°) ou 'right' (+45°)
     */
    const handleRotate = (id: string, direction: 'left' | 'right') => {
        if (isPlaying) return;
        const updated = [...frames];
        const el = updated[currentFrameIndex].elements.find(i => i.id === id);
        if (el) {
            const step = direction === 'right' ? 45 : -45;
            el.rotation = (el.rotation + step) % 360;
            setFrames(updated);
        }
    };

    // --- LOGIQUE TIMELINE ---
    const addFrame = () => {
        const lastFrame = frames[frames.length - 1];
        const newFrame = JSON.parse(JSON.stringify(lastFrame));
        newFrame.id = Date.now();
        setFrames([...frames, newFrame]);
        setCurrentFrameIndex(frames.length);
    };

    const playAnimation = () => {
        if (frames.length < 2) return;
        setIsPlaying(true);
        const tl = gsap.timeline({ onComplete: () => setIsPlaying(false) });
        setCurrentFrameIndex(0);

        frames.forEach((frame, idx) => {
            if (idx === 0) return;
            const duration = 1.0;
            frame.elements.forEach(el => {
                const target = elementRefs.current[el.id];
                if (target) {
                    tl.to(target, {
                        x: el.x,
                        y: el.y,
                        rotation: el.rotation,
                        duration: duration,
                        ease: "power2.inOut"
                    }, idx * duration - duration);
                }
            });
        });
    };

    const renderIcon = (el: ElementPosition) => {
        switch (el.type) {
            case 'player_A': return <TacticalPlayerIcon color={JSA.primary} label={el.label || ''} />;
            case 'player_B': return <TacticalPlayerIcon color={JSA.playerB} label={el.label || ''} />;
            case 'ball': return <TacticalBallIcon />;
            case 'caddie': return <TacticalCaddieIcon />;
            case 'cone': return <TacticalConeIcon />;
            default: return null;
        }
    };

    return (
        <div className="jsa-app-container">
            <header className="jsa-header">
                <div className="header-left">
                    <h1>JSA - TACTIC COMPACT</h1>
                </div>
                <div className="header-actions">
                    <button className="btn-secondary" onClick={() => window.location.reload()}><RotateCcw size={14}/> Reset</button>
                    <button className="btn-primary-outline"><Save size={14}/> Save SQL</button>
                </div>
            </header>

            <div className="jsa-main-layout">
                {/* MENU GAUCHE */}
                <aside className="jsa-sidebar-left">
                    <p className="sidebar-label">BIBLIOTHÈQUE</p>
                    <div className="asset-item" draggable onDragStart={(e) => e.dataTransfer.setData('elementType', 'player_A')}>
                        <User color={JSA.primary} size={20} /> <span>J. Jaune</span>
                    </div>
                    <div className="asset-item" draggable onDragStart={(e) => e.dataTransfer.setData('elementType', 'player_B')}>
                        <User color="#fff" size={20} /> <span>J. Blanc</span>
                    </div>
                    <div className="asset-item" draggable onDragStart={(e) => e.dataTransfer.setData('elementType', 'ball')}>
                        <Disc color="#fff" size={18} /> <span>Ballon</span>
                    </div>
                    <div className="asset-item" draggable onDragStart={(e) => e.dataTransfer.setData('elementType', 'caddie')}>
                        <ShoppingCart color="#888" size={18} /> <span>Caddie</span>
                    </div>
                    <div className="asset-item" draggable onDragStart={(e) => e.dataTransfer.setData('elementType', 'cone')}>
                        <Triangle color="#ff4400" size={18} /> <span>Plot</span>
                    </div>
                </aside>

                {/* ZONE CANVAS (Échelle réduite) */}
                <div 
                    className="canvas-wrapper"
                    onDragOver={(e) => e.preventDefault()} 
                    onDrop={handleDrop}
                >
                    <Stage width={CANVAS_W} height={CANVAS_H} ref={stageRef}>
                        <Layer>
                            <Rect width={CANVAS_W} height={CANVAS_H} fill={JSA.bg} />
                            
                            {/* TERRAIN COMPLET */}
                            <Group x={COURT_X} y={COURT_Y}>
                                <Rect width={COURT_W} height={COURT_H} fill={JSA.courtBase} stroke={JSA.courtLines} strokeWidth={2} />
                                <Line points={[0, COURT_H * 0.166, COURT_W, COURT_H * 0.166]} stroke={JSA.courtLines} strokeWidth={1} dash={[8, 8]} opacity={0.2} />
                                <Line points={[0, COURT_H * 0.833, COURT_W, COURT_H * 0.833]} stroke={JSA.courtLines} strokeWidth={1} dash={[8, 8]} opacity={0.2} />
                                <Line points={[-15, COURT_H / 2, COURT_W + 15, COURT_H / 2]} stroke={JSA.primary} strokeWidth={3} />
                            </Group>

                            {/* OBJETS */}
                            {frames[currentFrameIndex].elements.map((el) => (
                                <Group
                                    key={el.id}
                                    x={el.x}
                                    y={el.y}
                                    rotation={el.rotation}
                                    ref={(ref) => { elementRefs.current[el.id] = ref; }}
                                    draggable={!isPlaying}
                                    onDragEnd={(e) => handleDragEnd(el.id, e.target.x(), e.target.y())}
                                    
                                    // CLIC GAUCHE : Rotation gauche (-45°)
                                    onClick={(e) => {
                                        if (e.evt.button === 0) handleRotate(el.id, 'left');
                                    }}
                                    
                                    // CLIC DROIT : Rotation droite (+45°)
                                    onContextMenu={(e) => {
                                        e.evt.preventDefault();
                                        handleRotate(el.id, 'right');
                                    }}
                                >
                                    {renderIcon(el)}
                                </Group>
                            ))}
                        </Layer>
                    </Stage>
                </div>

                {/* MENU DROIT */}
                <aside className="control-panel">
                    <p className="sidebar-label">TIMELINE</p>
                    <div className="timeline-grid">
                        {frames.map((_, i) => (
                            <button 
                                key={i} 
                                className={`btn-frame ${i === currentFrameIndex ? 'active' : ''}`}
                                onClick={() => setCurrentFrameIndex(i)}
                            >
                                {i + 1}
                            </button>
                        ))}
                        <button className="btn-frame add" onClick={addFrame}><Plus size={16}/></button>
                    </div>
                    
                    <button className="btn-play" onClick={playAnimation} disabled={isPlaying || frames.length < 2}>
                        <Play size={18} fill="currentColor" /> {isPlaying ? 'ANIMATION...' : 'LECTURE'}
                    </button>

                    <div className="help-text-compact">
                        <p>🖱️ <b>L</b> : -45° | <b>R</b> : +45°</p>
                        <p>✋ <b>Drag</b> pour placer</p>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default App;