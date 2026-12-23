import * as React from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';

const defaultSkills = [
  { name: 'HTML', icon: 'fa-brands fa-html5', value: 90 },
  { name: 'CSS', icon: 'fa-brands fa-css3-alt', value: 80 },
  { name: 'JavaScript', icon: 'fa-brands fa-js', value: 75 },
  { name: 'MySQL', icon: 'fa-solid fa-database', value: 80 },  { name: 'C', icon: 'fa-solid fa-code', value: 85 },
  { name: 'C++', icon: 'fa-solid fa-code', value: 90 },
  { name: 'Python', icon: 'fa-brands fa-python', value: 40 },
  { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', value: 90 },
  { name: 'Git & GitHub', icon: 'fa-brands fa-github', value: 60 },
  { name: 'Data Structures and Algorithms (DSA)', icon: 'fa-solid fa-brain', value: 65 },
];

function SkillProgress({ name, icon, value }) {
  const progressId = React.useId();

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography id={progressId} variant="body1" sx={{ color: 'var(--text)', fontWeight: 600 }}>
          <i className={icon} style={{ color: 'var(--accent)', marginRight: '10px' }} aria-hidden="true" />
          {name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'var(--accent)', fontWeight: 700 }}>
          {value}%
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={value}
        aria-labelledby={progressId}
        sx={{
          height: 4,
          borderRadius: 999,
          backgroundColor: 'var(--progress-track)',
          '& .MuiLinearProgress-bar': {
            borderRadius: 999,
            background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent-dark) 100%)',
          
          },
        }}
      />
    </Box>
  );
}

export default function LinearProgressSection({ skills = defaultSkills, title = 'Technical Skills' }) {
  const [progressValues, setProgressValues] = React.useState(skills.map(() => 0));

  React.useEffect(() => {
    setProgressValues(skills.map(() => 0));

    const interval = window.setInterval(() => {
      setProgressValues((currentValues) => {
        let hasUpdated = false;

        const nextValues = currentValues.map((currentValue, index) => {
          const targetValue = skills[index].value;
          if (currentValue >= targetValue) {
            return targetValue;
          }

          hasUpdated = true;
          return Math.min(currentValue + 1, targetValue);
        });

        if (!hasUpdated) {
          window.clearInterval(interval);
        }

        return nextValues;
      });
    }, 20);

    return () => window.clearInterval(interval);
  }, [skills]);

  return (
    <Box
      sx={{
        p: 5,
        borderRadius: 4,
        backgroundColor: 'var(--card-bg)',
        border: '1px solid var(--border)',
        boxShadow: '0 0 30px var(--accent-shadow)',
      }}
    >
      <h3 className="mt-0 mb-4" style={{ color: 'var(--text)' }}>
        {title}
      </h3>
      {skills.map((skill, index) => (
        <SkillProgress
          key={skill.name}
          name={skill.name}
          icon={skill.icon}
          value={progressValues[index]}
        />
      ))}
    </Box>
  );
}