import React, { useState, useRef, useEffect } from 'react';

const OTPInput = () => {
  const [otp, setOtp] = useState(Array(6).fill(''));
  const [isComplete, setIsComplete] = useState(false);
  const inputRefs = useRef([]);

  // Focus le premier input au chargement
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  // Verifie si l'OTP est complet
  useEffect(() => {
    const filled = otp.every(digit => digit !== '');
    setIsComplete(filled);
    
    if (filled) {
      console.log('Code OTP complet:', otp.join(''));
      // Ici on peut declancher une action de verification en faisant une requete API ou autre
    }
  }, [otp]);

  const handleChange = (index, value) => {
    // Accepte uniquement les chiffres
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    
    // Si l'utilisateur colle plusieurs chiffres
    if (value.length > 1) {
      const digits = value.split('').slice(0, 6);
      
      digits.forEach((digit, i) => {
        if (index + i < 6) {
          newOtp[index + i] = digit;
        }
      });

      setOtp(newOtp);
      
      // Focus le dernier champ rempli
      const lastIndex = Math.min(index + digits.length - 1, 5);
      if (inputRefs.current[lastIndex]) {
        inputRefs.current[lastIndex].focus();
      }
      return;
    }

    newOtp[index] = value;
    setOtp(newOtp);

    // Passer au champ suivant si un chiffre est saisi
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Navigation avec les flèches
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
      e.preventDefault();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
      e.preventDefault();
    }
    
    // Gestion du backspace
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        // Si le champ est vide, aller au champ pr�c�dent et le vider
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      } else if (otp[index]) {
        // Si le champ contient un chiffre, le vider
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
      e.preventDefault();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    const digits = pastedData.split('').slice(0, 6).filter(char => /^\d$/.test(char));
    
    if (digits.length > 0) {
      const newOtp = [...otp];

      digits.forEach((digit, i) => {
        if (i < 6) newOtp[i] = digit;
      });
      
      setOtp(newOtp);
      
      // Focus le dernier champ rempli
      const lastIndex = Math.min(digits.length - 1, 5);
      inputRefs.current[lastIndex]?.focus();
    }
  };

  const handleSubmit = () => {
    if (isComplete) {
      const otpCode = otp.join('');
      alert(`Code OTP soumis : ${otpCode}`);
      // Ici vous ajouteriez votre logique de vérification
      console.log('Soumission OTP:', otpCode);
    }
  };

  const handleReset = () => {
    setOtp(Array(6).fill(''));
    setIsComplete(false);
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Vérification OTP</h1>
          <p className="text-gray-600">Entrez le code à 6 chiffres envoyé sur votre appareil</p>
        </div>

        <div className="mb-8">
          <div className="flex justify-center space-x-3 mb-8">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={el => inputRefs.current[index] = el}
                type="text"
                inputMode="numeric"
                pattern="\d*"
                maxLength={6}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="w-14 h-14 text-3xl text-center font-bold bg-gray-50 border-2 border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all duration-200"
                aria-label={`Chiffre ${index + 1} du code OTP`}
              />
            ))}
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-500 mb-1">
              {isComplete ? (
                <span className="text-green-600 font-semibold">? Code complet</span>
              ) : (
                <span className="text-gray-500">Code à 6 chiffres requis</span>
              )}
            </p>
            <p className="text-xs text-gray-400">
              Utilisez les flèches pour naviguer, backspace pour effacer
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleSubmit}
            disabled={!isComplete}
            className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-all duration-200 ${
              isComplete 
                ? 'bg-indigo-600 hover:bg-indigo-700 active:transform active:scale-95' 
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            V�rifier le code
          </button>

          <button
            onClick={handleReset}
            className="w-full py-3 px-4 text-gray-700 font-medium bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200 active:transform active:scale-95"
          >
            R�initialiser
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Vous n'avez pas re�u de code ?{' '}
            <button className="text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
              Renvoyer le code
            </button>
          </p>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-gray-400">
          Ce code expire automatiquement dans <span className="font-semibold">5:00</span>
        </p>
      </div>
    </div>
  );
};

export default OTPInput;