import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders Five Living Works exhibition, navigates rooms, and plucks Loom agent pins', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Prathamjeet/i);

  fireEvent.click(document.getElementById('room-nav-1'));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/The Agentic Loom/i);

  fireEvent.click(document.getElementById('loom-pin-2'));
  expect(screen.getByText(/Automated ATF assertions/i)).toBeInTheDocument();
});

test('switches Nocturne/Daylight, opens 5-plate Floor Plan Index, and opens Catalogue CV', () => {
  render(<App />);
  fireEvent.click(document.getElementById('lighting-toggle-btn'));
  expect(document.documentElement.getAttribute('data-lighting')).toBe('daylight');

  fireEvent.click(document.getElementById('open-floorplan-btn'));
  expect(document.getElementById('floor-plan-overlay')).toBeInTheDocument();
  fireEvent.click(document.getElementById('floorplan-room-4'));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Across the Horizon/i);

  fireEvent.click(document.getElementById('open-cv-btn'));
  expect(screen.getByText(/10-SECOND EXECUTIVE RESUME/i)).toBeInTheDocument();
});
