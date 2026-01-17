export const useAnalysis = (selectedFoods: string[]) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  
  const analyze = async () => {
    setLoading(true);
    const { data } = await supabase.functions.invoke('analyze-foods', {
      body: { selectedFoods }
    });
    setResult(data);
    setLoading(false);
  };
  
  return { loading, result, analyze };
};