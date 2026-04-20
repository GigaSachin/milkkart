import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, ShieldCheck, CheckCircle2, Smartphone, CreditCard, Wallet as WalletIcon, Loader2 } from "lucide-react";

type Method = "upi" | "card" | "wallet";
type Stage = "select" | "processing" | "success";

export function CheckoutModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [method, setMethod] = useState<Method>("upi");
  const [stage, setStage] = useState<Stage>("select");
  const [vpa, setVpa] = useState("");

  const reset = () => {
    setStage("select");
    setMethod("upi");
    setVpa("");
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 300);
  };

  const handlePay = () => {
    setStage("processing");
    setTimeout(() => setStage("success"), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", damping: 25, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-t-3xl bg-background shadow-float sm:rounded-3xl"
          >
            {/* Razorpay-style header */}
            <div className="relative bg-gradient-to-br from-[#072654] to-[#0f1a3c] px-5 py-4 text-white">
              <button
                onClick={handleClose}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3395ff] font-700">
                  R
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider opacity-60">Powered by</p>
                  <p className="text-sm font-700">Razorpay Secure</p>
                </div>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-wider opacity-60">Milkkart Dairy</p>
                  <p className="font-display text-3xl font-700">₹1.00</p>
                  <p className="mt-0.5 text-xs opacity-70">500ml Trial · Verification charge</p>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-600">
                  <Lock className="h-3 w-3" /> 256-bit SSL
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="max-h-[65vh] overflow-y-auto p-5">
              {stage === "select" && (
                <>
                  <p className="text-xs font-700 uppercase tracking-wider text-muted-foreground">Pay using</p>

                  <div className="mt-3 space-y-2">
                    <MethodRow
                      active={method === "upi"}
                      onClick={() => setMethod("upi")}
                      icon={<Smartphone className="h-5 w-5" />}
                      title="UPI"
                      sub="Google Pay, PhonePe, Paytm, BHIM"
                      badge="Recommended"
                    />
                    <MethodRow
                      active={method === "card"}
                      onClick={() => setMethod("card")}
                      icon={<CreditCard className="h-5 w-5" />}
                      title="Card"
                      sub="Credit / Debit / ATM"
                    />
                    <MethodRow
                      active={method === "wallet"}
                      onClick={() => setMethod("wallet")}
                      icon={<WalletIcon className="h-5 w-5" />}
                      title="Wallet"
                      sub="Paytm, Mobikwik, Amazon Pay"
                    />
                  </div>

                  <div className="mt-5 rounded-2xl bg-cream p-4">
                    {method === "upi" && (
                      <div>
                        <label className="text-xs font-600 text-muted-foreground">Enter UPI ID</label>
                        <input
                          value={vpa}
                          onChange={(e) => setVpa(e.target.value)}
                          placeholder="yourname@okhdfcbank"
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm font-500 outline-none focus:border-[#3395ff]"
                        />
                        <p className="mt-2 text-[11px] text-muted-foreground">
                          You'll get a payment request on your UPI app.
                        </p>
                      </div>
                    )}
                    {method === "card" && (
                      <div className="space-y-3">
                        <input
                          placeholder="Card number"
                          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-[#3395ff]"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            placeholder="MM / YY"
                            className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-[#3395ff]"
                          />
                          <input
                            placeholder="CVV"
                            className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-[#3395ff]"
                          />
                        </div>
                      </div>
                    )}
                    {method === "wallet" && (
                      <div className="grid grid-cols-3 gap-2">
                        {["Paytm", "Mobikwik", "Amazon"].map((w) => (
                          <button
                            key={w}
                            className="rounded-xl border border-border bg-background px-3 py-4 text-xs font-600 hover:border-[#3395ff]"
                          >
                            {w}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={handlePay}
                    className="mt-5 w-full rounded-xl bg-[#3395ff] py-3.5 text-sm font-700 text-white transition-transform hover:scale-[1.01] active:scale-95"
                  >
                    Pay ₹1.00
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Secured by Razorpay · PCI DSS compliant
                  </div>
                </>
              )}

              {stage === "processing" && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Loader2 className="h-12 w-12 animate-spin text-[#3395ff]" />
                  <p className="mt-5 font-display text-lg font-700 text-ink">Processing your payment</p>
                  <p className="mt-1 text-sm text-muted-foreground">Please don't close this window…</p>
                </div>
              )}

              {stage === "success" && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center py-8 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-leaf/15">
                    <CheckCircle2 className="h-10 w-10 text-leaf" strokeWidth={2.2} />
                  </div>
                  <p className="mt-5 font-display text-2xl font-700 text-ink">Trial Booked! 🎉</p>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    Your 500ml trial bottle will arrive tomorrow morning before 7 AM. We'll WhatsApp you the details.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-6 w-full rounded-xl bg-terracotta py-3.5 text-sm font-700 text-terracotta-foreground"
                  >
                    Done
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MethodRow({
  active,
  onClick,
  icon,
  title,
  sub,
  badge,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  sub: string;
  badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-2xl border-2 p-3.5 text-left transition-all ${
        active ? "border-[#3395ff] bg-[#3395ff]/5" : "border-border bg-background hover:border-border/80"
      }`}
    >
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
          active ? "bg-[#3395ff] text-white" : "bg-muted text-muted-foreground"
        }`}
      >
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-700 text-ink">{title}</p>
          {badge && (
            <span className="rounded-full bg-leaf/15 px-2 py-0.5 text-[10px] font-700 text-leaf">{badge}</span>
          )}
        </div>
        <p className="text-xs text-muted-foreground">{sub}</p>
      </div>
      <div
        className={`h-5 w-5 rounded-full border-2 ${
          active ? "border-[#3395ff] bg-[#3395ff]" : "border-border"
        }`}
      >
        {active && <div className="m-auto h-2 w-2 translate-x-1 translate-y-1 rounded-full bg-white" />}
      </div>
    </button>
  );
}
