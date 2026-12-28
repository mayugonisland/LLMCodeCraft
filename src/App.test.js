// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders LLMCodeCraft title', () => {
    render(<App />);
    const titleElement = screen.getByText(/LLMCodeCraft/i);
    expect(titleElement).toBeInTheDocument();
});
