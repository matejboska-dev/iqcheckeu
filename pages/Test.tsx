import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight, Clock, AlertCircle } from "lucide-react";
import { questions } from "@/data/questions";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";

// Import question pattern images
import spiralPattern from "@/assets/questions/spiral-pattern.png";
import gridPattern from "@/assets/questions/grid-pattern.png";
import wavePattern from "@/assets/questions/wave-pattern.png";
import squarePattern from "@/assets/questions/square-pattern.png";
import shapePattern from "@/assets/questions/shape-pattern.png";
import facePattern from "@/assets/questions/face-pattern.png";
import cloudPattern from "@/assets/questions/cloud-pattern.png";
import rotationPattern from "@/assets/questions/rotation-pattern.png";
import cubePattern from "@/assets/questions/cube-pattern.png";
import butterflyPattern from "@/assets/questions/butterfly-pattern.png";
import matrixPattern1 from "@/assets/questions/matrix-pattern-1.png";
import sequencePattern1 from "@/assets/questions/sequence-pattern-1.png";
import foldPattern from "@/assets/questions/fold-pattern.png";
import colorPattern from "@/assets/questions/color-pattern.png";
import orientationPattern from "@/assets/questions/orientation-pattern.png";
import complexPattern1 from "@/assets/questions/complex-pattern-1.png";
import analogyPattern from "@/assets/questions/analogy-pattern.png";
import geometryPattern from "@/assets/questions/geometry-pattern.png";
import dotsPattern from "@/assets/questions/dots-pattern.png";
import mirrorPattern from "@/assets/questions/mirror-pattern.png";
import numberPattern from "@/assets/questions/number-pattern.png";
import overlapPattern from "@/assets/questions/overlap-pattern.png";
import complexPattern2 from "@/assets/questions/complex-pattern-2.png";
import linesPattern from "@/assets/questions/lines-pattern.png";
import fragmentPattern from "@/assets/questions/fragment-pattern.png";
import abstractPattern from "@/assets/questions/abstract-pattern.png";

// Import option images
import spiral1 from "@/assets/questions/spiral-1.png";
import spiral2 from "@/assets/questions/spiral-2.png";
import spiral3 from "@/assets/questions/spiral-3.png";
import spiral4 from "@/assets/questions/spiral-4.png";
import spiral5 from "@/assets/questions/spiral-5.png";
import spiral6 from "@/assets/questions/spiral-6.png";
import dots1 from "@/assets/questions/dots-1.png";
import dots2 from "@/assets/questions/dots-2.png";
import dots3 from "@/assets/questions/dots-3.png";
import dots4 from "@/assets/questions/dots-4.png";
import dots5 from "@/assets/questions/dots-5.png";
import dots6 from "@/assets/questions/dots-6.png";
import grid1 from "@/assets/questions/grid-1.png";
import grid2 from "@/assets/questions/grid-2.png";
import grid3 from "@/assets/questions/grid-3.png";
import grid4 from "@/assets/questions/grid-4.png";
import grid5 from "@/assets/questions/grid-5.png";
import grid6 from "@/assets/questions/grid-6.png";
import fragment1 from "@/assets/questions/fragment-1.png";
import fragment2 from "@/assets/questions/fragment-2.png";
import fragment3 from "@/assets/questions/fragment-3.png";
import fragment4 from "@/assets/questions/fragment-4.png";
import fragment5 from "@/assets/questions/fragment-5.png";
import fragment6 from "@/assets/questions/fragment-6.png";
import square1 from "@/assets/questions/square-1.png";
import square2 from "@/assets/questions/square-2.png";
import square3 from "@/assets/questions/square-3.png";
import square4 from "@/assets/questions/square-4.png";
import square5 from "@/assets/questions/square-5.png";
import square6 from "@/assets/questions/square-6.png";
import shape1 from "@/assets/questions/shape-1.png";
import shape2 from "@/assets/questions/shape-2.png";
import shape3 from "@/assets/questions/shape-3.png";
import shape4 from "@/assets/questions/shape-4.png";
import shape5 from "@/assets/questions/shape-5.png";
import shape6 from "@/assets/questions/shape-6.png";
import face1 from "@/assets/questions/face-1.png";
import face2 from "@/assets/questions/face-2.png";
import face3 from "@/assets/questions/face-3.png";
import face4 from "@/assets/questions/face-4.png";
import face5 from "@/assets/questions/face-5.png";
import face6 from "@/assets/questions/face-6.png";
import arrowPattern from "@/assets/questions/arrow-pattern.png";
import arrow1 from "@/assets/questions/arrow-1.png";
import arrow2 from "@/assets/questions/arrow-2.png";
import arrow3 from "@/assets/questions/arrow-3.png";
import arrow4 from "@/assets/questions/arrow-4.png";
import arrow5 from "@/assets/questions/arrow-5.png";
import arrow6 from "@/assets/questions/arrow-6.png";
import wave1New from "@/assets/questions/wave-1-new.png";
import wave2New from "@/assets/questions/wave-2-new.png";
import wave3New from "@/assets/questions/wave-3-new.png";
import wave4New from "@/assets/questions/wave-4-new.png";
import wave5New from "@/assets/questions/wave-5-new.png";
import wave6New from "@/assets/questions/wave-6-new.png";
import rotationPatternNew from "@/assets/questions/rotation-pattern-new.png";
import rotation1New from "@/assets/questions/rotation-1-new.png";
import rotation2New from "@/assets/questions/rotation-2-new.png";
import rotation3New from "@/assets/questions/rotation-3-new.png";
import rotation4New from "@/assets/questions/rotation-4-new.png";
import rotation5New from "@/assets/questions/rotation-5-new.png";
import rotation6New from "@/assets/questions/rotation-6-new.png";
import cubePatternNew from "@/assets/questions/cube-pattern-new.png";
import cube1New from "@/assets/questions/cube-1-new.png";
import cube2New from "@/assets/questions/cube-2-new.png";
import cube3New from "@/assets/questions/cube-3-new.png";
import cube4New from "@/assets/questions/cube-4-new.png";
import cube5New from "@/assets/questions/cube-5-new.png";
import cube6New from "@/assets/questions/cube-6-new.png";
import butterflyPatternNew from "@/assets/questions/butterfly-pattern-new.png";
import butterfly1New from "@/assets/questions/butterfly-1-new.png";
import butterfly2New from "@/assets/questions/butterfly-2-new.png";
import butterfly3New from "@/assets/questions/butterfly-3-new.png";
import butterfly4New from "@/assets/questions/butterfly-4-new.png";
import butterfly5New from "@/assets/questions/butterfly-5-new.png";
import butterfly6New from "@/assets/questions/butterfly-6-new.png";
import matrixPattern1New from "@/assets/questions/matrix-pattern-1-new.png";
import matrix11New from "@/assets/questions/matrix-1-1-new.png";
import matrix12New from "@/assets/questions/matrix-1-2-new.png";
import matrix13New from "@/assets/questions/matrix-1-3-new.png";
import matrix14New from "@/assets/questions/matrix-1-4-new.png";
import matrix15New from "@/assets/questions/matrix-1-5-new.png";
import matrix16New from "@/assets/questions/matrix-1-6-new.png";
import sequencePattern1New from "@/assets/questions/sequence-pattern-1-new.png";
import seq11New from "@/assets/questions/seq-1-1-new.png";
import seq12New from "@/assets/questions/seq-1-2-new.png";
import seq13New from "@/assets/questions/seq-1-3-new.png";
import seq14New from "@/assets/questions/seq-1-4-new.png";
import seq15New from "@/assets/questions/seq-1-5-new.png";
import seq16New from "@/assets/questions/seq-1-6-new.png";
import foldPatternNew from "@/assets/questions/fold-pattern-new.png";
import fold1New from "@/assets/questions/fold-1-new.png";
import fold2New from "@/assets/questions/fold-2-new.png";
import fold3New from "@/assets/questions/fold-3-new.png";
import fold4New from "@/assets/questions/fold-4-new.png";
import fold5New from "@/assets/questions/fold-5-new.png";
import fold6New from "@/assets/questions/fold-6-new.png";

// Import question 11 images
import q11f from "@/assets/questions/q11-f.png";
import q11a1 from "@/assets/questions/q11-a1.png";
import q11a2 from "@/assets/questions/q11-a2.png";
import q11a3 from "@/assets/questions/q11-a3.png";
import q11a4 from "@/assets/questions/q11-a4.png";
import q11a5 from "@/assets/questions/q11-a5.png";
import q11a6 from "@/assets/questions/q11-a6.png";

// Import question 12 images
import q12f from "@/assets/questions/q12-f.png";
import q12a1 from "@/assets/questions/q12-a1.png";
import q12a2 from "@/assets/questions/q12-a2.png";
import q12a3 from "@/assets/questions/q12-a3.png";
import q12a4 from "@/assets/questions/q12-a4.png";
import q12a5 from "@/assets/questions/q12-a5.png";
import q12a6 from "@/assets/questions/q12-a6.png";

const questionImages: Record<string, string> = {
  "spiral-pattern": spiralPattern,
  "grid-pattern": gridPattern,
  "wave-pattern": wavePattern,
  "square-pattern": squarePattern,
  "shape-pattern": shapePattern,
  "face-pattern": facePattern,
  "arrow-pattern": arrowPattern,
  "cloud-pattern": cloudPattern,
  "rotation-pattern": rotationPattern,
  "cube-pattern": cubePattern,
  "butterfly-pattern": butterflyPattern,
  "matrix-pattern-1": matrixPattern1,
  "sequence-pattern-1": sequencePattern1,
  "fold-pattern-new": foldPatternNew,
  "color-pattern": colorPattern,
  "orientation-pattern": orientationPattern,
  "complex-pattern-1": complexPattern1,
  "analogy-pattern": analogyPattern,
  "geometry-pattern": geometryPattern,
  "dots-pattern": dotsPattern,
  "mirror-pattern": mirrorPattern,
  "number-pattern": numberPattern,
  "overlap-pattern": overlapPattern,
  "complex-pattern-2": complexPattern2,
  "lines-pattern": linesPattern,
  "fragment-pattern": fragmentPattern,
  "abstract-pattern": abstractPattern,
  "q11-f": q11f,
  "q12-f": q12f,
  "rotation-pattern-new": rotationPatternNew,
  "cube-pattern-new": cubePatternNew,
  "butterfly-pattern-new": butterflyPatternNew,
  "matrix-pattern-1-new": matrixPattern1New,
  "sequence-pattern-1-new": sequencePattern1New,
};

const optionImages: Record<string, string> = {
  "spiral-1": spiral1,
  "spiral-2": spiral2,
  "spiral-3": spiral3,
  "spiral-4": spiral4,
  "spiral-5": spiral5,
  "spiral-6": spiral6,
  "dots-1": dots1,
  "dots-2": dots2,
  "dots-3": dots3,
  "dots-4": dots4,
  "dots-5": dots5,
  "dots-6": dots6,
  "grid-1": grid1,
  "grid-2": grid2,
  "grid-3": grid3,
  "grid-4": grid4,
  "grid-5": grid5,
  "grid-6": grid6,
  "fragment-1": fragment1,
  "fragment-2": fragment2,
  "fragment-3": fragment3,
  "fragment-4": fragment4,
  "fragment-5": fragment5,
  "fragment-6": fragment6,
  "square-1": square1,
  "square-2": square2,
  "square-3": square3,
  "square-4": square4,
  "square-5": square5,
  "square-6": square6,
  "shape-1": shape1,
  "shape-2": shape2,
  "shape-3": shape3,
  "shape-4": shape4,
  "shape-5": shape5,
  "shape-6": shape6,
  "face-1": face1,
  "face-2": face2,
  "face-3": face3,
  "face-4": face4,
  "face-5": face5,
  "face-6": face6,
  "arrow-1": arrow1,
  "arrow-2": arrow2,
  "arrow-3": arrow3,
  "arrow-4": arrow4,
  "arrow-5": arrow5,
  "arrow-6": arrow6,
  "wave-1-new": wave1New,
  "wave-2-new": wave2New,
  "wave-3-new": wave3New,
  "wave-4-new": wave4New,
  "wave-5-new": wave5New,
  "wave-6-new": wave6New,
  "rotation-1-new": rotation1New,
  "rotation-2-new": rotation2New,
  "rotation-3-new": rotation3New,
  "rotation-4-new": rotation4New,
  "rotation-5-new": rotation5New,
  "rotation-6-new": rotation6New,
  "cube-1-new": cube1New,
  "cube-2-new": cube2New,
  "cube-3-new": cube3New,
  "cube-4-new": cube4New,
  "cube-5-new": cube5New,
  "cube-6-new": cube6New,
  "butterfly-1-new": butterfly1New,
  "butterfly-2-new": butterfly2New,
  "butterfly-3-new": butterfly3New,
  "butterfly-4-new": butterfly4New,
  "butterfly-5-new": butterfly5New,
  "butterfly-6-new": butterfly6New,
  "matrix-1-1-new": matrix11New,
  "matrix-1-2-new": matrix12New,
  "matrix-1-3-new": matrix13New,
  "matrix-1-4-new": matrix14New,
  "matrix-1-5-new": matrix15New,
  "matrix-1-6-new": matrix16New,
  "seq-1-1-new": seq11New,
  "seq-1-2-new": seq12New,
  "seq-1-3-new": seq13New,
  "seq-1-4-new": seq14New,
  "seq-1-5-new": seq15New,
  "seq-1-6-new": seq16New,
  "fold-1-new": fold1New,
  "fold-2-new": fold2New,
  "fold-3-new": fold3New,
  "fold-4-new": fold4New,
  "fold-5-new": fold5New,
  "fold-6-new": fold6New,
  "q12-a1": q12a1,
  "q12-a2": q12a2,
  "q12-a3": q12a3,
  "q12-a4": q12a4,
  "q12-a5": q12a5,
  "q12-a6": q12a6,
  "q11-a1": q11a1,
  "q11-a2": q11a2,
  "q11-a3": q11a3,
  "q11-a4": q11a4,
  "q11-a5": q11a5,
  "q11-a6": q11a6,
};

const Test = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { gender, education } = location.state || {};
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(30 * 60);
  const [showTimeWarning, setShowTimeWarning] = useState(false);
  
  const [showPerformanceDialog, setShowPerformanceDialog] = useState(false);
  const [performanceData, setPerformanceData] = useState<{
    type: 'speed' | 'logic' | 'score';
    percentage: number;
    title: string;
    description: string;
  } | null>(null);
  const hasShownPerformanceDialog = useRef(false);

  useEffect(() => {
    if (!gender || !education) {
      navigate("/demographics");
    }
  }, [gender, education, navigate]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeUp();
          return 0;
        }
        if (prev === 300 && !showTimeWarning) {
          setShowTimeWarning(true);
          toast.warning("Zbývá 5 minut!");
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (currentQuestion === 10 && !hasShownPerformanceDialog.current && Object.keys(answers).length >= 5) {
      hasShownPerformanceDialog.current = true;
      
      const correctSoFar = Object.entries(answers).filter(([qIdx, aIdx]) => 
        questions[parseInt(qIdx)].correctAnswer === aIdx
      ).length;
      
      const accuracyPercent = (correctSoFar / Object.keys(answers).length) * 100;
      
      if (accuracyPercent > 70) {
        setPerformanceData({
          type: 'logic',
          percentage: 90,
          title: 'Top 90% v Logice!',
          description: 'Výjimečné logické schopnosti pomáhají řešit složité problémy a kriticky myslet v jakékoli situaci.'
        });
        setShowPerformanceDialog(true);
      }
    }
  }, [currentQuestion, answers]);

  const handleTimeUp = () => {
    toast.error("Čas vypršel!");
    setTimeout(() => {
      let correctAnswers = 0;
      Object.entries(answers).forEach(([questionIndex, answerIndex]) => {
        if (questions[parseInt(questionIndex)].correctAnswer === answerIndex) {
          correctAnswers++;
        }
      });
      navigate("/loading", { state: { correctAnswers, totalQuestions: questions.length } });
    }, 2000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    const newAnswers = { ...answers, [currentQuestion]: answerIndex };
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(answers[currentQuestion + 1] ?? null);
      } else {
        let correctAnswers = 0;
        Object.entries(newAnswers).forEach(([questionIndex, answerIndex]) => {
          if (questions[parseInt(questionIndex)].correctAnswer === answerIndex) {
            correctAnswers++;
          }
        });

        navigate("/loading", { state: { correctAnswers, totalQuestions: questions.length } });
      }
    }, 300);
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1] ?? null);
    }
  };

  const question = questions[currentQuestion];

  if (!gender || !education) {
    return null;
  }

  return (
    <div className="min-h-screen bg-test-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto mb-8">
          <div className="flex justify-between items-center text-sm text-foreground mb-2">
            <span>Otázka {currentQuestion + 1} z {questions.length}</span>
            <div className="flex items-center gap-2">
              <Clock className={`w-4 h-4 ${timeRemaining < 300 ? "text-destructive" : "text-primary"}`} />
              <span className={timeRemaining < 300 ? "text-destructive font-bold" : ""}>
                {formatTime(timeRemaining)}
              </span>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </div>


        {showTimeWarning && timeRemaining > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto mb-4"
          >
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Zbývá pouze 5 minut! Pospěš si s dokončením testu.
              </AlertDescription>
            </Alert>
          </motion.div>
        )}

        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="max-w-4xl mx-auto bg-card rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-card-foreground mb-1 sm:mb-2">
            {question.category}
          </h2>
          <p className="text-base sm:text-lg text-card-foreground mb-4 sm:mb-6">
            {question.question}
          </p>

          {question.type === "visual" ? (
            <div className="flex flex-col lg:flex-row gap-6 w-full">
              {/* Question Image - Full width on mobile, half width on desktop */}
              <div className="lg:w-1/2 bg-muted/30 rounded-xl p-4 sm:p-6 flex items-center justify-center">
                <img 
                  src={questionImages[question.questionImage]} 
                  alt="Pattern" 
                  className="w-full h-auto max-h-[200px] sm:max-h-[300px] lg:max-h-[400px] object-contain"
                />
              </div>
              
              {/* Answers - Full width on mobile, half width on desktop */}
              <div className="lg:w-1/2">
                <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4">
                  {question.options.map((option, index) => (
                    <div
                      key={index}
                      className={`aspect-square rounded-lg sm:rounded-xl border-2 transition-all cursor-pointer hover:border-primary active:scale-95 flex items-center justify-center p-2 sm:p-3 ${
                        selectedAnswer === index
                          ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                          : "border-border bg-background"
                      }`}
                      onClick={() => handleAnswerSelect(index)}
                    >
                      {question.optionImages && question.optionImages[index] ? (
                        <img 
                          src={optionImages[question.optionImages[index]]} 
                          alt={option}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <span className="text-xl sm:text-2xl font-bold text-foreground">{option}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <RadioGroup
              value={selectedAnswer?.toString()}
              onValueChange={(value) => handleAnswerSelect(parseInt(value))}
            >
              <div className="space-y-4">
                {question.options.map((option, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer hover:border-primary ${
                      selectedAnswer === index
                        ? "border-primary bg-primary/5"
                        : "border-border bg-background"
                    }`}
                    onClick={() => handleAnswerSelect(index)}
                  >
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label
                      htmlFor={`option-${index}`}
                      className="flex-1 cursor-pointer text-base"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          )}

          <div className="flex justify-between mt-8 gap-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Zpět
            </Button>
          </div>
        </motion.div>

        <Dialog open={showPerformanceDialog} onOpenChange={setShowPerformanceDialog}>
          <DialogContent className="max-w-md">
            <button
              onClick={() => setShowPerformanceDialog(false)}
              className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Zavřít</span>
            </button>
            {performanceData && (
              <div className="text-center py-6">
                <div className="mb-6">
                  <img 
                    src="https://illustrations.popsy.co/amber/resistance-band.svg" 
                    alt="Performance illustration" 
                    className="w-32 h-32 mx-auto mb-4"
                  />
                </div>
                <DialogHeader>
                  <DialogTitle className="text-2xl mb-4">
                    {performanceData.type === 'speed' ? (
                      <>
                        Jsi rychlejší než <span className="text-primary">{performanceData.percentage}%</span> všech účastníků testu!
                      </>
                    ) : performanceData.type === 'logic' ? (
                      <>
                        Top <span className="text-primary">{performanceData.percentage}%</span> v Logice!
                      </>
                    ) : (
                      <>
                        Tvé IQ je vyšší než <span className="text-primary">{performanceData.percentage}%</span> České populace
                      </>
                    )}
                  </DialogTitle>
                </DialogHeader>
                <p className="text-muted-foreground">
                  {performanceData.description}
                </p>
                <Button 
                  onClick={() => setShowPerformanceDialog(false)}
                  className="mt-6 w-full"
                >
                  Pokračovat
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Test;
