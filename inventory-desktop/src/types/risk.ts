export interface RiskItem {
  issue_key?: number;

  issue_type: "RISK";
  priority: "LOW" | "MEDIUM" | "HIGH";

  summary: string;
  issue_status: "Retired";

  issue_description: string;

  risk_probability: "HIGH";

  risk_consequence: "HIGH" | "MEDIUM";

  greatest_risk_consequence:
    | "Effects on Schedule"
    | "Effects on Machining process and special process"
    | "Effects on Part Quality";

  risk_justification: string;

  risk_response_strategy: "Accept" | "Mitigate";

  risk_response_actions: string;

  residual_risk_probability: "Low" | "Trivial";

  residual_risk_consequence: "Low" | "Medium" | "Trivial";

  residual_risk_justification: string;
}