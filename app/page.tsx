import EnhancedFermentationChart from './components/EnhancedFermentationChart';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Fermentation Data Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Real-time visualization of fermentation process metrics with optimal ranges
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Cell Count & Viability - Optimal viability > 95% */}
          <EnhancedFermentationChart
            dataFile="complete_fermentation_data.csv"
            title="Cell Count & Viability Over Time"
            xKey="Time_Hours"
            yKeys={['Cell_Count_mill_per_cc', 'Viability_Percent', 'Budding_Percent']}
            colors={['#3b82f6', '#10b981', '#f59e0b']}
            optimalZone={{ yMin: 95, yMax: 100, label: 'Optimal Viability Zone' }}
            referenceLines={[
              { y: 95, label: 'Min Viability (95%)', color: '#10b981' }
            ]}
          />

          {/* pH & Ethanol - Optimal pH 4.0-6.0 */}
          <EnhancedFermentationChart
            dataFile="complete_fermentation_data.csv"
            title="pH & Ethanol Levels"
            xKey="Time_Hours"
            yKeys={['pH', 'Ethanol_Percent']}
            colors={['#8b5cf6', '#ef4444']}
            optimalZone={{ yMin: 4.0, yMax: 6.0, label: 'Optimal pH Range' }}
            referenceLines={[
              { y: 4.0, label: 'Min pH', color: '#f59e0b' },
              { y: 6.0, label: 'Max pH', color: '#f59e0b' }
            ]}
          />

          {/* Sugar Profile */}
          <EnhancedFermentationChart
            dataFile="sugar_profile.csv"
            title="Sugar Profile Analysis"
            xKey="Time_Hours"
            yKeys={['Glucose_percent_w_v', 'Fructose_percent_w_v', 'DP2_Maltose_percent_w_v', 'DP3_Maltotriose_percent_w_v']}
            colors={['#06b6d4', '#8b5cf6', '#ec4899', '#f97316']}
          />

          {/* Fermentation Process Metrics */}
          <EnhancedFermentationChart
            dataFile="fermentation_process_metrics.csv"
            title="Process Metrics"
            xKey="Time_Hours"
            yKeys={['Cell_Count_mill_per_cc', 'Viability_Percent', 'pH']}
            colors={['#3b82f6', '#10b981', '#f59e0b']}
            optimalZone={{ yMin: 95, yMax: 100, label: 'Optimal Zone' }}
          />

          {/* Byproducts Analysis */}
          <EnhancedFermentationChart
            dataFile="byproducts_analysis.csv"
            title="Byproducts Analysis"
            xKey="Time_Hours"
            yKeys={['Lactic_Acid_percent_w_v', 'Glycerol_percent_w_v', 'Acetic_Acid_percent_w_v']}
            colors={['#ef4444', '#10b981', '#f59e0b']}
          />

          {/* Fermentation Summary */}
          <EnhancedFermentationChart
            dataFile="fermentation_summary.csv"
            title="Fermentation Summary"
            xKey="Time_Hours"
            yKeys={['Ethanol_Percent', 'Solids_Percent']}
            colors={['#8b5cf6', '#06b6d4']}
          />
        </div>

        <footer className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            Data source:{' '}
            <a
              href="https://github.com/Soulbrews-x-Third-Pint/00-github/tree/main/data/csv_exports"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Soulbrews x Third Pint GitHub Repository
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
