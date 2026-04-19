import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Loader2 } from 'lucide-react';
import { Card, Button, Select } from './ui.jsx';

export default function RecipeBuilderView({ onComplete }) {
  const [isActivating, setIsActivating] = useState(false);
  const [recipe, setRecipe] = useState({
    sell: '',
    replace: '',
    buyer: ''
  });

  const handleActivate = () => {
    setIsActivating(true);
    setTimeout(() => {
      onComplete();
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex w-full flex-col items-center justify-center min-h-[calc(100vh-80px)] pt-12 pb-24 px-4"
    >
      <div className="w-full max-w-lg">
        <Card className="px-8 py-10">
          <div className="mb-8 text-center flex flex-col items-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Target size={28} />
            </div>
            <h2 className="mb-2 text-2xl font-semibold tracking-tight text-slate-900">
              Step 2: Define Intent Recipe
            </h2>
            <p className="text-slate-500">
              Tell the agent what operational shifts to track.
            </p>
          </div>

          <div className="space-y-6 mb-8">
            <Select 
              label="What do you sell?"
              options={["HubSpot", "AWS", "Capacitor"]}
              value={recipe.sell}
              onChange={(e) => setRecipe({ ...recipe, sell: e.target.value })}
            />
            
            <Select 
              label="What are you replacing?"
              options={["Salesforce", "Google Cloud", "React Native"]}
              value={recipe.replace}
              onChange={(e) => setRecipe({ ...recipe, replace: e.target.value })}
            />
            
            <Select 
              label="Target Buyer Role:"
              options={["CRM Administrator", "Cloud Architect", "Mobile Lead"]}
              value={recipe.buyer}
              onChange={(e) => setRecipe({ ...recipe, buyer: e.target.value })}
            />
          </div>

          <Button 
            className="w-full h-11 text-[15px]" 
            onClick={handleActivate}
            disabled={isActivating || !recipe.sell || !recipe.replace || !recipe.buyer}
          >
            {isActivating ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Initializing Agent...
              </>
            ) : (
              'Activate Agent'
            )}
          </Button>
        </Card>
      </div>
    </motion.div>
  );
}
