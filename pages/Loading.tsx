import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Check } from "lucide-react";

const Loading = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { correctAnswers, totalQuestions } = location.state || {};
  const [progress, setProgress] = useState(0);
  const [checkedItems, setCheckedItems] = useState<number[]>([]);

  const measures = [
    "Paměť",
    "Rychlost",
    "Reakční čas",
    "Koncentrace",
    "Logika"
  ];

  useEffect(() => {
    const totalDuration = 5000;
    const progressInterval = 50;
    const steps = totalDuration / progressInterval;
    const progressPerStep = 100 / steps;

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + progressPerStep;
        return next >= 100 ? 100 : next;
      });
    }, progressInterval);

    const checkTimers = measures.map((_, index) => {
      return setTimeout(() => {
        setCheckedItems((prev) => [...prev, index]);
      }, (totalDuration / measures.length) * (index + 1));
    });

    const navigationTimer = setTimeout(() => {
      navigate("/payment", { state: { correctAnswers, totalQuestions } });
    }, totalDuration + 500);

    return () => {
      clearInterval(progressTimer);
      checkTimers.forEach(timer => clearTimeout(timer));
      clearTimeout(navigationTimer);
    };
  }, [navigate, correctAnswers, totalQuestions]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/10 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-2xl w-full"
      >
        <Card className="p-8 md:p-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Vyhodnocujeme vaše
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              IQ skóre...
            </h2>

            <p className="text-muted-foreground mb-6">
              Počkejte chvíli, zatímco naše AI analyzuje vaše odpovědi podle 5 klíčových měřítek inteligence...
            </p>

            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <Progress value={progress} className="flex-1" />
                <span className="ml-4 text-sm font-medium text-muted-foreground">
                  {Math.round(progress)}%
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {measures.map((measure, index) => (
                <motion.div
                  key={measure}
                  initial={{ opacity: 0.5 }}
                  animate={{ 
                    opacity: checkedItems.includes(index) ? 1 : 0.5,
                  }}
                  className="flex items-center gap-3"
                >
                  <div
                    className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
                      checkedItems.includes(index)
                        ? "bg-primary border-primary"
                        : "border-muted bg-background"
                    }`}
                  >
                    {checkedItems.includes(index) && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      >
                        <Check className="w-4 h-4 text-primary-foreground" />
                      </motion.div>
                    )}
                  </div>
                  <span className={`text-base ${
                    checkedItems.includes(index) 
                      ? "text-foreground font-medium" 
                      : "text-muted-foreground"
                  }`}>
                    {measure}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default Loading;
