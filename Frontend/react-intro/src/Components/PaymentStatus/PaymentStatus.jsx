import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function PaymentStatus() {
  const { orderId } = useParams();
  const [status, setStatus] = useState("loading");
  const navigate = useNavigate();
  // loading | success | failed

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `https://expense-tracker-main-ovow.vercel.app//payment-status/${orderId}`,
          {
            headers: {
              authorization: `Bearer ${token}`,
            },
          },
        );
        console.log("res.data", res.data);
        if (res.data.data === "Success") {
          setStatus("success");
        } else {
          setStatus("failed");
        }
        setTimeout(() => {
          navigate("/expensetracker");
        }, 1500);
      } catch (err) {
        setStatus("failed");
      }
    };

    if (orderId) {
      verifyPayment();
    }
  }, [orderId]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {status === "loading" && <h2>Verifying payment...</h2>}
      {status === "success" && <h2>Payment Successful</h2>}
      {status === "failed" && <h2>Payment Failed</h2>}
    </div>
  );
}

export default PaymentStatus;
