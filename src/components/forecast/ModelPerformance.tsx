import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { getModelMetrics, ModelMetrics } from "../../api/client";
import { useAuth } from "../../contexts/AuthContext";

const OUTPUT_LABELS: Record<string, string> = {
  tgt_temp: "Temperature",
  tgt_hum: "Humidity",
  tgt_wind: "Wind Speed",
  tgt_precip: "Precipitation",
};

const OUTPUT_COLORS: Record<string, string> = {
  tgt_temp: "#EF4444",
  tgt_hum: "#10B981",
  tgt_wind: "#8B5CF6",
  tgt_precip: "#0EA5E9",
};

export default function ModelPerformance() {
  const { token } = useAuth();
  const [metrics, setMetrics] = useState<ModelMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    getModelMetrics(token)
      .then(setMetrics)
      .catch((err) => setError(err.message ?? "Failed to load model metrics"))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0369A1" />
        <Text style={styles.loadingText}>Loading model metrics...</Text>
      </View>
    );
  }

  if (error || !metrics) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>⚠️ {error ?? "No metrics available"}</Text>
      </View>
    );
  }

  const outputEntries = Object.entries(metrics.per_output_metrics);
  const avgConsistency =
    outputEntries.length > 0
      ? Math.round(
          outputEntries.reduce((sum, [, v]) => sum + v.tree_consistency_pct, 0) /
            outputEntries.length
        )
      : null;

  const getConsistencyRating = (score: number) => {
    if (score >= 90) return { label: "Excellent", color: "#10B981", icon: "🌟" };
    if (score >= 75) return { label: "Good", color: "#3B82F6", icon: "✅" };
    if (score >= 60) return { label: "Fair", color: "#F59E0B", icon: "⚠️" };
    return { label: "Low", color: "#EF4444", icon: "❌" };
  };

  const rating = avgConsistency != null ? getConsistencyRating(avgConsistency) : null;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>ML Model Overview</Text>
        <Text style={styles.cardSubtitle}>
          {metrics.model_type} trained on {metrics.training_data}
        </Text>
        <View style={styles.modelInfo}>
          {[
            ["Model Type", metrics.model_type],
            ["Training Data", metrics.training_data],
            ["Number of Trees", String(metrics.n_estimators)],
            ["Max Tree Depth", metrics.max_depth != null ? String(metrics.max_depth) : "Unlimited"],
            ["Input Features", String(metrics.n_features)],
            ["Output Predictions", String(metrics.n_outputs)],
            ["Scaler", metrics.scaler_type],
          ].map(([label, value]) => (
            <View key={label} style={styles.modelRow}>
              <Text style={styles.modelLabel}>{label}</Text>
              <Text style={styles.modelValue}>{value}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Forecast Confidence</Text>
        <Text style={styles.cardSubtitle}>
          {metrics.oob_score_pct != null
            ? "Out-of-bag score from training"
            : "Tree ensemble consistency across predictions"}
        </Text>
        <View style={styles.confidenceDisplay}>
          <View style={styles.confidenceCircle}>
            <Text style={styles.confidenceValue}>
              {metrics.oob_score_pct != null
                ? `${metrics.oob_score_pct}%`
                : avgConsistency != null
                ? `${avgConsistency}%`
                : "N/A"}
            </Text>
            <Text style={styles.confidenceLabel}>
              {metrics.oob_score_pct != null ? "OOB Score" : "Consistency"}
            </Text>
          </View>
          {rating && (
            <View style={styles.confidenceInfo}>
              <Text style={styles.confidenceText}>
                Overall rating:{" "}
                <Text style={[styles.confidenceBold, { color: rating.color }]}>
                  {rating.icon} {rating.label}
                </Text>
              </Text>
              <View style={styles.confidenceFactors}>
                <Text style={styles.factor}>✓ {metrics.n_estimators} decision trees</Text>
                <Text style={styles.factor}>✓ {metrics.n_features} input features</Text>
                <Text style={styles.factor}>✓ {metrics.n_outputs} simultaneous outputs</Text>
              </View>
            </View>
          )}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Per-Output Tree Consistency</Text>
        <Text style={styles.cardSubtitle}>
          How consistently the {metrics.n_estimators} trees agree on each prediction
        </Text>
        <View style={styles.metricsGrid}>
          {outputEntries.map(([key, val]) => {
            const color = OUTPUT_COLORS[key] ?? "#0369A1";
            const label = OUTPUT_LABELS[key] ?? key;
            const pct = val.tree_consistency_pct;
            return (
              <View key={key} style={styles.metricCard}>
                <Text style={styles.metricLabel}>{label}</Text>
                <Text style={[styles.metricValue, { color }]}>{pct}%</Text>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${pct}%` as any, backgroundColor: color },
                    ]}
                  />
                </View>
                <Text style={styles.metricSub}>
                  σ = {val.std_deviation.toFixed(2)}
                </Text>
              </View>
            );
          })}
        </View>
      </View>



      <View style={styles.card}>
        <Text style={styles.cardTitle}>How It Works</Text>
        <View style={styles.explanationSection}>
          {[
            {
              n: "1",
              title: "Data Collection",
              text: "Current weather data is fetched from NASA POWER API for your location",
            },
            {
              n: "2",
              title: "Feature Engineering",
              text: `${metrics.n_features} key features are extracted: temperature, humidity, pressure, wind speed, cloudiness, and historical values`,
            },
            {
              n: "3",
              title: "ML Prediction",
              text: `${metrics.model_type} with ${metrics.n_estimators} trees predicts tomorrow's weather (temp, humidity, wind, rainfall)`,
            },
            {
              n: "4",
              title: "Sequential Forecasting",
              text: "Each day's prediction becomes input for the next day, creating a 7-day forecast",
            },
          ].map(({ n, title, text }) => (
            <View key={n} style={styles.explanationItem}>
              <Text style={styles.explanationNumber}>{n}</Text>
              <View style={styles.explanationContent}>
                <Text style={styles.explanationTitle}>{title}</Text>
                <Text style={styles.explanationText}>{text}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
    gap: 12,
  },
  loadingText: { fontSize: 14, color: "#6B7280" },
  errorText: { fontSize: 14, color: "#EF4444", textAlign: "center" },
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  cardSubtitle: { fontSize: 13, color: "#6B7280", marginBottom: 16 },
  modelInfo: { gap: 12 },
  modelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  modelLabel: { fontSize: 14, color: "#6B7280", fontWeight: "500" },
  modelValue: { fontSize: 14, color: "#1F2937", fontWeight: "600" },
  confidenceDisplay: {
    flexDirection: "row",
    gap: 16,
    alignItems: "center",
  },
  confidenceCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#0369A1",
    justifyContent: "center",
    alignItems: "center",
  },
  confidenceValue: { fontSize: 24, fontWeight: "700", color: "white" },
  confidenceLabel: { fontSize: 11, color: "white", marginTop: 4 },
  confidenceInfo: { flex: 1 },
  confidenceText: { fontSize: 13, color: "#4B5563", marginBottom: 8, lineHeight: 18 },
  confidenceBold: { fontWeight: "600" },
  confidenceFactors: { gap: 4 },
  factor: { fontSize: 12, color: "#10B981", fontWeight: "500" },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  metricCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
  },
  metricLabel: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 6,
    fontWeight: "500",
  },
  metricValue: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },
  metricSub: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 4,
  },
  progressBar: {
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 3 },
  explanationSection: { gap: 16 },
  explanationItem: { flexDirection: "row", gap: 12 },
  explanationNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#0369A1",
    color: "white",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 32,
  },
  explanationContent: { flex: 1 },
  explanationTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  explanationText: { fontSize: 13, color: "#6B7280", lineHeight: 18 },
});
