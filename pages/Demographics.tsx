import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { User, GraduationCap } from "lucide-react";

const Demographics = () => {
  const navigate = useNavigate();
  const [gender, setGender] = useState<string>("");
  const [education, setEducation] = useState<string>("");

  const handleStart = () => {
    if (gender && education) {
      navigate("/test", { state: { gender, education } });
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
            <h1 className="text-3xl md:text-4xl font-bold text-card-foreground mb-4">
              Než začneme...
            </h1>
            <p className="text-lg text-muted-foreground">
              Pár základních informací pro přesnější vyhodnocení
            </p>
          </div>

          {/* Gender Selection */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-primary" />
              <Label className="text-lg font-semibold text-card-foreground">
                Pohlaví
              </Label>
            </div>
            <RadioGroup value={gender} onValueChange={setGender}>
              <div className="space-y-3">
                {["Muž", "Žena", "Nechci uvádět"].map((option) => (
                  <div
                    key={option}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer hover:border-primary ${
                      gender === option
                        ? "border-primary bg-primary/5"
                        : "border-border bg-background"
                    }`}
                    onClick={() => setGender(option)}
                  >
                    <RadioGroupItem value={option} id={`gender-${option}`} />
                    <Label
                      htmlFor={`gender-${option}`}
                      className="flex-1 cursor-pointer text-base"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          {/* Education Selection */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-primary" />
              <Label className="text-lg font-semibold text-card-foreground">
                Nejvyšší dosažené vzdělání
              </Label>
            </div>
            <RadioGroup value={education} onValueChange={setEducation}>
              <div className="space-y-3">
                {[
                  "Základní",
                  "Střední bez maturity",
                  "Střední s maturitou",
                  "Vysokoškolské",
                ].map((option) => (
                  <div
                    key={option}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer hover:border-primary ${
                      education === option
                        ? "border-primary bg-primary/5"
                        : "border-border bg-background"
                    }`}
                    onClick={() => setEducation(option)}
                  >
                    <RadioGroupItem value={option} id={`education-${option}`} />
                    <Label
                      htmlFor={`education-${option}`}
                      className="flex-1 cursor-pointer text-base"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          <Button
            size="lg"
            onClick={handleStart}
            disabled={!gender || !education}
            className="w-full bg-primary hover:bg-primary/90 text-white text-lg py-6 rounded-xl"
          >
            Začít test
          </Button>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Tvoje odpovědi jsou anonymní a slouží pouze ke statistickým účelům
          </p>
        </Card>
      </motion.div>
    </div>
  );
};

export default Demographics;
