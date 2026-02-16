import { useState } from 'react';
import { motion } from 'framer-motion';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isSameDay } from 'date-fns';
import { Calendar as CalendarIcon } from '@phosphor-icons/react';
import { getTasksByDate } from '../utils/taskUtils';

const CalendarWidget = ({ tasks, selectedDate, onSelectDate, delay = 0 }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const hasTasksOnDate = (date) => {
    return getTasksByDate(tasks, date).length > 0;
  };

  return (
    <motion.div
      className="col-span-1 md:col-span-4 lg:col-span-6 glass-card rounded-3xl p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      data-testid="calendar-widget"
    >
      <div className="flex items-center gap-2 mb-6">
        <CalendarIcon size={24} weight="duotone" className="text-zen-accentDark" />
        <h2 className="font-heading text-2xl text-zen-primary">Calendar</h2>
      </div>

      <div className="mb-4 text-center">
        <h3 className="text-lg font-semibold text-zen-primary">
          {format(currentMonth, 'MMMM yyyy')}
        </h3>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center text-xs font-medium text-zen-muted py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: monthStart.getDay() }).map((_, index) => (
          <div key={`empty-${index}`} />
        ))}
        {daysInMonth.map(date => {
          const isSelected = isSameDay(date, selectedDate);
          const isCurrentDay = isToday(date);
          const hasTasks = hasTasksOnDate(date);
          const tasksCount = getTasksByDate(tasks, date).length;

          return (
            <button
              key={date.toISOString()}
              data-testid={`calendar-day-${format(date, 'yyyy-MM-dd')}`}
              onClick={() => onSelectDate(date)}
              className={`
                relative aspect-square rounded-lg text-sm font-medium transition-all
                ${
                  isSelected 
                    ? 'bg-zen-brand text-white shadow-lg' 
                    : isCurrentDay
                    ? 'bg-zen-accentDark text-white'
                    : isSameMonth(date, currentMonth)
                    ? 'text-zen-primary hover:bg-zen-paper'
                    : 'text-zen-muted'
                }
              `}
            >
              {format(date, 'd')}
              {hasTasks && (
                <div className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 flex gap-0.5`}>
                  {Array.from({ length: Math.min(tasksCount, 3) }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 h-1 rounded-full ${
                        isSelected || isCurrentDay ? 'bg-white' : 'bg-zen-brand'
                      }`}
                    />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default CalendarWidget;