import React, { useState } from 'react';
import { 
  Sliders, 
  Play, 
  RotateCcw, 
  Cpu, 
  Activity, 
  Zap, 
  Layers, 
  CheckCircle2 
} from 'lucide-react';
import { playCyberSound } from '../utils/audio';

export const NeuralPlayground: React.FC = () => {
  const [layers, setLayers] = useState<number>(3);
  const [learningRate, setLearningRate] = useState<number>(0.01);
  const [activation, setActivation] = useState<string>('GELU');
  const [batchSize, setBatchSize] = useState<number>(32);
  const [epoch, setEpoch] = useState<number>(0);

  // Training metrics state
  const [lossHistory, setLossHistory] = useState<number[]>([1.42, 0.98, 0.65, 0.42, 0.28, 0.15, 0.08]);
  const [accuracy, setAccuracy] = useState<number>(98.4);
  const [isTraining, setIsTraining] = useState<boolean>(false);

  const handleStepTrain = () => {
    playCyberSound('ai');
    setIsTraining(true);

    let currentEpoch = epoch;
    let currentLoss = lossHistory[lossHistory.length - 1];

    const interval = setInterval(() => {
      currentEpoch += 1;
      currentLoss = Math.max(0.012, currentLoss * 0.82 + (Math.random() * 0.02 - 0.01));

      setEpoch(currentEpoch);
      setLossHistory((prev) => [...prev.slice(-12), Number(currentLoss.toFixed(4))]);
      setAccuracy((prev) => Math.min(99.8, Number((prev + 0.12).toFixed(1))));

      if (currentEpoch % 5 === 0) {
        clearInterval(interval);
        setIsTraining(false);
        playCyberSound('success');
      }
    }, 150);
  };

  const handleReset = () => {
    playCyberSound('click');
    setEpoch(0);
    setLossHistory([1.42, 0.98, 0.65, 0.42, 0.28, 0.15, 0.08]);
    setAccuracy(98.4);
  };

  return (
    <section id="playground" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md mb-3">
              <Sliders className="w-3.5 h-3.5" />
              <span>INTERACTIVE RECRUITER LAB</span>
            </div>
            <h2 className="font-syne text-3xl sm:text-5xl font-extrabold text-slate-100">
              Live Neural <span className="gradient-text-shimmer">Model Sandbox</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md font-mono">
            Tweak hidden layers, learning rates, and activation functions in real-time to simulate gradient descent convergence.
          </p>
        </div>

        {/* Sandbox Container */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-8 shadow-2xl">
          
          {/* Controls + Visualization Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Controls Column */}
            <div className="lg:col-span-5 space-y-6 bg-slate-950/80 p-6 rounded-2xl border border-slate-800 font-mono text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-cyan-300 font-bold">
                <span className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  HYPERPARAMETER TUNING PANEL
                </span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  GPU ACCELERATED
                </span>
              </div>

              {/* Layers Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-slate-300">
                  <span>HIDDEN LAYERS: {layers}</span>
                  <span className="text-cyan-400">({layers * 128} Nodes)</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={layers}
                  onChange={(e) => setLayers(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Learning Rate Selector */}
              <div className="space-y-2">
                <div className="flex justify-between text-slate-300">
                  <span>LEARNING RATE: {learningRate}</span>
                  <span className="text-cyan-400">AdamW Optimizer</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[0.0001, 0.001, 0.01, 0.1].map((lr) => (
                    <button
                      key={lr}
                      onClick={() => {
                        playCyberSound('click');
                        setLearningRate(lr);
                      }}
                      className={`py-1.5 rounded-lg border text-[11px] transition-all ${
                        learningRate === lr
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      {lr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Activation Function Selector */}
              <div className="space-y-2">
                <div className="text-slate-300">ACTIVATION FUNCTION:</div>
                <div className="grid grid-cols-4 gap-2">
                  {['ReLU', 'GELU', 'Swish', 'Sigmoid'].map((act) => (
                    <button
                      key={act}
                      onClick={() => {
                        playCyberSound('click');
                        setActivation(act);
                      }}
                      className={`py-1.5 rounded-lg border text-[11px] transition-all ${
                        activation === act
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      {act}
                    </button>
                  ))}
                </div>
              </div>

              {/* Batch Size Selector */}
              <div className="space-y-2">
                <div className="text-slate-300">BATCH SIZE:</div>
                <div className="grid grid-cols-4 gap-2">
                  {[16, 32, 64, 128].map((bs) => (
                    <button
                      key={bs}
                      onClick={() => {
                        playCyberSound('click');
                        setBatchSize(bs);
                      }}
                      className={`py-1.5 rounded-lg border text-[11px] transition-all ${
                        batchSize === bs
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      {bs}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trigger Buttons */}
              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={handleStepTrain}
                  disabled={isTraining}
                  className="flex-1 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] disabled:opacity-50"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>{isTraining ? 'TRAINING EPOCH...' : 'TRAIN 5 EPOCHS'}</span>
                </button>

                <button
                  onClick={handleReset}
                  title="Reset Training State"
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Right Visualization Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Telemetry Bar */}
              <div className="grid grid-cols-3 gap-3 font-mono text-xs">
                <div className="glass-panel p-4 rounded-2xl border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-400">TOTAL EPOCHS</div>
                  <div className="text-xl font-bold text-cyan-300 mt-1">{epoch}</div>
                </div>
                <div className="glass-panel p-4 rounded-2xl border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-400">TRAINING LOSS</div>
                  <div className="text-xl font-bold text-emerald-300 mt-1">
                    {lossHistory[lossHistory.length - 1]}
                  </div>
                </div>
                <div className="glass-panel p-4 rounded-2xl border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-400">VAL ACCURACY</div>
                  <div className="text-xl font-bold text-violet-300 mt-1">{accuracy}%</div>
                </div>
              </div>

              {/* SVG Loss Curve Graph */}
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-slate-400 text-[10px]">
                  <span>CONVERGENCE DECAY (LOSS vs EPOCH)</span>
                  <span className="text-cyan-400">OPT: ADAMW • LR: {learningRate}</span>
                </div>

                <div className="relative w-full h-44 bg-slate-950 rounded-xl p-4 border border-slate-800 flex items-end">
                  <svg className="w-full h-full overflow-visible">
                    {/* Grid lines */}
                    {[0.25, 0.5, 0.75].map((y, idx) => (
                      <line
                        key={idx}
                        x1="0"
                        y1={`${y * 100}%`}
                        x2="100%"
                        y2={`${y * 100}%`}
                        stroke="rgba(255,255,255,0.05)"
                        strokeDasharray="4,4"
                      />
                    ))}

                    {/* Polyline Loss Curve */}
                    <polyline
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="3"
                      points={lossHistory.map((val, idx) => {
                        const x = (idx / (lossHistory.length - 1)) * 100;
                        const y = Math.max(10, Math.min(90, (val / 1.5) * 100));
                        return `${x}%,${100 - y}%`;
                      }).join(' ')}
                    />
                  </svg>
                </div>
              </div>

              {/* Neural Topology Preview Nodes */}
              <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-around font-mono text-[10px] text-slate-400">
                <div>INPUT (784 Dims)</div>
                <div className="text-cyan-400 font-bold">➔ [{layers}x Dense Layers] ➔</div>
                <div>OUTPUT (10 Classes)</div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
