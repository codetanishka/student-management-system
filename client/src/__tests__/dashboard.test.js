import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders the student management dashboard', () => {
  render(<App />);
  expect(screen.getByText(/student management/i)).toBeInTheDocument();
});
