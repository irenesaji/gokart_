import { useState } from "react";
import { onPay, verifyPayment ,RazorpayResponseType} from "./razorpay";
import { toast } from "sonner";
import Link from "next/link";
import { isMockSupabase } from "@/lib/supabase";

type PayButtonProps = {
  rideId: string;
  amount: number;
  userId: string;
  onSuccess?: () => void;
  disabled?: boolean;
  beforePayment?: () => Promise<boolean> | boolean; // ✅ new hook
  paymentMethod?: "dummy" | "razorpay";
};

const handleSignIn = () => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('previousRoute', window.location.pathname);
  }
}

/**
 * PayButton for booking rides. Accepts booking details and amount, and handles payment flow.
 */
export default function PayButton({
  rideId,
  amount,
  userId,
  onSuccess,
  disabled,
  beforePayment, // ✅ added
  paymentMethod = "razorpay",
}: PayButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    if (!userId) {
      toast.error("User not authenticated");
      return;
    }

    try {
      if (paymentMethod === "dummy" || isMockSupabase) {
        const dummyResponse: RazorpayResponseType = {
          razorpay_order_id: `dummy_order_${Date.now()}`,
          razorpay_payment_id: `dummy_payment_${Date.now()}`,
          razorpay_signature: `dummy_signature_${Date.now()}`,
        };

        const result = await verifyPayment(dummyResponse, userId, amount, paymentMethod);
        if (result) {
          toast.success("Dummy payment completed!");
          if (onSuccess) onSuccess();
        } else {
          toast.error("Dummy payment failed");
        }

        setIsLoading(false);
        return;
      }

      // ✅ Run conflict check before payment
      if (beforePayment) {
        const ok = await beforePayment();
        if (!ok) {
          return; // ❌ stop payment flow
        }
      }

      setIsLoading(true);
      const resp = await onPay(rideId, amount);
      if (!resp) {
        toast.error("Failed to create payment order");
        setIsLoading(false);
        return;
      }

      const options = {
        key: resp.key,
        amount: Math.round(resp.amount),
        currency: "INR",
        name: "VGO",
        order_id: resp.orderId,
        theme: {
          color: "#00ffbb",
        },
        handler: async function (obj: RazorpayResponseType) {
          try {
            const result = await verifyPayment(obj, userId, amount);
            if (result) {
              toast.success("Payment successful!");
              if (onSuccess) onSuccess();
            } else {
              toast.error("Payment verification failed");
            }
          } catch (error) {
            console.error("Error in payment handling:", error);
            toast.error("Error processing payment");
          } finally {
            setIsLoading(false);
          }
        },
        modal: {
          ondismiss: function () {
            setIsLoading(false);
          },
        },
      };

      // @ts-expect-error Razorpay global
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment init error:", error);
      toast.error("Failed to initiate payment");
      setIsLoading(false);
    }
  };

  return userId ? (
    <button
      className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold mt-2 hover:scale-105 transition disabled:opacity-50 shadow-lg"
      disabled={isLoading || disabled}
      onClick={handlePayment}
    >
      {isLoading ? "Processing..." : "Pay & Confirm"}
    </button>
  ) : (
    <Link
      href="/login?redirectTo=/book"
      onClick={handleSignIn}
      className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-3 mt-2 rounded-lg font-semibold hover:scale-105 transition flex items-center justify-center shadow-lg"
    >
      Sign in to Book
    </Link>
  );
}
