import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, CreditCard, Smartphone } from "lucide-react";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";

const Payment = () => {
  const location = useLocation();
  const { correctAnswers, totalQuestions } = location.state || { correctAnswers: 0, totalQuestions: 15 };
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(6 * 60 + 25); // 6:25 in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePayment = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase.functions.invoke("create-checkout", {
        body: { correctAnswers, totalQuestions },
      });

      if (error) throw error;

      if (data?.url) {
        window.open(data.url, "_blank");
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast.error("Chyba při vytváření platby. Zkuste to prosím znovu.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-hero-from to-hero-to flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-2xl w-full"
      >
        <Card className="p-8 md:p-12">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-secondary/20 rounded-full mb-6"
            >
              <CheckCircle className="w-10 h-10 text-secondary" />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold text-card-foreground mb-4">
              Gratulujeme! 🎉
            </h1>
            <p className="text-lg text-muted-foreground mb-2">
              Dokončil/a jsi test úspěšně!
            </p>
            <p className="text-xl font-semibold text-card-foreground">
              Tvůj výsledek je připraven k zobrazení
            </p>
            
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-4 inline-block bg-secondary/10 border border-secondary/30 rounded-lg px-4 py-2"
            >
              <p className="text-lg font-semibold text-secondary">
                7denní zkušební verze jen za 24 Kč! Nabídka končí za
              </p>
              <p className="text-2xl font-bold text-secondary">
                {formatTime(timeLeft)}
              </p>
            </motion.div>
          </div>

          <div className="bg-accent/10 border-2 border-accent/30 rounded-2xl p-6 mb-8">
            <div className="text-center mb-6">
              <p className="text-sm text-muted-foreground mb-2">Získejte 7denní zkušební verzi</p>
              <div className="mb-2">
                <p className="text-5xl font-bold text-card-foreground line-through decoration-2 opacity-50">100 Kč</p>
                <p className="text-6xl font-bold text-secondary">24 Kč</p>
                <p className="text-sm text-muted-foreground mt-1">Po zkušební době 720 Kč/měsíc dokud nezrušíte</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-card-foreground">
                <CheckCircle className="w-5 h-5 text-secondary" />
                <span>Detailní IQ skóre</span>
              </div>
              <div className="flex items-center gap-3 text-card-foreground">
                <CheckCircle className="w-5 h-5 text-secondary" />
                <span>Srovnání s průměrem</span>
              </div>
              <div className="flex items-center gap-3 text-card-foreground">
                <CheckCircle className="w-5 h-5 text-secondary" />
                <span>Možnost sdílet výsledky</span>
              </div>
            </div>

            <Button
              size="lg"
              onClick={handlePayment}
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-white text-lg py-6 rounded-xl animate-[pulse_3s_ease-in-out_infinite]"
            >
              <CreditCard className="w-5 h-5 mr-2" />
              {isLoading ? "Načítání..." : "Zobrazit výsledek za 24 Kč"}
            </Button>

            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                <span>Karta</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4" />
                <span>Apple Pay</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4" />
                <span>Google Pay</span>
              </div>
            </div>
          </div>

          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Bezpečná platba přes Stripe. Tvoje data jsou v bezpečí.
            </p>
            <p className="text-xs text-muted-foreground/70">
              Získejte 7denní zkušební verzi jen za 24 Kč. Po zkušební době vám budeme účtovat 720 Kč/měsíc dokud předplatné nezrušíte.
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default Payment;
