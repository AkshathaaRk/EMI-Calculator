import { Landmark } from 'lucide-react';
import EmiCalculator from './components/EmiCalculator';

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="page-width">
          <div className="brand">
            <span className="brand-icon">
              <Landmark aria-hidden="true" />
            </span>
            <h1>Loan EMI Calculator</h1>
          </div>
          <p>
            Estimate your monthly payment, total interest, and total repayment for any
            loan amount, rate, and tenure.
          </p>
        </div>
      </header>

      <main className="page-width page-main">
        <EmiCalculator />
      </main>

      <footer className="site-footer">
        <p className="page-width">
          Estimates only — not financial advice. Figures assume a fixed rate for the
          full tenure.
        </p>
      </footer>
    </div>
  );
}
