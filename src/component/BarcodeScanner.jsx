// BarcodeScanner.jsx
import React, { useState, useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";
import axios from "axios";
import axiosInstance from "../api/axiosInstance";

const BarcodeScanner = ({ onProductFound }) => {
  const [scanning, setScanning] = useState(false);
  const [barcode, setBarcode] = useState("");
  const html5QrcodeRef = useRef(null);

  const startScanner = async () => {
    setScanning(true);
    const config = { fps: 10, qrbox: 250 };
    const qrCodeRegionId = "reader";

    html5QrcodeRef.current = new Html5Qrcode(qrCodeRegionId);

    try {
      await html5QrcodeRef.current.start(
        { facingMode: "environment" }, // use rear camera
        config,
        async (decodedText) => {
          setBarcode(decodedText);
          stopScanner();

          // Call backend API to get product
          try {
            const response = await axiosInstance.get(
              `/products/by-barcode/${decodedText}`
            );
            if (response.data) {
              onProductFound(response.data); // pass product to parent
            } else {
              alert("Product not found!");
            }
          } catch (err) {
            console.error(err);
            alert("Error fetching product");
          }
        }
      );
    } catch (err) {
      console.error(err);
      alert("Camera not accessible");
      setScanning(false);
    }
  };

  const stopScanner = () => {
    if (html5QrcodeRef.current) {
      html5QrcodeRef.current.stop().then(() => {
        html5QrcodeRef.current.clear();
        setScanning(false);
      });
    }
  };

  // For keyboard scanner support
  const handleKeyPress = async (e) => {
    if (e.key === "Enter" && barcode.trim()) {
      try {
        const response = await axiosInstance.get(`products/by-barcode/${barcode}`);
        if (response.data) onProductFound(response.data);
        else alert("Product not found!");
        setBarcode("");
      } catch (err) {
        console.error(err);
        alert("Error fetching product");
      }
    }
  };

  return (
    <div className="input-group">
      <input
        type="text"
        className="form-control"
        placeholder="Scan barcode or type manually"
        value={barcode}
        onChange={(e) => setBarcode(e.target.value)}
        onKeyUp={handleKeyPress}
      />
{/*       <button onClick={startScanner} disabled={scanning} style={{ marginLeft: 10 }}>
        {scanning ? "Scanning..." : "Scan Barcode"}
      </button> */}
      <button onClick={startScanner} disabled={scanning} className="btn btn-outline-secondary"><i className="bi bi-upc-scan me-1"></i>
      {scanning ? "Scanning..." : "Scan"}</button> 
      <div id="reader" style={{ display:"none",width: "300px", marginTop: 20 }}></div>
    </div>
  );
};

export default BarcodeScanner;
