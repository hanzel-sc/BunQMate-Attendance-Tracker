import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
  Area,
  AreaChart,
  ComposedChart
} from "recharts";

// shadcn-inspired color palette
const CHART_COLORS = {
  primary: "hsl(180 100% 70%)",
  secondary: "hsl(180 70% 50%)",
  success: "hsl(142 76% 36%)",
  warning: "hsl(38 92% 50%)",
  danger: "hsl(0 72% 51%)",
  info: "hsl(217 91% 60%)",
  muted: "hsl(240 5% 64.9%)"
};

const COLORS = [
  CHART_COLORS.primary,
  CHART_COLORS.secondary,
  CHART_COLORS.success,
  CHART_COLORS.info,
  CHART_COLORS.warning,
  CHART_COLORS.danger
];

// shadcn Card Component Wrapper
const ChartCard = ({ title, description, children, className = "" }) => (
  <div className={`card ${className}`} style={{ '--card-index': 0 }}>
    <div className="card-header">
      <h3 className="card-title" style={{ fontSize: '1.25rem' }}>{title}</h3>
      {description && <p className="card-description">{description}</p>}
    </div>
    <div style={{ marginTop: '1.5rem' }}>
      {children}
    </div>
  </div>
);

// Custom shadcn-style Tooltip
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  
  return (
    <div style={{
      background: 'hsl(var(--card))',
      border: '1px solid hsl(var(--border))',
      borderRadius: 'var(--radius)',
      padding: '0.75rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)'
    }}>
      <p style={{ 
        color: 'hsl(var(--foreground))', 
        fontWeight: 600, 
        fontSize: '0.875rem',
        marginBottom: '0.5rem' 
      }}>
        {label}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {payload.map((entry, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: entry.color
            }} />
            <span style={{ 
              color: 'hsl(var(--muted-foreground))', 
              fontSize: '0.8rem' 
            }}>
              {entry.name}: <strong style={{ color: 'hsl(var(--foreground))' }}>{entry.value}</strong>
              {(entry.name.toLowerCase().includes('percentage') || 
                entry.name.toLowerCase().includes('current') || 
                entry.name.toLowerCase().includes('target') ||
                entry.dataKey === 'percentage') ? '%' : ''}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Stat Card Component (shadcn-inspired)
const StatCard = ({ title, value, description, trend, icon }) => (
  <div style={{
    background: 'hsl(var(--muted))',
    border: '1px solid hsl(var(--border))',
    borderRadius: 'var(--radius)',
    padding: '1.5rem',
    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    position: 'relative',
    overflow: 'hidden'
  }}
  className="summary-item">
    <div style={{ position: 'relative', zIndex: 1 }}>
      <p style={{
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        color: 'hsl(var(--muted-foreground))',
        marginBottom: '0.5rem'
      }}>
        {title}
      </p>
      <p style={{
        fontSize: '2rem',
        fontWeight: 800,
        background: `linear-gradient(135deg, ${CHART_COLORS.primary}, ${CHART_COLORS.secondary})`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '0.25rem'
      }}>
        {value}
      </p>
      {description && (
        <p style={{
          fontSize: '0.8rem',
          color: 'hsl(var(--muted-foreground))',
          lineHeight: 1.4
        }}>
          {description}
        </p>
      )}
      {trend && (
        <div style={{
          marginTop: '0.5rem',
          fontSize: '0.75rem',
          color: trend > 0 ? CHART_COLORS.success : CHART_COLORS.danger,
          fontWeight: 600
        }}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
        </div>
      )}
    </div>
  </div>
);

export default function ChartDisplay({ subjects }) {
  const validSubjects = subjects.filter(s => s.name && Number(s.totalClasses) > 0);

  if (validSubjects.length === 0) {
    return (
      <ChartCard title="Analytics Dashboard" description="Add subjects to see detailed analytics">
        <div style={{ 
          textAlign: 'center', 
          padding: '3rem', 
          color: 'hsl(var(--muted-foreground))' 
        }}>
          <p>No data available. Start by adding your subjects!</p>
        </div>
      </ChartCard>
    );
  }

  // Calculate comprehensive data
  const attendanceData = validSubjects.map(s => ({
    name: s.name,
    percentage: Math.round((Number(s.attended) / Number(s.totalClasses)) * 100),
    attended: Number(s.attended),
    missed: Number(s.missed),
    total: Number(s.totalClasses),
    required: Number(s.minPercentage) || 75
  }));

  const classesData = validSubjects.map(s => ({
    subject: s.name,
    Attended: Number(s.attended),
    Missed: Number(s.missed),
    Remaining: Number(s.totalClasses) - Number(s.attended) - Number(s.missed)
  }));

  const performanceData = validSubjects.map(s => {
    const current = Math.round((Number(s.attended) / Number(s.totalClasses)) * 100);
    const target = Number(s.minPercentage) || 75;
    return {
      subject: s.name,
      Current: current,
      Target: target,
      Gap: current - target
    };
  });

  const bunkableData = validSubjects.map(s => {
    const current = Number(s.attended);
    const total = Number(s.totalClasses);
    const minRequired = Number(s.minPercentage) || 75;
    const minClassesNeeded = Math.ceil((total * minRequired) / 100);
    const canBunk = Math.max(0, current - minClassesNeeded);
    
    return {
      subject: s.name,
      "Safe to Skip": canBunk,
      "Must Attend": Math.max(0, minClassesNeeded - current),
      "Buffer": canBunk
    };
  });

  // Calculate overall stats
  const totalClasses = validSubjects.reduce((acc, s) => acc + Number(s.totalClasses), 0);
  const totalAttended = validSubjects.reduce((acc, s) => acc + Number(s.attended), 0);
  const totalMissed = validSubjects.reduce((acc, s) => acc + Number(s.missed), 0);
  const overallPercentage = Math.round((totalAttended / totalClasses) * 100);
  const atRiskCount = validSubjects.filter(s => {
    const perc = Math.round((Number(s.attended) / Number(s.totalClasses)) * 100);
    return perc < (Number(s.minPercentage) || 75);
  }).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Key Metrics Grid - shadcn style */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '1rem' 
      }}>
        <StatCard
          title="Overall Attendance"
          value={`${overallPercentage}%`}
          description={`${totalAttended} of ${totalClasses} classes`}
        />
        <StatCard
          title="Classes Attended"
          value={totalAttended}
          description="Total across all subjects"
        />
        <StatCard
          title="Classes Missed"
          value={totalMissed}
          description="Be careful with absences"
        />
        <StatCard
          title="Subjects at Risk"
          value={atRiskCount}
          description={atRiskCount > 0 ? "Need attention" : "All subjects safe"}
        />
      </div>

      {/* Main Charts Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', 
        gap: '1.5rem' 
      }}>
        
        {/* Attendance Overview - Donut Chart */}
        <ChartCard
          title="Attendance Distribution"
          description="Percentage breakdown by subject"
        >
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={attendanceData}
                dataKey="percentage"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={2}
                label={({ name, percentage }) => `${percentage}%`}
              >
                {attendanceData.map((entry, i) => (
                  <Cell 
                    key={entry.name} 
                    fill={COLORS[i % COLORS.length]}
                    stroke="hsl(var(--card))"
                    strokeWidth={3}
                  />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
              <Legend 
                verticalAlign="bottom"
                height={36}
                wrapperStyle={{ fontSize: '0.8rem' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Classes Distribution - Stacked Bar */}
        <ChartCard
          title="Classes Overview"
          description="Attended, missed, and remaining"
        >
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={classesData}>
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="hsl(var(--border))"
                vertical={false}
              />
              <XAxis 
                dataKey="subject" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '0.75rem' }}
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '0.75rem' }}
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <Tooltip content={<ChartTooltip />} />
              <Legend 
                wrapperStyle={{ fontSize: '0.8rem', paddingTop: '1rem' }}
              />
              <Bar 
                dataKey="Attended" 
                stackId="a" 
                fill={CHART_COLORS.primary}
                radius={[0, 0, 0, 0]} 
              />
              <Bar 
                dataKey="Missed" 
                stackId="a" 
                fill={CHART_COLORS.danger}
                radius={[0, 0, 0, 0]} 
              />
              <Bar 
                dataKey="Remaining" 
                stackId="a" 
                fill={CHART_COLORS.secondary}
                radius={[4, 4, 0, 0]} 
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Performance Analysis */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', 
        gap: '1.5rem' 
      }}>
        
        {/* Current vs Target */}
        <ChartCard
          title="Performance vs Target"
          description="Compare current with minimum required"
        >
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={performanceData}>
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="hsl(var(--border))"
                vertical={false}
              />
              <XAxis 
                dataKey="subject" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '0.75rem' }}
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '0.75rem' }}
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
                domain={[0, 100]}
              />
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: '0.8rem', paddingTop: '1rem' }} />
              <Bar 
                dataKey="Current" 
                fill={CHART_COLORS.primary}
                radius={[4, 4, 0, 0]}
              />
              <Line 
                type="monotone" 
                dataKey="Target" 
                stroke={CHART_COLORS.warning}
                strokeWidth={3}
                dot={{ fill: CHART_COLORS.warning, r: 4 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Bunking Analysis */}
        <ChartCard
          title="Bunking Safety Meter"
          description="How many classes you can safely skip"
        >
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={bunkableData}>
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="hsl(var(--border))"
                vertical={false}
              />
              <XAxis 
                dataKey="subject" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '0.75rem' }}
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '0.75rem' }}
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: '0.8rem', paddingTop: '1rem' }} />
              <Bar 
                dataKey="Safe to Skip" 
                fill={CHART_COLORS.success}
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="Must Attend" 
                fill={CHART_COLORS.danger}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Full Width Advanced Chart */}
      <ChartCard
        title="Attendance Trend Analysis"
        description="Visual overview of your attendance journey"
      >
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={attendanceData}>
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={CHART_COLORS.primary} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="hsl(var(--border))"
              vertical={false}
            />
            <XAxis 
              dataKey="name" 
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '0.75rem' }}
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '0.75rem' }}
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              domain={[0, 100]}
            />
            <Tooltip content={<ChartTooltip />} />
            <Area 
              type="monotone" 
              dataKey="percentage" 
              stroke={CHART_COLORS.primary}
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorGradient)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Subject Status Cards */}
      <ChartCard
        title="Subject Status Overview"
        description="Individual subject health check"
      >
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          {validSubjects.map((subject, idx) => {
            const currentPercentage = Math.round((Number(subject.attended) / Number(subject.totalClasses)) * 100);
            const minRequired = Number(subject.minPercentage) || 75;
            const isAboveTarget = currentPercentage >= minRequired;
            const statusColor = isAboveTarget ? CHART_COLORS.success : CHART_COLORS.danger;
            const gap = currentPercentage - minRequired;
            
            return (
              <div 
                key={idx}
                style={{
                  padding: '1.25rem',
                  background: 'hsl(var(--muted))',
                  border: `2px solid ${statusColor}`,
                  borderRadius: 'var(--radius)',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: statusColor
                }} />
                
                <h4 style={{ 
                  color: 'hsl(var(--foreground))', 
                  fontSize: '1rem', 
                  fontWeight: 700,
                  marginBottom: '0.75rem',
                  marginTop: '0.25rem'
                }}>
                  {subject.name}
                </h4>
                
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.75rem'
                }}>
                  <span style={{ 
                    fontSize: '2rem', 
                    fontWeight: 800,
                    color: statusColor
                  }}>
                    {currentPercentage}%
                  </span>
                  <div style={{
                    padding: '0.25rem 0.75rem',
                    background: isAboveTarget ? 'hsl(142 76% 36% / 0.2)' : 'hsl(0 72% 51% / 0.2)',
                    border: `1px solid ${statusColor}`,
                    borderRadius: '12px',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: statusColor,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {isAboveTarget ? '✓ Safe' : '⚠ Risk'}
                  </div>
                </div>
                
                <div style={{ 
                  fontSize: '0.8rem', 
                  color: 'hsl(var(--muted-foreground))',
                  lineHeight: 1.6
                }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    marginBottom: '0.25rem'
                  }}>
                    <span>Attended:</span>
                    <strong style={{ color: 'hsl(var(--foreground))' }}>
                      {subject.attended}/{subject.totalClasses}
                    </strong>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    marginBottom: '0.25rem'
                  }}>
                    <span>Required:</span>
                    <strong style={{ color: 'hsl(var(--foreground))' }}>
                      {minRequired}%
                    </strong>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    paddingTop: '0.5rem',
                    borderTop: '1px solid hsl(var(--border))',
                    marginTop: '0.5rem'
                  }}>
                    <span>Gap:</span>
                    <strong style={{ 
                      color: gap >= 0 ? CHART_COLORS.success : CHART_COLORS.danger 
                    }}>
                      {gap > 0 ? '+' : ''}{gap}%
                    </strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ChartCard>
    </div>
  );
}