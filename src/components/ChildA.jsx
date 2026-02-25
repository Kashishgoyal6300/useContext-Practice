import React, { useContext } from 'react';
import ChildB from './ChildB';
import { ThemeContext } from '../App';

const ChildA = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  function handleClick() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  return (
    <div className='container'  style={{
      backgroundColor: theme === 'light' ? 'yellow' : '#333',
      color: theme === 'light' ? '#000' : '#fff',
      minHeight: '100vh',
      padding: '20px'
    }}>
      <p>Current theme: {theme}</p>
      <button onClick={handleClick}>
        Change Theme
      </button>
      <ChildB />
    </div>
  );
};

export default ChildA;
