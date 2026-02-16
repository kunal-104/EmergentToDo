import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Timer, Play, Pause, ArrowCounterClockwise } from '@phosphor-icons/react';
import { toast } from 'sonner';

const FocusTimer = ({ delay = 0 }) => {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('focus');

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            setIsActive(false);
            toast.success(mode === 'focus' ? 'Focus session complete! Time for a break.' : 'Break over! Ready to focus?');
            if (mode === 'focus') {
              setMode('break');
              setMinutes(5);
            } else {
              setMode('focus');
              setMinutes(25);
            }
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, minutes, seconds, mode]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setMode('focus');
    setMinutes(25);
    setSeconds(0);
  };

  return (
    <motion.div
      className="col-span-1 md:col-span-2 lg:col-span-4 glass-card rounded-3xl p-6 flex flex-col items-center justify-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      data-testid="focus-timer"
    >
      <div className="flex items-center gap-2 mb-4">
        <Timer size={24} weight="duotone" className="text-zen-accent" />
        <h2 className="font-heading text-xl text-zen-primary">Focus Timer</h2>
      </div>

      <div className="mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          mode === 'focus' ? 'bg-zen-brand text-white' : 'bg-zen-info text-white'
        }`}>
          {mode === 'focus' ? 'Focus Time' : 'Break Time'}
        </span>
      </div>

      <div className="text-6xl font-bold text-zen-primary mb-6 font-mono" data-testid="timer-display">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>

      <div className="flex gap-3">
        <button
          data-testid="timer-toggle"
          onClick={toggleTimer}
          className="bg-zen-brand text-white rounded-full p-3 hover:bg-zen-brandHover transition-colors shadow-lg shadow-zen-brand/20"
        >
          {isActive ? <Pause size={20} weight="fill" /> : <Play size={20} weight="fill" />}
        </button>
        <button
          data-testid="timer-reset"
          onClick={resetTimer}
          className="bg-zen-paper text-zen-secondary rounded-full p-3 hover:bg-zen-subtle transition-colors"
        >
          <ArrowCounterClockwise size={20} weight="bold" />
        </button>
      </div>
    </motion.div>
  );
};

export default FocusTimer;