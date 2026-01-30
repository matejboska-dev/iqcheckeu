import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Share2, TrendingUp } from "lucide-react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "sonner";

const Results = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  
  // Get data from URL params (from Stripe redirect) or location state
  const correctAnswersFromUrl = searchParams.get("correctAnswers");
  const totalQuestionsFromUrl = searchParams.get("totalQuestions");
  const paidFromUrl = searchParams.get("paid");
  
  const correctAnswers = correctAnswersFromUrl ? parseInt(correctAnswersFromUrl) : location.state?.correctAnswers;
  const totalQuestions = totalQuestionsFromUrl ? parseInt(totalQuestionsFromUrl) : location.state?.totalQuestions;
  const paid = paidFromUrl === "true" || location.state?.paid;

  useEffect(() => {
    if (!paid) {
      navigate("/payment");
    }
  }, [paid, navigate]);

  if (!paid) {
    return null;
  }

  // Calculate IQ based on correct answers (simplified formula)
  const percentage = (correctAnswers / totalQuestions) * 100;
  const iqScore = Math.round(85 + (percentage / 100) * 45);

  const getDescription = (iq: number) => {
    if (iq >= 120) return "Tvoje inteligence je nadprůměrná, jsi mezi top 10%! 🌟";
    if (iq >= 110) return "Tvoje inteligence je nadprůměrná, jsi mezi top 25%! 🎯";
    if (iq >= 100) return "Tvoje inteligence je mírně nadprůměrná! 👍";
    if (iq >= 90) return "Tvoje inteligence je v průměru. 📊";
    return "Máš prostor pro zlepšení, zkus to znovu! 💪";
  };

  const handleShare = () => {
    toast.success("Funkce sdílení bude brzy dostupná!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-hero-from to-hero-to flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        <Card className="p-8 md:p-12">
          {/* IQ Score Display */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
              className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full mb-6"
            >
              <Brain className="w-16 h-16 text-white" />
            </motion.div>

            <h1 className="text-2xl md:text-3xl font-bold text-card-foreground mb-4">
              Tvoje IQ skóre
            </h1>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mb-6"
            >
              <p className="text-7xl md:text-8xl font-bold text-primary mb-2">
                {iqScore}
              </p>
              <p className="text-lg text-muted-foreground">
                Správně {correctAnswers} z {totalQuestions} otázek
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-accent/10 border-2 border-accent/30 rounded-2xl p-6 mb-8"
            >
              <p className="text-xl font-semibold text-card-foreground">
                {getDescription(iqScore)}
              </p>
            </motion.div>
          </div>

          {/* Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-muted/20 rounded-xl p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-secondary" />
              <h3 className="text-lg font-semibold text-card-foreground">
                Srovnání
              </h3>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Průměr v ČR</span>
                  <span className="font-semibold text-card-foreground">98</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div className="bg-muted h-2 rounded-full" style={{ width: "49%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Tvoje skóre</span>
                  <span className="font-semibold text-primary">{iqScore}</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: `${Math.min((iqScore / 200) * 100, 100)}%` }} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="space-y-4"
          >
            <Button
              size="lg"
              onClick={handleShare}
              className="w-full bg-secondary hover:bg-secondary/90 text-white text-lg py-6 rounded-xl"
            >
              <Share2 className="w-5 h-5 mr-2" />
              Sdílet výsledek
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/")}
              className="w-full text-lg py-6 rounded-xl"
            >
              Zpět na hlavní stránku
            </Button>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  );
};

export default Results;
