import React, { useEffect } from 'react';

const useTittle = (title) => {
    useEffect(() => {
        document.title = `ZMAZ LEARNING - ${title}`;
    }, [title]);
};

export default useTittle;