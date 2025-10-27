
import './App.css'
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
    const [amount, setAmount] = useState("");
  const [discount, setDiscount] = useState("");
  const [newPrice, setNewPrice] = useState(null);
  const [saved, setSaved] = useState(null);

    const calculateDiscount = (e) => {
    e.preventDefault();

    if (amount === "" || discount === "") {
      alert("Please enter both amount and discount!");
      return;
    }

    const amt = parseFloat(amount);
    const disc = parseFloat(discount);

    if (isNaN(amt) || isNaN(disc)) {
      alert("Invalid input values!");
      return;
    }

    const discountedPrice = amt - (amt * disc) / 100;
    const moneySaved = amt - discountedPrice;

    setNewPrice(discountedPrice.toFixed(2));
    setSaved(moneySaved.toFixed(2));
  };

  const resetAll = () => {
    setAmount("");
    setDiscount("");
    setNewPrice(null);
    setSaved(null);
  };
  

  return (
    <>
     <div className="min-vh-100 d-flex flex-column justify-content-center align-items-center bg-light">
      <div className="container p-4 bg-white rounded shadow" style={{ maxWidth: "700px" }}>
        <h2 className="text-center text-primary fw-bold mb-4">
          DISCOUNT CALCULATOR
        </h2>

        <div className="row">
          {/* Left side: Result section */}
          <div className="col-md-6 mb-4 mb-md-0 d-flex flex-column align-items-center justify-content-center border-end">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2331/2331970.png"
              alt="discount"
              width="100"
              className="mb-3"
            />
            <h5 className="text-secondary">Amount Paid (after discount)</h5>
            <h3 className="text-dark fw-bold mt-2">
              {newPrice ? `₹${newPrice}` : "₹0.00"}
            </h3>

            <div className="mt-3">
              <p className="mb-1 text-muted">You Saved:</p>
              <h5 className="text-success fw-bold">
                {saved ? `₹${saved}` : "₹0.00"}
              </h5>
            </div>
          </div>

          {/* Right side: Form section */}
          <div className="col-md-6">
            <form onSubmit={calculateDiscount}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Amount (₹)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter original amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Discount (%)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter discount percentage"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  required
                />
              </div>

              <div className="d-flex justify-content-between">
                <button type="submit" className="btn btn-primary px-4">
                  Calculate
                </button>
                <button
                  type="button"
                  onClick={resetAll}
                  className="btn btn-secondary px-4"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>

        <footer className="text-center text-muted mt-4 small">
          {/* © {new Date().getFullYear()} Discount Calculator | Built with React + Bootstrap */}
        </footer>
      </div>
    </div>

    </>
  )
}

export default App
