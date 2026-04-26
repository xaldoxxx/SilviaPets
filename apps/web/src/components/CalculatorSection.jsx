
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Dog, Cat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

function CalculatorSection() {
  const [petType, setPetType] = useState('dog');
  const [weight, setWeight] = useState('');
  const [ageGroup, setAgeGroup] = useState('adult');
  const [result, setResult] = useState(null);

  const calculateRation = () => {
    if (!weight || parseFloat(weight) <= 0) {
      return;
    }

    const weightNum = parseFloat(weight);
    let percentage;

    switch (ageGroup) {
      case 'puppy':
        percentage = petType === 'dog' ? 0.08 : 0.10;
        break;
      case 'adult':
        percentage = petType === 'dog' ? 0.025 : 0.03;
        break;
      case 'senior':
        percentage = petType === 'dog' ? 0.02 : 0.025;
        break;
      default:
        percentage = 0.025;
    }

    const dailyGrams = Math.round(weightNum * 1000 * percentage);
    const portionsPerDay = ageGroup === 'puppy' ? 3 : 2;
    const gramsPerPortion = Math.round(dailyGrams / portionsPerDay);

    setResult({
      dailyGrams,
      portionsPerDay,
      gramsPerPortion
    });
  };

  return (
    <section id="calculator-section" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-title-bar rounded-lg mb-8">
            Calculadora de ración
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-gray-600 mb-12"
        >
          Calculá la cantidad diaria de alimento BARF que necesita tu mascota según su peso y edad
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <div className="space-y-8">
            <div>
              <Label className="text-base font-semibold mb-4 block text-gray-800">
                Tipo de mascota
              </Label>
              <RadioGroup value={petType} onValueChange={setPetType} className="flex gap-4">
                <div className="flex items-center space-x-2 flex-1">
                  <RadioGroupItem value="dog" id="dog" />
                  <Label 
                    htmlFor="dog" 
                    className="flex items-center gap-2 cursor-pointer p-4 rounded-xl border-2 border-gray-200 hover:border-[#e6b64c] transition-colors flex-1"
                  >
                    <Dog className="w-6 h-6 text-[#5a7a8a]" />
                    <span>Perro</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 flex-1">
                  <RadioGroupItem value="cat" id="cat" />
                  <Label 
                    htmlFor="cat" 
                    className="flex items-center gap-2 cursor-pointer p-4 rounded-xl border-2 border-gray-200 hover:border-[#e6b64c] transition-colors flex-1"
                  >
                    <Cat className="w-6 h-6 text-[#5a7a8a]" />
                    <span>Gato</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="weight" className="text-base font-semibold mb-3 block text-gray-800">
                Peso de tu mascota (kg)
              </Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                min="0"
                placeholder="Ej: 15.5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="text-lg p-6 text-gray-900"
              />
            </div>

            <div>
              <Label className="text-base font-semibold mb-4 block text-gray-800">
                Edad
              </Label>
              <RadioGroup value={ageGroup} onValueChange={setAgeGroup} className="space-y-3">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="puppy" id="puppy" />
                  <Label 
                    htmlFor="puppy" 
                    className="cursor-pointer p-4 rounded-xl border-2 border-gray-200 hover:border-[#e6b64c] transition-colors flex-1"
                  >
                    <div>
                      <div className="font-semibold">Cachorro</div>
                      <div className="text-sm text-gray-500">Hasta 12 meses</div>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="adult" id="adult" />
                  <Label 
                    htmlFor="adult" 
                    className="cursor-pointer p-4 rounded-xl border-2 border-gray-200 hover:border-[#e6b64c] transition-colors flex-1"
                  >
                    <div>
                      <div className="font-semibold">Adulto</div>
                      <div className="text-sm text-gray-500">1 a 7 años</div>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="senior" id="senior" />
                  <Label 
                    htmlFor="senior" 
                    className="cursor-pointer p-4 rounded-xl border-2 border-gray-200 hover:border-[#e6b64c] transition-colors flex-1"
                  >
                    <div>
                      <div className="font-semibold">Senior</div>
                      <div className="text-sm text-gray-500">Más de 7 años</div>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Button
              onClick={calculateRation}
              className="w-full bg-gradient-to-r from-[#e6b64c] to-[#d4a574] hover:from-[#d4a574] hover:to-[#e6b64c] text-white py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 active:scale-98"
            >
              <Calculator className="w-5 h-5 mr-2" />
              Calcular ración
            </Button>

            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-[#5a7a8a] to-[#4a6a7a] rounded-xl p-8 text-white"
              >
                <h3 className="font-montserrat-alt font-semibold text-2xl mb-6">
                  Resultado:
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-white/20">
                    <span className="text-lg">Ración diaria total:</span>
                    <span className="text-3xl font-bold">{result.dailyGrams}g</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/20">
                    <span className="text-lg">Porciones por día:</span>
                    <span className="text-3xl font-bold">{result.portionsPerDay}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Gramos por porción:</span>
                    <span className="text-3xl font-bold">{result.gramsPerPortion}g</span>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white/10 rounded-lg">
                  <p className="text-sm leading-relaxed">
                    <strong>Nota:</strong> Esta es una estimación general. Cada mascota es única y puede requerir ajustes según su nivel de actividad, metabolismo y condición física. Consultá con nosotros para un plan personalizado.
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CalculatorSection;
