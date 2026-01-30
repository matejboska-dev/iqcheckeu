import { Button } from "@/components/ui/button";
import { Brain, Zap, TrendingUp, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen h-screen overflow-hidden bg-gradient-to-br from-hero-from to-hero-to flex items-center">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
            Jsi chytřejší než průměrný Čech?
          </h1>
          <p className="text-lg md:text-xl text-accent mb-6">
            Průměrné IQ v Česku je 98. Zjisti, jak jsi na tom ty!
          </p>
          <Button
            size="lg"
            onClick={() => navigate("/demographics")}
            className="bg-secondary hover:bg-secondary/90 text-white text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Začni test zdarma
          </Button>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-12 max-w-5xl mx-auto"
        >
          <div className="bg-card/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 md:p-5 text-center hover:bg-card/20 transition-all">
            <div className="bg-secondary rounded-full w-12 h-12 md:w-14 md:h-14 flex items-center justify-center mx-auto mb-3">
              <Brain className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-white mb-1">
              20 otázek
            </h3>
            <p className="text-sm md:text-base text-accent">
              Logika, paměť a vnímání detailů v jednom testu
            </p>
          </div>

          <div className="bg-card/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 md:p-5 text-center hover:bg-card/20 transition-all">
            <div className="bg-secondary rounded-full w-12 h-12 md:w-14 md:h-14 flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-white mb-1">
              Sleduj pokrok
            </h3>
            <p className="text-sm md:text-base text-accent">
              Srovnej se s ostatními a zjisti své silné stránky
            </p>
          </div>

          <div className="bg-card/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 md:p-5 text-center hover:bg-card/20 transition-all">
            <div className="bg-secondary rounded-full w-12 h-12 md:w-14 md:h-14 flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-white mb-1">
              30 minut času
            </h3>
            <p className="text-sm md:text-base text-accent">
              Komplexní vyhodnocení tvé inteligence
            </p>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 md:mt-10 text-center"
        >
          <p className="text-muted text-sm md:text-base mb-3">
            Připoj se k tisícům uživatelů, kteří již otestovali své IQ
          </p>
          <div className="flex justify-center gap-3 md:gap-4 text-accent text-sm md:text-base">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 md:w-5 md:h-5" />
              <span>Bez registrace</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 md:w-5 md:h-5" />
              <span>100% anonymní</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
