import { useState, useEffect } from 'react';

const ProgressBar = ({ value = 0 }) => {
    const [percent, setPercent] = useState(0);

    useEffect(() => {
        setPercent(Math.min(100, Math.max(0, value)));
    }, [value]);

    return (
        <div className="progress">
            <span
            style={{color: percent > 50 ? 'white' : 'black', fontWeight: 'bold'}}
            >{percent.toFixed()}%</span>
            <div style={{ width: `${percent}%` }} />
        </div>
    )
}

export default ProgressBar;