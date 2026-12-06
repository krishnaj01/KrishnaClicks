import React, { useEffect, useMemo, useState } from 'react'

const getCols = () => (window.innerWidth < 768 ? 1 : 3);

// Deterministic masonry: each item is assigned to a fixed column by its index
// (round-robin), so items never jump between columns as lazy images load.
// Order reads left-to-right, row by row: 1 2 3 / 4 5 6 / ...
const Masonry = ({ items, renderItem, gap = 10 }) => {
    const [cols, setCols] = useState(getCols);

    useEffect(() => {
        const onResize = () => setCols(getCols());
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const columns = useMemo(() => {
        const result = Array.from({ length: cols }, () => []);
        items.forEach((item, i) => result[i % cols].push(item));
        return result;
    }, [items, cols]);

    return (
        <div className='flex items-start w-full' style={{ gap }}>
            {columns.map((column, colIdx) => (
                <div key={colIdx} className='flex flex-col flex-1 min-w-0' style={{ gap }}>
                    {column.map(renderItem)}
                </div>
            ))}
        </div>
    )
}

export default Masonry
